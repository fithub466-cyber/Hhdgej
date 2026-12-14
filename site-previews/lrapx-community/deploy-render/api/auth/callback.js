'use strict';
/* GET /api/auth/callback — Discord redirects here; verify state, exchange code, set session cookie */
const lib = require('../_lib');

function fail(res, code){ return lib.redirect(res, '/?error=' + encodeURIComponent(code)); }
const SESSION_TTL = 30 * 24 * 3600;

module.exports = async function(req, res){
  try{
    const url = new URL(req.url, 'https://' + (lib.requestHost(req) || 'localhost'));
    const err = url.searchParams.get('error');
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');
    const host = lib.requestHost(req);

    if(err) return fail(res, err === 'access_denied' ? 'access_denied' : 'oauth_denied');
    if(!code || !state) return fail(res, 'oauth_state');

    const st = lib.unsign(state);
    if(!st || !st.n || (st.t && Date.now() - Number(st.t) > 15 * 60 * 1000)) return fail(res, 'oauth_state');
    if(!lib.clientSecret()) return fail(res, 'server_config');

    const form = new URLSearchParams({
      client_id: lib.clientId(),
      client_secret: lib.clientSecret(),
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: lib.redirectUri()
    });
    const tr = await fetch('https://discord.com/api/v10/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form.toString()
    });
    if(!tr.ok) return fail(res, 'token_failed');
    const tj = await tr.json();
    if(!tj || !tj.access_token) return fail(res, 'token_failed');

    const ur = await fetch('https://discord.com/api/v10/users/@me', {
      headers: { Authorization: 'Bearer ' + tj.access_token }
    });
    if(!ur.ok) return fail(res, 'user_failed');
    const u = await ur.json();
    if(!u || !u.id) return fail(res, 'user_failed');

    const user = {
      id: String(u.id),
      username: u.username || '',
      global_name: u.global_name || null,
      avatar: u.avatar || null
    };
    lib.setCookie(res, lib.SESSION_COOKIE, lib.sign({ u: user, exp: Date.now() + SESSION_TTL * 1000 }), SESSION_TTL);

    /* เริ่มจากโดเมนอื่น (เช่น lrapx-community.vercel.app) → ส่งไม้ต่อแบบสั้น ๆ ไปตั้งคุกกี้ที่โดเมนนั้น */
    const o = st.o;
    if(o && lib.isAppHost(o) && o !== host){
      const handoff = lib.sign({ h: user, k: 'handoff', exp: Date.now() + 120000 });
      return lib.redirect(res, 'https://' + o + '/api/auth/session?t=' + encodeURIComponent(handoff));
    }
    return lib.redirect(res, '/');
  }catch(e){
    return fail(res, 'oauth_failed');
  }
};
