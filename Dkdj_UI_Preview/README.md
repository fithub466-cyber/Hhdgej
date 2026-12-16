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
| `app.js` → `TABS` | รายการ `TABS` ในสคริปต์ |
| หน้า `dashboard` / `atm` | `NewPage("Statistics")` / `NewPage("ATM")` |
| `.card` `.stat` `.select` `.toggle` `.slider` `.seg` | `Card` `StatCard` `Dropdown` `Toggle` `Slider` `SegmentedRow` |
| ฟุตเตอร์ `Hidden / Zinc Farm / Right Ctrl` | `BottomBar` + `HiddenLabel` + `KeyBadge` |
| ไฟแดง / เหลือง / เขียว | `ShowConfirm` / `Collapse` / `ApplySize` |

## หมายเหตุ

- **ชื่อแท็บใช้ตามภาพตัวอย่างเป๊ะ** (แดชบอร์ด / ตู้ ATM / งานประจำ / ตกปลา /
  ปลูกผัก / หมุนงาน / ทั่วไป / ตั้งค่า) แต่ผูกกับฟีเจอร์จริงของ `Dkdj`
  (Blox Fruits) — รายละเอียดการจับคู่ดูในคำตอบในแชท
- ฟอนต์ `Prompt` (SIL OFL) ใช้เฉพาะใน preview เพราะ Roblox โหลดฟอนต์นอกไม่ได้
  สคริปต์ใช้ `Enum.Font.Gotham` + ฟอนต์ไทย fallback ของ Roblox
- ไอคอน Lucide v1.93.0 (ISC) — ดึงจากแพ็กเกจ `lucide-static` แล้วแปลงเป็น
  ข้อมูล polyline ฝังในสคริปต์ **ไม่มีการโหลด asset ID / HttpGet เพิ่มตอนรัน**
