'use strict';
/* POST /api/register — requires Discord session; validates IC data; grants member role via bot */
const lib = require('./_lib');

function readBody(req){
  return new Promise(function(resolve){
    if(req.body && typeof req.body === 'object') return resolve(req.body);
    if(typeof req.body === 'string' && req.body){
      try{ return resolve(JSON.parse(req.body)); }catch(e){ return resolve({}); }
    }
    let data = '';
    req.on('data', function(c){ data += c; if(data.length > 100000) req.destroy(); });
    req.on('end', function(){ try{ resolve(data ? JSON.parse(data) : {}); }catch(e){ resolve({}); } });
    req.on('error', function(){ resolve({}); });
  });
}

module.exports = async function(req, res){
  if(req.method !== 'POST') return lib.json(res, 405, { error: 'Method not allowed' });
  if(lib.badOrigin(req)) return lib.json(res, 403, { error: 'Origin not allowed' });

  const s = lib.sessionFromReq(req);
  if(!s || !s.u) return lib.json(res, 401, { error: 'เซสชันหมดอายุ — กรุณาเข้าสู่ระบบ Discord ใหม่' });

  const body = await readBody(req);
  const icName = String(body.icName || '').trim();
  const firstName = String(body.firstName || '').trim();
  const lastName = String(body.lastName || '').trim();
  const age = Number(body.age);

  if(icName.length < 2 || icName.length > 32) return lib.json(res, 400, { error: 'ชื่อ IC ต้องมี 2–32 ตัวอักษร' });
  if(!firstName || !lastName) return lib.json(res, 400, { error: 'กรุณากรอกชื่อและนามสกุล' });
  if(!(age >= 13 && age <= 99 && Math.floor(age) === age)) return lib.json(res, 400, { error: 'อายุต้องอยู่ระหว่าง 13–99 ปี' });

  const token = lib.env('DISCORD_BOT_TOKEN');
  const guild = lib.env('DISCORD_GUILD_ID');
  const role = lib.env('DISCORD_MEMBER_ROLE_ID');
  if(!token || !guild || !role){
    return lib.json(res, 500, { error: 'ระบบยังตั้งค่าไม่ครบ (DISCORD_BOT_TOKEN / DISCORD_GUILD_ID / DISCORD_MEMBER_ROLE_ID)' });
  }

  const H = { Authorization: 'Bot ' + token, 'User-Agent': 'DiscordBot (https://lrapx-community.vercel.app, 1.0)' };
  const uid = encodeURIComponent(s.u.id);
  try{
    const mr = await fetch('https://discord.com/api/v10/guilds/' + encodeURIComponent(guild) + '/members/' + uid, { headers: H });
    if(mr.status === 404) return lib.json(res, 400, { error: 'คุณยังไม่ได้อยู่ในเซิร์ฟเวอร์ Discord — เข้าร่วมเซิร์ฟเวอร์ก่อนแล้วลองส่งอีกครั้ง' });
    if(mr.status === 401) return lib.json(res, 500, { error: 'โทเคนบอทไม่ถูกต้อง — ตรวจสอบ DISCORD_BOT_TOKEN' });
    if(!mr.ok) return lib.json(res, 502, { error: 'ตรวจสอบสมาชิกในเซิร์ฟเวอร์ไม่สำเร็จ (Discord ' + mr.status + ')' });

    const member = await mr.json().catch(function(){ return null; });
    if(member && Array.isArray(member.roles) && member.roles.indexOf(role) >= 0){
      return lib.json(res, 400, { error: 'บัญชีนี้สมัครสมาชิกไว้แล้ว — ได้รับยศ LrapX Member เรียบร้อยแล้ว' });
    }

    const pr = await fetch('https://discord.com/api/v10/guilds/' + encodeURIComponent(guild) + '/members/' + uid + '/roles/' + encodeURIComponent(role), { method: 'PUT', headers: H });
    if(pr.status === 204 || pr.status === 200){
      return lib.json(res, 200, { ok: true, cardId: 'LRX-' + String(s.u.id).slice(-8) });
    }
    const discordError = await pr.json().catch(function(){ return {}; });
    if(pr.status === 403 && discordError.code === 50013){
      return lib.json(res, 500, { error: 'บอทไม่มีสิทธิ์มอบยศ: เปิดสิทธิ์ Manage Roles ให้บอท และย้ายยศของบอทให้อยู่สูงกว่ายศ LrapX Member ใน Server Settings > Roles จากนั้นลองส่งใบสมัครอีกครั้ง' });
    }
    if(pr.status === 403 && discordError.code === 50001){
      return lib.json(res, 500, { error: 'บอทเข้าถึงเซิร์ฟเวอร์หรือยศนี้ไม่ได้: ตรวจสอบว่าเชิญบอทเข้าเซิร์ฟเวอร์แล้ว และ DISCORD_GUILD_ID / DISCORD_MEMBER_ROLE_ID ถูกต้อง' });
    }
    if(pr.status === 404){
      return lib.json(res, 500, { error: 'ไม่พบยศที่ตั้งค่าไว้: ตรวจสอบ DISCORD_MEMBER_ROLE_ID ว่าเป็น ID ของยศ LrapX Member ในเซิร์ฟเวอร์นี้' });
    }
    return lib.json(res, 502, { error: 'มอบยศไม่สำเร็จ (Discord ' + pr.status + (discordError.code ? ', code ' + discordError.code : '') + ')' });
  }catch(e){
    return lib.json(res, 502, { error: 'เชื่อมต่อ Discord ไม่ได้ — ลองใหม่อีกครั้ง' });
  }
};
