'use strict';
/* LrapX Community — shared helpers for same-origin API functions (Discord OAuth + session) */
const crypto = require('crypto');

const CLIENT_ID_FALLBACK = '1579118904762966140';
const REDIRECT_FALLBACK = 'https://lrapx-community-fithub466-7268.vercel.app/api/auth/callback';
const SESSION_COOKIE = 'lrapx_session';
const CANON_HOST = 'lrapx-community.vercel.app';
const APP_HOST_RE = /^lrapx-community(?:-fithub466-7268|-git-[a-z0-9-]+-fithub466-7268)?\.vercel\.app$/i;

function env(name){ return String(process.env[name] || '').trim(); }
function clientId(){ return env('DISCORD_CLIENT_ID') || CLIENT_ID_FALLBACK; }
function clientSecret(){ return env('DISCORD_CLIENT_SECRET'); }
function redirectUri(){ return env('DISCORD_REDIRECT_URI') || REDIRECT_FALLBACK; }
function sessionSecret(){
  return env('SESSION_SECRET') || env('DISCORD_CLIENT_SECRET') || ('lrapx-community-' + clientId());
}

function b64url(buf){
  return Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64url(str){
  let s = String(str).replace(/-/g, '+').replace(/_/g, '/');
  while(s.length % 4) s += '=';
  return Buffer.from(s, 'base64');
}
function hmac(data){
  return b64url(crypto.createHmac('sha256', sessionSecret()).update(data).digest());
}
function sign(obj){
  const payload = b64url(JSON.stringify(obj));
  return payload + '.' + hmac(payload);
}
function unsign(token){
  if(!token || typeof token !== 'string') return null;
  const i = token.lastIndexOf('.');
  if(i <= 0) return null;
  const payload = token.slice(0, i), sig = token.slice(i + 1);
  const expect = hmac(payload);
  if(sig.length !== expect.length) return null;
  try{
    if(!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
  }catch(e){ return null; }
  try{ return JSON.parse(unb64url(payload).toString('utf8')); }catch(e){ return null; }
}

function requestHost(req){
  const h = (req && req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || '';
  return String(h).split(',')[0].trim().toLowerCase();
}
function isAppHost(h){ return !!h && APP_HOST_RE.test(h); }

function parseCookies(req){
  const out = {};
  const raw = req && req.headers && req.headers.cookie;
  if(!raw) return out;
  String(raw).split(';').forEach(function(part){
    const k = part.indexOf('=');
    if(k < 0) return;
    const name = part.slice(0, k).trim();
    const val = part.slice(k + 1).trim();
    if(!name) return;
    try{ out[name] = decodeURIComponent(val); }catch(e){ out[name] = val; }
  });
  return out;
}
function sessionFromReq(req){ return unsign(parseCookies(req)[SESSION_COOKIE]); }

function appendCookie(res, c){
  const prev = res.getHeader('Set-Cookie');
  if(!prev) res.setHeader('Set-Cookie', c);
  else res.setHeader('Set-Cookie', Array.isArray(prev) ? prev.concat(c) : [prev, c]);
}
function setCookie(res, name, value, maxAge){
  appendCookie(res, name + '=' + encodeURIComponent(value) + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + maxAge);
}
function clearCookie(res, name){
  appendCookie(res, name + '=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
}

function badOrigin(req){
  const o = req && req.headers && req.headers.origin;
  if(!o) return false;
  try{
    const oh = new URL(o).hostname.toLowerCase();
    if(APP_HOST_RE.test(oh)) return false;
    if(/^lrapx-community-site(-[a-z0-9-]+)?\.vercel\.app$/i.test(oh)) return false;
    return true;
  }catch(e){ return true; }
}

function json(res, status, obj){
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}
function redirect(res, location){
  res.statusCode = 302;
  res.setHeader('Location', location);
  res.setHeader('Cache-Control', 'no-store');
  res.end();
}

module.exports = {
  CANON_HOST, env, clientId, clientSecret, redirectUri, sessionSecret,
  sign, unsign, sessionFromReq, setCookie, clearCookie, json, redirect,
  requestHost, isAppHost, badOrigin, SESSION_COOKIE
};
