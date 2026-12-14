# Discord room command setup

The `/create-room` application command creates a full, organized set of Discord categories and text/voice channels from one of four templates: game-script shop, in-game store, gaming community, or digital services. Re-running a template skips categories and channels that already exist. Only people with the Discord **Manage Channels** permission can invoke it.

## One-time setup

1. Deploy `deploy-render` so `POST https://lrapx-community.vercel.app/api/interactions` is live.
2. In Discord Developer Portal → **General Information**, copy **Public Key** and add it to Vercel Production as `DISCORD_APP_PUBLIC_KEY` (64 hexadecimal characters). Redeploy after adding the variable.
3. In the app's **Interactions Endpoint URL**, set:
   `https://lrapx-community.vercel.app/api/interactions`
   Discord validates this endpoint with a signed PING request.
4. Grant the bot **Manage Channels** in the LrapX server. The command is also restricted to people who have **Manage Channels** permission.
5. Deploy using the configured Vercel build command `node register-discord-command.js && echo static` from the `deploy-render` root. The build uses the existing Vercel environment variables to create or update only `/create-room` in the configured guild; it does not overwrite other guild commands. It never prints the bot token. No separate always-on host or local command registration is needed.

After a successful build, a server manager can run `/create-room`, choose a template, and confirm. The command is guild-scoped and should appear shortly after deployment. The bot needs **Manage Channels** permission to create the categories and channels.
