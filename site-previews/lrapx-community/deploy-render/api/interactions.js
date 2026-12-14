'use strict';
/* Discord application command interaction endpoint: POST /api/interactions */
const crypto = require('crypto');

const DISCORD_API = 'https://discord.com/api/v10';
const DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE = 5;
const PONG = 1;
const EPHEMERAL = 64;
const VOICE_CHANNEL = 2;
const TEXT_CHANNEL = 0;
const PUBLIC_KEY_DER_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');

function env(name){ return String(process.env[name] || '').trim(); }
function sendJson(res, status, body){
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
function readRawBody(req){
  return new Promise(function(resolve, reject){
    const chunks = [];
    let size = 0;
    req.on('data', function(chunk){
      size += chunk.length;
      if(size > 1024 * 1024){ reject(new Error('request_too_large')); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on('end', function(){ resolve(Buffer.concat(chunks)); });
    req.on('error', reject);
  });
}
function verifyRequest(req, rawBody){
  const publicKeyHex = env('DISCORD_APP_PUBLIC_KEY');
  const timestamp = String(req.headers['x-signature-timestamp'] || '');
  const signatureHex = String(req.headers['x-signature-ed25519'] || '');
  if(!/^[a-f0-9]{64}$/i.test(publicKeyHex) || !/^\d{10,16}$/.test(timestamp) || !/^[a-f0-9]{128}$/i.test(signatureHex)) return false;
  const age = Math.abs(Date.now() - Number(timestamp) * (timestamp.length <= 10 ? 1000 : 1));
  if(age > 5 * 60 * 1000) return false;
  try{
    const der = Buffer.concat([PUBLIC_KEY_DER_PREFIX, Buffer.from(publicKeyHex, 'hex')]);
    const key = crypto.createPublicKey({ key: der, format: 'der', type: 'spki' });
    return crypto.verify(null, Buffer.concat([Buffer.from(timestamp), rawBody]), key, Buffer.from(signatureHex, 'hex'));
  }catch(e){ return false; }
}
function channelName(input, username, type){
  let name = String(input || '').trim().toLowerCase();
  if(!name) name = (type === VOICE_CHANNEL ? 'voice-' : 'chat-') + String(username || 'member').toLowerCase();
  name = name.replace(/\s+/g, '-').replace(/[^\p{L}\p{N}_-]/gu, '').replace(/-+/g, '-').replace(/^-|-$/g, '');
  if(name.length < 2) name = type === VOICE_CHANNEL ? 'voice-room' : 'chat-room';
  return name.slice(0, 90);
}
async function followup(applicationId, token, content){
  const response = await fetch(DISCORD_API + '/webhooks/' + encodeURIComponent(applicationId) + '/' + encodeURIComponent(token), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: content, flags: EPHEMERAL })
  });
  if(!response.ok) console.error('Discord interaction followup failed:', response.status);
}

module.exports = async function(req, res){
  if(req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  let rawBody;
  try{ rawBody = await readRawBody(req); }
  catch(e){ return sendJson(res, 413, { error: 'request_too_large' }); }
  if(!verifyRequest(req, rawBody)) return sendJson(res, 401, { error: 'invalid_signature' });

  let interaction;
  try{ interaction = JSON.parse(rawBody.toString('utf8')); }
  catch(e){ return sendJson(res, 400, { error: 'invalid_json' }); }

  if(interaction.type === 1) return sendJson(res, 200, { type: PONG });
  if(interaction.type !== 2 || !interaction.data || interaction.data.name !== 'create-room'){
    return sendJson(res, 400, { error: 'unsupported_interaction' });
  }

  const applicationId = env('DISCORD_CLIENT_ID');
  const guildId = env('DISCORD_GUILD_ID');
  const botToken = env('DISCORD_BOT_TOKEN');
  const memberRoleId = env('DISCORD_MEMBER_ROLE_ID');
  const allowedGuild = String(interaction.guild_id || '');
  const memberRoles = interaction.member && Array.isArray(interaction.member.roles) ? interaction.member.roles : [];
  if(!applicationId || !guildId || !botToken || !memberRoleId){
    return sendJson(res, 200, { type: 4, data: { content: 'ระบบสร้างห้องยังตั้งค่าไม่ครบ กรุณาติดต่อผู้ดูแล', flags: EPHEMERAL } });
  }
  if(allowedGuild !== guildId){
    return sendJson(res, 200, { type: 4, data: { content: 'คำสั่งนี้ใช้ได้เฉพาะเซิร์ฟเวอร์ LrapX เท่านั้น', flags: EPHEMERAL } });
  }
  if(!memberRoles.includes(memberRoleId)){
    return sendJson(res, 200, { type: 4, data: { content: 'คำสั่งนี้สำหรับสมาชิก LrapX เท่านั้น', flags: EPHEMERAL } });
  }

  // Acknowledge Discord immediately; channel creation happens after the 3-second deadline.
  sendJson(res, 200, { type: DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE, data: { flags: EPHEMERAL } });

  const options = Array.isArray(interaction.data.options) ? interaction.data.options : [];
  const getOption = function(name){ const found = options.find(function(option){ return option.name === name; }); return found && found.value; };
  const type = getOption('type') === 'text' ? TEXT_CHANNEL : VOICE_CHANNEL;
  const name = channelName(getOption('name'), interaction.member && interaction.member.user && interaction.member.user.username, type);
  const requestBody = { name: name, type: type };
  const parentCategoryId = env('DISCORD_ROOM_CATEGORY_ID');
  if(parentCategoryId) requestBody.parent_id = parentCategoryId;

  try{
    const created = await fetch(DISCORD_API + '/guilds/' + encodeURIComponent(guildId) + '/channels', {
      method: 'POST',
      headers: { 'Authorization': 'Bot ' + botToken, 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });
    if(!created.ok){
      const errorBody = await created.json().catch(function(){ return {}; });
      console.error('Discord channel creation failed:', created.status, errorBody.code || 'unknown');
      await followup(applicationId, interaction.token, 'สร้างห้องไม่สำเร็จ ตรวจสอบสิทธิ์ Manage Channels ของบอทและหมวดหมู่ห้อง');
      return;
    }
    const channel = await created.json();
    await followup(applicationId, interaction.token, 'สร้างห้องสำเร็จ: <#' + channel.id + '>');
  }catch(error){
    console.error('Discord channel creation request failed:', error && error.message || 'unknown');
    await followup(applicationId, interaction.token, 'เชื่อมต่อ Discord ไม่สำเร็จ กรุณาลองอีกครั้ง');
  }
};

module.exports.config = { api: { bodyParser: false } };
