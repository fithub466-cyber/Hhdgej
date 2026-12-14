// probe: verify serverless functions work on this static project
module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ok: true, pong: true, host: req.headers.host || null, hasSecret: !!process.env.DISCORD_CLIENT_SECRET });
};
