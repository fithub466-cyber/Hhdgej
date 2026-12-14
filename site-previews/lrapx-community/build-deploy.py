# -*- coding: utf-8 -*-
"""Build a deployable copy of the LrapX Community site (render-ready) from
site-previews/lrapx-community/index.html + chosen fonts/logo.

Output dir: /home/user/Hhdgej/site-previews/lrapx-community/deploy-render/
  index.html, assets/*.woff2, assets/logo-lrapx.png
Transformations:
  - links pinned to real API (apiBase = https://lrapx-community.vercel.app) in BOTH modes
  - OAuth link = absolute https://lrapx-community.vercel.app/api/auth/discord, target=_blank
  - session check runs always
  - success/error paths always use the real API (demo mode hides)
  - "preview" labels removed, phone frame none, footer real
  - asset paths -> assets/...
"""
import io, os, re, shutil, sys

SRC = '/home/user/Hhdgej/site-previews/lrapx-community/index.html'
ASSETS = '/home/user/Hhdgej/site-previews/assets'
OUT = '/home/user/Hhdgej/site-previews/lrapx-community/deploy-render'
FONTS = [
    'bungee-latin-400-normal.woff2',
    'chakra-petch-latin-500-normal.woff2', 'chakra-petch-latin-600-normal.woff2', 'chakra-petch-latin-700-normal.woff2',
    'chakra-petch-thai-500-normal.woff2', 'chakra-petch-thai-600-normal.woff2', 'chakra-petch-thai-700-normal.woff2',
    'oxanium-latin-600-normal.woff2', 'oxanium-latin-700-normal.woff2', 'oxanium-latin-800-normal.woff2',
]

s = io.open(SRC, encoding='utf-8').read()

def rep(old, new, label, count=1):
    global s
    n = s.count(old)
    if n != count:
        print('FAIL', label, 'count=', n); sys.exit(1)
    s = s.replace(old, new); print('ok', label)

# ---------- head / title / meta ----------
rep('<title>LrapX Community — ตัวอย่างเว็บ (Preview)</title>',
    '''<title>LrapX Community — สมัครสมาชิก Discord</title>
<meta name="description" content="สมัครสมาชิก LrapX Community — เข้าสู่ระบบด้วย Discord กรอกข้อมูลตัวละคร (IC) รับยศสมาชิกอัตโนมัติ">
<meta property="og:title" content="LrapX Community — สมัครสมาชิก Discord">
<meta property="og:description" content="พื้นที่รวมตัวของสมาชิก LrapX เข้าร่วมชุมชนและรับยศสมาชิกผ่าน Discord ได้ง่าย ๆ">
<meta property="og:type" content="website">
<meta property="og:image" content="https://lrapx-community.vercel.app/assets/logo-lrapx.png">
<link rel="icon" type="image/png" href="assets/logo-lrapx.png">''', 'meta')

# ---------- asset paths ----------
s = s.replace("url('../assets/", "url('assets/")
s = s.replace('src="../assets/', 'src="assets/')

# ---------- fonts: Kanit fallback not shipped → drop its @font-face blocks ----------
lines = s.split('\n')
lines = [l for l in lines if not (l.strip().startswith('@font-face') and "font-family:'Kanit'" in l)]
s = '\n'.join(lines)
print('ok kanit-faces-removed')
rep("font-family:'Chakra Petch','Kanit',system-ui,-apple-system,'Noto Sans Thai',sans-serif;",
    "font-family:'Chakra Petch',system-ui,-apple-system,'Noto Sans Thai',sans-serif;", 'body-font')

# ---------- preview-only chrome removed ----------
rep('''<div class="preview-flag">Preview · ตัวอย่างหน้าเว็บ</div>

''', '', 'flag-removed')
rep('''    <span>© 2026 LrapX Community — ตัวอย่างหน้าเว็บ (Preview)</span>
    <span>เว็บจริง: <a href="https://lrapx-community.vercel.app" target="_blank" rel="noopener">lrapx-community.vercel.app</a></span>''',
    '''    <span>© 2026 LrapX Community</span>
    <span><a href="https://lrapx-community.vercel.app" target="_blank" rel="noopener">lrapx-community.vercel.app</a></span>''', 'footer')

# ---------- JS: always talk to the real API ----------
rep('''  var API_LIVE = 'https://lrapx-community.vercel.app';
  var LIVE_HOST_RE = /(^|\\.)lrapx-community(-fithub466-7268)?\\.vercel\\.app$/i;
  var isLive = LIVE_HOST_RE.test(location.hostname);
  var apiBase = isLive ? '' : API_LIVE;''',
    '''  var API_LIVE = 'https://lrapx-community.vercel.app';
  var LIVE_HOST_RE = /(^|\\.)lrapx-community(-fithub466-7268)?\\.vercel\\.app$/i;
  var isLive = LIVE_HOST_RE.test(location.hostname);
  var apiBase = isLive ? '' : API_LIVE;
  var API_REAL = true;   /* หน้านี้เชื่อมระบบจริงเสมอ */''', 'api-flag')

# OAuth link: always absolute + new tab from any origin
rep('''  if(isLive){
    if(authBtn){
      authBtn.setAttribute('href', '/api/auth/discord');
      authBtn.removeAttribute('target');
    }
    if(demoAuth) demoAuth.style.display = 'none';
  }''',
    '''  if(authBtn){
    authBtn.setAttribute('href', apiBase + '/api/auth/discord');
    if(!isLive) authBtn.setAttribute('target', '_blank');
  }
  if(demoAuth) demoAuth.style.display = 'none';
  if(gateErr) gateErr.textContent = '';''', 'oauth-link')

# hint copy
rep('''  var gHint = document.querySelector('.gate-hint span');
  if(gHint && !isLive){
    gHint.textContent = 'ปุ่มด้านบนคือระบบ Discord จริงของ lrapx-community — ยืนยันแล้วจะกลับเข้าสู่หน้าเว็บจริง หรือกดปุ่มด้านล่างเพื่อทดลองต่อในโหมดตัวอย่าง';
  }''',
    '''  var gHint = document.querySelector('.gate-hint span');
  if(gHint){
    gHint.textContent = 'ระบบจะพาไปยืนยันตัวตนที่ Discord แล้วกลับมาที่หน้านี้โดยอัตโนมัติ — ใช้ข้อมูลเพียงชื่อผู้ใช้และรูปโปรไฟล์';
  }''', 'hint-copy')

# session check always
rep("  if(oauthError) go(2, true);\n  if(isLive) checkSession();",
    "  if(oauthError) go(2, true);\n  checkSession();", 'session-always')

# OAuth error notice: same text both modes (it already is) - but only show when it's our error
rep("""  var oauthError = /[?&]error=([^&#]+)/.exec(location.search);
  if(oauthError && gateErr){
    gateErr.textContent = 'เข้าสู่ระบบ Discord ไม่สำเร็จ (รหัส: ' + decodeURIComponent(oauthError[1]) + ') — กรุณาลองใหม่อีกครั้ง';
    gateErr.classList.add('on');
  }""",
    """  var oauthError = /[?&]error=([^&#]+)/.exec(location.search);
  if(oauthError && gateErr){
    var errCode = decodeURIComponent(oauthError[1]);
    var errText = errCode === 'oauth_state'
      ? 'เซสชันการเข้าสู่ระบบหมดอายุหรือถูกยกเลิก — กรุณากด "เข้าสู่ระบบด้วย Discord" อีกครั้ง'
      : (errCode === 'access_denied' ? 'คุณยกเลิกการอนุญาตในหน้า Discord — กดปุ่มเพื่อลองใหม่อีกครั้ง'
        : 'เข้าสู่ระบบ Discord ไม่สำเร็จ (รหัส: ' + errCode + ') — กรุณาลองใหม่อีกครั้ง');
    gateErr.textContent = errText;
    gateErr.classList.add('on');
  }""", 'oauth-error-text')

# register: always real path + use apiBase (works from any origin)
rep('''    if(isLive && window.fetch){''', '''    if(window.fetch){''', 'register-always')
rep("fetch('/api/register', {", "fetch(apiBase + '/api/register', {", 'register-url')

# demoAuth stays hidden but keep code harmless: demo connect never called
rep('''  if(demoAuth) demoAuth.addEventListener('click', function(){
    if(discordConnected){ go(3); return; }
    demoAuth.disabled = true;
    demoAuth.textContent = 'กำลังเชื่อมต่อ (โหมดตัวอย่าง)…';
    setTimeout(function(){
      demoAuth.disabled = false;
      demoAuth.textContent = DEMO_LABEL;
      connectDiscord({ name: '@lrapx_member' }, true);
      go(3);
    }, 700);
  });''',
    '''  /* ปุ่มโหมดตัวอย่างถูกปิดในเวอร์ชันใช้งานจริง */''', 'demo-removed')

# success text: live wording always
rep('''      if(live){
        st.textContent = '✓ สำเร็จ — ได้รับยศแล้ว';
        sm.textContent = 'บอทได้มอบยศ LrapX Member ให้คุณเรียบร้อยแล้ว!';
      } else {
        st.textContent = '✓ ส่งใบสมัครแล้ว (ตัวอย่าง)';
        sm.textContent = 'โหมดตัวอย่าง — เว็บจริงบอทจะมอบยศ LrapX Member ให้อัตโนมัติ';
      }''',
    '''      st.textContent = '✓ สำเร็จ — ได้รับยศแล้ว';
      sm.textContent = 'บอทได้มอบยศ LrapX Member ให้คุณเรียบร้อยแล้ว!';''', 'success-text')

# loading state for session check: show spinner in the gate button while /api/me is in flight?
# (keep simple) — but make sure a failed /api/me leaves gate usable. (already catch)

# ---------- write ----------
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(os.path.join(OUT, 'assets'))
io.open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(s)
for f in FONTS + ['logo-lrapx.png']:
    shutil.copy2(os.path.join(ASSETS, f), os.path.join(OUT, 'assets', f))
shutil.copy2(os.path.join(os.path.dirname(SRC), 'lrapx-card-emblem.png'), OUT)
print('written deploy-render:', sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(OUT) for f in fs), 'bytes')
