'use strict';
/* POST /api/logout — clear session cookie */
const lib = require('./_lib');

module.exports = function(req, res){
  if(req.method !== 'POST') return lib.json(res, 405, { error: 'Method not allowed' });
  if(lib.badOrigin(req)) return lib.json(res, 403, { error: 'Origin not allowed' });
  lib.clearCookie(res, lib.SESSION_COOKIE);
  lib.json(res, 200, { ok: true, user: null });
};
