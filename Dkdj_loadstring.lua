--[[====================================================================
    LrapX | Farm-premium (Dkdj) -- Loadstring   [Zinc Premium UI]
    วิธีใช้ : ก๊อปปี้โค้ดในไฟล์นี้ (หรือบรรทัดแบบสั้นด้านล่าง) ไปวางใน Executor
             แล้วกด Execute ตอนที่เข้าเกมแล้ว
    * ต้องเปิด "Allow HTTP Requests / HttpGet" ใน Executor ก่อน
    * สคริปต์มีระบบ Cleanup ของตัวเอง (กดไฟแดงบน UI เพื่อปิด)
      การ Execute ซ้ำจะลบ UI เก่าก่อนผ่าน getgenv().LrapX_Cleanup
    * ถ้าแก้สคริปต์แล้วโหลดได้เวอร์ชันเก่า ให้เติม ?t=<เลขสุ่ม> ต่อท้าย URL
    * แบรนด์ LrapX Store : โลโก้ตามรูป (rbxassetid + รูปต้นฉบับจาก repo ซ้อน 2 ชั้น)
          + ชื่อค่ายฟอนต์ปกติแบบเดิม · ตราสัญลักษณ์วาดเองเป็นพื้นหลังกันโหลดไม่ขึ้น
    * UI: ธีมดำ-ชมพู · 7 แท็บชื่อตรงระบบ + ไอคอน Lucide วาดเอง (ไม่โหลด asset เพิ่ม)
          stagger fade-in ตอนสลับหน้า · ripple ตอนกดปุ่ม
          Right Ctrl = ซ่อน/แสดง · ไฟแดง = ปิด · ไฟเหลือง = ย่อ · ไฟเขียว = ขยาย
    * ดูหน้าตาก่อนรันได้ที่ Dkdj_UI_Preview/index.html (live preview)
    * UI ผ่าน runtime test แล้ว: Dkdj_UI_Preview/test/ (Lua VM + Roblox mock)
====================================================================]]

-- ==== แบบบรรทัดเดียว (copy บรรทัดนี้บรรทัดเดียวไปวางก็ได้) ====
-- loadstring(game:HttpGet("https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/Dkdj.lua"))()

-- ==== แบบมี pcall + URL สำรอง (แนะนำ) ====
-- หมายเหตุ: ไม่ได้ใช้ไฟล์บน main เป็น URL สำรอง เพราะ main ไม่มีไฟล์ Dkdj.lua
local URLS = {
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/Dkdj.lua",
	-- สำรอง: URL เดิม + cache-buster (กัน CDN ส่งโค้ดเวอร์ชันเก่า)
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/Dkdj.lua?t=lrapx",
}

local chunk
for _, url in ipairs(URLS) do
	local ok, result = pcall(function()
		local src = game:HttpGet(url)
		assert(type(src) == "string" and #src > 1000, "ได้ข้อมูลว่าง หรือโหลดไม่ครบ")
		return assert(loadstring(src), "compile ไม่ผ่าน")
	end)
	if ok then
		chunk = result
		break
	end
	warn("[LrapX] โหลดไม่สำเร็จจาก " .. url .. " -> " .. tostring(result))
end

assert(chunk, "[LrapX] โหลดสคริปต์ไม่ได้ (เช็คอินเทอร์เน็ต / เปิด HTTP Requests ใน Executor)")
chunk()
