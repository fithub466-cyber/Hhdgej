'use strict';
/* GET /api/auth/discord — start Discord OAuth2 (Authorization Code, stateless signed state) */
const crypto = require('crypto');
const lib = require('../_lib');

module.exports = function(req, res){
  const host = lib.requestHost(req);
  /* โดเมนที่ไม่มี DISCORD_CLIENT_SECRET (เช่น static site) → ส่งต่อไปเริ่ม OAuth ที่โดเมนหลัก */
  if(!lib.clientSecret()){
    if(host && host !== lib.CANON_HOST && lib.isAppHost(lib.CANON_HOST)) return lib.redirect(res, 'https://' + lib.CANON_HOST + '/api/auth/discord');
    return lib.json(res, 500, { error: 'ยังไม่ได้ตั้งค่า DISCORD_CLIENT_SECRET บนโปรเจกต์นี้' });
  }
  const nonce = crypto.randomBytes(16).toString('hex');
  const state = lib.sign({ n: nonce, t: Date.now(), o: lib.isAppHost(host) ? host : '' });
  const url = 'https://discord.com/oauth2/authorize'
    + '?client_id=' + encodeURIComponent(lib.clientId())
    + '&response_type=code'
    + '&redirect_uri=' + encodeURIComponent(lib.redirectUri())
    + '&scope=identify'
    + '&state=' + encodeURIComponent(state);
  lib.redirect(res, url);
};
