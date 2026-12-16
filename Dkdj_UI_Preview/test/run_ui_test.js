/* run_ui_test.js
 * รัน LrapX_BuildUI() จาก Dkdj.lua บน Lua VM (fengari) พร้อม Roblox API จำลอง
 * ตรวจ runtime error จริง ไม่ใช่แค่ parse
 *
 *   cd /tmp/uipreview && node /home/user/Hhdgej/Dkdj_UI_Preview/test/run_ui_test.js
 */
const fs = require('fs');
const path = require('path');
let fengari;
for (const candidate of ['fengari', path.join(__dirname, 'node_modules/fengari'), '/tmp/uipreview/node_modules/fengari']) {
    try { fengari = require(candidate); break; } catch (e) { /* ลองตัวต่อไป */ }
}
if (!fengari) throw new Error('ต้องติดตั้ง fengari: npm install fengari');
const { lua, lauxlib, lualib, to_luastring } = fengari;

const ROOT = '/home/user/Hhdgej';
const SRC_FILE = process.argv[2] || path.join(ROOT, 'Dkdj.lua');
const src = fs.readFileSync(SRC_FILE, 'utf8');
const mock = fs.readFileSync(path.join(__dirname, 'mock_env.lua'), 'utf8');

// ---- ตัดเฉพาะฟังก์ชัน UI (โลจิกฟาร์มไม่เกี่ยวกับ UI) ----
const start = src.indexOf('local function LrapX_BuildUI()');
const endMark = 'end -- ปิด LrapX_BuildUI';
const stop = src.indexOf(endMark);
if (start < 0 || stop < 0) throw new Error('ไม่พบขอบเขต LrapX_BuildUI');
let ui = src.slice(start, stop + endMark.length);

// ---- แปลง Luau compound assignment -> Lua 5.3 ----
let converted = 0;
ui = ui.split('\n').map(line => {
    if (line.trim().startsWith('--')) return line;
    return line.replace(/([A-Za-z_][\w]*(?:\.[A-Za-z_][\w]*|\[[^\]]+\])*)\s*(\+=|-=|\*=|\/=|%=|\.\.=)\s*([^\n]*)/g,
        (m, lhs, op, rhs) => {
            converted++;
            return `${lhs} = ${lhs} ${op[0] === '.' ? '..' : op.slice(0, -1)} ${rhs}`;
        });
}).join('\n');
if (/\bcontinue\b/.test(ui)) throw new Error('UI มี continue (ยังแปลงไม่ได้)');

// ---- โค้ดทดสอบ ----
const harness = `
${mock}
${ui}
local ok, err = pcall(LrapX_BuildUI)
if not ok then error("BUILD FAILED: " .. tostring(err), 0) end
local built = #ALL
-- จำลองผู้ใช้กดปุ่ม / hover / พิมพ์ / ลาก slider / กด Right Ctrl
print("STAGE built")
fireEvent("MouseEnter")
print("STAGE mouseenter")
fireEvent("MouseLeave")
print("STAGE mouseleave")
fireEvent("MouseButton1Click")
print("STAGE click")
fireEvent("FocusLost", false)
print("STAGE focuslost")
firePCS("Text")
print("STAGE pcs")
fireEvent("InputBegan", { UserInputType = Enum.UserInputType.MouseButton1,
                          Position = V3(50, 10, 0), KeyCode = Enum.KeyCode.Escape })
fireEvent("InputChanged", { UserInputType = Enum.UserInputType.MouseMovement,
                            Position = V3(80, 10, 0) })
fireEvent("InputEnded", { UserInputType = Enum.UserInputType.MouseButton1,
                          Position = V3(80, 10, 0) })
fireEvent("Heartbeat", 0.016)
fireEvent("Heartbeat", 0.016)
fireEvent("Heartbeat", 0.016)
print("STAGE heartbeat (spring anim) done")
FlushDelayed()
FlushDelayed()
print(string.format("UI_BUILD_OK objects=%d events_fired=yes stagger_delayed_ran=yes compound_converted=${converted}", built))
`;

const L = lauxlib.luaL_newstate();
lualib.luaL_openlibs(L);
const buf = to_luastring(harness);
const loadStatus = lauxlib.luaL_loadbuffer(L, buf, null, to_luastring('@Dkdj_UI_runtime_test.lua'));
if (loadStatus !== lua.LUA_OK) {
    console.error('❌ LOAD ERROR:', lua.lua_tojsstring(L, -1));
    process.exit(1);
}
const runStatus = lua.lua_pcall(L, 0, 0, 0);
if (runStatus !== lua.LUA_OK) {
    console.error('❌ RUNTIME ERROR:', lua.lua_tojsstring(L, -1));
    process.exit(1);
}
console.log(`✅ ${path.basename(SRC_FILE)} : LrapX_BuildUI() รันผ่านบน Lua VM (ไม่มี runtime error)`);
