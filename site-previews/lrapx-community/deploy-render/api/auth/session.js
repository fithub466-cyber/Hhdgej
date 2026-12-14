'use strict';
/* GET /api/auth/session?t=… — redeem a short-lived handoff token for a session cookie on this host */
const lib = require('../_lib');
const SESSION_TTL = 30 * 24 * 3600;

module.exports = function(req, res){
  try{
    const url = new URL(req.url, 'https://' + (lib.requestHost(req) || 'localhost'));
    const s = lib.unsign(url.searchParams.get('t'));
    if(!s || s.k !== 'handoff' || !s.h || !s.exp || Number(s.exp) < Date.now()){
      return lib.redirect(res, '/?error=oauth_state');
    }
    lib.setCookie(res, lib.SESSION_COOKIE, lib.sign({ u: s.h, exp: Date.now() + SESSION_TTL * 1000 }), SESSION_TTL);
    return lib.redirect(res, '/');
  }catch(e){
    return lib.redirect(res, '/?error=oauth_failed');
  }
};
