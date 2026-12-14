'use strict';
/* Discord application command interaction endpoint: POST /api/interactions */
const crypto = require('crypto');

const DISCORD_API = 'https://discord.com/api/v10';
const DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE = 5;
const PONG = 1;
const EPHEMERAL = 64;
const PUBLIC_KEY_DER_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');
const MANAGE_CHANNELS = 1n << 4n;
const ADMINISTRATOR = 1n << 3n;

const TEMPLATES = {
  script_shop: {
    label: 'ร้านขายสคริปต์เกม',
    categories: [
      { name: '✨・SCRIPT SHOP', channels: [
        { name: '📢・announcements', topic: 'ข่าวสารและอัปเดตจากร้าน' },
        { name: '📜・rules', topic: 'กฎและข้อตกลงการใช้งาน' },
        { name: '🛍️・script-catalog', topic: 'รายการสคริปต์และรายละเอียดสินค้า' },
        { name: '💳・how-to-order', topic: 'ขั้นตอนการสั่งซื้อและชำระเงิน' }
      ] },
      { name: '🧾・ORDERS & CLIENTS', channels: [
        { name: '📦・order-status', topic: 'ติดตามสถานะคำสั่งซื้อ' },
        { name: '✅・payment-proof', topic: 'ส่งหลักฐานการชำระเงิน' },
        { name: '⭐・reviews', topic: 'รีวิวและผลงานจากลูกค้า' },
        { name: '💬・customer-chat', topic: 'พูดคุยสำหรับลูกค้า' }
      ] },
      { name: '🛟・SCRIPT SUPPORT', channels: [
        { name: '🎫・open-ticket', topic: 'ติดต่อทีมงานเพื่อขอความช่วยเหลือ' },
        { name: '📚・faq', topic: 'คำถามที่พบบ่อยและวิธีแก้ปัญหา' },
        { name: '🧰・updates', topic: 'บันทึกการอัปเดตสคริปต์' }
      ] },
      { name: '🌐・SCRIPT COMMUNITY', channels: [
        { name: '💬・general-chat', topic: 'พูดคุยทั่วไปในชุมชน' },
        { name: '🤖・bot-commands', topic: 'ทดลองใช้คำสั่งบอท' },
        { name: '🎮・showcase', topic: 'แชร์ผลงานและการใช้งาน' }
      ] },
      { name: '🔊・SCRIPT VOICE', channels: [
        { name: '🎙️・lounge', type: 2 },
        { name: '🎧・support-room', type: 2 }
      ] }
    ]
  },
  game_store: {
    label: 'ร้านขายของในเกม',
    categories: [
      { name: '✨・GAME STORE', channels: [
        { name: '📢・announcements', topic: 'ข่าวสารและโปรโมชัน' },
        { name: '📜・rules', topic: 'กฎของร้านและชุมชน' },
        { name: '🛒・product-catalog', topic: 'รายการสินค้าในเกม' },
        { name: '💳・how-to-buy', topic: 'วิธีสั่งซื้อและชำระเงิน' }
      ] },
      { name: '🪙・MARKET', channels: [
        { name: '✨・featured-items', topic: 'สินค้าแนะนำประจำร้าน' },
        { name: '🏷️・special-offers', topic: 'ข้อเสนอและโปรโมชันพิเศษ' },
        { name: '📦・stock-updates', topic: 'อัปเดตสินค้าพร้อมขาย' }
      ] },
      { name: '🧾・ORDERS DESK', channels: [
        { name: '📝・place-order', topic: 'แจ้งรายการที่ต้องการสั่งซื้อ' },
        { name: '✅・payment-proof', topic: 'ส่งหลักฐานการชำระเงิน' },
        { name: '⭐・customer-reviews', topic: 'รีวิวจากลูกค้า' }
      ] },
      { name: '🛟・STORE SUPPORT', channels: [
        { name: '🎫・open-ticket', topic: 'ติดต่อทีมงานเรื่องคำสั่งซื้อ' },
        { name: '📚・faq', topic: 'คำตอบสำหรับคำถามที่พบบ่อย' },
        { name: '💬・customer-chat', topic: 'พูดคุยกับลูกค้าและทีมงาน' }
      ] },
      { name: '🔊・STORE VOICE', channels: [ { name: '🎙️・market-lounge', type: 2 } ] }
    ]
  },
  gaming_community: {
    label: 'คอมมูนิตี้เกม',
    categories: [
      { name: '✨・GAMING HUB', channels: [
        { name: '👋・introductions', topic: 'แนะนำตัวให้เพื่อน ๆ รู้จัก' },
        { name: '📜・rules', topic: 'กฎของคอมมูนิตี้' },
        { name: '📢・announcements', topic: 'ประกาศและข่าวสาร' }
      ] },
      { name: '🎮・GAMES', channels: [
        { name: '💬・general-chat', topic: 'พูดคุยเรื่องเกมทั่วไป' },
        { name: '🧩・looking-for-group', topic: 'หาเพื่อนเล่นเกมด้วยกัน' },
        { name: '🏆・highlights', topic: 'แชร์โมเมนต์และผลงาน' },
        { name: '🗓️・events', topic: 'กิจกรรมและนัดเล่นเกม' }
      ] },
      { name: '🌿・OFF-TOPIC', channels: [
        { name: '☕・lounge', topic: 'พูดคุยสบาย ๆ' },
        { name: '🎨・creative', topic: 'แชร์งานสร้างสรรค์' },
        { name: '🤖・bot-commands', topic: 'คำสั่งบอท' }
      ] },
      { name: '🛟・HELP DESK', channels: [
        { name: '🎫・get-help', topic: 'ขอความช่วยเหลือจากทีมงาน' },
        { name: '💡・suggestions', topic: 'เสนอไอเดียให้ชุมชน' }
      ] },
      { name: '🔊・VOICE LOUNGE', channels: [
        { name: '🎙️・squad-one', type: 2 },
        { name: '🎙️・squad-two', type: 2 },
        { name: '🎧・chill-room', type: 2 }
      ] }
    ]
  },
  digital_service: {
    label: 'ร้านบริการดิจิทัล',
    categories: [
      { name: '✨・SERVICE DESK', channels: [
        { name: '📢・announcements', topic: 'ข่าวสารบริการและประกาศ' },
        { name: '📜・terms-and-rules', topic: 'ข้อตกลงและเงื่อนไขบริการ' },
        { name: '🧭・service-menu', topic: 'รายการบริการและรายละเอียด' },
        { name: '💳・how-to-order', topic: 'ขั้นตอนการสั่งซื้อ' }
      ] },
      { name: '🧩・PROJECTS', channels: [
        { name: '📝・request-service', topic: 'แจ้งความต้องการหรือรายละเอียดงาน' },
        { name: '📊・project-status', topic: 'ติดตามความคืบหน้าของงาน' },
        { name: '🗂️・portfolio', topic: 'ตัวอย่างผลงานและบริการ' }
      ] },
      { name: '🛟・CLIENT SUPPORT', channels: [
        { name: '🎫・open-ticket', topic: 'ติดต่อทีมงานเป็นการส่วนตัว' },
        { name: '📚・faq', topic: 'คำถามที่พบบ่อย' },
        { name: '⭐・testimonials', topic: 'ความคิดเห็นจากลูกค้า' }
      ] },
      { name: '🌐・SERVICE COMMUNITY', channels: [
        { name: '💬・general-chat', topic: 'พูดคุยในชุมชน' },
        { name: '🤖・bot-commands', topic: 'คำสั่งบอท' }
      ] },
      { name: '🔊・SERVICE VOICE', channels: [ { name: '🎙️・meeting-room', type: 2 } ] }
    ]
  }
};

function env(name){ return String(process.env[name] || '').trim(); }
function sendJson(res, status, body){
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
function readRawBody(req){
  // Vercel may expose the buffered body directly; use it before listening to the stream.
  const raw = req.rawBody;
  if(Buffer.isBuffer(raw)) return Promise.resolve(raw);
  if(typeof raw === 'string') return Promise.resolve(Buffer.from(raw));
  const body = req.body;
  if(Buffer.isBuffer(body)) return Promise.resolve(body);
  if(typeof body === 'string') return Promise.resolve(Buffer.from(body));
  if(body && typeof body === 'object') return Promise.resolve(Buffer.from(JSON.stringify(body)));

  return new Promise(function(resolve, reject){
    const chunks = [];
    let size = 0;
    let settled = false;
    const finish = function(error, value){
      if(settled) return;
      settled = true;
      clearTimeout(timer);
      req.removeListener('data', onData);
      req.removeListener('end', onEnd);
      req.removeListener('error', onError);
      if(error) reject(error); else resolve(value);
    };
    const onData = function(chunk){
      size += chunk.length;
      if(size > 1024 * 1024) return finish(new Error('request_too_large'));
      chunks.push(chunk);
    };
    const onEnd = function(){ finish(null, Buffer.concat(chunks)); };
    const onError = function(error){ finish(error); };
    const timer = setTimeout(function(){ finish(new Error('request_body_timeout')); }, 2000);
    if(req.readableEnded){
      clearTimeout(timer);
      if(body !== undefined) finish(null, Buffer.from(JSON.stringify(body)));
      else finish(new Error('request_body_unavailable'));
      return;
    }
    req.on('data', onData);
    req.on('end', onEnd);
    req.on('error', onError);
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
async function discordRequest(path, init){
  const requestInit = Object.assign({}, init || {});
  requestInit.headers = Object.assign({
    'Authorization': 'Bot ' + env('DISCORD_BOT_TOKEN'),
    'Content-Type': 'application/json'
  }, requestInit.headers || {});
  for(let attempt = 0; attempt < 2; attempt++){
    requestInit.signal = AbortSignal.timeout(8000);
    const response = await fetch(DISCORD_API + path, requestInit);
    const data = await response.json().catch(function(){ return {}; });
    if(response.status !== 429) return { ok: response.ok, status: response.status, data: data };
    const retryAfter = Number(data.retry_after || response.headers.get('retry-after') || 1);
    if(attempt === 1 || retryAfter > 8) return { ok: false, status: 429, data: data };
    await new Promise(function(resolve){ setTimeout(resolve, Math.max(250, retryAfter * 1000 + 200)); });
  }
  return { ok: false, status: 429, data: {} };
}
async function followup(applicationId, token, content){
  try{
    const response = await fetch(DISCORD_API + '/webhooks/' + encodeURIComponent(applicationId) + '/' + encodeURIComponent(token), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: content, flags: EPHEMERAL }),
      signal: AbortSignal.timeout(5000)
    });
    if(!response.ok) console.error('Discord interaction followup failed:', response.status);
  }catch(error){
    console.error('Discord interaction followup request failed:', error && error.message || 'unknown');
  }
}
function hasManageChannels(member){
  try{
    const permissions = BigInt(String(member && member.permissions || '0'));
    return (permissions & MANAGE_CHANNELS) !== 0n || (permissions & ADMINISTRATOR) !== 0n;
  }catch(e){ return false; }
}
async function createChannel(guildId, body){
  const now = Date.now();
  const wait = Math.max(0, 1200 - (now - createChannel.lastCreateAt));
  if(wait) await new Promise(function(resolve){ setTimeout(resolve, wait); });
  createChannel.lastCreateAt = Date.now();
  return discordRequest('/guilds/' + encodeURIComponent(guildId) + '/channels', {
    method: 'POST', body: JSON.stringify(body)
  });
}
createChannel.lastCreateAt = 0;
async function createTemplate(guildId, template){
  const current = await discordRequest('/guilds/' + encodeURIComponent(guildId) + '/channels', { method: 'GET' });
  if(!current.ok || !Array.isArray(current.data)) throw new Error('could_not_list_channels');
  const existing = current.data;
  let createdCount = 0, skippedCount = 0;
  const categoryIdByName = new Map();

  for(const category of template.categories){
    let categoryChannel = existing.find(function(channel){ return channel.type === 4 && channel.name === category.name; });
    if(!categoryChannel){
      const result = await createChannel(guildId, { name: category.name, type: 4 });
      if(!result.ok || !result.data.id) throw new Error('category_create_failed_' + result.status);
      categoryChannel = result.data;
      existing.push(categoryChannel);
      createdCount++;
    } else skippedCount++;
    categoryIdByName.set(category.name, categoryChannel.id);

    for(const channel of category.channels){
      const type = channel.type === 2 ? 2 : 0;
      const parentId = categoryIdByName.get(category.name);
      const found = existing.find(function(item){ return item.type === type && item.name === channel.name && item.parent_id === parentId; });
      if(found){ skippedCount++; continue; }
      const body = { name: channel.name, type: type, parent_id: parentId };
      if(type === 0 && channel.topic) body.topic = channel.topic;
      const result = await createChannel(guildId, body);
      if(!result.ok || !result.data.id) throw new Error('channel_create_failed_' + result.status);
      existing.push(result.data);
      createdCount++;
    }
  }
  return { created: createdCount, skipped: skippedCount };
}

module.exports = async function(req, res){
  if(req.method === 'GET'){
    return sendJson(res, 200, {
      ok: true,
      service: 'discord-interactions',
      publicKeyConfigured: /^[a-f0-9]{64}$/i.test(env('DISCORD_APP_PUBLIC_KEY')),
      appConfigured: !!env('DISCORD_CLIENT_ID'),
      guildConfigured: !!env('DISCORD_GUILD_ID'),
      botTokenConfigured: !!env('DISCORD_BOT_TOKEN')
    });
  }
  if(req.method !== 'POST') return sendJson(res, 405, { error: 'method_not_allowed' });
  let rawBody;
  try{ rawBody = await readRawBody(req); }
  catch(e){
    console.error('[discord-interactions] body read failed:', e && e.message || 'unknown');
    return sendJson(res, 400, { error: 'request_body_unavailable' });
  }
  if(!verifyRequest(req, rawBody)){
    console.warn('[discord-interactions] signature verification failed; bytes:', rawBody.length);
    return sendJson(res, 401, { error: 'invalid_signature' });
  }
  console.info('[discord-interactions] signed request received; bytes:', rawBody.length);

  let interaction;
  try{ interaction = JSON.parse(rawBody.toString('utf8')); }
  catch(e){ return sendJson(res, 400, { error: 'invalid_json' }); }
  if(interaction.type === 1){
    console.info('[discord-interactions] signed PING acknowledged');
    return sendJson(res, 200, { type: PONG });
  }
  if(interaction.type !== 2 || !interaction.data || interaction.data.name !== 'create-room'){
    return sendJson(res, 400, { error: 'unsupported_interaction' });
  }

  console.info('[discord-interactions] create-room command received');
  const applicationId = env('DISCORD_CLIENT_ID');
  const guildId = env('DISCORD_GUILD_ID');
  const botToken = env('DISCORD_BOT_TOKEN');
  if(!applicationId || !guildId || !botToken){
    return sendJson(res, 200, { type: 4, data: { content: 'ระบบสร้างชุดห้องยังตั้งค่าไม่ครบ กรุณาติดต่อผู้ดูแล', flags: EPHEMERAL } });
  }
  if(String(interaction.guild_id || '') !== guildId){
    return sendJson(res, 200, { type: 4, data: { content: 'คำสั่งนี้ใช้ได้เฉพาะเซิร์ฟเวอร์ที่ตั้งค่าไว้เท่านั้น', flags: EPHEMERAL } });
  }
  if(!hasManageChannels(interaction.member)){
    return sendJson(res, 200, { type: 4, data: { content: 'คำสั่งสร้างชุดห้องนี้ใช้ได้เฉพาะผู้ดูแลที่มีสิทธิ์ Manage Channels', flags: EPHEMERAL } });
  }

  const options = Array.isArray(interaction.data.options) ? interaction.data.options : [];
  const selected = options.find(function(option){ return option.name === 'template'; });
  const template = selected && TEMPLATES[selected.value];
  if(!template){
    return sendJson(res, 200, { type: 4, data: { content: 'กรุณาเลือกแม่แบบเซิร์ฟเวอร์ที่ต้องการสร้าง', flags: EPHEMERAL } });
  }

  // Acknowledge Discord immediately; channel creation is processed after the 3-second deadline.
  sendJson(res, 200, { type: DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE, data: { flags: EPHEMERAL } });
  console.info('[discord-interactions] deferred ACK sent; template:', selected.value);
  try{
    const result = await createTemplate(guildId, template);
    const note = result.created === 0
      ? 'ชุดห้องนี้มีครบอยู่แล้ว ไม่ได้สร้างห้องซ้ำ'
      : 'สร้างชุดห้องเรียบร้อยแล้ว';
    await followup(applicationId, interaction.token,
      '✨ ' + note + '\nแม่แบบ: **' + template.label + '**\nสร้างใหม่ ' + result.created + ' รายการ · ข้ามรายการที่มีอยู่แล้ว ' + result.skipped + ' รายการ');
  }catch(error){
    console.error('Discord template creation failed:', error && error.message || 'unknown');
    await followup(applicationId, interaction.token,
      'สร้างชุดห้องได้บางส่วนแล้ว แต่มีบางรายการไม่สำเร็จ กรุณาตรวจสิทธิ์ Manage Channels ของบอท แล้วรันคำสั่งเดิมอีกครั้ง (ระบบจะข้ามห้องที่สร้างไว้แล้ว)');
  }
};

module.exports.config = { api: { bodyParser: false } };
