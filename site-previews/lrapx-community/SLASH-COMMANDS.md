# Discord room command setup

This project currently has no registered Discord application command. The new `/create-room` endpoint supports a public voice room by default, or a text room using the `type` option. It requires the caller to have the configured `DISCORD_MEMBER_ROLE_ID`.

## One-time setup

1. Deploy `deploy-render` so `POST https://lrapx-community.vercel.app/api/interactions` is live.
2. In Discord Developer Portal → **General Information**, copy **Public Key** and add it to Vercel Production as `DISCORD_APP_PUBLIC_KEY` (64 hexadecimal characters). Redeploy after adding the variable.
3. In the app's **Interactions Endpoint URL**, set:
   `https://lrapx-community.vercel.app/api/interactions`
   Discord validates this endpoint with a signed PING request.
4. Grant the bot **Manage Channels** in the LrapX server. If using `DISCORD_ROOM_CATEGORY_ID`, make sure that category is in the configured guild and that the bot can create channels there.
5. Deploy using the configured Vercel build command `node register-discord-command.js && echo static` from the `deploy-render` root. The build uses the existing Vercel environment variables to create or update only `/create-room` in the configured guild; it does not overwrite other guild commands. It never prints the bot token. No separate always-on host or local command registration is needed.

After a successful build, members with the configured member role can run `/create-room`; omitting `type` creates a voice room. The command is guild-scoped and should appear shortly after deployment.
