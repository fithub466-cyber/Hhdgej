'use strict';
/* Register /create-room in the configured Discord guild. Run once after deployment:
 * DISCORD_CLIENT_ID=... DISCORD_GUILD_ID=... DISCORD_BOT_TOKEN=... node scripts/register-discord-command.js
 */
const appId = String(process.env.DISCORD_CLIENT_ID || '').trim();
const guildId = String(process.env.DISCORD_GUILD_ID || '').trim();
const botToken = String(process.env.DISCORD_BOT_TOKEN || '').trim();
if(!appId || !guildId || !botToken){
  console.error('Required environment variables: DISCORD_CLIENT_ID, DISCORD_GUILD_ID, DISCORD_BOT_TOKEN');
  process.exit(1);
}

const command = {
  name: 'create-room',
  description: 'สร้างชุดห้อง Discord จากแม่แบบสำเร็จรูป',
  default_member_permissions: '16',
  options: [
    {
      type: 3,
      name: 'template',
      description: 'เลือกชุดห้องที่ต้องการสร้าง',
      required: true,
      choices: [
        { name: 'ร้านขายสคริปต์เกม', value: 'script_shop' },
        { name: 'ร้านขายของในเกม', value: 'game_store' },
        { name: 'คอมมูนิตี้เกม', value: 'gaming_community' },
        { name: 'ร้านบริการดิจิทัล', value: 'digital_service' }
      ]
    }
  ]
};

const commandsUrl = 'https://discord.com/api/v10/applications/' + encodeURIComponent(appId) + '/guilds/' + encodeURIComponent(guildId) + '/commands';
const headers = { 'Authorization': 'Bot ' + botToken, 'Content-Type': 'application/json' };
(async function(){
  try{
    const listResponse = await fetch(commandsUrl, { headers: headers });
    const existingCommands = await listResponse.json().catch(function(){ return null; });
    if(!listResponse.ok || !Array.isArray(existingCommands)){
      console.error('Could not list guild commands (HTTP ' + listResponse.status + '). Check application ID, guild ID, and bot authorization.');
      process.exitCode = 1;
      return;
    }
    const existing = existingCommands.find(function(item){ return item.name === command.name; });
    const response = await fetch(commandsUrl + (existing ? '/' + encodeURIComponent(existing.id) : ''), {
      method: existing ? 'PATCH' : 'POST', headers: headers, body: JSON.stringify(command)
    });
    const body = await response.json().catch(function(){ return null; });
    if(!response.ok){
      console.error('Discord command registration failed (HTTP ' + response.status + '). Check permissions and command details.');
      if(body && body.message) console.error(body.message);
      process.exitCode = 1;
      return;
    }
    console.log('Registered /create-room in the configured guild.');
  }catch(e){
    console.error('Could not reach Discord API.');
    process.exitCode = 1;
  }
})();
