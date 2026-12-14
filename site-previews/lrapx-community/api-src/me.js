'use strict';
/* GET /api/me — current Discord session and current membership role status */
const lib = require('./_lib');

module.exports = async function(req, res){
  const s = lib.sessionFromReq(req);
  if(!s || !s.u || !s.exp || Number(s.exp) < Date.now()) return lib.json(res, 401, { user: null });

  const token = lib.env('DISCORD_BOT_TOKEN');
  const guild = lib.env('DISCORD_GUILD_ID');
  const role = lib.env('DISCORD_MEMBER_ROLE_ID');
  let membershipStatus = 'unknown';
  if(token && guild && role){
    try{
      const mr = await fetch('https://discord.com/api/v10/guilds/' + encodeURIComponent(guild) + '/members/' + encodeURIComponent(s.u.id), {
        headers: { Authorization: 'Bot ' + token, 'User-Agent': 'DiscordBot (https://lrapx-community.vercel.app, 1.0)' }
      });
      if(mr.status === 404) membershipStatus = 'not_member';
      else if(mr.ok){
        const member = await mr.json();
        membershipStatus = Array.isArray(member.roles) && member.roles.indexOf(role) >= 0 ? 'member' : 'not_member';
      }
    }catch(e){ /* Discord ชั่วคราวไม่ตอบ: คงสถานะ unknown และไม่ข้ามหน้าแรก */ }
  }
  return lib.json(res, 200, { user: s.u, membershipStatus: membershipStatus });
};
