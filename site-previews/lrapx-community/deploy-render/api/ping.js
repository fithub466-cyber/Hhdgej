'use strict';
/* GET /api/ping — health probe (booleans only, no secret values) */
const lib = require('./_lib');

module.exports = function(req, res){
  lib.json(res, 200, {
    ok: true,
    service: 'lrapx-community',
    time: new Date().toISOString(),
    configured: {
      clientId: !!lib.clientId(),
      clientSecret: !!lib.clientSecret(),
      redirectUri: !!lib.redirectUri(),
      sessionSecret: !!lib.sessionSecret(),
      botToken: !!lib.env('DISCORD_BOT_TOKEN'),
      guildId: !!lib.env('DISCORD_GUILD_ID'),
      memberRoleId: !!lib.env('DISCORD_MEMBER_ROLE_ID')
    }
  });
};
