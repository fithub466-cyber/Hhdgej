--[[====================================================================
    LrapX | Block Spin Farm -- Loadstring
    วิธีใช้ : ก๊อปปี้โค้ดในไฟล์นี้ (หรือบรรทัดแบบสั้นด้านล่าง) ไปวางใน Executor
             แล้วกด Execute ตอนที่เข้าเกม Block Spin แล้ว
    * ต้องเปิด "Allow HTTP Requests / HttpGet" ใน Executor ก่อน
    * รันครั้งเดียวต่อ 1 เซิร์ฟเวอร์ (รันซ้ำจะได้ UI ซ้อนกัน)
    * ถ้าแก้สคริปต์แล้วโหลดได้เวอร์ชันเก่า ให้เติม ?t=<เลขสุ่ม> ต่อท้าย URL
====================================================================]]

-- ==== แบบบรรทัดเดียว (copy บรรทัดนี้บรรทัดเดียวไปวางก็ได้) ====
-- loadstring(game:HttpGet("https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/BlockSpinFarm.lua"))()

-- ==== แบบมี pcall + URL สำรอง (แนะนำ) ====
local URLS = {
	-- เวอร์ชันล่าสุดบน working branch (อัปเดตตามโค้ดที่แก้)
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/BlockSpinFarm.lua",
	-- สำรอง: ไฟล์ต้นฉบับบน main (ชื่อมีเว้นวรรค จึงต้องใช้ %20)
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/main/Block%20spin%20farm",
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

assert(chunk, "[LrapX] โหลดสคริปต์ไม่ได้ทุก URL (เช็คอินเทอร์เน็ต / เปิด HTTP Requests ใน Executor)")
chunk()
