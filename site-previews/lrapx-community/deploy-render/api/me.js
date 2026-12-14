'use strict';
/* GET /api/me — current Discord session (cookie) or 401 { user: null } */
const lib = require('./_lib');

module.exports = function(req, res){
  const s = lib.sessionFromReq(req);
  if(!s || !s.u || !s.exp || Number(s.exp) < Date.now()) return lib.json(res, 401, { user: null });
  lib.json(res, 200, { user: s.u });
};
