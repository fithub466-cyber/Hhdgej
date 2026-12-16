# Zinc Farm — UI Preview

ไฟล์ในโฟลเดอร์นี้คือ **เรนเดอร์อ้างอิง (HTML/CSS)** ของ UI ใน `Dkdj.lua`
เอาไว้ดูหน้าตาโดยไม่ต้องเข้า Roblox — กดแท็บ / toggle / slider / dropdown /
แถบ segmented / ไฟจราจร / `Right Ctrl` เพื่อทดสอบได้เลย

เปิดผ่าน live preview (พอร์ต 8000) หรือเปิด `index.html` ตรง ๆ ก็ได้

## ความสัมพันธ์กับสคริปต์

| ใน preview | ใน `Dkdj.lua` |
|---|---|
| `styles.css` → `:root` (สี/มุม/เงา) | ตาราง `C` ใน `LrapX_BuildUI()` |
| ไอคอน `<svg>` จาก `icons.js` (Lucide ISC) | ตาราง `LUCIDE` + `MakeIcon()` (SVG → polyline → เส้นปลายมน) |
| `app.js` → `TABS` (7 แท็บ) | รายการ `TABS` ในสคริปต์ (ชื่อตรงระบบจริง) |
| หน้า `dashboard/farm/fruit/stats/teleport/codes/settings` | `NewPage("Statistics"/"Farming"/"Fruits"/"Auto Stats"/"Teleport"/"Codes"/"Settings")` |
| `.card` `.stat` `.select` `.toggle` `.slider` `.seg` | `Card` `StatCard` `Dropdown` `Toggle` `Slider` `SegmentedRow` |
| ฟุตเตอร์ `Hidden / Zinc Farm / Right Ctrl` | `BottomBar` + `HiddenLabel` + `KeyBadge` |
| ไฟแดง / เหลือง / เขียว | `ShowConfirm` / `Collapse` / `ApplySize` |
| `.rdg` ripple ตอนกดปุ่ม | `AttachRipple()` (วงชมพูจากจุดกด)
| stagger `--d` บน `.page > *` | `StaggerIn()` (fade + pop ทีละบล็อก 45ms) |
| `lrapx_logo.png` + `.brand-logo`/`.hero-logo` | `LoadLogoImage()` (raw GitHub URL + fallback rbxassetid) |
| `.wm b` (ฟอนต์เด้ง jelly keyframes) | `FONT` + `MakeWordmark()` (สปริง Y + สเกล + หมุน ทีละตัวอักษร) |
| คลิก `.wm` → `jump` คลื่น | WordmarkHit `MouseButton1Click` → กระโดดคลื่น + ประกายไฟ |

## หมายเหตุ

- **ชื่อแท็บใช้ตามภาพตัวอย่างเป๊ะ** (แดชบอร์ด / ตู้ ATM / งานประจำ / ตกปลา /
  ปลูกผัก / หมุนงาน / ทั่วไป / ตั้งค่า) แต่ผูกกับฟีเจอร์จริงของ `Dkdj`
  (Blox Fruits) — รายละเอียดการจับคู่ดูในคำตอบในแชท
- ฟอนต์ `Prompt` (SIL OFL) ใช้เฉพาะใน preview เพราะ Roblox โหลดฟอนต์นอกไม่ได้
  สคริปต์ใช้ `Enum.Font.Gotham` + ฟอนต์ไทย fallback ของ Roblox
- ไอคอน Lucide v1.93.0 (ISC) — ดึงจากแพ็กเกจ `lucide-static` แล้วแปลงเป็น
  ข้อมูล polyline ฝังในสคริปต์ **ไม่มีการโหลด asset ID / HttpGet เพิ่มตอนรัน**

## Runtime regression test (สำคัญ)

parse ผ่าน ≠ รันผ่าน — ครั้งหนึ่งเคยปล่อยบั๊ก `attempt to index number with number`
ใน `MakeIcon()` (ข้อมูลไอคอนเป็นแถวเลขแบน แต่โค้ดอ่านแบบคู่พิกัดซ้อน) ทั้งที่
Luau parse OK ชุดทดสอบนี้รัน `LrapX_BuildUI()` จริงบน Lua VM พร้อม Roblox API จำลอง
แล้วจำลองกดปุ่ม / hover / พิมพ์ / ลาก slider / กด Right Ctrl เพื่อหา error

```bash
cd Dkdj_UI_Preview/test
npm install          # ติดตั้ง fengari (Lua VM)
npm test              # ต้องขึ้น ✅ ... UI_BUILD_OK
```

สามารถเทียบเวอร์ชันเก่าได้ด้วย `node run_ui_test.js /path/to/old.lua`
(เวอร์ชัน `78c16a4` จะ FAIL ด้วย `attempt to index a number value`)

ข้อจำกัด: จำลองเฉพาะ API/property ที่ UI ใช้ — ไม่ได้จำลองการเรนเดอร์จริงของ Roblox
