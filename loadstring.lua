--[[====================================================================
    LrapX | Block Spin Farm -- Loadstring
    วิธีใช้ : ก๊อปปี้โค้ดในไฟล์นี้ (หรือบรรทัดแบบสั้นด้านล่าง) ไปวางใน Executor
             แล้วกด Execute ตอนที่เข้าเกม Block Spin แล้ว
    * ต้องเปิด "Allow HTTP Requests / HttpGet" ใน Executor ก่อน
    * มี guard กันรันซ้ำในเซิร์ฟเวอร์เดียวแล้ว (ถ้าจะโหลดใหม่ ให้กดปิด UI เดิมก่อน)
    * ถ้าแก้สคริปต์แล้วโหลดได้เวอร์ชันเก่า ให้เติม ?t=<เลขสุ่ม> ต่อท้าย URL
    * อ่าน BAN_ANALYSIS.md ประกอบ (สาเหตุโดนแบน + ข้อจำกัดของ Safe Mode)
====================================================================]]

-- ==== แบบบรรทัดเดียว (copy บรรทัดนี้บรรทัดเดียวไปวางก็ได้) ====
-- loadstring(game:HttpGet("https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/BlockSpinFarm.lua"))()

-- ==== Safe Mode (เปิดอยู่โดยค่าเริ่มต้น) : ใส่ก่อนบรรทัด loadstring ถ้าต้องการปรับ ====
-- LrapX_SafeMode        = false   -- ปิด = กลับไปใช้พฤติกรรมเดิมทุกอย่าง (เสี่ยงกว่า)
-- LrapX_HideExecutor   = true    -- ลบ identifyexecutor (ปิดไว้เพราะเป็นรอยที่ตรวจจับได้)
-- LrapX_RespawnCooldown = 2.5     -- วินาที ขั้นต่ำระหว่างรีโมตรีเกิด
-- LrapX_HopCooldown     = 60      -- วินาที ขั้นต่ำระหว่างย้ายเซิร์ฟเวอร์
-- LrapX_GroundActivity = false  -- ปิด = กลับไปจอดรถใต้ดินตอนทำรายการ (พฤติกรรมเดิมที่โดนเตะ)
-- LrapX_GroundActivityY = 251.81 -- ความสูง "พื้นปกติ" ที่ใช้ก่อน ตกปลา/ซื้อ/ขาย/ฝาก
--                                   ถ้าเกมยังปฏิเสธ ลอง 255.186 (จุดยืน Normal ของบ่อ 1+)

-- ==== ปรับค่าระบบ Sky ของบ่อ Level 1+ ====
-- LrapX_Z1SkyPoint    = Vector3.new(200.04, 242.08, -828.53) -- พิกัดที่ดึงรถไป
-- LrapX_Z1SkyLift     = 50                                   -- เลื่อนรถขึ้นอีกกี่ studs แล้วตกปลา
-- LrapX_Z1SkyPullTime = 1.2                                   -- วินาทีที่ใช้ดึงรถ
-- LrapX_Z1SkyCast     = Vector3.new(220.248, 249.843, -785.510) -- จุดเหวี่ยงเบ็ด (ถ้าต้องย้าย)

-- ==== แบบมี pcall + URL สำรอง (แนะนำ) ====
-- หมายเหตุ: ไม่ได้ใช้ไฟล์บน main เป็น URL สำรอง เพราะ main ยังเป็นสคริปต์เวอร์ชันก่อนหน้า (ไม่มี Safe Mode)
local URLS = {
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/BlockSpinFarm.lua",
	-- สำรอง: URL เดิม + cache-buster (กัน CDN ส่งโค้ดเวอร์ชันเก่า)
	"https://raw.githubusercontent.com/fithub466-cyber/Hhdgej/arena/37d48c1f-hhdgej/BlockSpinFarm.lua?t=lrapx",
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
