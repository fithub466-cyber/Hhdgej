# Discord room command setup

This project currently has no registered Discord application command. The new `/create-room` endpoint supports a public voice room by default, or a text room using the `type` option. It requires the caller to have the configured `DISCORD_MEMBER_ROLE_ID`.

## One-time setup

1. Deploy `deploy-render` so `POST https://lrapx-community.vercel.app/api/interactions` is live.
2. In Discord Developer Portal → **General Information**, copy **Public Key** and add it to Vercel Production as `DISCORD_APP_PUBLIC_KEY` (64 hexadecimal characters). Redeploy after adding the variable.
3. In the app's **Interactions Endpoint URL**, set:
   `https://lrapx-community.vercel.app/api/interactions`
   Discord validates this endpoint with a signed PING request.
4. Grant the bot **Manage Channels** in the LrapX server. If using `DISCORD_ROOM_CATEGORY_ID`, make sure that category is in the configured guild and that the bot can create channels there.
5. Register the command once from a trusted local terminal with Node.js 18+ and the existing app credentials available as environment variables:

   ```sh
   DISCORD_CLIENT_ID='application-id' \
   DISCORD_GUILD_ID='guild-id' \
   DISCORD_BOT_TOKEN='bot-token' \
   node scripts/register-discord-command.js
   ```

   Do not commit a `.env` file or paste the bot token into chat. The script only creates or updates `/create-room`; it does not overwrite other guild commands.

After registration, members with the configured member role can run `/create-room`; omitting `type` creates a voice room. The command is guild-scoped and should appear shortly after successful registration.
