-- ===== Console =====
-- false = ไม่ปริ้นข้อความใด ๆ ของสคริปต์ลง Console (ไม่มี warn/print) ; true = เปิดกลับมาเพื่อดูตอนแก้ปัญหา
LrapX_Debug = false
LrapX_warn = function(...) if LrapX_Debug == true then warn(...) end end
LrapX_print = function(...) if LrapX_Debug == true then print(...) end end
-- ===== [Safe Mode] ค่าที่ตั้งก่อนรันสคริปต์ได้ =====
-- LrapX_SafeMode = false เพื่อกลับไปใช้พฤติกรรมเดิมทุกอย่าง
LrapX_SafeMode = (LrapX_SafeMode ~= false)
LrapX_HideExecutor = LrapX_HideExecutor == true -- ปิดไว้: การลบ identifyexecutor เองเป็นรอยที่ตรวจจับได้
LrapX_RespawnCooldown = LrapX_RespawnCooldown or 2.5
LrapX_HopCooldown = LrapX_HopCooldown or 60
-- ===== [Ground Activity] เดินทางใต้ดินได้ แต่ "ทำกิจกรรม" ต้องอยู่บนพื้นปกติ =====
-- ข้อมูลจากผู้ใช้: เกมลงโทษเฉพาะตอน ตกปลา/ซื้อ/ขาย/ฝาก ใต้ดิน ; การขับรถใต้ดินอย่างเดียวไม่เป็นไร
-- 251.81 = ความสูงพื้นที่สคริปต์ใช้กับร้านค้าทุกจุดอยู่แล้ว (เหยื่อ/ชิป/อุปกรณ์/กระถาง)
-- เดิมสคริปต์ตั้งใจจอดรถที่ 252 - n8 = 244 (ใต้ดิน ~8 studs) ตอนทำรายการ -> เกมปฏิเสธ
LrapX_GroundActivity = (LrapX_GroundActivity ~= false)
LrapX_GroundActivityY = LrapX_GroundActivityY or 251.81
function LrapX_ActivityY()
	return LrapX_GroundActivity and (LrapX_GroundActivityY or 251.81) or 244
end
-- [FIX] เดิมอ่านค่า getgenv().FishFarmLoaded แต่ไม่เคยเช็ก -> รันสคริปต์ซ้ำได้ 2 instance
-- ทำให้ remote/การเดินทาง/การเหวี่ยงเบ็ดซ้อนกันเป็น 2 เท่าทุกเฟรม
-- ใช้ game.JobId ด้วย เพราะ getgenv() อยู่ข้ามการย้ายเซิร์ฟเวอร์: ถ้าเช็กแค่ flag จะโหลดไม่ขึ้นเลยหลังเข้าเกมใหม่
local fishFarmLoadedJob = getgenv().FishFarmLoadedJobId
if fishFarmLoadedJob == game.JobId then
	warn("[LrapX] สคริปต์กำลังทำงานอยู่ในเซิร์ฟเวอร์นี้แล้ว ข้ามการโหลดซ้ำ (กดปุ่มปิด UI เดิมก่อนถ้าจะโหลดใหม่)")
	return
end
getgenv().FishFarmLoadedJobId = game.JobId
getgenv().FishFarmLoaded = true
do
	local str = ""
	local n = 0
	local n2 = 3
	Notify = function(arg, arg2)
		local str2 = tostring(arg) .. "|" .. tostring(arg2 or "")
		local now = tick()
		if str2 == str and now - n < n2 then
			return
		end
		str = str2
		n = now
	end
end
-- [Safe Mode] แตะ getgenv()/getfenv().identifyexecutor เฉพาะตอนขอชัดเจน
if LrapX_HideExecutor then
	if getgenv then
		getgenv().identifyexecutor = nil
	end
	if getfenv then
		getfenv().identifyexecutor = nil
	end
end
task.spawn(function()
	local Players = game:GetService("Players")
	local CoreGui = game:GetService("CoreGui")
	local localPlayer = Players.LocalPlayer
	local function fn(arg)
		if not arg or arg.Parent == nil then
			return false
		end
		if arg:IsA("GuiObject") and not arg.Visible then
			return false
		end
		local parent = arg.Parent
		while parent and parent ~= game do
			if parent:IsA("GuiObject") and not parent.Visible then
				return false
			end
			if parent:IsA("ScreenGui") and parent.Enabled == false then
				return false
			end
			parent = parent.Parent
		end
		return true
	end
	local function fn2(arg)
		if not arg or not arg.Parent or not fn(arg) then
			return
		end
		pcall(function()
			if firesignal then
				firesignal(arg.MouseButton1Click)
				firesignal(arg.Activated)
			end
			if getconnections then
				for _, v in ipairs(getconnections(arg.MouseButton1Click)) do
					v:Fire()
				end
				for _, v in ipairs(getconnections(arg.Activated)) do
					v:Fire()
				end
			end
		end)
	end
	local now = tick()
	while tick() - now < 30 do
		pcall(function()
			local v = CoreGui
			for _, v2 in ipairs({ localPlayer:FindFirstChild("PlayerGui"), v }) do
				if v2 then
					for _, descendant in ipairs(v2:GetDescendants()) do
						if (descendant:IsA("TextButton") or descendant:IsA("ImageButton")) and fn(descendant) then
							local v3 = string.upper(descendant.Name)
							if v3 == "PLAYBUTTON" or v3 == "AVATARMENUSKIPBUTTON" then
								fn2(descendant)
							end
						end
					end
				end
			end
		end)
		task.wait(1)
	end
end)
pcall(function()
	require(game:GetService("ReplicatedStorage").Modules.Game.UI.TransitionUI).transition = function()
	end
end)
pcall(function()
	local CharacterCreator = require(game:GetService("ReplicatedStorage").Modules.Game.CharacterCreator.CharacterCreator)
	if CharacterCreator.start then
		CharacterCreator.start = function()
			while true do
				task.wait(1)
			end
		end
	end
end)
local ReplicatedStorage
ReplicatedStorage = game:GetService("ReplicatedStorage")
local HttpService, PathfindingService, RunService, TeleportService, UserInputService, localPlayer
local Players = game:GetService("Players")
HttpService = game:GetService("HttpService")
PathfindingService = game:GetService("PathfindingService")
RunService = game:GetService("RunService")
TeleportService = game:GetService("TeleportService")
game:GetService("VirtualInputManager")
UserInputService = game:GetService("UserInputService")
localPlayer = Players.LocalPlayer
local character
character = localPlayer.Character
if not character then
	local now = tick()
	while not localPlayer.Character and tick() - now < 8 do
		task.wait(0.1)
	end
	character = localPlayer.Character
end
local humanoid
humanoid = character and character:FindFirstChild("Humanoid")
local humanoidRootPart
humanoidRootPart = character and character:FindFirstChild("HumanoidRootPart")
if character then
	humanoid = humanoid or character:WaitForChild("Humanoid", 8)
	humanoidRootPart = humanoidRootPart or character:WaitForChild("HumanoidRootPart", 8)
end
local playerGui
playerGui = localPlayer:WaitForChild("PlayerGui")
local backpack, userId, Net, Data, XPFormula, ItemUtils, Recovery, tbl, tbl2, tbl3
local fn, tbl4, fn2, n, flag
do
	local VirtualUser = game:GetService("VirtualUser")
	backpack = localPlayer:WaitForChild("Backpack")
	userId = localPlayer.UserId
	localPlayer.CharacterAdded:Connect(function(character2)
		character = character2
		humanoid = character2:WaitForChild("Humanoid", 10)
		humanoidRootPart = character2:WaitForChild("HumanoidRootPart", 10)
		backpack = localPlayer:WaitForChild("Backpack")
	end)
	Net = require(ReplicatedStorage.Modules.Core.Net)
	Data = require(ReplicatedStorage.Modules.Core.Data)
	XPFormula = nil
	pcall(function()
		XPFormula = require(ReplicatedStorage.Modules.Game.Skills.XPFormula)
	end)
	ItemUtils = nil
	pcall(function()
		ItemUtils = require(ReplicatedStorage.Modules.Game.Inventory.ItemUtils)
	end)
	Recovery = nil
	pcall(function()
		Recovery = require(ReplicatedStorage.Modules.Game.Inventory.Recovery)
	end)
	tbl = {
		"Bass",
		"Perch",
		"Salmon",
		"Northern Pike",
		"Dolphinfish",
		"Coelacanth",
		"Tuna",
		"Sailfish",
		"Marlin",
	}
	tbl2 = {}
	for _, v in ipairs(tbl) do
		tbl2[v] = true
	end
	tbl3 = { totalFish = 0, fishCaught = {} }
	fn = nil
	tbl4 = {
		StopWalking = false,
		Running = false,
		Respawn = false,
		AutoBuyEnabled = false,
		RodSelect = "Smart Select",
		BaitSelect = "Smart Select",
		BaitAmount = 10,
		WalkSpeed = 20,
		ZoneSelect = "Level 70 +",
		ZoneChoice = "Level 70 +", -- ตัวเลือกในเมนู (อาจเป็น Smart Select) ส่วน ZoneSelect คือบ่อจริงที่ใช้ฟาร์ม
		FarmMode = "Normal",
		AutoFarmActive = false,
		FarmingEnabled = false,
		FarmSeed = "SunflowerSeeds",
		FarmSoil = "RegularSoil",
		FarmAutoUpgrade = false,
		UseVehicle = true,
		VehicleType = "Bike",
		VehicleSelect = "Smart Select",
		VehicleSpeed = 55,
		AutoRepairVehicle = false,
		SellAfterFishCount = 0,
		SellMode = "ขายเมื่อกระเป๋าเต็ม",
		SellTargetCaught = false,
		FishCountSinceLastSell = 0,
		SellFishSelected = {},
		AutoDepositAfterSell = false,
		AutoDepositThreshold = 20000,
		StockerAutoDeposit = false,
		StockerDepositMin = 1000,
		SwiperChip = "Smart Select",
		SwiperAmount = 10,
		SwiperMode = "Semi Underground",
		VehicleFront = "Auto",
		HopNoFishEnabled = false,
		HopNoFishMinutes = 30,
		HopWatchFish = {},
	}
	lastWatchedCatchTime = tick()
	local str = ""
	local n2 = 0
	local n3 = 1.5
	fn2 = function(caught)
		if not caught or caught == "" then
			return
		end
		local now = tick()
		if caught == str and now - n2 < n3 then
			return
		end
		str = caught
		n2 = now
		tbl3.totalFish = tbl3.totalFish + 1
		tbl3.fishCaught[caught] = (tbl3.fishCaught[caught] or 0) + 1
		tbl4.FishCountSinceLastSell = (tonumber(tbl4.FishCountSinceLastSell) or 0) + 1
		if tbl4.SellMode == "ปลาที่เลือก" and tbl4.SellFishSelected and tbl4.SellFishSelected[caught] == true then
			tbl4.SellTargetCaught = true
		end
		getgenv().NEE_LastCaughtFish = caught
		getgenv().NEE_LastCaughtTime = tick()
		pcall(function()
			Notify("LrapX Hub | สถิติ", "จับได้: " .. caught)
		end)
		if fn then
			fn()
		end
	end
	n = 0
	flag = false
	EnableAntiKick = function(arg)
		flag = arg and true or false
		if not getgenv()._NEE_AntiKickHooked then
			getgenv()._NEE_AntiKickHooked = true
			pcall(function()
				localPlayer.Idled:Connect(function()
					if not flag then
						return
					end
					pcall(function()
						VirtualUser:CaptureFocus()
						VirtualUser:ClickButton2(Vector2.new())
					end)
				end)
			end)
		end
	end
end
EnableAntiKick(false)
-- ===== [Safe Mode] กันสแปมรีโมตรีเกิด / ย้ายเซิร์ฟเวอร์ =====
LrapX_LastRespawnAt, LrapX_LastHopAt = 0, 0
function LrapX_RespawnAllowed()
	if not LrapX_SafeMode then return true end
	if tick() - (LrapX_LastRespawnAt or 0) < (LrapX_RespawnCooldown or 2.5) then return false end
	LrapX_LastRespawnAt = tick()
	return true
end
function LrapX_RequestRespawn()
	if not LrapX_RespawnAllowed() then return false end
	pcall(function() Net.send("request_respawn") end)
	pcall(function() Net.send("death_screen_request_respawn") end)
	return true
end
function LrapX_HopAllowed()
	if not LrapX_SafeMode then return true end
	if tick() - (LrapX_LastHopAt or 0) < (LrapX_HopCooldown or 60) then return false end
	LrapX_LastHopAt = tick()
	return true
end
local flag2
flag2 = false
local n2
n2 = 30
local now
now = tick()
local now2
now2 = tick()
local vector
vector = Vector3.zero
local n3
n3 = 600
local flag3
flag3 = false
local n4
n4 = 0
local n5
n5 = 20
local flag4
flag4 = false
local n6
n6 = 0
ForceNextCast = false
lastThrowTick = tick()
local n7
LrapX_TravelRaise = LrapX_TravelRaise or 2 -- ยกระดับเดินทางใต้ดินเพิ่มกี่ studs (ปรับได้ที่ต้นสคริปต์ เช่น LrapX_TravelRaise = 3)
n7 = 227.038 + LrapX_TravelRaise -- ระดับเดินทางใต้ดิน (เดิม 221.638 เพิ่มขึ้น 5.4 studs = 227.038 ; ตอนนี้ +LrapX_TravelRaise)
local n8
n8 = 8
local fn3
fn3 = function()
	return tbl4.VehicleType == "Bike" and 200 or 500
end
local fn4
fn4 = function()
	now2 = tick()
	local character2 = game.Players.LocalPlayer.Character
	if character2 and character2:FindFirstChild("HumanoidRootPart") then
		vector = character2.HumanoidRootPart.Position
	end
end
-- ===== LrapX i18n: ภาษาเริ่มต้น English (สลับเป็นไทยได้ในแท็บ UI Settings) =====
LrapX_Lang = "EN"
LrapX_Tr = {
	[" กำลังไปทำงานจัดเรียงของ"] = " going to the stocking job",
	[" ชนิด"] = " types",
	[" ชนิด  ▼"] = " types  ▼",
	["LrapX Hub | สถิติ"] = "LrapX Hub | Stats",
	["เลือกโหมดฟาร์ม"] = "Select farm mode",
	["การควบคุมและขาย"] = "Control & Selling",
	["การตั้งค่า"] = "Settings",
	["การเงิน / ฝากเงิน"] = "Finance / Deposit",
	["กำลังทำงานจัดเรียงของอยู่แล้ว"] = "Stocking job is already running",
	["กำลังเข้าเซิร์ฟเวอร์เดิม..."] = "Rejoining current server...",
	["ขนาดปุ่มเปิดเมนู %"] = "Open Button Size %",
	["ขนาดปุ่มเปิดเมนู %:"] = "Open Button Size %:",
	["ขนาดเมนู %"] = "Menu Size %",
	["ขนาดเมนู %:"] = "Menu Size %:",
	["ขายปลาอัตโนมัติ"] = "Auto Sell Fish",
	["ขายเมื่อกระเป๋าเต็ม"] = "Sell when bag is full",
	["ขายเมื่อครบจำนวน"] = "Sell when count reached",
	["ข้อมูลสคริปต์"] = "Discord LrapX",
	["ข้ามปลา"] = "Skip Fish",
	["ข้ามปลาอัตโนมัติ"] = "Auto Skip Fish",
	["ข้ามมินิเกม"] = "Skip Minigame",
	["ควบคุมด่วน"] = "Quick Controls",
	["ความเร็วยานพาหนะ"] = "Vehicle Speed",
	["คัดลอกลิงก์ Discord แล้ว"] = "Discord link copied",
	["คัดลอกลิงก์ดิสคอร์ด"] = "Copy Discord Link",
	["คันเบ็ดขั้นสูง"] = "Advanced Fishing Rod",
	["คันเบ็ดขั้นสูงสุด"] = "Ultimate Fishing Rod",
	["คันเบ็ดทั่วไป"] = "Regular Fishing Rod",
	["คันเบ็ดมืออาชีพ"] = "Pro Fishing Rod",
	["คืนค่าขนาดเริ่มต้น"] = "Reset UI Size",
	["งานจัดเรียงของที่ปั๊มน้ำมัน"] = "Gas Station Stocking Job",
	["งานจัดเรียงของหยุดหรือหมดเวลา"] = "Stocking job stopped or timed out",
	["จับได้: "] = "Caught: ",
	["จำนวนปลาก่อนขาย"] = "Fish Count Before Selling",
	["จำนวนปลาที่จับได้ทั้งหมด"] = "Total Fish Caught",
	["จำนวนเหยื่อ"] = "Bait Amount",
	["จำนวนเหยื่อสูงสุด"] = "Maximum Bait Amount",
	["ชนิด  ▼"] = " types  ▼",
	["ช่วงเวลา (นาที)"] = "Interval (minutes)",
	["ซื้อคันเบ็ด"] = "Buy Fishing Rod",
	["ซื้อรถไม่สำเร็จ — โปรดตรวจสอบเงิน"] = "Vehicle purchase failed — please check your money",
	["ซื้อเหยื่อ"] = "Buy Bait",
	["ซ่อมยานพาหนะอัตโนมัติ"] = "Auto Repair Vehicle",
	["ซ่อมรถ"] = "Repair Vehicle",
	["ซ่อมรถอัตโนมัติ"] = "Auto Repair Vehicle",
	["ดิสคอร์ด"] = "Discord",
	["ตกปลาอัตโนมัติ"] = "Auto Fishing",
	["ตั้งค่า UI"] = "UI Settings",
	["ตั้งค่าภาษา / LANGUAGE"] = "LANGUAGE SETTINGS",
	["ตั้งค่ายานพาหนะ"] = "Vehicle settings",
	["ตั้งค่าอุปกรณ์"] = "Equipment Settings",
	["ทำงานจากแท็บทำงานเสริม"] = "Running from the Side Job tab",
	["ทำงานเสริม"] = "Side Job",
	["ทำงานเสร็จ เงินถึงเป้าหมายแล้ว กำลังกลับไปทำงานฟาร์ม"] = "Job complete, money goal reached, returning to farming",
	["บันทึกการตั้งค่า"] = "Save Settings",
	["บันทึกการตั้งค่าแล้ว"] = "Settings saved",
	["ประเภทคันเบ็ด"] = "Rod Type",
	["ประเภทคันเบ็ด:"] = "Rod Type:",
	["ประเภทยานพาหนะ"] = "Vehicle Type",
	["ประเภทเหยื่อ"] = "Bait Type",
	["ปรับ UI"] = "UI Settings",
	["ปลากระโทงใบ (Sailfish)"] = "Sailfish",
	["ปลากะพง (Bass)"] = "Bass",
	["ปลาซีลาแคนท์ (Coelacanth)"] = "Coelacanth",
	["ปลาที่เลือก"] = "Selected fish",
	["ปลาทูน่า (Tuna)"] = "Tuna",
	["ปลานอร์เทิร์นไพค์ (Northern Pike)"] = "Northern Pike",
	["ปลามาร์ลิน (Marlin)"] = "Marlin",
	["ปลาเพิร์ช (Perch)"] = "Perch",
	["ปลาแซลมอน (Salmon)"] = "Salmon",
	["ปลาโดราโด (Dolphinfish)"] = "Dolphinfish",
	["ปิด"] = "OFF",
	["ปิดระบบฟาร์มแล้ว"] = "Farm system turned off",
	["ป้องกันการถูกเตะออก"] = "Anti-Kick Protection",
	["ป้องกันการหลุดเมื่อไม่อยู่"] = "Anti-AFK Disconnect",
	["ป้องกันเตะ"] = "Anti-Kick",
	["ผู้พัฒนา"] = "Developer",
	["ฝากเงินอัตโนมัติ"] = "Auto Deposit",
	["ฝากเงินอัตโนมัติหลังขายปลา"] = "Auto Deposit After Selling Fish",
	["ฝากเมื่อเงินสดถึงจำนวน ($)"] = "Deposit when cash reaches ($)",
	["พื้นที่ตกปลา"] = "Fishing Area",
	["ฟาร์มปลา"] = "Fish Farm",
	["ภาษาอังกฤษ"] = "English",
	["ภาษาอังกฤษ / ENGLISH"] = "ภาษาอังกฤษ / ENGLISH",
	["ภาษาไทย"] = "Thai",
	["ภาษาไทย / THAI"] = "ภาษาไทย / THAI",
	["มอเตอร์ไซค์"] = "Bike",
	["ยอดเงินในธนาคาร"] = "Bank Balance",
	["ยานพาหนะ"] = "Vehicle",
	["รถยนต์"] = "Car",
	["ระดับ"] = "Level",
	["ระดับ 40 ขึ้นไป"] = "Level 40+",
	["ระบบจะสมัครงาน รับกล่อง และลองส่งกล่องตามชั้นวางที่พบ จนเงินรวมถึงเป้าหมาย 1,000"] = "The system will apply for the job, pick up boxes, and try delivering them to the shelves it finds until total money reaches the 1,000 goal",
	["ระบบฟาร์มปลา"] = "Fish Farm",
	["ระยะเวลา (นาที)"] = "Duration (minutes)",
	["รายการปลาที่ข้าม"] = "Skipped Fish List",
	["ลบการตั้งค่า"] = "Delete Settings",
	["ลบแล้ว"] = "Deleted",
	["สถานะ: กำลังทำงาน"] = "Status: Running",
	["สถานะ: ปิด"] = "Status: Off",
	["สถานะ: หยุดทำงาน"] = "Status: Stopped",
	["สถานะ: เปิด"] = "Status: On",
	["สถิติ"] = "Statistics",
	["สถิติการจับปลา"] = "Fishing Statistics",
	["ส่งคำสั่งหยุดงานแล้ว"] = "Stop command sent",
	["หมายเหตุการฝาก/ขาย"] = "Deposit / Sell Notes",
	["หยุด"] = "Stop",
	["หยุดทำงานจัดเรียงของ"] = "Stop Stocking Job",
	["หา prompt กล่องหรือชั้นวางไม่พบ"] = "Box or shelf prompt not found",
	["หาอุปกรณ์งานจัดเรียงของไม่พบ"] = "Stocking job equipment not found",
	["เกิดใหม่อัตโนมัติ"] = "Auto Respawn",
	["เข้าเซิร์ฟเวอร์เดิมอีกครั้ง"] = "Rejoin Current Server",
	["เงินที่หาได้ตั้งแต่รันสคริปต์"] = "Money Earned This Session",
	["เงินสด:"] = "Cash:",
	["เงินสดในมือ"] = "Cash on Hand",
	["เงินในธนาคาร:"] = "Bank Balance:",
	["เงินไม่พอ"] = "Not enough money",
	["เซิร์ฟเวอร์"] = "Server",
	["เปลี่ยนภาษาเป็นไทยแล้ว"] = "Language changed to Thai",
	["เปลี่ยนเซิร์ฟเวอร์"] = "Switch Server",
	["เปลี่ยนเซิร์ฟเวอร์ตอนนี้"] = "Switch Server Now",
	["เปลี่ยนเซิร์ฟเวอร์อัตโนมัติ"] = "Auto Switch Server",
	["เปลี่ยนเซิร์ฟเวอร์เมื่อไม่มีปลา"] = "Switch Server When No Fish",
	["เปลี่ยนเป็นภาษาอังกฤษ"] = "Switch language to English",
	["เปิด"] = "ON",
	["เปิดฟาร์มอัตโนมัติ"] = "Enable Auto Farm",
	["เปิดใช้งาน"] = "Enable",
	["เปิดใช้งานการข้ามปลา"] = "Enable Fish Skipping",
	["เริ่ม"] = "Start",
	["เริ่มทำงานหาเงิน (เป้าหมาย 1,000)"] = "Start Money Job (Goal 1,000)",
	["เลือกชนิดปลา"] = "Select Fish",
	["เลือกชนิดปลา (ยังไม่ได้เลือก)  ▼"] = "Select Fish (none selected)  ▼",
	["เลือกชนิดปลาที่อนุญาตให้ขายอัตโนมัติ"] = "Select fish types allowed to auto sell",
	["เลือกชนิดปลาได้หลายรายการ  ▼"] = "Select multiple fish types  ▼",
	["เลือกปลา"] = "Select Fish",
	["เลือกปลา ▾"] = "Select Fish ▾",
	["เลือกปลาที่จะข้าม"] = "Select Fish to Skip",
	["เลือกปลาที่ต้องการ"] = "Select Desired Fish",
	["เลือกปลาได้หลายชนิดจากเมนู Select ระบบจะสั่งขายเมื่อปลาในกระเป๋าเป็นชนิดที่เลือกทั้งหมด เพื่อป้องกันการขายปลาที่ไม่ได้เลือก"] = "Select multiple fish from the Select menu. The system only sells when every fish in your bag is a selected type, to avoid selling fish you did not select.",
	["เลือกภาษา"] = "Language",
	["เลือกภาษาไทย"] = "Switch language to Thai",
	["เลือกรถ"] = "Select Car",
	["เลือกอัตโนมัติ"] = "Smart Select",
	["เลือกแล้ว "] = "Selected ",
	["เลเวล 1 ขึ้นไป"] = "Level 1+",
	["เลเวล 10 ขึ้นไป"] = "Level 10+",
	["เลเวล 40 ขึ้นไป"] = "Level 40+",
	["เลเวล 70 ขึ้นไป"] = "Level 70+",
	["เวลาที่เหลือ:"] = "Time left:",
	["เวลาหน่วงก่อนข้าม"] = "Delay Before Skipping",
	["เหยื่อกุ้งขั้นสูงสุด"] = "Ultimate Prawn Bait",
	["เหยื่อกุ้งทั่วไป"] = "Regular Prawn Bait",
	["เหยื่อกุ้งมืออาชีพ"] = "Pro Prawn Bait",
	["เหยื่อหนอนขั้นสูงสุด"] = "Ultimate Worm Bait",
	["เหยื่อหนอนทั่วไป"] = "Regular Worm Bait",
	["เหยื่อหนอนมืออาชีพ"] = "Pro Worm Bait",
	["โหมดขายอัตโนมัติ"] = "Auto Sell Mode",
	["ไม่ได้เลือกปลา"] = "No fish selected",
	["⏱ เวลาใช้งาน"] = "⏱ Uptime",
	["❌ ยกเลิกการเลือกทั้งหมด"] = "❌ Clear All Selections",
	["🏦 ยอดเงินในธนาคาร"] = "🏦 Bank Balance",
	["💸 เงินสดในมือ"] = "💸 Cash on Hand",
	["📈 เงินที่หาได้ตั้งแต่รันสคริปต์"] = "📈 Money Earned This Session",
	["🗑️ ข้ามปลาที่ไม่ต้องการ"] = "🗑️ Skip Unwanted Fish",
	["สถานะฟาร์มผัก"] = "Crop Status",
	["อัปเดตแบบ Real-time"] = "Updates in real time",
	["เวลาที่เหลือ"] = "Time Left",
	["เวลาที่ผักจะโตจนเก็บได้"] = "Time until the crops are ready to harvest",
	["เงินที่ได้จากผัก"] = "Money From Crops",
	["รายได้จากการเก็บผักตั้งแต่เปิดสคริปต์"] = "Money earned from harvests since the script started",
	["น้ำของผัก"] = "Crop Water",
	["เปอร์เซ็นต์น้ำในกระถาง"] = "Water percentage in the pots",
	["มูลค่าผัก"] = "Crop Value",
	["มูลค่าผักที่เกมแสดงบนกระถางที่มีพืช"] = "Crop value shown by the game on the pots that have plants",
	["กระถางที่บ้าน"] = "House Pots",
	["แยกตามกระถางที่มีที่บ้านเรา"] = "Per pot at our house",
	["เวลาเหลือ | น้ำ | มูลค่า"] = "Time left | Water | Value",
	["กระถาง 1"] = "Pot 1",
	["กระถาง 2"] = "Pot 2",
	["กระถาง 3"] = "Pot 3",
	["กระถาง 4"] = "Pot 4",
	["กระถาง 5"] = "Pot 5",
	["กระถาง 6"] = "Pot 6",
}
LrapX_DescMap = {
	["ประเภทคันเบ็ด"] = "เลือกคันเบ็ดที่ใช้ตกปลา",
	["ประเภทเหยื่อ"] = "เลือกเหยื่อที่ใช้ตกปลา",
	["จำนวนเหยื่อสูงสุด"] = "จำนวนเหยื่อที่ซื้อเก็บไว้ต่อครั้ง",
	["เลือกรถ"] = "เลือกรถที่ใช้เดินทาง",
	["ประเภทยานพาหนะ"] = "เลือกใช้มอเตอร์ไซค์หรือรถยนต์",
	["ความเร็วยานพาหนะ"] = "ความเร็วของยานพาหนะระหว่างเดินทาง",
	["ซ่อมยานพาหนะอัตโนมัติ"] = "ซ่อมยานพาหนะเมื่อเสียหาย",
	["ระดับ"] = "เลือกโซนตกปลาตามเลเวล",
	["เปลี่ยนเซิร์ฟเวอร์เมื่อไม่มีปลา"] = "ย้ายเซิร์ฟเวอร์เมื่อไม่พบปลาที่ต้องการ",
	["ระยะเวลา (นาที)"] = "รอกี่นาทีก่อนเปลี่ยนเซิร์ฟเวอร์",
	["โหมดขายอัตโนมัติ"] = "ขายเมื่อกระเป๋าเต็ม หรือขายเฉพาะปลาที่เลือก",
	["เลือกปลาที่ต้องการขาย"] = "เลือกชนิดปลาที่อนุญาตให้ขายอัตโนมัติ",
	["ฝากเงินอัตโนมัติหลังขายปลา"] = "ฝากเงินเข้าธนาคารหลังขายปลา",
	["ฝากเมื่อเงินสดถึงจำนวน ($)"] = "ฝากเมื่อเงินสดถึงจำนวนนี้",
	["เปิดฟาร์มอัตโนมัติ"] = "เริ่มตกปลาและขายอัตโนมัติ",
	["เกิดใหม่อัตโนมัติ"] = "เกิดใหม่เองเมื่อตัวละครตาย",
	["เปิดใช้งานการข้ามปลา"] = "ข้ามปลาที่ไม่ต้องการ",
	["เวลาหน่วงก่อนข้าม"] = "หน่วงเวลาก่อนข้ามปลา",
	["ป้องกันการถูกเตะออก"] = "กันถูกเตะเมื่อไม่ได้ขยับตัว",
	["เปลี่ยนเซิร์ฟเวอร์อัตโนมัติ"] = "ย้ายเซิร์ฟเวอร์ตามเวลาที่ตั้งไว้",
	["ช่วงเวลา (นาที)"] = "ระยะเวลาระหว่างการย้ายเซิร์ฟเวอร์",
	["เปลี่ยนเซิร์ฟเวอร์ตอนนี้"] = "ย้ายไปเซิร์ฟเวอร์ที่คนน้อยที่สุด",
	["เข้าเซิร์ฟเวอร์เดิมอีกครั้ง"] = "เข้าเซิร์ฟเวอร์ปัจจุบันใหม่",
	["บันทึกการตั้งค่า"] = "บันทึกการตั้งค่าปัจจุบัน",
	["ลบการตั้งค่า"] = "ลบไฟล์ตั้งค่าที่บันทึกไว้",
	["ดิสคอร์ด"] = "คัดลอกลิงก์เชิญ Discord",
	["ขนาดเมนู %"] = "ปรับขนาดหน้าต่างเมนู",
	["ขนาดปุ่มเปิดเมนู %"] = "ปรับขนาดปุ่มเปิดเมนู",
	["คืนค่าขนาดเริ่มต้น"] = "รีเซ็ตขนาดเมนูและปุ่ม",
	["ภาษาไทย / THAI"] = "เปลี่ยนภาษาของ UI เป็นไทย",
	["ภาษาอังกฤษ / ENGLISH"] = "เปลี่ยนภาษาของ UI เป็นอังกฤษ",
	["ทำงานจัดเรียงของอัตโนมัติ"] = "ทำงานจัดเรียงของต่อเนื่อง เปิดค้างไว้ได้ ปิดเมื่อไหร่ก็หยุด",
	["ธีมสี UI"] = "เลือกโทนสีของหน้าต่างเมนู",
	["🗑️ ข้ามปลาที่ไม่ต้องการ"] = "ติ๊กปลาที่ไม่มีค่าไว้ให้ข้ามอัตโนมัติ",
	["❌ ยกเลิกการเลือกทั้งหมด"] = "ล้างรายการปลาที่เลือกข้ามทั้งหมด",
	["เลือกชนิดปลา"] = "เลือกชนิดปลาที่ต้องการให้ข้าม",
}
do
local descTr = {
	["เลือกคันเบ็ดที่ใช้ตกปลา"] = "Choose which fishing rod to use.",
	["เลือกเหยื่อที่ใช้ตกปลา"] = "Choose which bait to use.",
	["จำนวนเหยื่อที่ซื้อเก็บไว้ต่อครั้ง"] = "How much bait to keep stocked.",
	["เลือกรถที่ใช้เดินทาง"] = "Choose which car to drive.",
	["เลือกใช้มอเตอร์ไซค์หรือรถยนต์"] = "Use a bike or a car.",
	["ความเร็วของยานพาหนะระหว่างเดินทาง"] = "Vehicle speed while travelling.",
	["ซ่อมยานพาหนะเมื่อเสียหาย"] = "Repairs your vehicle when it is damaged.",
	["เลือกโซนตกปลาตามเลเวล"] = "Pick the fishing zone by level.",
	["ย้ายเซิร์ฟเวอร์เมื่อไม่พบปลาที่ต้องการ"] = "Hop servers when the wanted fish are missing.",
	["รอกี่นาทีก่อนเปลี่ยนเซิร์ฟเวอร์"] = "Minutes to wait before hopping.",
	["ขายเมื่อกระเป๋าเต็ม หรือขายเฉพาะปลาที่เลือก"] = "Sell when the bag is full, or only selected fish.",
	["เลือกชนิดปลาที่อนุญาตให้ขายอัตโนมัติ"] = "Choose which fish are allowed to be sold.",
	["ฝากเงินเข้าธนาคารหลังขายปลา"] = "Deposit cash into the bank after selling.",
	["ฝากเมื่อเงินสดถึงจำนวนนี้"] = "Deposit once your cash reaches this amount.",
	["เริ่มตกปลาและขายอัตโนมัติ"] = "Starts auto fishing and selling.",
	["เกิดใหม่เองเมื่อตัวละครตาย"] = "Respawns automatically after dying.",
	["ข้ามปลาที่ไม่ต้องการ"] = "Skips fish you do not want.",
	["หน่วงเวลาก่อนข้ามปลา"] = "Delay before skipping a fish.",
	["กันถูกเตะเมื่อไม่ได้ขยับตัว"] = "Prevents getting kicked for being AFK.",
	["ย้ายเซิร์ฟเวอร์ตามเวลาที่ตั้งไว้"] = "Hops servers on a timer.",
	["ระยะเวลาระหว่างการย้ายเซิร์ฟเวอร์"] = "Minutes between server hops.",
	["ย้ายไปเซิร์ฟเวอร์ที่คนน้อยที่สุด"] = "Joins the emptiest server right now.",
	["เข้าเซิร์ฟเวอร์ปัจจุบันใหม่"] = "Rejoins the current server.",
	["บันทึกการตั้งค่าปัจจุบัน"] = "Saves your current settings.",
	["ลบไฟล์ตั้งค่าที่บันทึกไว้"] = "Deletes the saved settings.",
	["คัดลอกลิงก์เชิญ Discord"] = "Copies the Discord invite link.",
	["ปรับขนาดหน้าต่างเมนู"] = "Resizes the menu window.",
	["ปรับขนาดปุ่มเปิดเมนู"] = "Resizes the open-menu button.",
	["รีเซ็ตขนาดเมนูและปุ่ม"] = "Resets the menu and button sizes.",
	["เปลี่ยนภาษาของ UI เป็นไทย"] = "Switches the UI language to Thai.",
	["เปลี่ยนภาษาของ UI เป็นอังกฤษ"] = "Switches the UI language to English.",
	["ทำงานจัดเรียงของต่อเนื่อง เปิดค้างไว้ได้ ปิดเมื่อไหร่ก็หยุด"] = "Keeps doing the stocking job until you turn it off.",
	["ติ๊กปลาที่ไม่มีค่าไว้ให้ข้ามอัตโนมัติ"] = "Marks the low-value fish to be skipped.",
	["ล้างรายการปลาที่เลือกข้ามทั้งหมด"] = "Clears every fish selected for skipping.",
	["เลือกชนิดปลาที่ต้องการให้ข้าม"] = "Choose which fish types to skip.",
	["นับเวลาเปลี่ยนเซิร์ฟเวอร์เมื่อไม่ได้ปลาชนิดนี้"] = "Server hop timer counts down when this fish is missing.",
	["เลือกโทนสีของหน้าต่างเมนู"] = "Choose the colour tone of the menu.",
	["ทำงานจัดเรียงของอัตโนมัติ"] = "Auto Stocking Job",
	["ธีมสี UI"] = "UI Theme",
	["เลือกปลาที่ต้องการขาย"] = "Fish To Sell",
	["ปลาที่จับได้ตั้งแต่เริ่มรันสคริปต์"] = "Fish caught since the script started.",
	["ปลาทุกชนิดรวมกัน"] = "All fish combined.",
	["จับได้ในรอบนี้"] = "Caught this session.",
}
for th, en in pairs(descTr) do LrapX_Tr[th] = en end
end
LrapX_EnNames = {
	FishingRodUltimate = "Ultimate Fishing Rod", FishingRodAdvanced = "Advanced Fishing Rod",
	FishingRodPro = "Pro Fishing Rod", FishingRodRegular = "Regular Fishing Rod",
	PrawntecUltimate = "Ultimate Prawn Bait", PrawntecPro = "Pro Prawn Bait", PrawntecRegular = "Regular Prawn Bait",
	WormtecUltimate = "Ultimate Worm Bait", WormtecPro = "Pro Worm Bait", WormtecRegular = "Regular Worm Bait",
	["Advanced Fishing rod"] = "Advanced Fishing Rod", ["Ultimate Fishing rod"] = "Ultimate Fishing Rod",
	["Pro Fishing rod"] = "Pro Fishing Rod", ["Regular Fishing rod"] = "Regular Fishing Rod",
	["Level 1 +"] = "Level 1+", ["Level 10 +"] = "Level 10+", ["Level 40 +"] = "Level 40+", ["Level 70 +"] = "Level 70+",
}
LrapX_Rev = {}
LrapX_Keys = {}
LrapX_RevKeys = {}
do
	local sortedKeys = {}
	for th in pairs(LrapX_Tr) do table.insert(sortedKeys, th) end
	table.sort(sortedKeys)
	for _, th in ipairs(sortedKeys) do
		local en = LrapX_Tr[th]
		if LrapX_Rev[en] == nil then LrapX_Rev[en] = th end
		if en ~= th and #th >= 15 then table.insert(LrapX_Keys, th) end
	end
	table.sort(LrapX_Keys, function(a, b) return #a > #b end)
	for en, th in pairs(LrapX_Rev) do
		if en ~= th and #en >= 5 then table.insert(LrapX_RevKeys, en) end
	end
	table.sort(LrapX_RevKeys, function(a, b) return #a > #b end)
end
function LrapX_Esc(str)
	return (str:gsub("%p", "%%%0"))
end
function LrapX_EscRep(str)
	return (str:gsub("%%", "%%%%"))
end
function LrapX_T(text)
	text = tostring(text == nil and "" or text)
	if LrapX_Lang ~= "EN" then return text end
	local exact = LrapX_Tr[text]
	if exact then return exact end
	if not text:find("\224[\184\185]") then return text end
	for _, k in ipairs(LrapX_Keys) do
		if text:find(k, 1, true) then
			text = text:gsub(LrapX_Esc(k), LrapX_EscRep(LrapX_Tr[k]))
			if not text:find("\224[\184\185]") then break end
		end
	end
	return text
end
function LrapX_ToThai(text)
	text = tostring(text == nil and "" or text)
	local exact = LrapX_Rev[text]
	if exact then return exact end
	if text:find("\224[\184\185]") then return text end
	for _, k in ipairs(LrapX_RevKeys) do
		if text:find(k, 1, true) then
			text = text:gsub(LrapX_Esc(k), LrapX_EscRep(LrapX_Rev[k]))
		end
	end
	return text
end
-- ===== end i18n =====
local tbl5, fn5, tbl6, gothamMedium, gotham, fn6, fn7, fn8, fn9, ScreenGui
local Frame, Frame2, TextButton, ImageLabel, udim2, Frame3, Frame4
do
	local TweenService = game:GetService("TweenService")
	tbl5 = {}
	fn5 = function()
		for _, v in ipairs(tbl5) do
			pcall(function()
				if v.close then
					v.close()
				end
			end)
		end
	end
	ShowStickyMoney = function(arg, arg2)
		pcall(function()
			local neeToasts = playerGui:FindFirstChild("LrapXHub_Toasts")
			if not neeToasts then
				neeToasts = Instance.new("ScreenGui")
				neeToasts.Name = "LrapXHub_Toasts"
				neeToasts.ResetOnSpawn = false
				neeToasts.IgnoreGuiInset = true
				neeToasts.DisplayOrder = 1000000
				neeToasts.Parent = playerGui
			end
			local stickyMoney = neeToasts:FindFirstChild("StickyMoney")
			if stickyMoney then
				stickyMoney:Destroy()
			end
			local frame = Instance.new("Frame")
			frame.Name = "StickyMoney"
			frame.Size = UDim2.fromOffset(300, 64)
			frame.Position = UDim2.new(1, -320, 0.28, 0)
			frame.BackgroundColor3 = Color3.fromRGB(18, 10, 12)
			frame.BorderSizePixel = 0
			frame.Parent = neeToasts
			Instance.new("UICorner", frame).CornerRadius = UDim.new(0, 12)
			local uiStroke = Instance.new("UIStroke", frame)
			uiStroke.Color = Color3.fromRGB(220, 25, 45)
			uiStroke.Thickness = 1
			local textLabel = Instance.new("TextLabel")
			textLabel.BackgroundTransparency = 1
			textLabel.Size = UDim2.new(1, -18, 0, 22)
			textLabel.Position = UDim2.fromOffset(12, 8)
			textLabel.Font = Enum.Font.GothamMedium
			textLabel.TextSize = 14
			textLabel.TextXAlignment = Enum.TextXAlignment.Left
			textLabel.TextColor3 = Color3.fromRGB(245, 247, 255)
			textLabel.Text = LrapX_T(arg or "LrapX Hub")
			textLabel.Parent = frame
			local textLabel2 = Instance.new("TextLabel")
			textLabel2.BackgroundTransparency = 1
			textLabel2.Size = UDim2.new(1, -18, 0, 24)
			textLabel2.Position = UDim2.fromOffset(12, 30)
			textLabel2.Font = Enum.Font.Gotham
			textLabel2.TextSize = 13
			textLabel2.TextXAlignment = Enum.TextXAlignment.Left
			textLabel2.TextColor3 = Color3.fromRGB(255, 45, 65)
			local v = tostring
			local v2 = arg2
			local str
			if arg2 then
				str = v2
			else
				str = ""
			end
			textLabel2.Text = LrapX_T(str)
			textLabel2.Parent = frame
		end)
	end
	ShowToast = function(arg, arg2)
		if LrapX_Toasts ~= true then return end -- ปิดแจ้งเตือนมุมขวาบน (ตั้ง LrapX_Toasts = true เพื่อเปิดกลับ)
		pcall(function()
			local neeToasts = playerGui:FindFirstChild("LrapXHub_Toasts")
			if not neeToasts then
				neeToasts = Instance.new("ScreenGui")
				neeToasts.Name = "LrapXHub_Toasts"
				neeToasts.ResetOnSpawn = false
				neeToasts.IgnoreGuiInset = true
				neeToasts.DisplayOrder = 1000000
				neeToasts.Parent = playerGui
			end
			local frame = Instance.new("Frame")
			frame.Size = UDim2.fromOffset(290, 60)
			frame.Position = UDim2.new(1, 30, 0.16, 0)
			frame.BackgroundColor3 = Color3.fromRGB(18, 10, 12)
			frame.BorderSizePixel = 0
			frame.Parent = neeToasts
			Instance.new("UICorner", frame).CornerRadius = UDim.new(0, 12)
			local uiStroke = Instance.new("UIStroke", frame)
			uiStroke.Color = Color3.fromRGB(220, 25, 45)
			uiStroke.Thickness = 1
			local textLabel = Instance.new("TextLabel")
			textLabel.BackgroundTransparency = 1
			textLabel.Size = UDim2.new(1, -18, 0, 22)
			textLabel.Position = UDim2.fromOffset(12, 8)
			textLabel.Font = Enum.Font.GothamMedium
			textLabel.TextSize = 14
			textLabel.TextXAlignment = Enum.TextXAlignment.Left
			textLabel.TextColor3 = Color3.fromRGB(245, 247, 255)
			textLabel.Text = LrapX_T(arg or "LrapX Hub")
			textLabel.Parent = frame
			local textLabel2 = Instance.new("TextLabel")
			textLabel2.BackgroundTransparency = 1
			textLabel2.Size = UDim2.new(1, -18, 0, 20)
			textLabel2.Position = UDim2.fromOffset(12, 30)
			textLabel2.Font = Enum.Font.Gotham
			textLabel2.TextSize = 12
			textLabel2.TextXAlignment = Enum.TextXAlignment.Left
			textLabel2.TextColor3 = Color3.fromRGB(255, 45, 65)
			textLabel2.Text = LrapX_T(arg2 or "")
			textLabel2.Parent = frame
			TweenService:Create(frame, TweenInfo.new(0.28, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Position = UDim2.new(1, -310, 0.16, (#neeToasts:GetChildren() - 1) * 68) }):Play()
			task.delay(3.3, function()
				pcall(function()
					TweenService:Create(frame, TweenInfo.new(0.25), { Position = UDim2.new(1, 30, frame.Position.Y.Scale, frame.Position.Y.Offset) }):Play()
					task.wait(0.26)
					frame:Destroy()
				end)
			end)
		end)
	end
	local image = "rbxassetid://89443683946153"
	tbl6 = {
		Background = Color3.fromRGB(8, 8, 10),
		Panel = Color3.fromRGB(18, 10, 12),
		PanelLight = Color3.fromRGB(34, 14, 17),
		AccentDim = Color3.fromRGB(115, 0, 18),
		Text = Color3.fromRGB(245, 247, 255),
		SubText = Color3.fromRGB(164, 171, 186),
		Stroke = Color3.fromRGB(150, 20, 35),
		Blue = Color3.fromRGB(255, 35, 55),
		Shadow = Color3.fromRGB(0, 0, 0),
		Title = Color3.fromRGB(255, 255, 255),
		Desc = Color3.fromRGB(120, 126, 140),
		ToggleOff = Color3.fromRGB(65, 71, 84),
		Track = Color3.fromRGB(54, 60, 74),
		Sidebar = Color3.fromRGB(38, 34, 36),
		BgDark = Color3.fromRGB(9, 7, 8),
		Divider = Color3.fromRGB(72, 68, 70),
		IconGray = Color3.fromRGB(160, 165, 175),
	}
	gothamMedium = Enum.Font.GothamMedium
	gotham = Enum.Font.Gotham
	fn6 = function(arg, arg2)
		local instance = Instance.new(arg)
		for k, v in pairs(arg2) do
			if k ~= "Parent" then
				instance[k] = v
			end
		end
		if arg2.Parent then
			instance.Parent = arg2.Parent
		end
		return instance
	end
	fn7 = function(parent)
		pcall(function()
			if not parent or parent:FindFirstChild("CardBG") then
				return
			end
			local imageLabel = Instance.new("ImageLabel")
			imageLabel.Name = "CardBG"
			imageLabel.BackgroundTransparency = 1
			imageLabel.Size = UDim2.fromScale(1, 1)
			imageLabel.Image = image
			imageLabel.ImageTransparency = 0.72
			imageLabel.ScaleType = Enum.ScaleType.Crop
			imageLabel.ZIndex = parent.ZIndex or 1
			imageLabel.Parent = parent
			Instance.new("UICorner", imageLabel).CornerRadius = UDim.new(0, 12)
		end)
	end
	fn8 = function(arg, arg2, arg3)
		local tween = TweenService:Create(arg, arg2, arg3)
		tween:Play()
		return tween
	end
	fn9 = function(arg)
		local n9 = math.floor(arg / 3600)
		local n10 = math.floor(arg % 3600 / 60)
		local n11 = math.floor(arg % 60)
		return string.format("%02d:%02d:%02d", n9, n10, n11)
	end
	pcall(function()
		local windMenu = playerGui:FindFirstChild("WindMenu")
		if windMenu then
			windMenu:Destroy()
		end
	end)
	ScreenGui = fn6("ScreenGui", {
		Name = "WindMenu",
		ResetOnSpawn = false,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		IgnoreGuiInset = true,
		Parent = playerGui,
	})
	Frame = fn6("Frame", {
		Name = "OpenBtnHolder",
		Size = UDim2.fromOffset(72, 72),
		Position = UDim2.new(0, 14, 0.5, -36),
		BackgroundTransparency = 1,
		Visible = true,
		ZIndex = 15,
		Parent = ScreenGui,
	})
	Frame2 = fn6("Frame", {
		Size = UDim2.fromOffset(72, 72),
		Position = UDim2.fromOffset(2, 4),
		BackgroundColor3 = tbl6.Shadow,
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ZIndex = 15,
		Parent = Frame,
	})
	fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = Frame2 })
	TextButton = fn6("TextButton", {
		Name = "OpenBtn",
		Size = UDim2.fromOffset(72, 72),
		BackgroundColor3 = Color3.fromRGB(24, 24, 30),
		BackgroundTransparency = 1,
		AutoButtonColor = false,
		Text = "",
		ClipsDescendants = true,
		ZIndex = 16,
		Parent = Frame,
	})
	fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = TextButton })
	fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 2, Transparency = 1, Parent = TextButton })
	ImageLabel = fn6("ImageLabel", {
		Name = "OpenLogo",
		Size = UDim2.fromScale(1, 1),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundTransparency = 1,
		Image = "rbxassetid://135265237252768",
		ImageColor3 = Color3.fromRGB(255, 255, 255),
		ImageTransparency = 0,
		ScaleType = Enum.ScaleType.Fit,
		ZIndex = 17,
		Parent = TextButton,
	})
	fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = ImageLabel })
	TextButton.MouseEnter:Connect(function()
		fn8(TextButton, TweenInfo.new(0.15), { BackgroundTransparency = 1 })
	end)
	TextButton.MouseLeave:Connect(function()
		fn8(TextButton, TweenInfo.new(0.15), { BackgroundTransparency = 1 })
	end)
	udim2 = UDim2.fromOffset(1060, 500) -- [FIX] กว้างขึ้น (เดิม 920)
	Frame3 = fn6("Frame", {
		Name = "ShadowHolder",
		Size = udim2,
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = tbl6.Shadow,
		BackgroundTransparency = 0.75,
		BorderSizePixel = 0,
		Visible = false,
		ZIndex = 1,
		Parent = ScreenGui,
	})
	fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = Frame3 }) -- [FIX] มุมเหลี่ยม
	Frame4 = fn6("Frame", {
		Name = "MainFrame",
		Size = udim2,
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = Color3.fromRGB(8, 8, 10),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		Visible = false,
		ClipsDescendants = true,
		Active = true,
		ZIndex = 2,
		Parent = ScreenGui,
	})
	-- กรอบรอบ UI: [FIX] เหลี่ยมครบทั้งสี่มุม
	do
		local border = fn6("Frame", {
			Name = "BorderShape",
			Size = UDim2.new(1, 0, 1, 0),
			Position = UDim2.new(0, 0, 0, 0),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			ZIndex = 40,
			Parent = Frame4,
		})
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Parent = border })
	end
	local mainGradient = Instance.new("UIGradient")
	mainGradient.Color = ColorSequence.new({
		ColorSequenceKeypoint.new(0, Color3.fromRGB(18, 8, 11)),
		ColorSequenceKeypoint.new(1, Color3.fromRGB(7, 7, 9))
	})
	mainGradient.Rotation = 90
	mainGradient.Parent = Frame4
	local ImageLabel2 = fn6("ImageLabel", {
		Size = UDim2.new(1, 0, 1, 0),
		Position = UDim2.fromOffset(0, 0),
		BackgroundTransparency = 1,
		Image = image,
		ImageTransparency = 0.92,
		ScaleType = Enum.ScaleType.Crop,
		ZIndex = 2,
		Parent = Frame4,
	})
	fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = ImageLabel2 })
end
local Frame5 = fn6("Frame", {
	Size = UDim2.fromScale(1, 1),
	BackgroundColor3 = Color3.fromRGB(8, 8, 10),
	BackgroundTransparency = 1,
	BorderSizePixel = 0,
	ZIndex = 3,
	Parent = Frame4,
})
fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = Frame5 })
local TextLabel, v, v2, flag5, fn10, fn11
do
	local Frame6 = fn6("Frame", {
		Name = "TopBar",
		Size = UDim2.new(1, 0, 0, 56),
		BackgroundColor3 = Color3.fromRGB(9, 7, 8),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ZIndex = 5,
		Parent = Frame4,
	})
	-- แถบหัวเป็นสี่เหลี่ยม (มุมบนของหน้าต่างเหลี่ยม มีแค่มุมล่างสองข้างที่โค้ง)
	-- ส่วนหัวฝั่งซ้าย (ตรงกับ Sidebar) โปร่งใสโทนสว่าง ฝั่งขวาทึบโทนมืด
	fn6("Frame", { Name = "TopBarLeft", Size = UDim2.new(0, 232, 1, 0), BackgroundColor3 = Color3.fromRGB(38, 34, 36), BackgroundTransparency = 0.35, BorderSizePixel = 0, ZIndex = 5, Parent = Frame6 })
	fn6("Frame", { Name = "TopBarRight", Size = UDim2.new(1, -232, 1, 0), Position = UDim2.fromOffset(232, 0), BackgroundColor3 = Color3.fromRGB(9, 7, 8), BackgroundTransparency = 0, BorderSizePixel = 0, ZIndex = 5, Parent = Frame6 })
	do
		local tbr = Frame6:FindFirstChild("TopBarRight")
		if tbr then
			fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = tbr })
			fn6("Frame", { Name = "SquareBottom", Size = UDim2.new(1, 0, 0, 28), Position = UDim2.new(0, 0, 1, -28), BackgroundColor3 = Color3.fromRGB(9, 7, 8), BorderSizePixel = 0, ZIndex = 5, Parent = tbr })
			fn6("Frame", { Name = "SquareLeft", Size = UDim2.new(0, 28, 1, 0), BackgroundColor3 = Color3.fromRGB(9, 7, 8), BorderSizePixel = 0, ZIndex = 5, Parent = tbr })
		end
	end
	local HeaderLogo = fn6("ImageLabel", {
		Name = "HeaderLogo",
		Size = UDim2.fromOffset(44, 44),
		Position = UDim2.fromOffset(10, 6),
		BackgroundTransparency = 1,
		Image = "rbxassetid://135265237252768",
		ImageColor3 = Color3.fromRGB(255, 255, 255),
		ImageTransparency = 0,
		ScaleType = Enum.ScaleType.Fit,
		ZIndex = 6,
		Parent = Frame6,
	})
	local HubTitle = fn6("TextLabel", {
		Name = "HubTitle",
		Size = UDim2.new(0, 160, 0, 22),
		Position = UDim2.fromOffset(62, 8),
		BackgroundTransparency = 1,
		Text = "LrapX Hub",
		RichText = true,
		TextColor3 = Color3.fromRGB(255, 255, 255),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextTruncate = Enum.TextTruncate.AtEnd,
		TextSize = 18,
		Font = Enum.Font.GothamBold,
		ZIndex = 6,
		Parent = Frame6,
	})
	-- ชื่อ LrapX Hub สีขาว + ชื่อเกมด้านล่างสีเทา
	HubTitle.TextColor3 = Color3.fromRGB(255, 255, 255)
	fn6("TextLabel", {
		Name = "HubSubtitle",
		Size = UDim2.new(0, 160, 0, 18),
		Position = UDim2.fromOffset(62, 31),
		BackgroundTransparency = 1,
		Text = "Block Spin",
		TextColor3 = tbl6.SubText,
		TextXAlignment = Enum.TextXAlignment.Left,
		TextSize = 14,
		Font = Enum.Font.Gotham,
		ZIndex = 6,
		Parent = Frame6,
	})
	-- เส้นแบ่งสีเทา: ใต้แถบชื่อค่าย (แยกชื่อกับเมนูแท็บ) และแนวตั้งแยกแท็บกับเมนูฟังก์ชัน
	do
		local lineColor = Color3.fromRGB(72, 68, 70)
		fn6("Frame", { Name = "DividerHorizontal", Size = UDim2.new(1, 0, 0, 1), Position = UDim2.fromOffset(0, 56), BackgroundColor3 = lineColor, BorderSizePixel = 0, ZIndex = 30, Parent = Frame4 })
		fn6("Frame", { Name = "DividerVertical", Size = UDim2.new(0, 1, 1, -57), Position = UDim2.fromOffset(232, 57), BackgroundColor3 = lineColor, BorderSizePixel = 0, ZIndex = 30, Parent = Frame4 })
	end
	-- Breadcrumb ฝั่งขวาของแถบหัว: ไอคอนแถบข้าง | หมวด > แท็บ (บอกว่าตอนนี้อยู่หมวดไหน แท็บอะไร)
	do
		local crumbIcon = fn6("Frame", {
			Name = "CrumbIcon",
			Size = UDim2.fromOffset(24, 19),
			Position = UDim2.fromOffset(244, 18),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			ZIndex = 6,
			Parent = Frame6,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 4), Parent = crumbIcon })
		fn6("UIStroke", { Color = tbl6.SubText, Thickness = 1.6, Parent = crumbIcon })
		fn6("Frame", { Size = UDim2.new(0, 2, 1, 0), Position = UDim2.fromOffset(8, 0), BackgroundColor3 = tbl6.SubText, BorderSizePixel = 0, ZIndex = 6, Parent = crumbIcon })
		fn6("Frame", { Name = "CrumbDivider", Size = UDim2.fromOffset(1, 20), Position = UDim2.fromOffset(282, 18), BackgroundColor3 = Color3.fromRGB(72, 68, 70), BorderSizePixel = 0, ZIndex = 6, Parent = Frame6 })
		local crumb = fn6("TextLabel", {
			Name = "Breadcrumb",
			Size = UDim2.new(1, -442, 1, 0),
			Position = UDim2.fromOffset(296, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			RichText = true,
			Text = "",
			TextColor3 = Color3.fromRGB(255, 255, 255),
			TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd,
			TextSize = 17,
			ZIndex = 6,
			Parent = Frame6,
		})
	LrapX_SetCrumb = function(cat, tab)
		LrapX_LastCrumb = { cat, tab }
		local c = tbl6.SubText
		local rgb = string.format("rgb(%d,%d,%d)", math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5))
		if cat and cat ~= "" then
			crumb.Text = '<font color="' .. rgb .. '">' .. cat .. '  &gt;  </font>' .. tostring(tab)
		else
			crumb.Text = tostring(tab)
		end
	end
	end
	local Frame7 = fn6("Frame", {
		Size = UDim2.fromOffset(92, 28),
		Position = UDim2.new(1, -104, 0.5, 0),
		AnchorPoint = Vector2.new(0, 0.5),
		BackgroundTransparency = 1,
		ZIndex = 6,
		Parent = Frame6,
	})
	fn6("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		HorizontalAlignment = Enum.HorizontalAlignment.Right,
		VerticalAlignment = Enum.VerticalAlignment.Center,
		Padding = UDim.new(0, 6),
		Parent = Frame7,
	})
	local function fn12(arg, arg2)
		-- ปุ่มวงกลม 3 สี: ย่อ=เหลือง, ขยาย=เขียว, ปิด=แดง
		local buttonColor = Color3.fromRGB(245, 190, 45)
		if arg == "▢" then
			buttonColor = Color3.fromRGB(45, 190, 95)
		elseif arg == "×" then
			buttonColor = Color3.fromRGB(235, 55, 65)
		end
		local TextButton2 = fn6("TextButton", {
			Size = UDim2.fromOffset(18, 18),
			BackgroundColor3 = buttonColor,
			BackgroundTransparency = 0,
			BorderSizePixel = 0,
			AutoButtonColor = false,
			Font = Enum.Font.GothamBold,
			Text = "",
			TextColor3 = Color3.fromRGB(35, 25, 25),
			TextSize = arg2 or 16,
			ZIndex = 6,
			Parent = Frame7,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = TextButton2 })
		fn6("UIStroke", { Color = buttonColor:Lerp(Color3.new(0, 0, 0), 0.2), Thickness = 1, Transparency = 0.15, Parent = TextButton2 })
		TextButton2.MouseEnter:Connect(function()
			fn8(TextButton2, TweenInfo.new(0.12), { BackgroundColor3 = buttonColor:Lerp(Color3.new(1, 1, 1), 0.12) })
		end)
		TextButton2.MouseLeave:Connect(function()
			fn8(TextButton2, TweenInfo.new(0.12), { BackgroundColor3 = buttonColor })
		end)
		return TextButton2
	end
	local v3 = fn12("▢", 14) -- ซ้าย: เขียว
	v = fn12("−", 18) -- กลาง: เหลือง
	v2 = fn12("×", 18) -- ขวา: แดง
	local flag6 = false
	v3.MouseButton1Click:Connect(function()
		flag6 = not flag6
		local udim22 = flag6 and UDim2.fromOffset(1100, 520) or UDim2.fromOffset(1060, 500)
		udim2 = udim22
		if menuOpen then
			fn8(Frame4, TweenInfo.new(0.2), { Size = udim22 })
			fn8(Frame3, TweenInfo.new(0.2), { Size = udim22 })
		end
	end)
	flag5 = false
	fn10 = function()
		if flag5 then
			return
		end
		flag5 = true
		Frame4.Visible = true
		Frame3.Visible = true
		Frame4.Size = UDim2.fromOffset(0, 0)
		Frame3.Size = UDim2.fromOffset(0, 0)
		local tbl7 = { Size = udim2 }
		fn8(Frame4, TweenInfo.new(0.4, Enum.EasingStyle.Back, Enum.EasingDirection.Out), tbl7)
		local tbl8 = { Size = udim2 }
		fn8(Frame3, TweenInfo.new(0.4, Enum.EasingStyle.Back, Enum.EasingDirection.Out), tbl8)
	end
	fn11 = function()
		if not flag5 then
			return
		end
		flag5 = false
		fn8(Frame4, TweenInfo.new(0.32, Enum.EasingStyle.Quint, Enum.EasingDirection.In), { Size = UDim2.fromOffset(0, 0) })
		fn8(Frame3, TweenInfo.new(0.32, Enum.EasingStyle.Quint, Enum.EasingDirection.In), { Size = UDim2.fromOffset(0, 0) })
		task.delay(0.34, function()
			if not flag5 then
				Frame4.Visible = false
				Frame3.Visible = false
			end
		end)
	end
	local flag7 = false
	local position = nil
	local position2 = nil
	local n9 = 0
	TextButton.InputBegan:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			flag7 = true
			position = input.Position
			position2 = Frame.Position
			n9 = 0
		end
	end)
	UserInputService.InputChanged:Connect(function(input)
		if not flag7 then
			return
		end
		if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
			local n10 = input.Position - position
			n9 = math.abs(n10.X) + math.abs(n10.Y)
			Frame.Position = UDim2.new(position2.X.Scale, position2.X.Offset + n10.X, position2.Y.Scale, position2.Y.Offset + n10.Y)
		end
	end)
	UserInputService.InputEnded:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			flag7 = false
		end
	end)
	TextButton.MouseButton1Click:Connect(function()
		if n9 < 8 then
			if flag5 then
				fn11()
			else
				fn10()
			end
		end
	end)
	local flag8 = false
	local position3 = nil
	local position4 = nil
	local position5 = nil
	Frame6.InputBegan:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			flag8 = true
			position3 = input.Position
			position4 = Frame4.Position
			position5 = Frame3.Position
		end
	end)
	UserInputService.InputChanged:Connect(function(input)
		if not flag8 then
			return
		end
		if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
			local n10 = input.Position - position3
			Frame4.Position = UDim2.new(position4.X.Scale, position4.X.Offset + n10.X, position4.Y.Scale, position4.Y.Offset + n10.Y)
			Frame3.Position = UDim2.new(position5.X.Scale, position5.X.Offset + n10.X, position5.Y.Scale, position5.Y.Offset + n10.Y)
		end
	end)
	UserInputService.InputEnded:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			flag8 = false
		end
	end)
	-- ===== ลากมุมขวาล่างเพื่อปรับขนาดหน้าต่าง UI =====
	do
		local MIN_W, MIN_H = 640, 380
		local function clampSize(w, h)
			local vp = workspace.CurrentCamera and workspace.CurrentCamera.ViewportSize or Vector2.new(1280, 720)
			return math.clamp(w, MIN_W, math.max(MIN_W, vp.X - 20)), math.clamp(h, MIN_H, math.max(MIN_H, vp.Y - 20))
		end
		LrapX_SetWindowSize = function(w, h)
			w, h = clampSize(tonumber(w) or 1060, tonumber(h) or 500)
			udim2 = UDim2.fromOffset(w, h)
			if flag5 then
				Frame4.Size = udim2
				Frame3.Size = udim2
			end
		end
		local grip = fn6("TextButton", {
			Name = "ResizeGrip",
			Size = UDim2.fromOffset(34, 34),
			AnchorPoint = Vector2.new(1, 1),
			Position = UDim2.new(1, -4, 1, -4),
			BackgroundTransparency = 1,
			Text = "",
			AutoButtonColor = false,
			BorderSizePixel = 0,
			Active = true,
			ZIndex = 60,
			Parent = Frame4,
		})
		local gripLines = {}
		for i = 1, 3 do
			local len = 6 + i * 5
			gripLines[i] = fn6("Frame", {
				Name = "GripLine" .. i,
				Size = UDim2.fromOffset(len, 2),
				AnchorPoint = Vector2.new(1, 1),
				Position = UDim2.new(1, -(4 + (i - 1) * 5), 1, -4),
				Rotation = -45,
				BackgroundColor3 = tbl6.Blue,
				BackgroundTransparency = 0.45,
				BorderSizePixel = 0,
				ZIndex = 61,
				Parent = grip,
			})
			fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = gripLines[i] })
		end
		local function gripGlow(on)
			for _, ln in ipairs(gripLines) do ln.BackgroundTransparency = on and 0 or 0.45 end
		end
		local resizing, startMouse, startW, startH, startPos4, startPos3 = false, nil, 0, 0, nil, nil
		grip.MouseEnter:Connect(function() gripGlow(true) end)
		grip.MouseLeave:Connect(function() if not resizing then gripGlow(false) end end)
		grip.InputBegan:Connect(function(input)
			if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
				resizing = true
				startMouse = input.Position
				startW, startH = udim2.X.Offset, udim2.Y.Offset
				startPos4, startPos3 = Frame4.Position, Frame3.Position
				gripGlow(true)
			end
		end)
		UserInputService.InputChanged:Connect(function(input)
			if not resizing then return end
			if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
				local d = input.Position - startMouse
				local w, h = clampSize(startW + d.X, startH + d.Y)
				udim2 = UDim2.fromOffset(w, h)
				Frame4.Size = udim2
				Frame3.Size = udim2
				-- หน้าต่างยึดจุดกึ่งกลาง จึงขยับตำแหน่งครึ่งหนึ่งเพื่อให้มุมซ้ายบนอยู่ที่เดิม
				local dx, dy = (w - startW) / 2, (h - startH) / 2
				Frame4.Position = UDim2.new(startPos4.X.Scale, startPos4.X.Offset + dx, startPos4.Y.Scale, startPos4.Y.Offset + dy)
				Frame3.Position = UDim2.new(startPos3.X.Scale, startPos3.X.Offset + dx, startPos3.Y.Scale, startPos3.Y.Offset + dy)
			end
		end)
		UserInputService.InputEnded:Connect(function(input)
			if (input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch) and resizing then
				resizing = false
				gripGlow(false)
				pcall(SaveConfig)
			end
		end)
	end
end
UserInputService.InputBegan:Connect(function(input)
	if input.UserInputType ~= Enum.UserInputType.MouseButton1 and input.UserInputType ~= Enum.UserInputType.Touch then
		return
	end
	local mouseLocation = UserInputService:GetMouseLocation()
	local guiInset = game:GetService("GuiService"):GetGuiInset()
	local guiObjectsAtPosition = playerGui:GetGuiObjectsAtPosition(mouseLocation.X - guiInset.X, mouseLocation.Y - guiInset.Y)
	for _, v3 in ipairs(guiObjectsAtPosition) do
		while v3 and v3 ~= playerGui do
			local isScrollingFrame = v3:IsA("ScrollingFrame")
			if isScrollingFrame then
				isScrollingFrame = (v3.ZIndex or 0) >= 30
			end
			if isScrollingFrame then
				return
			end
			if v3.Name == "ValueChip" then
				return
			end
			v3 = v3.Parent
		end
	end
	fn5()
end)
local fn12, fn13, fn14, fn15, fn16, v3, Server, Dev, v4, label
local label2, tbl7, fn17, vehicleSelect, n9, fn18, fn19, tbl8, flag6, n10, tbl13
local flag7
do
	local Frame6 = fn6("Frame", {
		Name = "Sidebar",
		Size = UDim2.new(0, 232, 1, -56),
		Position = UDim2.new(0, 0, 0, 56),
		BackgroundColor3 = Color3.fromRGB(38, 34, 36),
		BackgroundTransparency = 0.35,
		BorderSizePixel = 0,
		ZIndex = 4,
		Parent = Frame4,
	})
	local ScrollingFrame = fn6("ScrollingFrame", {
		Size = UDim2.new(1, -16, 1, -118),
		Position = UDim2.fromOffset(8, 54),
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		ScrollBarThickness = 0,
		CanvasSize = UDim2.fromOffset(0, 0),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ZIndex = 5,
		Parent = Frame6,
	})
	fn6("UIListLayout", { Padding = UDim.new(0, 2), SortOrder = Enum.SortOrder.LayoutOrder, Parent = ScrollingFrame })
	-- โปรไฟล์ผู้เล่นมุมซ้ายล่าง (รูปโปรไฟล์ + ชื่อที่ปิดบังบางตัวอักษร)
	do
		local footer = fn6("Frame", {
			Name = "UserFooter",
			Size = UDim2.new(1, -16, 0, 46),
			Position = UDim2.new(0, 8, 1, -54),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			ZIndex = 5,
			Parent = Frame6,
		})
		local avatar = fn6("ImageLabel", {
			Name = "Avatar",
			Size = UDim2.fromOffset(32, 32),
			Position = UDim2.fromOffset(6, 7),
			BackgroundColor3 = Color3.fromRGB(60, 55, 58),
			BackgroundTransparency = 0,
			BorderSizePixel = 0,
			ScaleType = Enum.ScaleType.Crop,
			ZIndex = 6,
			Parent = footer,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = avatar })
		task.spawn(function()
			local ok, img = pcall(function()
				return Players:GetUserThumbnailAsync(localPlayer.UserId, Enum.ThumbnailType.HeadShot, Enum.ThumbnailSize.Size48x48)
			end)
			if ok and img then
				avatar.Image = img
			end
		end)
		local shownName = tostring(localPlayer.Name)
		if #shownName > 4 then
			shownName = shownName:sub(1, 2) .. string.rep("•", #shownName - 4) .. shownName:sub(-2)
		end
		fn6("TextLabel", {
			Name = "UserName",
			Size = UDim2.new(1, -80, 1, 0),
			Position = UDim2.fromOffset(46, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = shownName,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd,
			TextSize = 16,
			ZIndex = 6,
			Parent = footer,
		})
		fn6("TextLabel", {
			Name = "UserChevron",
			Size = UDim2.fromOffset(20, 46),
			Position = UDim2.new(1, -24, 0, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = "↕",
			TextColor3 = tbl6.SubText,
			TextSize = 14,
			ZIndex = 6,
			Parent = footer,
		})
	end
	local Frame7 = fn6("Frame", {
		Name = "ContentArea",
		Size = UDim2.new(1, -232, 1, -56),
		Position = UDim2.new(0, 232, 0, 56),
		BackgroundColor3 = Color3.fromRGB(9, 7, 8),
		BackgroundTransparency = 0,
		BorderSizePixel = 0,
		ZIndex = 4,
		Parent = Frame4,
	})
	fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = Frame7 })
	fn6("Frame", { Name = "SquareTop", Size = UDim2.new(1, 0, 0, 28), BackgroundColor3 = Color3.fromRGB(9, 7, 8), BorderSizePixel = 0, ZIndex = 4, Parent = Frame7 })
	fn6("Frame", { Name = "SquareLeft", Size = UDim2.new(0, 28, 1, 0), BackgroundColor3 = Color3.fromRGB(9, 7, 8), BorderSizePixel = 0, ZIndex = 4, Parent = Frame7 })
	local tbl9 = {}
	local tabCategory = {}
	local currentCategory = ""
	local tbl10 = {}
	-- ช่องค้นหาแท็บ (บนสุดของแถบด้านซ้าย)
	do
		local searchBox = fn6("Frame", {
			Name = "SearchBox",
			Size = UDim2.new(1, -16, 0, 34),
			Position = UDim2.fromOffset(8, 10),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			ZIndex = 5,
			Parent = Frame6,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 9), Parent = searchBox })
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = searchBox })
		local lens = fn6("Frame", {
			Name = "SearchLens",
			Size = UDim2.fromOffset(11, 11),
			Position = UDim2.fromOffset(11, 9),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			ZIndex = 6,
			Parent = searchBox,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = lens })
		fn6("UIStroke", { Color = tbl6.SubText, Thickness = 1.6, Parent = lens })
		local handle = fn6("Frame", {
			Name = "SearchHandle",
			Size = UDim2.fromOffset(2, 6),
			Position = UDim2.fromOffset(22.5, 20.5),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Rotation = -45,
			BackgroundColor3 = tbl6.SubText,
			BorderSizePixel = 0,
			ZIndex = 6,
			Parent = searchBox,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = handle })
		local searchInput = fn6("TextBox", {
			Name = "SearchInput",
			Size = UDim2.new(1, -40, 1, 0),
			Position = UDim2.fromOffset(32, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = "",
			PlaceholderText = "Search",
			PlaceholderColor3 = tbl6.SubText,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 15,
			ClearTextOnFocus = false,
			ZIndex = 6,
			Parent = searchBox,
		})
		local function applyTabFilter()
			local q = (searchInput.Text:gsub("^%s+", ""))
			q = string.lower((q:gsub("%s+$", "")))
			local shown = {}
			for name, btn in pairs(tbl9) do
				local cat = tabCategory[name] or ""
				local ok = q == ""
					or string.find(string.lower(name), q, 1, true) ~= nil
					or string.find(string.lower(cat), q, 1, true) ~= nil
				btn.Visible = ok
				if ok then
					shown[cat] = true
				end
			end
			for _, child in ipairs(ScrollingFrame:GetChildren()) do
				if child:IsA("TextLabel") and string.sub(child.Name, -8) == "Category" then
					child.Visible = shown[string.sub(child.Name, 1, -9)] == true
				end
			end
		end
		searchInput:GetPropertyChangedSignal("Text"):Connect(applyTabFilter)
	end
	local function fn20(arg)
		if LrapX_SetCrumb then pcall(LrapX_SetCrumb, tabCategory[arg], arg) end
		for k, v5 in pairs(tbl10) do
			v5.Visible = k == arg
		end
		for k, v5 in pairs(tbl9) do
			local label3 = v5:FindFirstChild("Label")
			local icon = v5:FindFirstChild("Icon")
			if k == arg then
				local tbl11 = { BackgroundColor3 = tbl6.AccentDim, BackgroundTransparency = 0 }
				fn8(v5, TweenInfo.new(0.15), tbl11)
				if label3 then
					label3.TextColor3 = tbl6.Text
				end
			else
				local tbl11 = { BackgroundColor3 = tbl6.Panel, BackgroundTransparency = 1 }
				fn8(v5, TweenInfo.new(0.15), tbl11)
				if label3 then
					label3.TextColor3 = tbl6.Text
				end
			end
		end
	end
	local function fn21(arg, arg2, arg3, arg4)
		local TextButton2 = fn6("TextButton", {
			Name = arg .. "Button",
			Size = UDim2.new(1, 0, 0, 38),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 1,
			AutoButtonColor = false,
			Text = "",
			LayoutOrder = arg3,
			ZIndex = 5,
			Parent = ScrollingFrame,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 9), Parent = TextButton2 })
		-- ไอคอนแท็บ: กล่องมุมโค้งสีสันเหมือนในรูปตัวอย่าง + ไอคอนสีขาวข้างใน
		local iconBox = fn6("Frame", {
			Name = "IconBox",
			Size = UDim2.fromOffset(30, 30),
			Position = UDim2.fromOffset(6, 4),
			BackgroundColor3 = arg4 or Color3.fromRGB(88, 101, 242),
			BorderSizePixel = 0,
			ZIndex = 6,
			Parent = TextButton2,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 8), Parent = iconBox })
		fn6("ImageLabel", {
			Name = "IconGlyph",
			Size = UDim2.fromOffset(22, 22),
			Position = UDim2.fromScale(0.5, 0.5),
			AnchorPoint = Vector2.new(0.5, 0.5),
			BackgroundTransparency = 1,
			Image = arg2 or "",
			ImageColor3 = Color3.fromRGB(254, 254, 254),
			ScaleType = Enum.ScaleType.Fit,
			ZIndex = 7,
			Parent = iconBox,
		})
		fn6("TextLabel", {
			Name = "Label",
			Size = UDim2.new(1, -50, 1, 0),
			Position = UDim2.fromOffset(44, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			ZIndex = 6,
			Parent = TextButton2,
		})
		tbl9[arg] = TextButton2
		tabCategory[arg] = currentCategory
		local ScrollingFrame2 = fn6("ScrollingFrame", {
			Name = arg .. "Page",
			Size = UDim2.fromScale(1, 1),
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			ScrollBarThickness = 3,
			ScrollBarImageColor3 = tbl6.SubText,
			CanvasSize = UDim2.fromScale(0, 0),
			AutomaticCanvasSize = Enum.AutomaticSize.Y,
			Visible = false,
			ZIndex = 4,
			Parent = Frame7,
		})
		fn6("UIPadding", {
			PaddingTop = UDim.new(0, 16),
			PaddingLeft = UDim.new(0, 16),
			PaddingRight = UDim.new(0, 16),
			PaddingBottom = UDim.new(0, 20),
			Parent = ScrollingFrame2,
		})
		fn6("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = ScrollingFrame2 })
		tbl10[arg] = ScrollingFrame2
		TextButton2.MouseButton1Click:Connect(function()
			fn20(arg)
		end)
		return ScrollingFrame2
	end
	-- หัวข้อหมวดหมู่ในแถบด้านซ้าย (เหมือนคำว่า Farming ในรูปตัวอย่าง)
	local function fnCategory(name, order)
		currentCategory = name
		local header = fn6("TextLabel", {
			Name = name .. "Category",
			Size = UDim2.new(1, 0, 0, 30),
			BackgroundTransparency = 1,
			Font = Enum.Font.GothamBold,
			Text = name,
			TextColor3 = tbl6.SubText,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextYAlignment = Enum.TextYAlignment.Bottom,
			TextSize = 15,
			LayoutOrder = order,
			ZIndex = 6,
			Parent = ScrollingFrame,
		})
		fn6("UIPadding", { PaddingLeft = UDim.new(0, 10), PaddingBottom = UDim.new(0, 3), Parent = header })
		return header
	end
	fn12 = function(arg, arg2)
		return fn6("TextLabel", {
			Size = UDim2.new(1, 0, 0, 26),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 18,
			Parent = arg,
		})
	end
	local function fn22(arg, arg2, arg3)
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, 52),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = Frame8 })
		fn6("TextLabel", {
			Size = UDim2.new(1, -20, 0, 22),
			Position = UDim2.fromOffset(14, 6),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.SubText,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 15,
			Parent = Frame8,
		})
		fn6("TextLabel", {
			Size = UDim2.new(1, -20, 0, 18),
			Position = UDim2.fromOffset(14, 28),
			BackgroundTransparency = 1,
			Font = gotham,
			Text = arg3,
			TextColor3 = tbl6.SubText,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 12,
			Parent = Frame8,
		})
		return Frame8
	end
	fn13 = function(arg, arg2, arg3)
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, 64),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = Frame8 })
		fn6("TextLabel", {
			Size = UDim2.new(1, -50, 0, 22),
			Position = UDim2.fromOffset(14, 9),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = Frame8,
		})
		local TextLabel2 = fn6("TextLabel", {
			Size = UDim2.new(1, -50, 0, 18),
			Position = UDim2.fromOffset(14, 33),
			BackgroundTransparency = 1,
			Font = gotham,
			Text = arg3,
			TextColor3 = tbl6.Desc,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd,
			TextSize = 13,
			Parent = Frame8,
		})
		fn6("ImageLabel", {
			Size = UDim2.fromOffset(16, 16),
			Position = UDim2.new(1, -32, 0.5, -8),
			BackgroundTransparency = 1,
			Image = "rbxassetid://10734903978",
			ImageColor3 = Color3.fromRGB(160, 165, 175),
			ScaleType = Enum.ScaleType.Fit,
			Parent = Frame8,
		})
		return {
			Set = function(arg4, text)
				TextLabel2.Text = text
			end,
			Label = TextLabel2,
		}
	end
	-- การ์ดแบบกลุ่ม (หัวข้อ + คำอธิบาย + แถวที่ติดกันในกรอบเดียว) เหมือนหมวด Live ในรูปตัวอย่าง
	local function fnAddDesc(parent, desc, x, y, sw, so)
		return fn6("TextLabel", {
			Name = "Desc",
			Size = UDim2.new(sw, so, 0, 18),
			Position = UDim2.fromOffset(x, y),
			BackgroundTransparency = 1,
			Font = gotham,
			Text = desc,
			TextColor3 = tbl6.Desc,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd,
			TextSize = 13,
			Parent = parent,
		})
	end
	local function fnLiveGroup(parent, title, subtitle, rows)
		local holder = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, 0),
			AutomaticSize = Enum.AutomaticSize.Y,
			BackgroundTransparency = 1,
			BorderSizePixel = 0,
			Parent = parent,
		})
		fn6("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder, Parent = holder })
		fn6("TextLabel", {
			Size = UDim2.new(1, 0, 0, 26), BackgroundTransparency = 1, Font = gothamMedium, Text = title,
			TextColor3 = tbl6.Text, TextXAlignment = Enum.TextXAlignment.Left, TextSize = 18, LayoutOrder = 1, Parent = holder,
		})
		fn6("TextLabel", {
			Size = UDim2.new(1, 0, 0, 20), BackgroundTransparency = 1, Font = gotham, Text = subtitle,
			TextColor3 = tbl6.SubText, TextXAlignment = Enum.TextXAlignment.Left, TextSize = 14, LayoutOrder = 2, Parent = holder,
		})
		local rowHeight = 62
		local card = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, #rows * rowHeight),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			LayoutOrder = 3,
			Parent = holder,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = card })
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = card })
		local values = {}
		for i, row in ipairs(rows) do
			local y = (i - 1) * rowHeight
			if i > 1 then
				fn6("Frame", { Size = UDim2.new(1, -2, 0, 1), Position = UDim2.new(0, 1, 0, y), BackgroundColor3 = tbl6.Stroke, BackgroundTransparency = 0.45, BorderSizePixel = 0, Parent = card })
			end
			fn6("TextLabel", {
				Size = UDim2.new(0.6, 0, 0, 22), Position = UDim2.fromOffset(14, y + 9), BackgroundTransparency = 1,
				Font = gothamMedium, Text = row[1], TextColor3 = tbl6.Text, TextXAlignment = Enum.TextXAlignment.Left, TextSize = 16, Parent = card,
			})
			fn6("TextLabel", {
				Size = UDim2.new(0.6, 0, 0, 18), Position = UDim2.fromOffset(14, y + 33), BackgroundTransparency = 1,
				Font = gotham, Text = row[2], TextColor3 = tbl6.Desc, TextXAlignment = Enum.TextXAlignment.Left, TextSize = 13, Parent = card,
			})
			values[i] = fn6("TextLabel", {
				Size = UDim2.new(0.4, -14, 0, rowHeight), Position = UDim2.new(0.6, 0, 0, y), BackgroundTransparency = 1,
				Font = gotham, Text = row[3], TextColor3 = tbl6.Text, TextXAlignment = Enum.TextXAlignment.Right, TextSize = 16, Parent = card,
			})
		end
		return values
	end
	-- ===== ตัวควบคุมในแต่ละแท็บ (ปุ่ม / สวิตช์ / สไลเดอร์) ขนาดใหญ่เท่าตัวอย่าง + คำอธิบายสีเทาใต้ชื่อ =====
	fn14 = function(arg, arg2, arg3)
		local hasDesc = LrapX_DescMap[arg2] ~= nil
		local TextButton2 = fn6("TextButton", {
			Size = UDim2.new(1, 0, 0, hasDesc and 64 or 50),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			AutoButtonColor = false,
			Font = gothamMedium,
			Text = "",
			TextColor3 = tbl6.SubText,
			TextSize = 16,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = TextButton2 })
		fn7(TextButton2)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = TextButton2 })
		fn6("TextLabel", {
			Size = hasDesc and UDim2.new(1, -48, 0, 22) or UDim2.new(1, -48, 1, 0),
			Position = hasDesc and UDim2.fromOffset(14, 9) or UDim2.fromOffset(14, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = TextButton2,
		})
		if hasDesc then fnAddDesc(TextButton2, LrapX_DescMap[arg2], 14, 33, 1, -48) end
		fn6("ImageLabel", {
			Size = UDim2.fromOffset(16, 16),
			Position = UDim2.new(1, -32, 0.5, -8),
			BackgroundTransparency = 1,
			Image = "rbxassetid://10734903978",
			ImageColor3 = tbl6.IconGray,
			ScaleType = Enum.ScaleType.Fit,
			Parent = TextButton2,
		})
		TextButton2.MouseEnter:Connect(function()
			local tbl11 = { BackgroundTransparency = 0, BackgroundColor3 = tbl6.PanelLight }
			fn8(TextButton2, TweenInfo.new(0.15), tbl11)
		end)
		TextButton2.MouseLeave:Connect(function()
			local tbl11 = { BackgroundTransparency = 0.18, BackgroundColor3 = tbl6.Panel }
			fn8(TextButton2, TweenInfo.new(0.15), tbl11)
		end)
		TextButton2.MouseButton1Click:Connect(function()
			if arg3 then
				arg3()
			end
		end)
		return TextButton2
	end
	fn15 = function(arg, arg2, arg3, arg4)
		local flag8 = arg3 or false
		local hasDesc = LrapX_DescMap[arg2] ~= nil
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, hasDesc and 64 or 50),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.35, Parent = Frame8 })
		fn6("TextLabel", {
			Size = hasDesc and UDim2.new(1, -80, 0, 22) or UDim2.new(1, -80, 1, 0),
			Position = hasDesc and UDim2.fromOffset(14, 9) or UDim2.fromOffset(14, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = Frame8,
		})
		if hasDesc then fnAddDesc(Frame8, LrapX_DescMap[arg2], 14, 33, 1, -80) end
		local TextButton2 = fn6("TextButton", {
			Size = UDim2.fromOffset(46, 26),
			Position = UDim2.new(1, -60, 0.5, -13),
			BackgroundColor3 = flag8 and tbl6.Blue or tbl6.ToggleOff,
			Text = "",
			AutoButtonColor = false,
			BorderSizePixel = 0,
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = TextButton2 })
		local Frame9 = fn6("Frame", {
			Size = UDim2.fromOffset(20, 20),
			Position = flag8 and UDim2.new(1, -23, 0.5, -10) or UDim2.new(0, 3, 0.5, -10),
			BackgroundColor3 = tbl6.Panel,
			BorderSizePixel = 0,
			Parent = TextButton2,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = Frame9 })
		TextButton2.MouseButton1Click:Connect(function()
			flag8 = not flag8
			fn8(TextButton2, TweenInfo.new(0.2), { BackgroundColor3 = flag8 and tbl6.Blue or tbl6.ToggleOff })
			fn8(Frame9, TweenInfo.new(0.2), { Position = flag8 and UDim2.new(1, -23, 0.5, -10) or UDim2.new(0, 3, 0.5, -10) })
			if arg4 then
				arg4(flag8)
			end
		end)
		return {
			Frame = Frame8,
			Set = function(arg5, arg6)
				flag8 = arg6 and true or false
				TextButton2.BackgroundColor3 = flag8 and tbl6.Blue or tbl6.ToggleOff
				Frame9.Position = flag8 and UDim2.new(1, -23, 0.5, -10) or UDim2.new(0, 3, 0.5, -10)
			end,
		}
	end
	fn16 = function(arg, arg2, arg3, arg4, arg5, arg6)
		local n11 = arg5 or arg3
		local hasDesc = LrapX_DescMap[arg2] ~= nil
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, hasDesc and 84 or 62),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.2, Parent = Frame8 })
		local TextLabel2 = fn6("TextLabel", {
			Size = UDim2.new(1, -24, 0, 22),
			Position = UDim2.fromOffset(14, 8),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = LrapX_T(arg2) .. ": " .. n11,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = Frame8,
		})
		if hasDesc then fnAddDesc(Frame8, LrapX_DescMap[arg2], 14, 31, 1, -24) end
		local Frame9 = fn6("Frame", {
			Name = "SliderTrack",
			Size = UDim2.new(1, -28, 0, 6),
			Position = UDim2.fromOffset(14, hasDesc and 63 or 44),
			BackgroundColor3 = tbl6.Track,
			BorderSizePixel = 0,
			Active = true,
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = Frame9 })
		local Frame10 = fn6("Frame", {
			Name = "SliderFill",
			Size = UDim2.new((n11 - arg3) / math.max(arg4 - arg3, 1), 0, 1, 0),
			BackgroundColor3 = tbl6.Blue,
			BorderSizePixel = 0,
			Parent = Frame9,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = Frame10 })
		local Frame11 = fn6("Frame", {
			Name = "SliderKnob",
			Size = UDim2.fromOffset(18, 18),
			Position = UDim2.new((n11 - arg3) / math.max(arg4 - arg3, 1), -9, 0.5, 0),
			AnchorPoint = Vector2.new(0, 0.5),
			BackgroundColor3 = tbl6.Panel,
			BorderSizePixel = 0,
			ZIndex = 5,
			Active = true,
			Parent = Frame9,
		})
		fn6("UICorner", { CornerRadius = UDim.new(1, 0), Parent = Frame11 })
		fn6("UIStroke", { Color = tbl6.Blue, Thickness = 2, Parent = Frame11 })
		local flag8 = false
		local function fn23(arg7)
			n11 = math.clamp(math.floor(arg7 + 0.5), arg3, arg4)
			local n12 = (n11 - arg3) / math.max(arg4 - arg3, 1)
			Frame10.Size = UDim2.new(n12, 0, 1, 0)
			Frame11.Position = UDim2.new(n12, -9, 0.5, 0)
			TextLabel2.Text = LrapX_T(arg2) .. ": " .. n11
		end
		local function fn24(arg7)
			fn23(arg3 + (arg4 - arg3) * math.clamp((arg7.Position.X - Frame9.AbsolutePosition.X) / math.max(Frame9.AbsoluteSize.X, 1), 0, 1))
			if arg6 then
				arg6(n11)
			end
		end
		Frame9.InputBegan:Connect(function(input)
			if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
				flag8 = true
				fn24(input)
			end
		end)
		Frame11.InputBegan:Connect(function(input)
			if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
				flag8 = true
			end
		end)
		UserInputService.InputChanged:Connect(function(input)
			if flag8 and (input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch) then
				fn24(input)
			end
		end)
		UserInputService.InputEnded:Connect(function(input)
			if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
				flag8 = false
			end
		end)
		return {
			Set = function(arg7, arg8)
				fn23(arg8)
			end,
			-- เปลี่ยนค่าสูงสุดของสไลเดอร์ระหว่างใช้งาน (ใช้กับ Chips per purchase ที่สูงสุด = ช่องว่างกระเป๋าแบบเรียลไทม์)
			SetMax = function(arg7, newMax)
				arg4 = math.max(arg3, math.floor(tonumber(newMax) or arg4))
				fn23(n11)
			end,
			Frame = Frame8,
		}
	end
	local function ThaiDisplayName(value)
		if LrapX_Lang == "EN" then return LrapX_EnNames[tostring(value)] or LrapX_T(value) end
		local names = {
			["Smart Select"] = "เลือกอัตโนมัติ",
			["Sky"] = "บนฟ้า",
			["Full Underground"] = "ใต้ดินเต็มรูปแบบ",
			["Normal"] = "ปกติ",
			["FishingRodUltimate"] = "คันเบ็ดขั้นสูงสุด",
			["FishingRodAdvanced"] = "คันเบ็ดขั้นสูง",
			["FishingRodPro"] = "คันเบ็ดมืออาชีพ",
			["FishingRodRegular"] = "คันเบ็ดทั่วไป",
			["Advanced Fishing rod"] = "คันเบ็ดขั้นสูง",
			["Advanced Fishing Rod"] = "คันเบ็ดขั้นสูง",
			["Ultimate Fishing rod"] = "คันเบ็ดขั้นสูงสุด",
			["Pro Fishing rod"] = "คันเบ็ดมืออาชีพ",
			["Regular Fishing rod"] = "คันเบ็ดทั่วไป",
			["PrawntecUltimate"] = "เหยื่อกุ้งขั้นสูงสุด",
			["PrawntecPro"] = "เหยื่อกุ้งมืออาชีพ",
			["PrawntecRegular"] = "เหยื่อกุ้งทั่วไป",
			["WormtecUltimate"] = "เหยื่อหนอนขั้นสูงสุด",
			["WormtecPro"] = "เหยื่อหนอนมืออาชีพ",
			["WormtecRegular"] = "เหยื่อหนอนทั่วไป",
			["Bike"] = "มอเตอร์ไซค์",
			["Car"] = "รถยนต์",
			["Level 1 +"] = "เลเวล 1 ขึ้นไป",
			["Level 10 +"] = "เลเวล 10 ขึ้นไป",
			["Level 40 +"] = "เลเวล 40 ขึ้นไป",
			["Level 70 +"] = "เลเวล 70 ขึ้นไป",
			["Bass"] = "ปลากะพง (Bass)",
			["Perch"] = "ปลาเพิร์ช (Perch)",
			["Salmon"] = "ปลาแซลมอน (Salmon)",
			["Northern Pike"] = "ปลานอร์เทิร์นไพค์ (Northern Pike)",
			["Dolphinfish"] = "ปลาโดราโด (Dolphinfish)",
			["Coelacanth"] = "ปลาซีลาแคนท์ (Coelacanth)",
			["Tuna"] = "ปลาทูน่า (Tuna)",
			["Sailfish"] = "ปลากระโทงใบ (Sailfish)",
			["Marlin"] = "ปลามาร์ลิน (Marlin)",
		}
		return names[tostring(value)] or tostring(value)
	end
	local function fn23(arg, arg2, arg3, arg4, arg5)
		arg3 = arg3 or { "Smart Select" }
		local v5 = arg4 or arg3[1]
		local flag8 = false
		local hasDesc = LrapX_DescMap[arg2] ~= nil
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, hasDesc and 64 or 50),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			ZIndex = 8,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.2, Parent = Frame8 })
		fn6("TextLabel", {
			Size = hasDesc and UDim2.new(0.48, 0, 0, 22) or UDim2.new(0.48, 0, 1, 0),
			Position = hasDesc and UDim2.fromOffset(14, 9) or UDim2.fromOffset(14, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = Frame8,
		})
		if hasDesc then fnAddDesc(Frame8, LrapX_DescMap[arg2], 14, 33, 0.48, 0) end
		local TextButton2 = fn6("TextButton", {
			Name = "ValueChip",
			Size = UDim2.new(0.48, -10, 0, 30),
			Position = UDim2.new(0.52, 0, 0.5, -15),
			BackgroundColor3 = tbl6.PanelLight,
			AutoButtonColor = false,
			Font = gotham,
			Text = ThaiDisplayName(v5),
			TextColor3 = tbl6.SubText,
			TextSize = 14,
			TextTruncate = Enum.TextTruncate.AtEnd,
			ZIndex = 9,
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 7), Parent = TextButton2 })
		local fn24 = nil
		local ScrollingFrame2 = fn6("ScrollingFrame", {
			Size = UDim2.new(0.48, -10, 0, 0),
			Position = UDim2.new(0.52, 0, 1, 2),
			BackgroundColor3 = tbl6.Panel,
			BorderSizePixel = 0,
			Visible = false,
			ZIndex = 30,
			ScrollBarThickness = 3,
			AutomaticCanvasSize = Enum.AutomaticSize.Y,
			CanvasSize = UDim2.new(),
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 8), Parent = ScrollingFrame2 })
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Parent = ScrollingFrame2 })
		fn6("UIListLayout", { Padding = UDim.new(0, 2), SortOrder = Enum.SortOrder.LayoutOrder, Parent = ScrollingFrame2 })
		local function fn25(arg6)
			arg3 = arg6 or arg3
			for _, child in ipairs(ScrollingFrame2:GetChildren()) do
				if child:IsA("TextButton") then
					child:Destroy()
				end
			end
			for _, v6 in ipairs(arg3) do
				fn6("TextButton", {
					Size = UDim2.new(1, -4, 0, 28),
					BackgroundTransparency = 1,
					Font = gotham,
					Text = ThaiDisplayName(v6),
					TextColor3 = tbl6.SubText,
					TextSize = 14,
					ZIndex = 31,
					Parent = ScrollingFrame2,
				}).MouseButton1Click:Connect(function()
					v5 = v6
					TextButton2.Text = ThaiDisplayName(v6)
					fn24()
					if arg5 then
						arg5(v6)
					end
				end)
			end
		end
		fn25(arg3)
		fn24 = function()
			flag8 = false
			ScrollingFrame2.Visible = false
			ScrollingFrame2.Size = UDim2.new(0.48, -10, 0, 0)
			Frame8.ZIndex = 8
		end
		TextButton2.MouseButton1Click:Connect(function()
			local flag9 = not flag8
			fn5()
			if flag9 then
				flag8 = true
				ScrollingFrame2.Visible = true
				ScrollingFrame2.Size = UDim2.new(0.48, -10, 0, math.min(150, #arg3 * 30))
				Frame8.ZIndex = 40
			end
		end)
		table.insert(tbl5, { close = fn24 })
		return {
			Set = function(arg6, arg7)
				v5 = arg7
				TextButton2.Text = ThaiDisplayName(arg7)
			end,
			SetValues = function(arg6, arg7)
				fn25(arg7)
			end,
			Get = function()
				return v5
			end,
			Destroy = function()
				Frame8:Destroy()
			end,
			Frame = Frame8,
		}
	end
	LrapX_Dropdown = fn23
	-- เมนู Select หลายตัวเลือก หน้าตาและการทำงานเหมือน Rod Type (กดช่องเพื่อเปิดรายการ แล้วติ๊กเลือกได้หลายชนิด)
	local function fnMultiDropdown(arg, arg2, options, getSel, onChange)
		local flag8 = false
		local hasDesc = LrapX_DescMap[arg2] ~= nil
		local Frame8 = fn6("Frame", {
			Size = UDim2.new(1, 0, 0, hasDesc and 64 or 50),
			BackgroundColor3 = tbl6.Panel,
			BackgroundTransparency = 0.18,
			BorderSizePixel = 0,
			ZIndex = 8,
			Parent = arg,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 12), Parent = Frame8 })
		fn7(Frame8)
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.2, Parent = Frame8 })
		fn6("TextLabel", {
			Size = hasDesc and UDim2.new(0.48, 0, 0, 22) or UDim2.new(0.48, 0, 1, 0),
			Position = hasDesc and UDim2.fromOffset(14, 9) or UDim2.fromOffset(14, 0),
			BackgroundTransparency = 1,
			Font = gothamMedium,
			Text = arg2,
			TextColor3 = tbl6.Text,
			TextXAlignment = Enum.TextXAlignment.Left,
			TextSize = 16,
			Parent = Frame8,
		})
		if hasDesc then fnAddDesc(Frame8, LrapX_DescMap[arg2], 14, 33, 0.48, 0) end
		local chip = fn6("TextButton", {
			Name = "ValueChip",
			Size = UDim2.new(0.48, -10, 0, 30),
			Position = UDim2.new(0.52, 0, 0.5, -15),
			BackgroundColor3 = tbl6.PanelLight,
			AutoButtonColor = false,
			Font = gotham,
			Text = "",
			TextColor3 = tbl6.SubText,
			TextSize = 14,
			TextTruncate = Enum.TextTruncate.AtEnd,
			ZIndex = 9,
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 7), Parent = chip })
		local list = fn6("ScrollingFrame", {
			Size = UDim2.new(0.48, -10, 0, 0),
			Position = UDim2.new(0.52, 0, 1, 2),
			BackgroundColor3 = tbl6.Panel,
			BorderSizePixel = 0,
			Visible = false,
			ZIndex = 30,
			ScrollBarThickness = 3,
			AutomaticCanvasSize = Enum.AutomaticSize.Y,
			CanvasSize = UDim2.new(),
			Parent = Frame8,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 8), Parent = list })
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Parent = list })
		fn6("UIListLayout", { Padding = UDim.new(0, 2), SortOrder = Enum.SortOrder.LayoutOrder, Parent = list })
		local rows = {}
		local function refresh()
			local sel = getSel()
			local picked = {}
			for _, name in ipairs(options) do
				local on = sel[name] == true
				if on then table.insert(picked, name) end
				if rows[name] then
					rows[name].Text = (on and "✓  " or "□  ") .. ThaiDisplayName(name)
					rows[name].TextColor3 = on and tbl6.Blue or tbl6.SubText
				end
			end
			-- ช่องแสดงค่า: แสดงชื่อปลาที่เลือก (เหมือน Rod Type ที่แสดงชื่อที่เลือก)
			if #picked == 0 then
				chip.Text = "Select fish"
			elseif #picked <= 2 then
				chip.Text = table.concat(picked, ", ")
			else
				chip.Text = picked[1] .. ", " .. picked[2] .. " +" .. (#picked - 2)
			end
		end
		for index, name in ipairs(options) do
			local row = fn6("TextButton", {
				Size = UDim2.new(1, -4, 0, 28),
				BackgroundTransparency = 1,
				Font = gotham,
				Text = "",
				TextColor3 = tbl6.SubText,
				TextSize = 14,
				TextXAlignment = Enum.TextXAlignment.Left,
				ZIndex = 31,
				LayoutOrder = index,
				Parent = list,
			})
			fn6("UIPadding", { PaddingLeft = UDim.new(0, 8), Parent = row })
			rows[name] = row
			row.MouseButton1Click:Connect(function()
				local sel = getSel()
				sel[name] = not (sel[name] == true)
				refresh()
				if onChange then onChange(name, sel[name]) end
			end)
		end
		local function closeList()
			flag8 = false
			list.Visible = false
			list.Size = UDim2.new(0.48, -10, 0, 0)
			Frame8.ZIndex = 8
		end
		chip.MouseButton1Click:Connect(function()
			local opening = not flag8
			fn5()
			if opening then
				flag8 = true
				list.Visible = true
				list.Size = UDim2.new(0.48, -10, 0, math.min(150, #options * 30))
				Frame8.ZIndex = 40
			end
		end)
		table.insert(tbl5, { close = closeList })
		refresh()
		return { Frame = Frame8, Refresh = refresh, Close = closeList }
	end
	-- [FIX ฟาร์มผักร่วมกับทุกอาชีพ] ตัวกลางเช็กว่า "มีอาชีพไหนเปิดอยู่" (Stocker / Swiper / อาชีพที่เพิ่มทีหลัง)
	-- อาชีพใหม่: ใส่ฟังก์ชันที่คืน true ตอนกำลังทำงานลงใน LrapX_ExtraJobs เช่น table.insert(LrapX_ExtraJobs, function() return MyJob.Running end)
	-- แล้วเรียก LrapX_JobFarmEnsure(isAlive) ตอนเริ่มอาชีพ + LrapX_JobFarmTick() ในลูปอาชีพ (ตอนไม่ได้ถือของ/ไม่ได้ล็อกงาน)
	LrapX_ExtraJobs = LrapX_ExtraJobs or {}
	function LrapX_AnyJobRunning()
		if LrapX_Stocker and LrapX_Stocker.Running then return true end
		if LrapX_Swiper and LrapX_Swiper.Running then return true end
		for _, fnJob in ipairs(LrapX_ExtraJobs) do
			local okJ, running = pcall(fnJob)
			if okJ and running then return true end
		end
		return false
	end
	-- ประกาศตัวแปรงานเสริมไว้ก่อน เพื่อสร้างแท็บตั้งแต่ช่วงสร้างเมนู UI
	local shelfJobRunning = false
	local manualShelfJobActive = false
	local RunShelfStockingJob
	-- หมวด Stats
	fnCategory("Stats", 0)
	local Statistics = fn21("Statistics", "rbxassetid://86293753285886", 1, Color3.fromRGB(10, 132, 255))
	local Money = fn21("Finance", "rbxassetid://126171444275030", 2, Color3.fromRGB(48, 190, 88))
	-- หมวด Farming
	fnCategory("Farming", 10)
	local JobsFarm = fn21("Jobs", "rbxassetid://127807073430318", 11, Color3.fromRGB(255, 170, 40))
	local FishFarm = fn21("Fishing", "rbxassetid://92343359706472", 12, Color3.fromRGB(0, 160, 190))
	LrapX_SwiperTab = fn21("Swiper", "rbxassetid://80374781295543", 13, Color3.fromRGB(235, 90, 90))
	local FarmTab = fn21("Farm", "rbxassetid://91046040960469", 14, Color3.fromRGB(95, 190, 80))
	local JobTab = fn21("Stocker", "rbxassetid://89907438526909", 15, Color3.fromRGB(205, 140, 55))
	local JanitorTab = fn21("Janitor", "rbxassetid://94233951641925", 16, Color3.fromRGB(90, 160, 235))
	local CookTab = fn21("Cook", "rbxassetid://77149963608997", 17, Color3.fromRGB(240, 120, 60))
	-- หมวด Marketplace
	fnCategory("Marketplace", 18)
	LrapX_MarketTab = fn21("Marketplace", "rbxassetid://126171444275030", 19, Color3.fromRGB(255, 130, 60))
	-- ===== เปลี่ยนโมเดลรถที่ขับอยู่ (เห็นเฉพาะฝั่งเรา) : โมเดลจาก ReplicatedStorage.Items.car =====
	fn12(LrapX_MarketTab, "เปลี่ยนโมเดลรถ (Car Model)")
	do
		local CAR_TAG = "LrapX_CarSkin"
		local hiddenOrig = setmetatable({}, { __mode = "k" })
		local selected
		local spinConn
		local soundConn
		local addConn
		local animConn
		local animTracks = {}
		local mutedVol = setmetatable({}, { __mode = "k" })
		local muteGroup
		local applying = false
		local bodyConn
		local bodyJoints = {} -- [Motor6D] = C0 เดิม (ไว้คืนค่าตอนลงรถ/คืนรถเดิม)
		local function restoreBody()
			for j, c0 in pairs(bodyJoints) do
				pcall(function() j.C0 = c0 end)
				bodyJoints[j] = nil
			end
		end
		-- [ปุ่มขึ้นรถ] ไม่ย้าย/ซ่อน/ทำสำเนาปุ่มของเกม (เคยทำให้ปุ่มหาย) ทำแค่ขยับ Attachment ที่ปุ่มติดอยู่ (ฝั่งเราเท่านั้น)
		-- ถ้าปุ่มของเกมไม่ได้ติดกับ Attachment จะไม่แตะอะไรเลย ; คืนโมเดล = คืนตำแหน่งเดิม
		local promptUndo = {}
		local function restorePrompts()
			for i = #promptUndo, 1, -1 do
				local u = promptUndo[i]
				promptUndo[i] = nil
				pcall(function() u.att.Position = u.pos end)
			end
		end
		local copyStats = false -- คัดลอกความเร็วของโมเดลใหม่ (ปิดไว้ก่อน เพราะรถเร็วเกินเกมกำหนดแล้วติด Anti-Teleport)
		local statCapPct = 100 -- ค่าที่คัดลอกมาห้ามเกินกี่ % ของค่ารถเดิม
		local statUndo = {} -- ฟังก์ชันคืนค่าสถิติรถเดิม (ความเร็ว ฯลฯ) ตอนคืนโมเดล
		local function restoreStats()
			for i = #statUndo, 1, -1 do
				local u = statUndo[i]
				statUndo[i] = nil
				pcall(u)
			end
		end
		-- จุดต่ำสุด (ตามแกนบนของรถ) ของชิ้นส่วนที่มองเห็นจริง ใช้วัดว่าล้อแตะพื้นที่ระดับไหน
		local function lowestVisible(root, up)
			local best
			local list = root:GetDescendants()
			if root:IsA("BasePart") then list[#list + 1] = root end
			for _, p in ipairs(list) do
				if p:IsA("BasePart") and p.Transparency < 0.9 and p.Size.Magnitude > 0.4 then
					local cf, sz = p.CFrame, p.Size
					local ext = (math.abs(cf.RightVector:Dot(up)) * sz.X + math.abs(cf.UpVector:Dot(up)) * sz.Y + math.abs(cf.LookVector:Dot(up)) * sz.Z) / 2
					local low = cf.Position:Dot(up) - ext
					if not best or low < best then best = low end
				end
			end
			return best
		end
		local function getMuteGroup()
			if not muteGroup or not muteGroup.Parent then
				muteGroup = Instance.new("SoundGroup")
				muteGroup.Name = "LrapX_Mute"
				muteGroup.Volume = 0
				muteGroup.Parent = game:GetService("SoundService")
			end
			return muteGroup
		end
		local function getCarFolder()
			local items = ReplicatedStorage:FindFirstChild("Items")
			return items and items:FindFirstChild("car")
		end
		local function listCars()
			local names = {}
			local folder = getCarFolder()
			if folder then
				-- จำกัดให้เลือกได้เฉพาะรถที่กำหนด (เทียบชื่อแบบไม่สนตัวพิมพ์/เว้นวรรค)
				local allowed = { "turbolin", "c8", "hurricane", "cullivane", "callivane" }
				local function isAllowed(n)
					n = string.lower(n):gsub("[%s_%-]", "")
					for _, a in ipairs(allowed) do
						if n:find(a, 1, true) then return true end
					end
					return false
				end
				for _, c in ipairs(folder:GetChildren()) do
					if (c:IsA("Model") or c:IsA("BasePart")) and isAllowed(c.Name) then names[#names + 1] = c.Name end
				end
				table.sort(names)
			end
			if #names == 0 then names[1] = "(ไม่พบโมเดลรถ)" end
			return names
		end
		local function notify(msg)
			if ShowToast then pcall(ShowToast, "LrapX Hub", msg) else warn("[LrapX] " .. msg) end
		end
		local function currentCar()
			local v
			pcall(function() v = tbl13:GetOwnedVehicle() end)
			return v
		end
		local function clearSkin(car)
			if spinConn then spinConn:Disconnect() spinConn = nil end
			if soundConn then soundConn:Disconnect() soundConn = nil end
			if addConn then addConn:Disconnect() addConn = nil end
			if animConn then animConn:Disconnect() animConn = nil end
			if bodyConn then bodyConn:Disconnect() bodyConn = nil end
			restoreBody()
			restoreStats()
			restorePrompts()
			for k, t in pairs(animTracks) do
				pcall(function() t:Stop(0.1) end)
				animTracks[k] = nil
			end
			for snd, rec in pairs(mutedVol) do
				pcall(function() snd.SoundGroup = rec.grp end)
				mutedVol[snd] = nil
			end
			if muteGroup then pcall(function() muteGroup:Destroy() end) muteGroup = nil end
			if car then
				local old = car:FindFirstChild(CAR_TAG)
				if old then old:Destroy() end
			end
			for part in pairs(hiddenOrig) do
				pcall(function() part.LocalTransparencyModifier = 0 end)
				hiddenOrig[part] = nil
			end
		end
		-- หาเบาะ: VehicleSeat > Seat ที่ชื่อมี driv > Seat อื่น > ชิ้นส่วนที่ชื่อมีคำว่า seat
		local function findSeatRef(root)
			local firstSeat, nameSeat
			for _, d in ipairs(root:GetDescendants()) do
				if d:IsA("VehicleSeat") then return d end
				if d:IsA("Seat") then
					if string.find(string.lower(d.Name), "driv", 1, true) then return d end
					firstSeat = firstSeat or d
				elseif d:IsA("BasePart") and not nameSeat and string.find(string.lower(d.Name), "seat", 1, true) then
					nameSeat = d
				end
			end
			return firstSeat or nameSeat
		end
		-- ===== คัดลอกค่าความเร็ว/สมรรถนะจากโมเดลใหม่ไปใส่รถที่ขับอยู่ (ฝั่งเราเท่านั้น) =====
		local STAT_KEYS = { "speed", "accel", "torque", "power", "horse", "hp", "turn", "steer", "brake", "handl", "grip",
			"boost", "rpm", "gear", "drift", "tractio", "thrust", "velocity", "drag", "force" }
		local function isStatName(n)
			n = string.lower(tostring(n))
			for _, k in ipairs(STAT_KEYS) do
				if n:find(k, 1, true) then return true end
			end
			return false
		end
		local function capv(old, new)
			if type(old) ~= "number" or type(new) ~= "number" then return new end
			local lim = old * statCapPct / 100
			if old > 0 and new > lim then return lim end
			return new
		end
		local function relPath(root, inst)
			local parts = {}
			local a = inst
			while a and a ~= root do
				table.insert(parts, 1, a.Name)
				a = a.Parent
			end
			return table.concat(parts, "/")
		end
		local function findByPath(root, rp)
			local cur = root
			if rp == "" then return cur end
			for seg in string.gmatch(rp, "[^/]+") do
				cur = cur and cur:FindFirstChild(seg)
				if not cur then return nil end
			end
			return cur
		end
		local function applyStats(src, car, origSeat, name)
			if not copyStats then return 0 end
			local changes, cands = {}, {}
			local function note(label, old, new)
				changes[#changes + 1] = label .. ": " .. tostring(old) .. " -> " .. tostring(new)
			end
			-- 1) Attribute / NumberValue ที่ชื่อและตำแหน่งตรงกัน
			local tAttr, tVal = {}, {}
			local function scanTemplate(inst)
				local rp = relPath(src, inst)
				for k, v in pairs(inst:GetAttributes()) do
					if type(v) == "number" then
						tAttr[rp .. "@" .. k] = v
						if isStatName(k) and #cands < 40 then cands[#cands + 1] = (rp == "" and "" or rp) .. "@" .. k .. "=" .. tostring(v) end
					end
				end
				if inst:IsA("NumberValue") or inst:IsA("IntValue") then
					tVal[rp] = inst.Value
					if isStatName(inst.Name) and #cands < 40 then cands[#cands + 1] = rp .. "=" .. tostring(inst.Value) end
				end
			end
			scanTemplate(src)
			for _, d in ipairs(src:GetDescendants()) do scanTemplate(d) end
			local function applyOrig(inst)
				local rp = relPath(car, inst)
				for k, old in pairs(inst:GetAttributes()) do
					local new = tAttr[rp .. "@" .. k]
					if type(old) == "number" then new = capv(old, new) end
					if new ~= nil and type(old) == "number" and isStatName(k) and old ~= new then
						inst:SetAttribute(k, new)
						statUndo[#statUndo + 1] = function() inst:SetAttribute(k, old) end
						note((rp == "" and "car" or rp) .. "@" .. k, old, new)
					end
				end
				if (inst:IsA("NumberValue") or inst:IsA("IntValue")) and tVal[rp] ~= nil and isStatName(inst.Name) then
					local old, new = inst.Value, tVal[rp]
					new = capv(old, new)
					if old ~= new then
						inst.Value = new
						statUndo[#statUndo + 1] = function() inst.Value = old end
						note(rp, old, new)
					end
				end
			end
			applyOrig(car)
			for _, d in ipairs(car:GetDescendants()) do applyOrig(d) end
			-- 2) VehicleSeat: MaxSpeed / Torque / TurnSpeed
			local tSeat
			for _, d in ipairs(src:GetDescendants()) do
				if d:IsA("VehicleSeat") then tSeat = d break end
			end
			if tSeat and origSeat and origSeat:IsA("VehicleSeat") then
				for _, prop in ipairs({ "MaxSpeed", "Torque", "TurnSpeed" }) do
					local old, new = origSeat[prop], tSeat[prop]
					new = capv(old, new)
					cands[#cands + 1] = "VehicleSeat." .. prop .. "=" .. tostring(new)
					if old ~= new then
						origSeat[prop] = new
						statUndo[#statUndo + 1] = function() origSeat[prop] = old end
						note("VehicleSeat." .. prop, old, new)
					end
				end
			end
			-- 3) ModuleScript config (เช่น Tune/Stats) : ผสานเฉพาะค่าตัวเลขที่ชื่อเกี่ยวกับความเร็ว/แรง
			local function merge(ot, tt, path, depth)
				if depth > 4 then return end
				for k, v in pairs(tt) do
					local ov = ot[k]
					if type(v) == "number" and type(ov) == "number" and type(k) == "string" and isStatName(k) then
						if #cands < 40 then cands[#cands + 1] = path .. "." .. k .. "=" .. tostring(v) end
						v = capv(ov, v)
						if ov ~= v then
							ot[k] = v
							statUndo[#statUndo + 1] = function() ot[k] = ov end
							note(path .. "." .. k, ov, v)
						end
					elseif type(v) == "table" and type(ov) == "table" and v ~= ov then
						merge(ov, v, path .. "." .. tostring(k), depth + 1)
					end
				end
			end
			for _, tm in ipairs(src:GetDescendants()) do
				if tm:IsA("ModuleScript") then
					local rp = relPath(src, tm)
					local om = findByPath(car, rp)
					if om and om:IsA("ModuleScript") then
						local ok1, tt = pcall(require, tm)
						local ok2, ot = pcall(require, om)
						if ok1 and ok2 and type(tt) == "table" and type(ot) == "table" and tt ~= ot then
							pcall(merge, ot, tt, rp, 1)
						end
					end
				end
			end
			if #changes > 0 then
				warn("[LrapX] คัดลอกค่าความเร็ว/สมรรถนะจาก " .. tostring(name) .. " " .. #changes .. " ค่า:\n" .. table.concat(changes, "\n"))
			else
				warn("[LrapX] ไม่พบค่าความเร็วที่เทียบกันได้ระหว่างรถเดิมกับ " .. tostring(name)
					.. " | ค่าที่เกี่ยวข้องในโมเดลใหม่: " .. (#cands > 0 and table.concat(cands, ", ") or "(ไม่มี)"))
			end
			return #changes
		end
		local function applySkinInner(name, silent)
			local car = currentCar()
			if not car then notify("ไม่พบรถที่ขับอยู่ ให้นั่งรถก่อน") return end
			local folder = getCarFolder()
			local src = folder and folder:FindFirstChild(name)
			if not src then notify("ไม่พบโมเดล " .. tostring(name)) return end
			local base = car.PrimaryPart or car:FindFirstChildWhichIsA("BasePart", true)
			if not base then notify("รถไม่มีชิ้นส่วนหลัก") return end
			clearSkin(car)
			local skin = src:Clone()
			skin.Name = CAR_TAG
			-- จำตำแหน่งเบาะของโมเดลใหม่ไว้ก่อนลบ Seat ทิ้ง (ใช้จัดให้ตรงกับเบาะรถเดิม)
			local skinSeatCF, skinSeatSizeY
			do
				local ss = findSeatRef(skin)
				if ss then skinSeatCF, skinSeatSizeY = ss.CFrame, ss.Size.Y end
			end
			-- เบาะรถเดิม: ใช้เบาะที่ตัวละครนั่งอยู่จริงก่อน ไม่งั้นหาจากรถ
			local origSeat
			do
				local ch = localPlayer.Character
				local hm = ch and ch:FindFirstChildOfClass("Humanoid")
				local sp = hm and hm.SeatPart
				if sp and sp:IsDescendantOf(car) then origSeat = sp else origSeat = findSeatRef(car) end
			end
			-- ความเร็ว/สมรรถนะ: ใช้ค่าของโมเดลใหม่กับรถที่ขับอยู่ (คืนค่าเดิมตอนกด "คืนโมเดลรถเดิม")
			local okStat, nStat = pcall(applyStats, src, car, origSeat, name)
			if not okStat then warn("[LrapX] คัดลอกความเร็วไม่สำเร็จ: " .. tostring(nStat)) nStat = 0 end
			-- เก็บรายการ Animation ของโมเดลใหม่ไว้ก่อนลบอะไรทิ้ง (เก็บแค่ชื่อกับ id)
			local skinAnims = {}
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("Animation") and d.AnimationId ~= "" then
					skinAnims[#skinAnims + 1] = { name = d.Name, id = d.AnimationId }
				end
			end
			-- อนิเมชันท่านั่งจาก Items.car.<โมเดล>.Animations (เก็บไว้ก่อนลบอะไรทิ้ง)
			local folderAnims = {}
			do
				local af = skin:FindFirstChild("Animations", true)
				if af then
					for _, d in ipairs(af:GetDescendants()) do
						if d:IsA("Animation") and d.AnimationId ~= "" then
							folderAnims[#folderAnims + 1] = { name = d.Name, id = d.AnimationId }
						end
					end
				end
			end
			-- กู้ Sound ที่ซ่อนอยู่ใต้ Script/Seat/Constraint ฯลฯ ก่อนลบ (ไม่งั้นเสียงหายไปพร้อมของพวกนั้น)
			local function willBeRemoved(i)
				return i:IsA("LuaSourceContainer") or i:IsA("Seat") or i:IsA("VehicleSeat") or i:IsA("BodyMover") or i:IsA("ProximityPrompt") or i:IsA("ClickDetector")
					or i:IsA("Constraint") or i:IsA("Humanoid") or i:IsA("Weld") or i:IsA("WeldConstraint") or i:IsA("Motor6D")
			end
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("Sound") then
					local a = d.Parent
					local doomed = false
					while a and a ~= skin do
						if willBeRemoved(a) then doomed = true break end
						a = a.Parent
					end
					if doomed then d.Parent = skin end
				end
			end
			-- [ปุ่มขึ้นรถ] จำตำแหน่งปุ่ม (ProximityPrompt) ของโมเดลใหม่ไว้ก่อนลบ
			local skinPrompts, promptRef = {}, nil
			do
				if skin:IsA("BasePart") then promptRef = skin end
				for _, d in ipairs(skin:GetDescendants()) do
					if d:IsA("BasePart") then promptRef = promptRef or d end
				end
				if promptRef then
					for _, d in ipairs(skin:GetDescendants()) do
						if d:IsA("ProximityPrompt") then
							local par = d.Parent
							local cf
							if par and par:IsA("Attachment") then cf = par.WorldCFrame
							elseif par and par:IsA("BasePart") then cf = par.CFrame end
							if cf then skinPrompts[#skinPrompts + 1] = promptRef.CFrame:ToObjectSpace(cf) end
						end
					end
				end
			end
			-- เอาของที่ทำให้รถเพี้ยนออก เหลือแต่ภาพ
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("Script") or d:IsA("LocalScript") or d:IsA("ModuleScript") or d:IsA("Seat") or d:IsA("VehicleSeat")
					or d:IsA("ProximityPrompt") or d:IsA("ClickDetector")
					or d:IsA("BodyMover") or d:IsA("Constraint") or d:IsA("Humanoid") or d:IsA("Weld") or d:IsA("WeldConstraint") or d:IsA("Motor6D") then
					d:Destroy()
				end
			end
			local root
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("BasePart") then
					d.Anchored = false
					d.CanCollide = false
					d.CanTouch = false
					d.CanQuery = false
					d.Massless = true
					root = root or d
				end
			end
			if skin:IsA("BasePart") then root = skin end
			if not root then skin:Destroy() notify("โมเดลนี้ไม่มีชิ้นส่วนให้แสดง") return end
			-- วางให้ตรงท่ารถปัจจุบัน แล้วเชื่อมทุกชิ้นเข้ากับรถ
			if skin:IsA("Model") and not skin.PrimaryPart then skin.PrimaryPart = root end
			-- จุดอ้างอิงผิวบนเบาะของโมเดลใหม่ (หมุนตามรถ) ไว้วัดว่าตัวละครต้องขยับไปไหนถึงจะนั่งบนเบาะใหม่พอดี
			local marker
			if skinSeatCF then
				local pv0 = skin:GetPivot()
				local topPos = skinSeatCF.Position + skinSeatCF.UpVector * (skinSeatSizeY / 2)
				marker = Instance.new("Part")
				marker.Name = "LrapX_SeatMarker"
				marker.Size = Vector3.new(0.2, 0.2, 0.2)
				marker.Transparency = 1
				marker.Anchored = false
				marker.CanCollide = false
				marker.CanTouch = false
				marker.CanQuery = false
				marker.Massless = true
				marker.CFrame = CFrame.new(topPos) * (pv0 - pv0.Position)
				marker.Parent = skin
			end
			do
				local carPivot = car:GetPivot()
				local up = carPivot.UpVector
				local seatRel = skinSeatCF and skin:GetPivot():ToObjectSpace(skinSeatCF) or nil
				-- วางตามท่ารถก่อน แล้ววัดว่าล้อ/ตัวรถของโมเดลใหม่ต่ำหรือสูงกว่ารถเดิมเท่าไร (ให้ล้อแตะพื้นระดับเดียวกับรถเดิม ไม่ลอย)
				if skin:IsA("Model") then skin:PivotTo(carPivot) else skin.CFrame = carPivot end
				local origLow = lowestVisible(car, up)
				local skinLow = lowestVisible(skin, up)
				local dy = (origLow and skinLow) and (origLow - skinLow) or nil
				local horiz = Vector3.new(0, 0, 0)
				local diffUp = 0
				if seatRel and origSeat then
					local skSeatWorld = carPivot * seatRel
					local skTop = skSeatWorld.Position + skSeatWorld.UpVector * (skinSeatSizeY / 2)
					local oTop = origSeat.Position + origSeat.CFrame.UpVector * (origSeat.Size.Y / 2)
					local diff = oTop - skTop
					diffUp = diff:Dot(up)
					horiz = diff - up * diffUp -- เบาะตรงกันทั้งหน้า-หลัง/ซ้าย-ขวา
				else
					warn("[LrapX] โมเดล " .. tostring(name) .. " หาเบาะอ้างอิงไม่เจอ จัดตำแหน่งตามจุดกลางรถ")
					diffUp = nil
				end
				if not dy then dy = diffUp or 0 end
				-- [FIX ล้อทะลุพื้น] รถเดิมบางคันล้อโปร่งใส/ซ่อน ทำให้ origLow สูงกว่าพื้นจริง ล้อโมเดลใหม่เลยจมพื้น
				-- วิธีใหม่: ยิง Raycast ลงหาพื้นจริงใต้รถ แล้วให้จุดต่ำสุดของโมเดลใหม่แตะพื้นพอดี
				do
					local okG, groundH = pcall(function()
						local params = RaycastParams.new()
						params.FilterType = Enum.RaycastFilterType.Exclude
						local ex = { car }
						if localPlayer.Character then ex[#ex + 1] = localPlayer.Character end
						params.FilterDescendantsInstances = ex
						params.RespectCanCollide = true
						local bcf, bsz
						if skin:IsA("Model") then bcf, bsz = skin:GetBoundingBox() else bcf, bsz = skin.CFrame, skin.Size end
						local sum, cnt = 0, 0
						for _, o in ipairs({ { 0, 0 }, { 0.3, 0.3 }, { -0.3, 0.3 }, { 0.3, -0.3 }, { -0.3, -0.3 } }) do
							local p = bcf.Position + bcf.RightVector * (bsz.X * o[1]) + bcf.LookVector * (bsz.Z * o[2])
							local hit = workspace:Raycast(p + up * 3, -up * 80, params)
							if hit then sum = sum + hit.Position:Dot(up) cnt = cnt + 1 end
						end
						if cnt == 0 then return nil end
						return sum / cnt
					end)
					-- ใช้ค่าจากพื้นจริงเฉพาะตอนรถอยู่ใกล้พื้น (ไม่ใช่ลอยกลางอากาศ)
					if okG and groundH and skinLow and origLow and math.abs(origLow - groundH) < 5 then
						dy = groundH - skinLow + 0.05
					end
				end
				local target = carPivot + horiz + up * dy
				if skin:IsA("Model") then skin:PivotTo(target) else skin.CFrame = target end
			end
			-- หาชุดล้อจากชื่อ (wheel/tire/tyre/rim/ล้อ) เพื่อให้หมุนตามความเร็วรถ
			local function isWheelName(n)
				n = string.lower(n)
				return n:find("wheel", 1, true) ~= nil or n:find("tire", 1, true) ~= nil or n:find("tyre", 1, true) ~= nil
					or n:find("ล้อ", 1, true) ~= nil or n:match("^rim") ~= nil
			end
			local rootSet, groups, wheelGroupOf = {}, {}, {}
			-- พวงมาลัย (steering wheel) ชื่อมีคำว่า wheel เหมือนกัน ต้องไม่นับเป็นล้อ (รวมชิ้นส่วนลูกของมันด้วย)
			local function underSteer(inst)
				local a = inst
				while a and a ~= skin do
					local n = string.lower(a.Name)
					if n:find("steer", 1, true) or n:find("พวงมาลัย", 1, true) then return true end
					a = a.Parent
				end
				return false
			end
			if skin:IsA("Model") then
				for _, d in ipairs(skin:GetDescendants()) do
					if (d:IsA("BasePart") or d:IsA("Model")) and isWheelName(d.Name) and not underSteer(d) then
						local nested = false
						local a = d.Parent
						while a and a ~= skin do
							if rootSet[a] then nested = true break end
							a = a.Parent
						end
						if not nested then
							rootSet[d] = true
							local parts = {}
							if d:IsA("BasePart") then parts[#parts + 1] = d end
							for _, p in ipairs(d:GetDescendants()) do
								if p:IsA("BasePart") then parts[#parts + 1] = p end
							end
							if #parts > 0 then
								local cf, size
								if d:IsA("Model") then cf, size = d:GetBoundingBox() else cf, size = d.CFrame, d.Size end
								local g = {
									center = base.CFrame:PointToObjectSpace(cf.Position),
									radius = math.max(math.max(size.X, size.Y, size.Z) / 2, 0.5),
									angle = 0,
								}
								groups[#groups + 1] = g
								for _, p in ipairs(parts) do wheelGroupOf[p] = g end
							end
						end
					end
				end
			end
			local spinners = {}
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("BasePart") then
					local g = wheelGroupOf[d]
					if g then
						-- ล้อใช้ Weld ธรรมดา เพื่อให้ขยับ C0 หมุนได้ทุกเฟรม
						local w = Instance.new("Weld")
						w.Part0 = base
						w.Part1 = d
						w.C0 = base.CFrame:ToObjectSpace(d.CFrame)
						w.Parent = d
						spinners[#spinners + 1] = { weld = w, rest = w.C0, g = g }
					else
						local w = Instance.new("WeldConstraint")
						w.Part0 = base
						w.Part1 = d
						w.Parent = d
					end
				end
			end
			if #spinners > 0 then
				local pivotRel = base.CFrame:ToObjectSpace(car:GetPivot())
				local axis = pivotRel.RightVector -- แกนเพลา = ด้านขวาของรถ
				spinConn = game:GetService("RunService").RenderStepped:Connect(function(dt)
					if not (car.Parent and base.Parent and skin.Parent) then
						if spinConn then spinConn:Disconnect() spinConn = nil end
						return
					end
					local look = (base.CFrame * pivotRel).LookVector
					local fwd = base.AssemblyLinearVelocity:Dot(look)
					for _, g in ipairs(groups) do
						g.angle = (g.angle - fwd / g.radius * dt) % (math.pi * 2)
					end
					for _, sp in ipairs(spinners) do
						local g = sp.g
						local spin = CFrame.new(g.center) * CFrame.fromAxisAngle(axis, g.angle) * CFrame.new(-g.center)
						sp.weld.C0 = spin * sp.rest
					end
				end)
			else
				local names = {}
				for _, d in ipairs(skin:GetDescendants()) do
					if d:IsA("BasePart") or d:IsA("Model") then names[#names + 1] = d.Name end
					if #names >= 80 then break end
				end
				warn("[LrapX] ไม่พบชิ้นส่วนล้อในโมเดล " .. tostring(name) .. " | ชื่อชิ้นส่วน: " .. table.concat(names, ", "))
			end
			if skin:IsA("BasePart") then
				local w = Instance.new("WeldConstraint")
				w.Part0 = base
				w.Part1 = skin
				w.Parent = skin
			end
			-- เสียงรถ: จับคู่เสียงของรถเดิมกับเสียงชื่อเดียวกันในโมเดลใหม่ (EngineLoopSound, TiresLoopSound ฯลฯ)
			-- ปิดเสียงเดิมผ่าน SoundGroup (ไม่แตะ Volume จะได้ยังอ่านค่าจริงที่เกมตั้งไว้) แล้วให้เสียงใหม่เล่นตามค่าของเสียงเดิม
			local skinByName, allSoundNames = {}, {}
			for _, d in ipairs(skin:GetDescendants()) do
				if d:IsA("Sound") then
					allSoundNames[#allSoundNames + 1] = d.Name
					if d.SoundId ~= "" then
						d.Playing = false
						-- เสียงต้องอยู่ในชิ้นส่วน/Attachment ถึงจะดังออกจากตำแหน่งรถ
						if not (d.Parent:IsA("BasePart") or d.Parent:IsA("Attachment")) then
							d.Parent = root
						end
						local k = string.lower(d.Name)
						if not skinByName[k] then skinByName[k] = d end
					end
				end
			end
			local mirror = setmetatable({}, { __mode = "k" })
			local wasPlaying = setmetatable({}, { __mode = "k" })
			local added = {}
			local function tryMirror(d)
				if not d:IsA("Sound") or mutedVol[d] ~= nil or d:IsDescendantOf(skin) then return false end
				local sk = skinByName[string.lower(d.Name)]
				if not sk then return false end
				mutedVol[d] = { grp = d.SoundGroup }
				d.SoundGroup = getMuteGroup()
				mirror[d] = sk
				added[#added + 1] = d.Name .. ": เดิม " .. tostring(d.SoundId) .. " -> ใหม่ " .. tostring(sk.SoundId)
					.. (d.SoundId == sk.SoundId and "  (ไฟล์เสียงเดียวกัน)" or "")
				return true
			end
			local origNames = {}
			for _, d in ipairs(car:GetDescendants()) do
				if d:IsA("Sound") and not d:IsDescendantOf(skin) then
					origNames[#origNames + 1] = d.Name
					tryMirror(d)
				end
			end
			if #added > 0 then
				warn("[LrapX] จับคู่เสียง " .. #added .. " ตัว:\n" .. table.concat(added, "\n"))
				-- เกมสร้างเสียงเพิ่มในรถทีหลัง ก็จับคู่ทันที
				addConn = car.DescendantAdded:Connect(function(d)
					if d:IsA("Sound") then tryMirror(d) end
				end)
				soundConn = game:GetService("RunService").RenderStepped:Connect(function()
					if not (car.Parent and skin.Parent) then
						if soundConn then soundConn:Disconnect() soundConn = nil end
						if addConn then addConn:Disconnect() addConn = nil end
						return
					end
					for o, sk in pairs(mirror) do
						if o.Parent and sk.Parent then
							if sk.Looped ~= o.Looped then sk.Looped = o.Looped end
							sk.PlaybackSpeed = o.PlaybackSpeed
							sk.Volume = o.Volume
							local playing = o.Playing
							if playing then
								if sk.Looped then
									if not sk.Playing then sk:Play() end
								elseif not wasPlaying[o] then
									sk.TimePosition = 0
									sk:Play()
								end
							elseif sk.Looped and sk.Playing then
								sk:Stop()
							end
							wasPlaying[o] = playing
						end
					end
				end)
			else
				warn("[LrapX] ไม่มีเสียงรถเดิมที่ชื่อตรงกับเสียงในโมเดลใหม่ " .. tostring(name)
					.. " | เสียงรถเดิม: " .. table.concat(origNames, ", ")
					.. " | เสียงในโมเดลใหม่: " .. (#allSoundNames > 0 and table.concat(allSoundNames, ", ") or "(ไม่มี)"))
			end
			-- อนิเมชันท่านั่ง/ขับ: ให้ตัวละครเล่นท่าของโมเดลใหม่ทับท่าของรถเดิม (จับคู่ตามชื่อ Animation)
			if #skinAnims > 0 then
				local newByName = {}
				for _, a in ipairs(skinAnims) do
					local k = string.lower(a.name)
					if not newByName[k] then newByName[k] = a end
				end
				local idMap, mapLines = {}, {}
				for _, d in ipairs(car:GetDescendants()) do
					if d:IsA("Animation") and d.AnimationId ~= "" and not d:IsDescendantOf(skin) then
						local na = newByName[string.lower(d.Name)]
						if na and na.id ~= d.AnimationId then
							idMap[d.AnimationId] = na.id
							mapLines[#mapLines + 1] = d.Name .. ": เดิม " .. d.AnimationId .. " -> ใหม่ " .. na.id
						end
					end
				end
				-- ท่านั่งของรถเดิม (ไว้หยุดไม่ให้ทับท่าของโมเดลใหม่)
				local origIds = {}
				for _, d in ipairs(car:GetDescendants()) do
					if d:IsA("Animation") and d.AnimationId ~= "" and not d:IsDescendantOf(skin) then
						origIds[d.AnimationId] = true
					end
				end
				-- เลือกท่านั่งจากโฟลเดอร์ Animations ของโมเดลใหม่ (เรียงลำดับความสำคัญตามชื่อ ถ้าไม่เจอใช้ตัวแรก)
				local seatAnim
				if #folderAnims > 0 then
					for _, key in ipairs({ "sit", "seat", "ride", "drive", "driv", "passenger", "idle" }) do
						for _, a in ipairs(folderAnims) do
							if string.lower(a.name):find(key, 1, true) then seatAnim = a break end
						end
						if seatAnim then break end
					end
					seatAnim = seatAnim or folderAnims[1]
				end
				-- ถ้ารถเดิมไม่มี Animation ชื่อตรงกันเลย ใช้ท่าที่ชื่อเข้าข่ายนั่ง/ขับของโมเดลใหม่แทน
				local fallback
				if seatAnim then
					idMap, mapLines = {}, {}
					fallback = seatAnim
				elseif next(idMap) == nil then
					for _, a in ipairs(skinAnims) do
						local n = string.lower(a.name)
						if n:find("sit", 1, true) or n:find("seat", 1, true) or n:find("ride", 1, true) or n:find("drive", 1, true) then
							fallback = a
							break
						end
					end
				end
				if next(idMap) ~= nil then
					warn("[LrapX] จับคู่อนิเมชัน " .. #mapLines .. " ตัว:\n" .. table.concat(mapLines, "\n"))
				elseif fallback then
					warn("[LrapX] ใช้ท่านั่งจาก Animations ของโมเดลใหม่: " .. fallback.name .. " (" .. fallback.id .. ") ของโมเดลใหม่ตอนนั่งรถ")
				else
					local names = {}
					for _, a in ipairs(skinAnims) do names[#names + 1] = a.name .. "(" .. a.id .. ")" end
					warn("[LrapX] ไม่พบอนิเมชันที่ใช้ได้ | Animation ในโมเดลใหม่: " .. table.concat(names, ", "))
				end
				if next(idMap) ~= nil or fallback then
					local lastAnimator
					animConn = game:GetService("RunService").RenderStepped:Connect(function()
						if not (car.Parent and skin.Parent) then
							if animConn then animConn:Disconnect() animConn = nil end
							return
						end
						pcall(function()
							local char = localPlayer.Character
							local hum = char and char:FindFirstChildOfClass("Humanoid")
							local animator = hum and hum:FindFirstChildOfClass("Animator")
							if animator ~= lastAnimator then
								for k, t in pairs(animTracks) do
									pcall(function() t:Stop(0) end)
									animTracks[k] = nil
								end
								lastAnimator = animator
							end
							local seat = hum and hum.SeatPart
							local seated = animator ~= nil and seat ~= nil and seat:IsDescendantOf(car)
							local want = {}
							if seated then
								if fallback then
									want[fallback.id] = { looped = true, speed = 1 }
									if seatAnim then
										for _, tr in ipairs(animator:GetPlayingAnimationTracks()) do
											local aid = tr.Animation and tr.Animation.AnimationId
											if aid and origIds[aid] and aid ~= fallback.id then tr:Stop(0.1) end
										end
									end
								else
									for _, tr in ipairs(animator:GetPlayingAnimationTracks()) do
										local aid = tr.Animation and tr.Animation.AnimationId
										local nid = aid and idMap[aid]
										if nid then want[nid] = { looped = tr.Looped, speed = tr.Speed } end
									end
								end
							end
							for nid, info in pairs(want) do
								local mine = animTracks[nid]
								if not mine then
									local anim = Instance.new("Animation")
									anim.AnimationId = nid
									mine = animator:LoadAnimation(anim)
									animTracks[nid] = mine
								end
								mine.Priority = Enum.AnimationPriority.Action4
								mine.Looped = info.looped
								if not mine.IsPlaying then mine:Play(0.15, 1, info.speed) end
								mine:AdjustSpeed(info.speed)
							end
							for nid, mine in pairs(animTracks) do
								if not want[nid] and mine.IsPlaying then mine:Stop(0.15) end
							end
						end)
					end)
				end
			end
			skin.Parent = car
			pcall(function()
				local worldPrompts = {}
				if promptRef and promptRef.Parent then
					for _, rel in ipairs(skinPrompts) do worldPrompts[#worldPrompts + 1] = promptRef.CFrame * rel end
				end
				local bcf, bsz
				if skin:IsA("Model") then bcf, bsz = skin:GetBoundingBox() else bcf, bsz = skin.CFrame, skin.Size end
				local done = {}
				for _, pr in ipairs(car:GetDescendants()) do
					local att = pr.Parent
					if pr:IsA("ProximityPrompt") and not pr:IsDescendantOf(skin) and att and att:IsA("Attachment") and not done[att] then
						done[att] = true
						local ocf = att.WorldCFrame
						local target
						if #worldPrompts > 0 then
							local bd
							for _, cf in ipairs(worldPrompts) do
								local dd = (cf.Position - ocf.Position).Magnitude
								if not bd or dd < bd then bd = dd target = cf.Position end
							end
						elseif origSeat then
							local R = origSeat.CFrame.RightVector
							local lat = (ocf.Position - origSeat.Position):Dot(R)
							if math.abs(lat) > 0.5 then
								local sign = lat > 0 and 1 or -1
								local ext = (math.abs(R:Dot(bcf.RightVector)) * bsz.X + math.abs(R:Dot(bcf.UpVector)) * bsz.Y + math.abs(R:Dot(bcf.LookVector)) * bsz.Z) / 2
								local edge = bcf.Position:Dot(R) + sign * ext
								target = ocf.Position + R * (edge - ocf.Position:Dot(R))
							end
						end
						if target then
							promptUndo[#promptUndo + 1] = { att = att, pos = att.Position }
							att.WorldPosition = target
						end
					end
				end
			end)
			if marker and origSeat then
				local lastChar
				local reported = false
				bodyConn = game:GetService("RunService").RenderStepped:Connect(function()
					if not (car.Parent and skin.Parent and marker.Parent and origSeat.Parent) then
						restoreBody()
						if bodyConn then bodyConn:Disconnect() bodyConn = nil end
						return
					end
					local char = localPlayer.Character
					local hm = char and char:FindFirstChildOfClass("Humanoid")
					local sp = hm and hm.SeatPart
					local hrp = char and char:FindFirstChild("HumanoidRootPart")
					if hrp and sp and sp:IsDescendantOf(car) then
						if char ~= lastChar then restoreBody() lastChar = char end
						if next(bodyJoints) == nil then
							for _, d in ipairs(char:GetDescendants()) do
								if d:IsA("Motor6D") and d.Part0 == hrp then bodyJoints[d] = d.C0 end
							end
						end
						-- วัดจริง: HRP อยู่ห่างผิวบนเบาะเดิมเท่าไร (ในแกนของรถ) แล้วเอาระยะเดียวกันไปวัดจากผิวบนเบาะใหม่
						local pv = car:GetPivot()
						local oTopPos = origSeat.Position + origSeat.CFrame.UpVector * (origSeat.Size.Y / 2)
						local oFrame = CFrame.new(oTopPos) * (pv - pv.Position)
						local expected = marker.CFrame:PointToWorldSpace(oFrame:PointToObjectSpace(hrp.Position))
						local err = expected - hrp.Position
						if err.Magnitude > 3 then err = err.Unit * 3 end
						local localErr = hrp.CFrame:VectorToObjectSpace(err)
						local count = 0
						for j, c0 in pairs(bodyJoints) do
							count = count + 1
							local want = CFrame.new(localErr) * c0
							if j.C0 ~= want then j.C0 = want end
						end
						if not reported then
							reported = true
							warn(string.format("[LrapX] จัดเบาะ: ขยับตัวละคร (%.2f, %.2f, %.2f) stud ตามแกน HRP | joint=%d | เบาะเดิม=%s | เบาะที่ตัวละครนั่ง=%s",
								localErr.X, localErr.Y, localErr.Z, count, origSeat:GetFullName(), sp:GetFullName()))
						end
					else
						restoreBody()
					end
				end)
			end
			-- ซ่อนโมเดลเดิม (ฝั่งเราเท่านั้น)
			for _, d in ipairs(car:GetDescendants()) do
				if d:IsA("BasePart") and not d:IsDescendantOf(skin) then
					hiddenOrig[d] = true
					d.LocalTransparencyModifier = 1
				end
			end
			if not silent then
				notify("เปลี่ยนโมเดลรถเป็น " .. tostring(name) .. (nStat > 0 and (" (คัดลอกความเร็ว " .. nStat .. " ค่า)") or ""))
			end
		end
		local function applySkin(name, silent)
			if applying then return end
			applying = true
			local ok, err = pcall(applySkinInner, name, silent)
			applying = false
			if not ok then warn("[LrapX] เปลี่ยนโมเดลรถไม่สำเร็จ: " .. tostring(err)) end
		end
		local carNames = listCars()
		selected = carNames[1]
		local skinEnabled = false
		local carDropdown = fn23(LrapX_MarketTab, "เลือกโมเดลรถ", carNames, selected, function(v)
			selected = v
			-- เปิดอยู่แล้วเปลี่ยนโมเดลใหม่ ให้สลับทันที
			if skinEnabled then task.spawn(function() applySkin(selected, false) end) end
		end)
		-- เปิด = เปลี่ยนเป็นโมเดลที่เลือก / ปิด = คืนโมเดลรถเดิม
		fn15(LrapX_MarketTab, "เปลี่ยนโมเดลรถ (เปิด = ใช้โมเดลที่เลือก / ปิด = คืนโมเดลเดิม)", false, function(enabled)
			skinEnabled = enabled and true or false
			if skinEnabled then
				task.spawn(function() applySkin(selected, false) end)
			else
				pcall(function() clearSkin(currentCar()) end)
				notify("คืนโมเดลรถเดิมแล้ว")
			end
		end)
	end
	-- ===== Crate System (ระบบเปิดกล่อง) : ย้ายมาจากแท็บ Misc ของอีกสคริป =====
	fn12(LrapX_MarketTab, "Crate System (ระบบเปิดกล่อง)")
	LrapX_AmmoCrate = LrapX_AmmoCrate or "Pistol"
	LrapX_GunCrate = LrapX_GunCrate or "Basic"
	LrapX_CarCrate = LrapX_CarCrate or "Basic"
	local function LrapX_OpenCrate(getCrateOption, label)
		task.spawn(function()
			local ok, err = pcall(function()
				local Net = require(ReplicatedStorage.Modules.Core.Net)
				LrapX_ActSend("open_crate", getCrateOption(), "money")
			end)
			if not ok then warn("[LrapX] เปิดกล่อง " .. tostring(label) .. " ไม่สำเร็จ: " .. tostring(err)) end
		end)
	end
	fn23(LrapX_MarketTab, "Select Ammo Crate (เลือกกล่องกระสุน)", { "Pistol", "Rifle", "Shotgun", "Special" }, LrapX_AmmoCrate, function(v)
		LrapX_AmmoCrate = v
	end)
	fn14(LrapX_MarketTab, "Open Ammo Crate (เปิดกล่องกระสุน)", function()
		LrapX_OpenCrate(function()
			return workspace.Map.Tiles.GunShopTile.PatriotWeapons.Interior.Crates["Ammo Crate"].CrateOptions[LrapX_AmmoCrate]
		end, "Ammo")
	end)
	fn23(LrapX_MarketTab, "Select Weapon Crate (เลือกกล่องอาวุธ)", { "Basic", "Advanced", "Superior", "Elite", "Legendary" }, LrapX_GunCrate, function(v)
		LrapX_GunCrate = v
	end)
	fn14(LrapX_MarketTab, "Open Weapon Crate (เปิดกล่องอาวุธ)", function()
		LrapX_OpenCrate(function()
			return workspace.Map.Tiles.GunShopTile.PatriotWeapons.Interior.Crates["Weapon Crate"].CrateOptions[LrapX_GunCrate]
		end, "Weapon")
	end)
	fn23(LrapX_MarketTab, "Select Car Crate (เลือกกล่องรถ)", { "Basic", "Rare", "Elite", "Omega" }, LrapX_CarCrate, function(v)
		LrapX_CarCrate = v
	end)
	fn14(LrapX_MarketTab, "Open Car Crate (เปิดกล่องรถ)", function()
		LrapX_OpenCrate(function()
			return workspace.Map.Tiles.PrestigeDealerAndHousing.PrestigeCarDealer.Interior.Crates["Car Crate"].CrateOptions[LrapX_CarCrate]
		end, "Car")
	end)
	-- ข้ามอนิเมชันหมุนกล่องอัตโนมัติ (จากสคริปอีกไฟล์)
	LrapX_SkipCrate = false
	do
		local skipLoop
		fn15(LrapX_MarketTab, "Skip Crate Spin (ข้ามอนิเมชันเปิดกล่อง)", false, function(enabled)
			LrapX_SkipCrate = enabled and true or false
			skipLoop = nil
			if not LrapX_SkipCrate then return end
			local myLoop = {}
			skipLoop = myLoop
			task.spawn(function()
				local CrateController
				pcall(function() CrateController = require(ReplicatedStorage.Modules.Game.CrateSystem.Crate) end)
				while skipLoop == myLoop and CrateController do
					pcall(function()
						for _, crate in pairs(CrateController.class.objects) do
							crate.states.open.set(true)
							CrateController.skipping.set(true)
						end
					end)
					task.wait(0.05)
				end
			end)
		end)
	end
	-- หมวด Settings
	fnCategory("Settings", 20)
	Server = fn21("Server", "rbxassetid://117645589446540", 21, Color3.fromRGB(100, 115, 140))
	Dev = fn21("Discord LrapX", "rbxassetid://97969922131721", 22, Color3.fromRGB(88, 101, 242))
	v4 = fn21("UI Settings", "rbxassetid://74347066900730", 23, Color3.fromRGB(150, 90, 235))
	-- แท็บ Anti-Kick ถูกรวมไว้ในแท็บ Server (หมวด Settings เหลือ 3 แท็บ)
	v3 = Server
	fn20("Fishing")
	task.defer(function()
		pcall(fn10)
	end)
	local liveValues = fnLiveGroup(Money, "Live", "What it is doing right now.", {
		{ "Hand", "Cash on hand.", "$0" },
		{ "Bank", "Cash banked.", "$0" },
		{ "Session", "Earned this session.", "$0" },
		{ "Session Time", "Time this session.", "00:00:00" },
	})
	label2 = liveValues[1]
	label = liveValues[2]
	local profitLabel = liveValues[3]
	TextLabel = liveValues[4]
	fn12(FishFarm, "ตั้งค่าอุปกรณ์")
	tbl7 = {}
	fn12(JobsFarm, "Jobs")
	tbl4.AutoBuyEnabled = true
	tbl7.AutoBuyToggle = { Set = function(arg, arg2)
		tbl4.AutoBuyEnabled = arg2 and true or false
	end }
	tbl7.RodDropdown = fn23(FishFarm, "ประเภทคันเบ็ด", {
		"Smart Select",
		"FishingRodUltimate",
		"FishingRodAdvanced",
		"FishingRodPro",
		"FishingRodRegular",
	}, tbl4.RodSelect, function(rodSelect)
		tbl4.RodSelect = rodSelect
	end)
	tbl7.BaitDropdown = fn23(FishFarm, "ประเภทเหยื่อ", {
		"Smart Select",
		"PrawntecUltimate",
		"PrawntecPro",
		"WormtecUltimate",
		"WormtecPro",
		"WormtecRegular",
	}, tbl4.BaitSelect, function(baitSelect)
		tbl4.BaitSelect = baitSelect
	end)
	tbl7.BaitAmountSlider = fn16(FishFarm, "จำนวนเหยื่อสูงสุด", 1, 100, tbl4.BaitAmount or 10, function(baitAmount)
		tbl4.BaitAmount = baitAmount
	end)
	-- ===== แท็บ Stocker: Auto Stocker =====
	LrapX_Stocker = LrapX_Stocker or {}
	fn12(LrapX_SwiperTab, "Swiper")
	tbl7.SwiperChipDropdown = fn23(LrapX_SwiperTab, "Select Chip", { "Smart Select", "HackToolBasic", "HackToolPro", "HackToolUltimate" }, tbl4.SwiperChip or "Smart Select", function(v)
		tbl4.SwiperChip = v
		task.defer(function() pcall(SaveConfig) end)
	end)
	tbl7.SwiperAmountSlider = fn16(LrapX_SwiperTab, "Chips per purchase (สูงสุด = เต็มกระเป๋า)", 1, 17, tbl4.SwiperAmount or 10, function(amount)
		tbl4.SwiperAmount = math.clamp(math.floor(tonumber(amount) or 10), 1, 500)
		task.defer(function() pcall(SaveConfig) end)
	end)
	-- [สูงสุดตามช่องว่างกระเป๋าแบบเรียลไทม์] ค่าสูงสุดของสไลเดอร์ = ความจุกระเป๋า - ของที่ถืออยู่ (รวมรถ) อัปเดตทุก 1 วิ เช่น ว่าง 11 ช่อง = ปรับได้สูงสุด 11
	task.spawn(function()
		local lastMax
		while true do
			task.wait(1)
			local sl = tbl7.SwiperAmountSlider
			if not (sl and sl.Frame and sl.Frame.Parent) then break end
			pcall(function()
				local _, used, cap = tbl13:IsInventoryFull()
				if tonumber(used) and tonumber(cap) then
					local free = math.max(math.floor(cap) - math.floor(used), 1)
					if free ~= lastMax then
						lastMax = free
						sl:SetMax(free)
					end
				end
			end)
		end
	end)
	tbl7.AutoSwiperToggle = fn15(LrapX_SwiperTab, "Auto Swiper", false, function(enabled)
		if LrapX_Swiper and LrapX_Swiper.Toggle then
			LrapX_Swiper.Toggle(enabled and true or false)
		end
	end)
	-- ระบบฟาร์มชิป: Semi Underground = เดินทางใต้ดินปกติ (มีโหมดเดียว)
	tbl7.SwiperModeDropdown = fn23(LrapX_SwiperTab, "เลือกโหมดฟาร์มชิป", { "Semi Underground" }, "Semi Underground", function(v)
		tbl4.SwiperMode = v
		task.defer(function() pcall(SaveConfig) end)
	end)
	do
		local swiperLive = fnLiveGroup(LrapX_SwiperTab, "Swiper Status", "Real-time", {
			{ "Status", "What it is doing right now.", "Stopped" },
			{ "Chips", "Hack chips in your inventory.", "0" },
			{ "Hacked", "ATMs hacked this session.", "0" },
		})
		LrapX_SwiperLive = { Status = swiperLive[1], Chips = swiperLive[2], Hacked = swiperLive[3] }
	end
	fn12(JobTab, "Stocker")
	tbl7.AutoStockerToggle = fn15(JobTab, "Auto Stocker", false, function(enabled)
		if LrapX_Stocker and LrapX_Stocker.Toggle then
			LrapX_Stocker.Toggle(enabled and true or false)
		end
	end)
	tbl7.StockerAutoDepositToggle = fn15(JobTab, "Stocker Auto Deposit", tbl4.StockerAutoDeposit == true, function(enabled)
		tbl4.StockerAutoDeposit = enabled and true or false
		pcall(SaveConfig)
	end)
	tbl7.StockerDepositSlider = fn16(JobTab, "Stocker deposit when cash reaches ($)", 1, 1000000, tbl4.StockerDepositMin or 1000, function(amount)
		tbl4.StockerDepositMin = math.max(1, math.floor(tonumber(amount) or 1000))
		pcall(SaveConfig)
	end)
	-- ===== แท็บ Janitor / Cook (หมวด Farming) =====
	-- ตอนนี้เป็นโครงแท็บ + สวิตช์ + สถานะ ; ระบบอัตโนมัติจริงให้ประกาศ LrapX_Janitor.Toggle(enabled) / LrapX_Cook.Toggle(enabled) (และอัปเดต LrapX_JanitorLive.Status / LrapX_CookLive.Status) ได้เลย สวิตช์จะเรียกให้เอง
	LrapX_Janitor = LrapX_Janitor or {}
	LrapX_Cook = LrapX_Cook or {}
	-- [Janitor] ปุ่มเช็ค/สแกน + ซื้อไม้ถูพื้น (ตัวทำงานจริงอยู่ในโมดูล Auto Janitor ด้านล่าง เรียกผ่าน LrapX_Janitor)
	local function janitorCall(name)
		local Jn = LrapX_Janitor
		if Jn and Jn[name] then
			Jn[name]()
		else
			pcall(function() ShowToast("LrapX Hub", "Janitor: ระบบยังไม่พร้อม") end)
		end
	end
	fn12(JanitorTab, "ซื้อไม้ถูพื้น")
	tbl7.AutoBuyMopToggle = fn15(JanitorTab, "ซื้อไม้ถูพื้นออโต้ (ตามเลเวล)", false, function(enabled)
		local Jn = LrapX_Janitor
		if Jn and Jn.ToggleAutoBuyMop then
			Jn.ToggleAutoBuyMop(enabled and true or false)
		elseif enabled then
			pcall(function() ShowToast("LrapX Hub", "Janitor: ระบบยังไม่พร้อม") end)
		end
	end)
	-- เลือกไม้ถูพื้นแบบ Select แล้วกดปุ่มซื้อ
	local mopChoices = { "Bronze Mop (Lv.10)", "Silver Mop (Lv.25)", "Gold Mop (Lv.40)", "Diamond Mop (Lv.55)" }
	local mopSelected = tbl4.JanitorMopSelect
	if not table.find(mopChoices, mopSelected) then mopSelected = mopChoices[1] end
	tbl4.JanitorMopSelect = mopSelected
	tbl7.JanitorMopDropdown = fn23(JanitorTab, "Select Mop", mopChoices, mopSelected, function(v)
		tbl4.JanitorMopSelect = v
	end)
	tbl7.AutoJanitorToggle = fn15(JanitorTab, "Auto Janitor", false, function(enabled)
		if LrapX_Janitor and LrapX_Janitor.Toggle then
			LrapX_Janitor.Toggle(enabled and true or false)
		elseif enabled then
			pcall(function() ShowToast("LrapX Hub", "Janitor: ยังไม่มีระบบอัตโนมัติในสคริปต์นี้") end)
		end
	end)
	do
		local janitorLive = fnLiveGroup(JanitorTab, "Janitor Status", "Real-time", {
			{ "Status", "What it is doing right now.", "Stopped" },
		})
		LrapX_JanitorLive = { Status = janitorLive[1] }
	end
	fn12(CookTab, "Cook")
	tbl7.AutoCookToggle = fn15(CookTab, "Auto Cook", false, function(enabled)
		if LrapX_Cook and LrapX_Cook.Toggle then
			LrapX_Cook.Toggle(enabled and true or false)
		elseif enabled then
			pcall(function() ShowToast("LrapX Hub", "Cook: ยังไม่มีระบบอัตโนมัติในสคริปต์นี้") end)
		end
	end)
	do
		local cookLive = fnLiveGroup(CookTab, "Cook Status", "Real-time", {
			{ "Status", "What it is doing right now.", "Stopped" },
		})
		LrapX_CookLive = { Status = cookLive[1] }
	end
	-- ===== แท็บ Farm (ปลูกผัก) =====
	fn12(FarmTab, "Farm")
	tbl7.FarmSeedDropdown = fn23(FarmTab, "Select Seed", { "SunflowerSeeds" }, tbl4.FarmSeed or "SunflowerSeeds", function(v)
		tbl4.FarmSeed = v
		task.defer(function() pcall(SaveConfig) end)
	end)
	tbl7.FarmSoilDropdown = fn23(FarmTab, "Select Soil", { "RegularSoil" }, tbl4.FarmSoil or "RegularSoil", function(v)
		tbl4.FarmSoil = v
		task.defer(function() pcall(SaveConfig) end)
	end)
	tbl7.AutoFarmingToggle = fn15(FarmTab, "Auto Farming", tbl4.FarmingEnabled == true, function(enabled)
		tbl4.FarmingEnabled = enabled and true or false
		-- [FIX] ติ๊กเปิดตอน Swiper/Stocker ทำงานอยู่แล้ว: ให้ลูปอาชีพไปเช่าบ้าน/ปลูกก่อนในรอบถัดไป
		if enabled and LrapX_AnyJobRunning and LrapX_AnyJobRunning() then LrapX_JobFarmPending = true end
		if enabled and tbl4.AutoFarmActive == true then pcall(function() ShowToast("LrapX Hub", "เปิด Auto Farming แล้ว จะไปเช่าบ้านในรอบเช็กฟาร์มถัดไป") end) end
		task.defer(function() pcall(SaveConfig) end)
	end)
	tbl7.AutoUpgradeToggle = fn15(FarmTab, "Auto Upgrade", tbl4.FarmAutoUpgrade == true, function(enabled)
		tbl4.FarmAutoUpgrade = enabled and true or false
		task.defer(function() pcall(SaveConfig) end)
	end)
	-- ===== สถานะฟาร์มผัก (Real-time): เวลาที่เหลือ / เงินที่ได้จากผัก / เปอร์เซ็นต์น้ำ อยู่ใต้ Auto Farming =====
	do
		local farmLiveValues = fnLiveGroup(FarmTab, "สถานะฟาร์มผัก", "อัปเดตแบบ Real-time", {
			{ "เวลาที่เหลือ", "เวลาที่ผักจะโตจนเก็บได้", "--:--" },
			{ "เงินที่ได้จากผัก", "รายได้จากการเก็บผักตั้งแต่เปิดสคริปต์", "$0" },
			{ "น้ำของผัก", "เปอร์เซ็นต์น้ำในกระถาง", "--" },
			{ "มูลค่าผัก", "มูลค่าผักที่เกมแสดงบนกระถางที่มีพืช", "--" },
		})
		LrapX_FarmLive = { Time = farmLiveValues[1], Money = farmLiveValues[2], Water = farmLiveValues[3], Value = farmLiveValues[4] }
		-- [เพิ่ม] สถานะแยกรายกระถางของบ้านเรา (เวลาเหลือ | น้ำ | มูลค่า) ใบที่ไม่ถูกใช้จะบอกเหตุผลให้
		local potRowsUI = {}
		for i = 1, 6 do potRowsUI[i] = { "กระถาง " .. i, "เวลาเหลือ | น้ำ | มูลค่า", "--" } end
		local potLiveValues = fnLiveGroup(FarmTab, "กระถางที่บ้าน", "แยกตามกระถางที่มีที่บ้านเรา", potRowsUI)
		for _, lb in ipairs(potLiveValues) do lb.TextSize = 13 lb.TextWrapped = true end
		LrapX_FarmLive.Pots = potLiveValues
	end
	-- ===== Hide Name: เปลี่ยนชื่อตัวเอง (ฝั่งเราเท่านั้น) =====
	-- 1) ชื่อเหนือหัว: workspace.<ชื่อตัวละคร>.HumanoidRootPart.CharacterBillboardGui.PlayerName
	-- 2) เมนู Roblox (ESC > People / Leaderboard) : ข้อความที่ตรงกับ DisplayName / Name / @Name ของเรา
	fn12(JobsFarm, "Hide Name")
	LrapX_HideNameText = "LrapX_ontop"
	do
		local hideConn, uiLoop
		local origText = setmetatable({}, { __mode = "k" })
		local function getNameLabel()
			local char = game:GetService("Players").LocalPlayer.Character
			local hrp = char and char:FindFirstChild("HumanoidRootPart")
			local gui = hrp and hrp:FindFirstChild("CharacterBillboardGui")
			return gui and gui:FindFirstChild("PlayerName")
		end
		local function replacementFor(txt, lp)
			if txt == lp.DisplayName or txt == lp.Name then return LrapX_HideNameText end
			if txt == "@" .. lp.Name then return "@" .. LrapX_HideNameText end
			return nil
		end
		local function scanCoreGui()
			local lp = game:GetService("Players").LocalPlayer
			local roots = {}
			pcall(function() roots[#roots + 1] = game:GetService("CoreGui") end)
			pcall(function() if gethui then roots[#roots + 1] = gethui() end end)
			for _, root in ipairs(roots) do
				for _, d in ipairs(root:GetDescendants()) do
					if d:IsA("TextLabel") or d:IsA("TextButton") then
						local txt = d.Text
						local rep = replacementFor(txt, lp)
						if rep and rep ~= txt then
							if origText[d] == nil then origText[d] = txt end
							d.Text = rep
						end
					end
				end
			end
		end
		-- [ปุ่มขึ้นรถ] ข้อความบนปุ่มขึ้นรถ (ProximityPrompt) / ป้ายข้อความบนรถของเรา ที่มีชื่อเราอยู่ ให้เปลี่ยนเป็น LrapX_HideNameText
		local carOrig = setmetatable({}, { __mode = "k" }) -- [instance] = { [prop] = ค่าเดิม }
		local function hideIn(str, lp)
			if type(str) ~= "string" or str == "" or str:find(LrapX_HideNameText, 1, true) then return str end
			local out = str
			for _, nm in ipairs({ lp.DisplayName, lp.Name }) do
				if #nm >= 3 then
					local i, j = out:find(nm, 1, true)
					while i do
						out = out:sub(1, i - 1) .. LrapX_HideNameText .. out:sub(j + 1)
						i, j = out:find(nm, i + #LrapX_HideNameText, true)
					end
				end
			end
			return out
		end
		local function hideProp(inst, prop, lp)
			local cur = inst[prop]
			local new = hideIn(cur, lp)
			if new ~= cur then
				carOrig[inst] = carOrig[inst] or {}
				if carOrig[inst][prop] == nil then carOrig[inst][prop] = cur end
				inst[prop] = new
			end
		end
		local function scanCarPrompts()
			local lp = game:GetService("Players").LocalPlayer
			local car
			pcall(function() car = tbl13:GetOwnedVehicle() end)
			if not car then return end
			for _, d in ipairs(car:GetDescendants()) do
				if d:IsA("ProximityPrompt") then
					hideProp(d, "ObjectText", lp)
					hideProp(d, "ActionText", lp)
				elseif d:IsA("TextLabel") or d:IsA("TextButton") then
					hideProp(d, "Text", lp)
				end
			end
		end
		local function restoreCarPrompts()
			for inst, props in pairs(carOrig) do
				for prop, orig in pairs(props) do
					pcall(function() inst[prop] = orig end)
				end
				carOrig[inst] = nil
			end
		end
		local function restoreCoreGui()
			for lbl, orig in pairs(origText) do
				pcall(function()
					if lbl.Parent and (lbl.Text == LrapX_HideNameText or lbl.Text == "@" .. LrapX_HideNameText) then
						lbl.Text = orig
					end
				end)
				origText[lbl] = nil
			end
		end
		local function setHideName(enabled)
			if hideConn then hideConn:Disconnect() hideConn = nil end
			uiLoop = nil
			if enabled then
				-- เช็กทุกเฟรม เพราะเกม/ตอนเกิดใหม่จะรีเซ็ตชื่อกลับ
				hideConn = game:GetService("RunService").RenderStepped:Connect(function()
					pcall(function()
						local lbl = getNameLabel()
						if lbl and lbl.Text ~= LrapX_HideNameText then
							if origText[lbl] == nil then origText[lbl] = lbl.Text end
							lbl.Text = LrapX_HideNameText
						end
					end)
				end)
				local myLoop = {}
				uiLoop = myLoop
				task.spawn(function()
					while uiLoop == myLoop do
						pcall(scanCoreGui)
						pcall(scanCarPrompts)
						task.wait(0.3)
					end
				end)
			else
				pcall(function()
					local lbl = getNameLabel()
					if lbl and origText[lbl] ~= nil then lbl.Text = origText[lbl] origText[lbl] = nil end
				end)
				pcall(restoreCoreGui)
				pcall(restoreCarPrompts)
			end
		end
		tbl7.HideNameToggle = fn15(JobsFarm, "Hide Name", false, function(enabled)
			setHideName(enabled and true or false)
		end)
	end
	fn12(JobsFarm, "ตั้งค่ายานพาหนะ")
	tbl4.UseVehicle = true
	tbl7.UseVehicleToggle = {
		Set = function()
		end,
		Frame = nil,
	}
	fn17 = function(arg)
		local tbl11 = { "Smart Select" }
		local tbl12 = {}
		local str = arg == "Car" and "car" or "bike"
		local items = playerGui:FindFirstChild("Items")
		local itemsScrollingFrame = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
		if itemsScrollingFrame then
			for _, child in ipairs(itemsScrollingFrame:GetChildren()) do
				local attribute = child:GetAttribute("ItemType")
				local itemName = child:FindFirstChild("ItemName")
				if itemName and itemName.Text and itemName.Text ~= "" and attribute == str and not tbl12[itemName.Text] then
					tbl12[itemName.Text] = true
					table.insert(tbl11, itemName.Text)
				end
			end
		end
		table.sort(tbl11, function(arg2, arg3)
			if arg2 == "Smart Select" then
				return true
			end
			if arg3 == "Smart Select" then
				return false
			end
			return arg2 < arg3
		end)
		return tbl11
	end
	vehicleSelect = nil
	n9 = 0
	fn18 = function()
		if tbl7.VehicleSelectDropdown then
			pcall(function()
				tbl7.VehicleSelectDropdown.Destroy()
			end)
			tbl7.VehicleSelectDropdown = nil
		end
	end
	fn19 = function()
		fn18()
		if tbl4.VehicleType ~= "Car" then
			return
		end
		local Car = fn17("Car")
		local vehicleSelect2 = tbl4.VehicleSelect or "Smart Select"
		if not table.find(Car, vehicleSelect2) then
			vehicleSelect2 = "Smart Select"
		end
		tbl7.VehicleSelectDropdown = fn23(JobsFarm, "เลือกรถ", Car, vehicleSelect2, function(vehicleSelect3)
			tbl4.VehicleSelect = vehicleSelect3
			vehicleSelect = vehicleSelect3
			n9 = tick()
			task.defer(function()
				pcall(SaveConfig)
			end)
		end)
		pcall(function()
			local frame = tbl7.VehicleSelectDropdown.Frame
			if frame then
				frame.LayoutOrder = 225
			end
		end)
	end
	tbl7.VehicleTypeDropdown = fn23(JobsFarm, "ประเภทยานพาหนะ", { "Bike", "Car" }, tbl4.VehicleType or "Bike", function(vehicleType)
		tbl4.VehicleType = vehicleType
		if vehicleType == "Bike" then
			tbl4.VehicleSelect = "Smart Select"
			fn18()
		else
			fn19()
		end
		task.defer(function()
			pcall(SaveConfig)
		end)
	end)
	if tbl4.VehicleType == "Car" then
		fn19()
	end
	tbl7.VehicleSpeedSlider = fn16(JobsFarm, "ความเร็วยานพาหนะ", 20, 120, tbl4.VehicleSpeed or 55, function(vehicleSpeed)
		tbl4.VehicleSpeed = vehicleSpeed
	end)
	tbl7.AutoRepairToggle = fn15(JobsFarm, "ซ่อมยานพาหนะอัตโนมัติ", false, function(autoRepairVehicle)
		tbl4.AutoRepairVehicle = autoRepairVehicle
	end)
	local v6 = fn12(FishFarm, "พื้นที่ตกปลา")
	if v6 then
		v6.LayoutOrder = -103
	end
	tbl7.ZoneDropdown = fn23(FishFarm, "ระดับ", { "Smart Select", "Level 1 +", "Level 10 +", "Level 40 +", "Level 70 +" }, tbl4.ZoneChoice or tbl4.ZoneSelect or "Level 70 +", function(zoneSelect)
		tbl4.ZoneChoice = zoneSelect
		-- Smart Select = เลือกบ่อตามเลเวลตกปลาของตัวละคร
		local okResolve, resolved = pcall(LrapX_ResolveZone, zoneSelect)
		zoneSelect = (okResolve and resolved) or zoneSelect
		tbl4.ZoneSelect = zoneSelect
		pcall(LrapX_RefreshFarmModes)
		if zoneSelect == "Level 70 +" then
			CreateHopWatch()
		else
			DestroyHopWatch()
		end
		task.defer(function()
			pcall(SaveConfig)
		end)
	end)
	if tbl7.ZoneDropdown.Frame then
		tbl7.ZoneDropdown.Frame.LayoutOrder = -102
	end
	tbl7.FarmModeDropdown = fn23(FishFarm, "เลือกโหมดฟาร์ม", { "Sky", "Full Underground", "Normal" }, tbl4.FarmMode or "Normal", function(farmMode)
		tbl4.FarmMode = farmMode
		task.defer(function()
			pcall(SaveConfig)
		end)
	end)
	if tbl7.FarmModeDropdown.Frame then
		tbl7.FarmModeDropdown.Frame.LayoutOrder = -101
	end
	-- [ทิศหน้ารถ] เอาตัวเลือกใน UI ออกแล้ว: สคริปต์หันหน้ารถเองที่ 180° ตายตัว (ไม่ตรวจอัตโนมัติ ไม่ต้องเลือก)
	LrapX_DriveYawOffset = 180
	LrapX_ApplyVehicleFront = function() LrapX_DriveYawOffset = 180 end
	-- ระบบเปลี่ยนเซิร์ฟเวอร์เมื่อไม่พบปลาถูกจัดไว้ในหมวดเซิร์ฟเวอร์
	fn12(Server, "เปลี่ยนเซิร์ฟเวอร์เมื่อไม่มีปลา")
	local Frame8 = fn6("Frame", {
		Name = "HopWatchHolder",
		Size = UDim2.new(1, 0, 0, 0),
		AutomaticSize = Enum.AutomaticSize.Y,
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		LayoutOrder = 20,
		Visible = false,
		Parent = Server,
	})
	fn6("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = Frame8 })
	lastWatchedCatchTime = lastWatchedCatchTime or tick()
	local flag8 = false
	DestroyHopWatch = function()
		flag8 = false
		Frame8.Visible = false
		for _, child in ipairs(Frame8:GetChildren()) do
			if not child:IsA("UIListLayout") then
				pcall(function()
					child:Destroy()
				end)
			end
		end
	end
	CreateHopWatch = function()
		DestroyHopWatch()
		if tbl4.ZoneSelect ~= "Level 70 +" then
			return
		end
		flag8 = true
		Frame8.Visible = true
		Frame8.LayoutOrder = 302
		fn12(Frame8, "เปลี่ยนเซิร์ฟเวอร์")
		fn15(Frame8, "เปลี่ยนเซิร์ฟเวอร์เมื่อไม่มีปลา", tbl4.HopNoFishEnabled == true, function(hopNoFishEnabled)
			tbl4.HopNoFishEnabled = hopNoFishEnabled
			lastWatchedCatchTime = tick()
			local v7 = lastWatchedCatchTime
			getgenv().NEE_HopWatchTick = v7
			if HopRemainLabel then
				HopRemainLabel.Visible = hopNoFishEnabled and true or false
			end
			task.defer(function()
				pcall(SaveConfig)
			end)
		end)
		HopRemainLabel = fn12(Frame8, "เวลาที่เหลือ:")
		if HopRemainLabel then
			HopRemainLabel.TextSize = 15
			HopRemainLabel.TextColor3 = Color3.fromRGB(50, 50, 58)
			HopRemainLabel.Visible = tbl4.HopNoFishEnabled == true
		end
		fn16(Frame8, "ระยะเวลา (นาที)", 5, 120, tbl4.HopNoFishMinutes or 30, function(hopNoFishMinutes)
			tbl4.HopNoFishMinutes = hopNoFishMinutes
			lastWatchedCatchTime = tick()
		end)
		fn12(Frame8, "เลือกปลาที่ต้องการ")
		tbl4.HopWatchFish = tbl4.HopWatchFish or {}
		getgenv().NEE_WatchFish = getgenv().NEE_WatchFish or {}
		for k, v7 in pairs(tbl4.HopWatchFish) do
			local neeWatchFish = getgenv().NEE_WatchFish
			v7 = v7 and true or false
			neeWatchFish[k] = v7
		end
		for _, v7 in ipairs(tbl) do
			LrapX_DescMap[v7] = LrapX_DescMap[v7] or "นับเวลาเปลี่ยนเซิร์ฟเวอร์เมื่อไม่ได้ปลาชนิดนี้"
			fn15(Frame8, v7, tbl4.HopWatchFish[v7] == true, function(arg)
				tbl4.HopWatchFish[v7] = arg and true or false
				getgenv().NEE_WatchFish = getgenv().NEE_WatchFish or {}
				getgenv().NEE_WatchFish[v7] = arg and true or false
				lastWatchedCatchTime = tick()
				local v8 = lastWatchedCatchTime
				getgenv().NEE_HopWatchTick = v8
			end)
		end
	end
	if Frame8 then
		Frame8.LayoutOrder = 20
	end
	if tbl4.ZoneSelect == "Level 70 +" then
		CreateHopWatch()
	else
		DestroyHopWatch()
	end
	tbl7.SellModeDropdown = fn23(FishFarm, "โหมดขายอัตโนมัติ", { "ขายเมื่อกระเป๋าเต็ม", "ปลาที่เลือก" }, tbl4.SellMode or "ขายเมื่อกระเป๋าเต็ม", function(mode)
		tbl4.SellMode = mode
		tbl4.SellTargetCaught = false
		if tbl7.UpdateSellFishVisibility then pcall(tbl7.UpdateSellFishVisibility) end
		pcall(SaveConfig)
	end)

	tbl4.SellFishSelected = tbl4.SellFishSelected or {}
	tbl7.SellFishToggles = {}
	-- เมนู Select แบบเดียวกับ Rod Type (เลือกได้หลายชนิด) แสดงเฉพาะเมื่อโหมดขายเป็น "ปลาที่เลือก" (Selected fish)
	local SellFishNames = { "Bass", "Perch", "Salmon", "Northern Pike", "Dolphinfish", "Coelacanth", "Tuna", "Sailfish", "Marlin" }
	local sellFishDropdown = fnMultiDropdown(FishFarm, "เลือกปลาที่ต้องการขาย", SellFishNames, function()
		tbl4.SellFishSelected = tbl4.SellFishSelected or {}
		return tbl4.SellFishSelected
	end, function()
		pcall(SaveConfig)
	end)
	for _, fishName in ipairs(SellFishNames) do
		tbl7.SellFishToggles[fishName] = {
			Set = function(_, value)
				tbl4.SellFishSelected = tbl4.SellFishSelected or {}
				tbl4.SellFishSelected[fishName] = value and true or false
				sellFishDropdown:Refresh()
			end,
		}
	end
	tbl7.UpdateSellFishVisibility = function()
		-- แสดงเมนูเลือกปลาที่ต้องการขาย เฉพาะตอนโหมดขายเป็น Selected fish เท่านั้น
		local show = (tbl4.SellMode == "ปลาที่เลือก")
		if not show then pcall(sellFishDropdown.Close) end
		sellFishDropdown.Frame.Visible = show
		sellFishDropdown:Refresh()
	end
	tbl7.UpdateSellFishVisibility()
	tbl7.AutoDepositAfterSellToggle = fn15(FishFarm, "ฝากเงินอัตโนมัติหลังขายปลา", tbl4.AutoDepositAfterSell == true, function(enabled)
		tbl4.AutoDepositAfterSell = enabled and true or false
		pcall(SaveConfig)
	end)
	tbl7.AutoDepositThresholdSlider = fn16(FishFarm, "ฝากเมื่อเงินสดถึงจำนวน ($)", 1000, 1000000, tbl4.AutoDepositThreshold or 20000, function(amount)
		tbl4.AutoDepositThreshold = math.floor(tonumber(amount) or 20000)
		pcall(SaveConfig)
	end)

	tbl7.AutoFarmToggle = fn15(FishFarm, "เปิดฟาร์มอัตโนมัติ", false, function(autoFarmActive)
		tbl4.AutoFarmActive = autoFarmActive
		if autoFarmActive then
			tbl4.UseVehicle = true
			tbl4.AutoBuyEnabled = true
			tbl4.Respawn = true
			pcall(function()
				if tbl7.AutoBuyToggle then
					tbl7.AutoBuyToggle:Set(true)
				end
			end)
			pcall(function()
				if tbl7.RespawnToggle then
					tbl7.RespawnToggle:Set(true)
				end
			end)
			tbl4.StopWalking = false
			n = 0
			flag3 = false
			fn4()
			task.spawn(StartAutoFarm)
		else
			tbl4.StopWalking = true
			tbl4.Running = false
			flag3 = false
			local humanoidRootPart2 = game.Players.LocalPlayer.Character and game.Players.LocalPlayer.Character:FindFirstChild("HumanoidRootPart")
			if humanoidRootPart2 then
				humanoidRootPart2.Anchored = false
			end
			task.spawn(function()
				pcall(function()
					Sf:DestroyHiddenPlatform()
					local ownedVehicle = Sf:GetOwnedVehicle()
					if ownedVehicle and ownedVehicle.PrimaryPart then
						if humanoid and not humanoid.Sit then
							Sf:EnterVehicle(ownedVehicle)
							task.wait(0.15)
						end
						Sf:SmoothVerticalMove(252, 0.6, true)
					elseif humanoidRootPart then
						Sf:SmoothVerticalMove(252, 0.6, true)
					end
				end)
			end)
		end
	end)
	tbl7.RespawnToggle = fn15(FishFarm, "เกิดใหม่อัตโนมัติ", false, function(respawn)
		tbl4.Respawn = respawn
	end)
	-- จัดลำดับใหม่: เปิดฟาร์มอัตโนมัติ + เกิดใหม่อัตโนมัติ อยู่ใต้ "เลือกโหมดฟาร์ม"
	if tbl7.AutoFarmToggle and tbl7.AutoFarmToggle.Frame then
		tbl7.AutoFarmToggle.Frame.LayoutOrder = -100
	end
	if tbl7.RespawnToggle and tbl7.RespawnToggle.Frame then
		tbl7.RespawnToggle.Frame.LayoutOrder = -99
	end

	tbl8 = {}
	for _, v8 in ipairs(tbl) do
		tbl8[v8] = false
	end
	flag6 = false
	n10 = 0
	flag7 = false
	tbl7.SkipFishToggles = {}
	fn12(FishFarm, "ข้ามปลาอัตโนมัติ")
	tbl7.SkipBadFishToggle = fn15(FishFarm, "เปิดใช้งานการข้ามปลา", false, function(arg)
		flag6 = arg
	end)
	tbl7.SkipDelaySlider = fn16(FishFarm, "เวลาหน่วงก่อนข้าม", 0, 15, 0, function(arg)
		n10 = arg
	end)
	-- เมนู Select เลือกชนิดปลาที่ต้องการข้าม (ระบบเดียวกับ Rod Type)
	local skipFishDropdown = fnMultiDropdown(FishFarm, "เลือกชนิดปลา", tbl, function()
		return tbl8
	end, nil)
	for _, fishName in ipairs(tbl) do
		tbl7.SkipFishToggles[fishName] = {
			Set = function(_, enabled)
				tbl8[fishName] = enabled and true or false
				skipFishDropdown:Refresh()
			end
		}
	end

	local tbl11 = {
		Bass = true,
		Perch = true,
		Salmon = true,
		["Northern Pike"] = true,
		Dolphinfish = true,
		Coelacanth = true,
		Tuna = true,
	}
	fn12(FishFarm, "ควบคุมด่วน")
	fn14(FishFarm, "🗑️ ข้ามปลาที่ไม่ต้องการ", function()
		for _, v8 in ipairs(tbl) do
			local flag9 = tbl11[v8] == true
			tbl8[v8] = flag9
			if tbl7.SkipFishToggles[v8] then
				tbl7.SkipFishToggles[v8]:Set(flag9)
			end
		end
	end)
	fn14(FishFarm, "❌ ยกเลิกการเลือกทั้งหมด", function()
		for _, v8 in ipairs(tbl) do
			tbl8[v8] = false
			if tbl7.SkipFishToggles[v8] then
				tbl7.SkipFishToggles[v8]:Set(false)
			end
		end
	end)
	local totalValues = fnLiveGroup(Statistics, "Live", "Fish caught since the script started.", {
		{ "Total Fish", "All fish combined.", "0" },
	})
	local statRows = {}
	for _, v8 in ipairs(tbl) do
		table.insert(statRows, { v8, "Caught this session.", "0" })
	end
	local statValues = fnLiveGroup(Statistics, "Fish", "Caught per fish type.", statRows)
	local totalFishCaught = { Set = function(_, text) totalValues[1].Text = text end }
	local tbl12 = {}
	for i, v8 in ipairs(tbl) do
		local valueLabel = statValues[i]
		tbl12[v8] = { Set = function(_, text) valueLabel.Text = text end }
	end
	fn = function()
		pcall(function()
			totalFishCaught:Set(tostring(tbl3.totalFish))
			for _, v8 in ipairs(tbl) do
				if tbl12[v8] then
					tbl12[v8]:Set(tostring(tbl3.fishCaught[v8] or 0))
				end
			end
		end)
	end
	-- ส่งออกหน้าเพจของแต่ละแท็บ + ป้ายกำไร ให้ UI สไตล์ Modern ใช้
	LrapX_Pages = tbl10
	LrapX_ProfitLabel = profitLabel
end
fn12(v3, "ป้องกันการหลุดเมื่อไม่อยู่")
tbl7.AntiKickToggle = fn15(v3, "ป้องกันการถูกเตะออก", false, function(arg)
	EnableAntiKick(arg)
	task.defer(function()
		pcall(SaveConfig)
	end)
end)
fn12(Server, "เซิร์ฟเวอร์")
tbl7.ServerSwitchToggle = fn15(Server, "เปลี่ยนเซิร์ฟเวอร์อัตโนมัติ", false, function(arg)
	flag2 = arg
	if arg then
		now = tick()
	end
end)
tbl7.ServerIntervalSlider = fn16(Server, "ช่วงเวลา (นาที)", 5, 120, 30, function(arg)
	n2 = arg
end)
fn14(Server, "เปลี่ยนเซิร์ฟเวอร์ตอนนี้", function()
	task.spawn(SwitchToSmallestServer)
end)
fn14(Server, "เข้าเซิร์ฟเวอร์เดิมอีกครั้ง", function()
	ShowToast("LrapX Hub", "กำลังเข้าเซิร์ฟเวอร์เดิม...")
	task.spawn(function()
		pcall(SaveConfig)
		task.wait(0.15)
		local localPlayer2 = game.Players.LocalPlayer
		if not pcall(function()
			TeleportService:TeleportToPlaceInstance(game.PlaceId, game.JobId, localPlayer2)
		end) then
			pcall(function()
				TeleportService:Teleport(game.PlaceId, localPlayer2)
			end)
		end
	end)
end)
fn12(Server, "การตั้งค่า")
fn14(Server, "บันทึกการตั้งค่า", function()
	SaveConfig()
	ShowToast("LrapX Hub", "บันทึกการตั้งค่าแล้ว")
end)
fn14(Server, "ลบการตั้งค่า", function()
	DeleteConfig()
	ShowToast("LrapX Hub", "ลบแล้ว")
end)
fn12(Dev, "คัดลอกลิงก์ดิสคอร์ด")
fn14(Dev, "ดิสคอร์ด", function()
	ShowToast("LrapX Hub", "คัดลอกลิงก์ Discord แล้ว")
end)
local vector2, tbl9, tbl10, tbl11, tbl12, fn20, fn21
do
	local n11 = 1
	local n12 = 1
	local function fn22(arg)
		n11 = arg
		local udim22 = UDim2.fromOffset(1060 * arg, 550 * arg)
		udim2 = udim22
		if flag5 then
			Frame4.Size = udim22
			Frame3.Size = udim22
		end
	end
	local function fn23(arg)
		n12 = math.clamp(tonumber(arg) or 1, 0.5, 1.5)
		local n13 = 72 * n12
		Frame.Size = UDim2.fromOffset(n13, n13)
		TextButton.Size = UDim2.fromOffset(n13, n13)
		Frame2.Size = UDim2.fromOffset(n13, n13)
		if ImageLabel then
			ImageLabel.Size = UDim2.fromScale(1, 1)
		end
	end
	-- ===== ธีมสี UI: Red & Black / Gray & Black / Blue & White =====
	do
		local function C(r, g, b) return Color3.fromRGB(r, g, b) end
		LrapX_Themes = {
			["Red & Black"] = {
				text = C(245, 247, 255), title = C(255, 255, 255), subText = C(164, 171, 186), desc = C(120, 126, 140),
				panel = C(18, 10, 12), panelLight = C(34, 14, 17), accentDim = C(115, 0, 18), stroke = C(150, 20, 35),
				accent = C(255, 35, 55), accent2 = C(255, 45, 65), accent3 = C(220, 25, 45),
				bgMain = C(8, 8, 10), bgDark = C(9, 7, 8), sidebar = C(38, 34, 36), divider = C(72, 68, 70),
				grad1 = C(18, 8, 11), grad2 = C(7, 7, 9), toggleOff = C(65, 71, 84), track = C(54, 60, 74),
				avatarBg = C(60, 55, 58), iconGray = C(160, 165, 175),
			},
			["Gray & Black"] = {
				text = C(245, 247, 255), title = C(255, 255, 255), subText = C(164, 171, 186), desc = C(120, 126, 140),
				panel = C(20, 20, 22), panelLight = C(36, 36, 40), accentDim = C(78, 80, 88), stroke = C(92, 94, 102),
				accent = C(190, 194, 204), accent2 = C(200, 204, 214), accent3 = C(170, 174, 184),
				bgMain = C(8, 8, 10), bgDark = C(10, 10, 11), sidebar = C(40, 40, 43), divider = C(64, 64, 68),
				grad1 = C(21, 21, 24), grad2 = C(7, 7, 9), toggleOff = C(65, 71, 84), track = C(54, 60, 74),
				avatarBg = C(60, 60, 64), iconGray = C(160, 165, 175),
			},
			["Blue & White"] = {
				text = C(20, 26, 44), title = C(10, 16, 34), subText = C(88, 98, 120), desc = C(128, 138, 158),
				panel = C(255, 255, 255), panelLight = C(232, 238, 250), accentDim = C(205, 224, 255), stroke = C(160, 190, 235),
				accent = C(40, 120, 255), accent2 = C(56, 132, 255), accent3 = C(30, 100, 230),
				bgMain = C(236, 240, 248), bgDark = C(246, 248, 252), sidebar = C(226, 232, 243), divider = C(208, 214, 228),
				grad1 = C(240, 244, 252), grad2 = C(228, 234, 246), toggleOff = C(190, 198, 212), track = C(200, 208, 224),
				avatarBg = C(200, 206, 220), iconGray = C(110, 120, 140),
			},
			["Midnight Cyan"] = {
				text = C(232, 244, 248), title = C(252, 255, 255), subText = C(150, 176, 190), desc = C(104, 130, 144),
				panel = C(11, 19, 26), panelLight = C(18, 32, 42), accentDim = C(0, 78, 96), stroke = C(24, 96, 116),
				accent = C(0, 204, 232), accent2 = C(40, 220, 244), accent3 = C(0, 168, 196),
				bgMain = C(5, 10, 14), bgDark = C(6, 13, 18), sidebar = C(16, 28, 36), divider = C(30, 52, 64),
				grad1 = C(9, 20, 28), grad2 = C(4, 9, 13), toggleOff = C(50, 66, 78), track = C(38, 54, 66),
				avatarBg = C(26, 44, 56), iconGray = C(128, 158, 172),
			},
			["Violet Noir"] = {
				text = C(240, 236, 252), title = C(254, 252, 255), subText = C(170, 160, 196), desc = C(124, 114, 150),
				panel = C(17, 13, 26), panelLight = C(29, 22, 46), accentDim = C(74, 44, 130), stroke = C(98, 66, 170),
				accent = C(158, 112, 255), accent2 = C(176, 136, 255), accent3 = C(132, 88, 232),
				bgMain = C(8, 6, 13), bgDark = C(10, 8, 16), sidebar = C(27, 21, 42), divider = C(52, 42, 80),
				grad1 = C(20, 14, 34), grad2 = C(7, 5, 11), toggleOff = C(62, 56, 82), track = C(48, 42, 68),
				avatarBg = C(42, 34, 66), iconGray = C(150, 140, 180),
			},
			["Emerald Slate"] = {
				text = C(234, 246, 240), title = C(252, 255, 253), subText = C(150, 184, 168), desc = C(106, 138, 122),
				panel = C(13, 22, 19), panelLight = C(21, 36, 31), accentDim = C(14, 92, 64), stroke = C(28, 120, 88),
				accent = C(38, 212, 142), accent2 = C(68, 226, 164), accent3 = C(24, 178, 118),
				bgMain = C(6, 11, 9), bgDark = C(8, 14, 12), sidebar = C(20, 34, 29), divider = C(36, 60, 51),
				grad1 = C(12, 24, 20), grad2 = C(5, 9, 7), toggleOff = C(54, 72, 64), track = C(42, 58, 50),
				avatarBg = C(30, 50, 42), iconGray = C(130, 166, 150),
			},
			["Sky Light"] = {
				text = C(14, 14, 16), title = C(8, 8, 10), subText = C(64, 88, 108), desc = C(90, 112, 130),
				panel = C(166, 203, 226), panelLight = C(190, 222, 240), accentDim = C(140, 184, 212), stroke = C(104, 146, 176),
				accent = C(16, 16, 20), accent2 = C(34, 34, 40), accent3 = C(6, 6, 8),
				bgMain = C(174, 210, 232), bgDark = C(182, 216, 236), sidebar = C(160, 198, 222), divider = C(58, 70, 82),
				grad1 = C(182, 216, 236), grad2 = C(166, 204, 228), toggleOff = C(138, 168, 190), track = C(140, 172, 196),
				avatarBg = C(150, 186, 210), iconGray = C(62, 78, 94),
			},
			-- ธีมชมพูกุหลาบ + ดำ (ตามรูปตัวอย่างของ UI Modern)
			["Rose Light"] = {
				text = C(20, 12, 16), title = C(14, 8, 12), subText = C(128, 66, 78), desc = C(134, 76, 88),
				panel = C(216, 158, 160), panelLight = C(228, 178, 180), accentDim = C(200, 140, 144), stroke = C(170, 84, 98),
				accent = C(16, 16, 20), accent2 = C(34, 34, 40), accent3 = C(6, 6, 8),
				bgMain = C(222, 166, 168), bgDark = C(226, 172, 174), sidebar = C(214, 156, 158), divider = C(130, 58, 68),
				grad1 = C(224, 168, 170), grad2 = C(218, 160, 162), toggleOff = C(184, 126, 130), track = C(184, 126, 130),
				avatarBg = C(200, 140, 144), iconGray = C(124, 62, 72),
			},
			["Amber Onyx"] = {
				text = C(250, 244, 232), title = C(255, 253, 248), subText = C(190, 172, 140), desc = C(146, 128, 98),
				panel = C(22, 17, 11), panelLight = C(38, 29, 17), accentDim = C(112, 72, 8), stroke = C(150, 100, 14),
				accent = C(244, 172, 40), accent2 = C(252, 190, 70), accent3 = C(214, 144, 18),
				bgMain = C(11, 8, 5), bgDark = C(14, 10, 6), sidebar = C(36, 28, 18), divider = C(66, 52, 32),
				grad1 = C(26, 19, 10), grad2 = C(9, 6, 3), toggleOff = C(78, 66, 48), track = C(62, 52, 38),
				avatarBg = C(54, 42, 26), iconGray = C(176, 156, 120),
			},
		}
		LrapX_ThemeOrder = { "Red & Black", "Gray & Black", "Blue & White", "Midnight Cyan", "Violet Noir", "Emerald Slate", "Amber Onyx", "Sky Light", "Rose Light" }
		LrapX_CurrentTheme = "Red & Black"
		local function colorKey(c)
			return string.format("%d,%d,%d", math.floor(c.R * 255 + 0.5), math.floor(c.G * 255 + 0.5), math.floor(c.B * 255 + 0.5))
		end
		LrapX_ApplyTheme = function(name)
			local new = LrapX_Themes[name]
			local old = LrapX_Themes[LrapX_CurrentTheme]
			if not new or not old or name == LrapX_CurrentTheme then return end
			local map = {}
			for role, oldColor in pairs(old) do
				if new[role] then map[colorKey(oldColor)] = new[role] end
			end
			local function recolor(inst, prop)
				local ok, cur = pcall(function() return inst[prop] end)
				if ok and typeof(cur) == "Color3" then
					local n = map[colorKey(cur)]
					if n then pcall(function() inst[prop] = n end) end
				end
			end
			for _, inst in ipairs(ScreenGui:GetDescendants()) do
				if inst:IsA("GuiObject") then recolor(inst, "BackgroundColor3") end
				if inst:IsA("TextLabel") or inst:IsA("TextButton") or inst:IsA("TextBox") then recolor(inst, "TextColor3") end
				-- [FIX] โลโก้คงสีขาวทุกธีม (กันกลายเป็นสีดำในธีมสว่าง)
				if (inst:IsA("ImageLabel") or inst:IsA("ImageButton")) and inst.Name ~= "HeaderLogo" and inst.Name ~= "Logo" and inst.Name ~= "OpenLogo" then recolor(inst, "ImageColor3") end
				if inst:IsA("ScrollingFrame") then recolor(inst, "ScrollBarImageColor3") end
				if inst:IsA("UIStroke") then recolor(inst, "Color") end
				if inst:IsA("UIGradient") then
					pcall(function()
						local kps = {}
						for _, kp in ipairs(inst.Color.Keypoints) do
							table.insert(kps, ColorSequenceKeypoint.new(kp.Time, map[colorKey(kp.Value)] or kp.Value))
						end
						inst.Color = ColorSequence.new(kps)
					end)
				end
			end
			tbl6.Text = new.text
			tbl6.Title = new.title
			tbl6.SubText = new.subText
			tbl6.Desc = new.desc
			tbl6.Panel = new.panel
			tbl6.PanelLight = new.panelLight
			tbl6.AccentDim = new.accentDim
			tbl6.Stroke = new.stroke
			tbl6.Blue = new.accent
			tbl6.Background = new.bgMain
			tbl6.BgDark = new.bgDark
			tbl6.Sidebar = new.sidebar
			tbl6.Divider = new.divider
			tbl6.ToggleOff = new.toggleOff
			tbl6.Track = new.track
			tbl6.IconGray = new.iconGray
			LrapX_CurrentTheme = name
			if LrapX_SetCrumb and LrapX_LastCrumb then
				pcall(LrapX_SetCrumb, LrapX_LastCrumb[1], LrapX_LastCrumb[2])
			end
			if LrapX_StyleChips then pcall(LrapX_StyleChips) end
		end
		-- UI Modern + ธีมสว่าง: ปุ่มเลือกค่า (Vehicle Type ฯลฯ) เป็นสีดำตัวหนังสือขาว ตามรูปตัวอย่าง
		LrapX_LightThemes = { ["Rose Light"] = true, ["Sky Light"] = true, ["Blue & White"] = true }
		LrapX_StyleChips = function()
			local dark = LrapX_UIStyle == "Modern" and LrapX_LightThemes[LrapX_CurrentTheme] == true
			local accent = tbl6.Blue
			for _, d in ipairs(ScreenGui:GetDescendants()) do
				if d.Name == "ValueChip" and d:IsA("TextButton") then
					d.BackgroundColor3 = dark and accent or tbl6.PanelLight
					d.TextColor3 = dark and Color3.fromRGB(250, 252, 255) or tbl6.SubText
				end
			end
		end
		-- ปุ่มเลือกที่สร้างทีหลัง (เช่น เลือกรถ) ให้ใส่สไตล์ตามอัตโนมัติ
		ScreenGui.DescendantAdded:Connect(function(d)
			if d.Name == "ValueChip" then task.defer(function() pcall(LrapX_StyleChips) end) end
		end)
	end
	pcall(LrapX_ApplyTheme, "Gray & Black")
	tbl7.ThemeDropdown = LrapX_Dropdown(v4, "ธีมสี UI", LrapX_ThemeOrder, LrapX_CurrentTheme, function(name)
		LrapX_ApplyTheme(name)
		if LrapX_ThemeSlots then LrapX_ThemeSlots[LrapX_UIStyle or "Normal"] = name end
		pcall(SaveConfig)
	end)
	-- ===== UI Style: Normal (เดิม) / Modern (หน้าต่างแท็บแนวนอน สไตล์ในรูป) =====
	LrapX_UIStyle = "Normal"
	LrapX_ThemeSlots = { Normal = LrapX_CurrentTheme, Modern = "Rose Light" } -- ธีมที่ใช้ในแต่ละสไตล์
	do
		local TextService = game:GetService("TextService")
		local VERSION_TEXT = "v0.10 Beta | PREMIUM" -- ข้อความมุมซ้ายล่าง
		local TITLE_TEXT = "LrapX Hub"
		local LOGO = "rbxassetid://135265237252768" -- โลโก้แทนขีด 3 ขีด
		local W, HEAD, STRIP, TABH, BODY, FOOT = 700, 54, 30, 44, 300, 26 -- [FIX] กว้างขึ้น (เดิม W=520)
		local COLLAPSED = HEAD + 1 + STRIP
		local EXPANDED = COLLAPSED + 1 + TABH + 1 + BODY + 1 + FOOT
		local DARK_STRIP = Color3.fromRGB(12, 12, 14)
		local DARK_STRIP_TEXT = Color3.fromRGB(244, 244, 248)
		local WHITE = Color3.fromRGB(250, 252, 255)
		-- แท็บ: image = rbxassetid (ใช้ไอคอนเดิมของสคริปต์) | glyph = อีโมจิ (เปลี่ยนเป็น image ได้ถ้ามีไอดีไอคอน)
		-- sources = หน้าฟังก์ชันเดิมที่ย้ายมาใส่ในแท็บนี้
		local TABS = {
			{ name = "Main", label = "MAIN", glyph = "🏠", sources = { "Statistics" }, home = true },
			{ name = "Farm", label = "FARM", glyph = "🌱", sources = { "Farm" } },
			{ name = "Fishing", label = "FISHING", image = "rbxassetid://92343359706472", sources = { "Fishing", "Jobs" } },
			{ name = "Stocker", label = "STOCKER", glyph = "📦", sources = { "Stocker" } },
			{ name = "Server", label = "SERVER", image = "rbxassetid://117645589446540", sources = { "Server" } },
			{ name = "Discord", label = "DISCORD", image = "rbxassetid://97969922131721", sources = { "Discord LrapX" } },
			{ name = "UI Setting", label = "UI SETTING", image = "rbxassetid://74347066900730", sources = { "UI Settings" } },
		}

		local root = fn6("Frame", {
			Name = "ModernRoot",
			Size = UDim2.fromOffset(W, COLLAPSED),
			AnchorPoint = Vector2.new(0.5, 0),
			Position = UDim2.new(0.5, 0, 0, 36),
			BackgroundColor3 = tbl6.Background,
			BorderSizePixel = 0,
			ClipsDescendants = true,
			Visible = false,
			ZIndex = 20,
			Parent = ScreenGui,
		})
		fn6("UICorner", { CornerRadius = UDim.new(0, 0), Parent = root }) -- [FIX] มุมเหลี่ยม
		fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Parent = root })
		local uiScale = fn6("UIScale", { Parent = root })
		local function fitScale()
			pcall(function()
				local vs = workspace.CurrentCamera.ViewportSize
				uiScale.Scale = math.clamp(math.min((vs.X - 16) / W, (vs.Y - 60) / EXPANDED, 1), 0.55, 1)
			end)
		end
		fitScale()

		local function line(parent, pos, size)
			return fn6("Frame", { Position = pos, Size = size, BackgroundColor3 = tbl6.Divider, BorderSizePixel = 0, Parent = parent })
		end

		-- หัว: โลโก้ (แทนขีด 3 ขีด) + ชื่อ
		local header = fn6("Frame", { Name = "Header", Size = UDim2.new(1, 0, 0, HEAD), BackgroundTransparency = 1, Parent = root })
		fn6("ImageLabel", {
			Name = "Logo", Size = UDim2.fromOffset(38, 38), Position = UDim2.fromOffset(14, 8),
			BackgroundTransparency = 1, ImageColor3 = Color3.fromRGB(255, 255, 255), Image = LOGO, ScaleType = Enum.ScaleType.Fit, Parent = header,
		})
		fn6("TextLabel", {
			Name = "Title", Size = UDim2.new(1, -70, 1, 0), Position = UDim2.fromOffset(62, 0),
			BackgroundTransparency = 1, Font = Enum.Font.GothamBlack, Text = TITLE_TEXT, TextSize = 26,
			TextColor3 = tbl6.Title, TextXAlignment = Enum.TextXAlignment.Left, Parent = header,
		})
		line(root, UDim2.fromOffset(0, HEAD), UDim2.new(1, 0, 0, 1))

		-- แถบสถานะ: กำลังฟาร์มอะไร | เงินในธนาคาร — สถานะ   (ปิดอยู่=ดำ เปิดอยู่=กลืนกับพื้น)
		local strip = fn6("TextButton", {
			Name = "Strip", Size = UDim2.new(1, 0, 0, STRIP), Position = UDim2.fromOffset(0, HEAD + 1),
			BackgroundColor3 = DARK_STRIP, BorderSizePixel = 0, AutoButtonColor = false, Text = "", Parent = root,
		})
		local square = fn6("Frame", {
			Size = UDim2.fromOffset(8, 8), Position = UDim2.new(0, 14, 0.5, -4),
			BackgroundColor3 = DARK_STRIP_TEXT, BorderSizePixel = 0, Parent = strip,
		})
		local statusLabel = fn6("TextLabel", {
			Name = "Status", Size = UDim2.new(1, -78, 1, 0), Position = UDim2.fromOffset(30, 0),
			BackgroundTransparency = 1, Font = Enum.Font.Gotham, Text = "IDLE | $0", TextSize = 13,
			TextColor3 = DARK_STRIP_TEXT, TextXAlignment = Enum.TextXAlignment.Left,
			TextTruncate = Enum.TextTruncate.AtEnd, Parent = strip,
		})
		local arrow = fn6("TextLabel", {
			Name = "Arrow", Size = UDim2.fromOffset(24, 24), Position = UDim2.new(1, -36, 0.5, -12),
			BackgroundTransparency = 1, Font = Enum.Font.GothamBold, Text = "→", TextSize = 16,
			TextColor3 = DARK_STRIP_TEXT, Parent = strip,
		})

		-- ตัวหน้าต่างที่ขยายออกมา
		local body = fn6("Frame", {
			Name = "Body", Size = UDim2.new(1, 0, 0, EXPANDED - COLLAPSED), Position = UDim2.fromOffset(0, COLLAPSED),
			BackgroundTransparency = 1, Parent = root,
		})
		line(body, UDim2.fromOffset(0, 0), UDim2.new(1, 0, 0, 1))
		local tabBar = fn6("ScrollingFrame", {
			Name = "TabBar", Size = UDim2.new(1, 0, 0, TABH), Position = UDim2.fromOffset(0, 1),
			BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 0,
			ScrollingDirection = Enum.ScrollingDirection.X, CanvasSize = UDim2.new(),
			AutomaticCanvasSize = Enum.AutomaticSize.X, Parent = body,
		})
		fn6("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, SortOrder = Enum.SortOrder.LayoutOrder, Parent = tabBar })
		line(body, UDim2.fromOffset(0, 1 + TABH), UDim2.new(1, 0, 0, 1))
		local content = fn6("Frame", {
			Name = "Content", Size = UDim2.new(1, 0, 0, BODY), Position = UDim2.fromOffset(0, 2 + TABH),
			BackgroundTransparency = 1, ClipsDescendants = true, Parent = body,
		})
		line(body, UDim2.fromOffset(0, 2 + TABH + BODY), UDim2.new(1, 0, 0, 1))
		local footer = fn6("Frame", {
			Name = "Footer", Size = UDim2.new(1, 0, 0, FOOT), Position = UDim2.fromOffset(0, 3 + TABH + BODY),
			BackgroundTransparency = 1, Parent = body,
		})
		fn6("TextLabel", {
			Name = "Version", Size = UDim2.new(1, -28, 1, 0), Position = UDim2.fromOffset(14, 0),
			BackgroundTransparency = 1, Font = Enum.Font.Gotham, Text = VERSION_TEXT, TextSize = 12,
			TextColor3 = tbl6.SubText, TextXAlignment = Enum.TextXAlignment.Left, Parent = footer,
		})

		-- ===== การ์ดเงิน (Hand / Bank / Session / Session Time) แบบในรูป =====
		local function money(txt)
			txt = tostring(txt or "")
			return txt:match("[%+%-]?%$%-?[%d,]+") or txt
		end
		local function mirror(src, dst, fmt)
			if not (src and dst) then return end
			local function upd() dst.Text = fmt and fmt(src.Text) or tostring(src.Text) end
			pcall(upd)
			src:GetPropertyChangedSignal("Text"):Connect(function() pcall(upd) end)
		end
		local function buildMoneyCard(container)
			local holder = fn6("Frame", { Name = "MoneyHolder", Size = UDim2.new(1, 0, 0, 112), BackgroundTransparency = 1, LayoutOrder = 1, Parent = container })
			local card = fn6("Frame", {
				Name = "MoneyCard", Size = UDim2.new(1, -32, 0, 92), Position = UDim2.fromOffset(16, 16),
				BackgroundColor3 = tbl6.Panel, BackgroundTransparency = 0.35, BorderSizePixel = 0, Parent = holder,
			})
			fn6("UICorner", { CornerRadius = UDim.new(0, 10), Parent = card })
			fn6("UIStroke", { Color = tbl6.Stroke, Thickness = 1, Transparency = 0.4, Parent = card })
			local cols = {
				{ "Hand", "Cash on hand", LrapX_MoneySrc and LrapX_MoneySrc.hand or label2, money },
				{ "Bank", "Cash in Bank", label, money },
				{ "Session", "Money earned so far", LrapX_ProfitLabel, money },
				{ "Session Time", "Your session time", TextLabel, nil },
			}
			for i, c in ipairs(cols) do
				local col = fn6("Frame", { Size = UDim2.new(0.25, 0, 1, 0), Position = UDim2.new((i - 1) * 0.25, 0, 0, 0), BackgroundTransparency = 1, Parent = card })
				if i > 1 then
					fn6("Frame", { Size = UDim2.new(0, 1, 0.6, 0), Position = UDim2.new(0, 0, 0.2, 0), BackgroundColor3 = tbl6.Divider, BackgroundTransparency = 0.55, BorderSizePixel = 0, Parent = col })
				end
				fn6("TextLabel", { Size = UDim2.new(1, -14, 0, 16), Position = UDim2.fromOffset(12, 10), BackgroundTransparency = 1, Font = Enum.Font.Gotham, Text = c[1], TextSize = 13, TextColor3 = tbl6.SubText, TextXAlignment = Enum.TextXAlignment.Left, Parent = col })
				local val = fn6("TextLabel", { Size = UDim2.new(1, -14, 0, 28), Position = UDim2.fromOffset(12, 30), BackgroundTransparency = 1, Font = Enum.Font.GothamBold, Text = "-", TextSize = 22, TextScaled = true, TextColor3 = tbl6.Title, TextXAlignment = Enum.TextXAlignment.Left, Parent = col })
				fn6("UITextSizeConstraint", { MaxTextSize = 24, MinTextSize = 10, Parent = val })
				fn6("TextLabel", { Size = UDim2.new(1, -14, 0, 14), Position = UDim2.fromOffset(12, 66), BackgroundTransparency = 1, Font = Enum.Font.Gotham, Text = c[2], TextSize = 11, TextColor3 = tbl6.SubText, TextXAlignment = Enum.TextXAlignment.Left, Parent = col })
				mirror(c[3], val, c[4])
			end
		end

		-- ===== แท็บ =====
		local tabRecs = {}
		local current = "Main"
		local function styleTab(rec, active)
			rec.btn.BackgroundTransparency = active and 0 or 1
			rec.btn.BackgroundColor3 = tbl6.Blue
			rec.label.TextColor3 = active and WHITE or tbl6.Text
			if rec.iconImage then rec.icon.ImageColor3 = active and WHITE or tbl6.Text end
		end
		local function selectTab(name)
			current = name
			for _, rec in ipairs(tabRecs) do
				local on = rec.def.name == name
				rec.container.Visible = on
				styleTab(rec, on)
			end
		end
		for i, def in ipairs(TABS) do
			local okW, textSize = pcall(function() return TextService:GetTextSize(def.label, 13, Enum.Font.GothamBold, Vector2.new(400, 30)) end)
			local width = (okW and textSize.X or 70) + 36
			local btn = fn6("TextButton", {
				Name = def.name .. "Tab", Size = UDim2.new(0, width, 1, 0), BackgroundColor3 = tbl6.Blue,
				BackgroundTransparency = 1, BorderSizePixel = 0, AutoButtonColor = false, Text = "", LayoutOrder = i, Parent = tabBar,
			})
			-- แท็บแบบในรูป: ตัวหนังสืออย่างเดียว อยู่กึ่งกลาง (ไม่มีไอคอน)
			local icon = nil
			local lbl = fn6("TextLabel", { Size = UDim2.new(1, 0, 1, 0), Position = UDim2.fromOffset(0, 0), BackgroundTransparency = 1, Font = Enum.Font.GothamBold, Text = def.label, TextSize = 14, TextColor3 = tbl6.Text, TextXAlignment = Enum.TextXAlignment.Center, Parent = btn })
			fn6("Frame", { Size = UDim2.new(0, 1, 1, 0), Position = UDim2.new(1, -1, 0, 0), BackgroundColor3 = tbl6.Divider, BorderSizePixel = 0, Parent = btn })
			local container = fn6("ScrollingFrame", {
				Name = def.name .. "Page", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, BorderSizePixel = 0,
				ScrollBarThickness = 3, ScrollBarImageColor3 = tbl6.SubText, CanvasSize = UDim2.new(),
				AutomaticCanvasSize = Enum.AutomaticSize.Y, Visible = false, Parent = content,
			})
			fn6("UIListLayout", { Padding = UDim.new(0, 0), SortOrder = Enum.SortOrder.LayoutOrder, Parent = container })
			local rec = { def = def, btn = btn, label = lbl, icon = icon, iconImage = false, container = container }
			tabRecs[#tabRecs + 1] = rec
			btn.MouseButton1Click:Connect(function() pcall(fn5); selectTab(def.name) end)
			if def.home then buildMoneyCard(container) end
		end

		-- ===== ย้ายหน้าฟังก์ชันเดิมเข้ามาใส่ในแท็บ (กดปุ่ม/ตัวเลือกทำงานเหมือนเดิมทุกอย่าง) =====
		local saved = {}
		local function nest(page, container, order, extra)
			if saved[page] then return end
			local layout = page:FindFirstChildOfClass("UIListLayout")
			local pad = page:FindFirstChildOfClass("UIPadding")
			local padY = pad and (pad.PaddingTop.Offset + pad.PaddingBottom.Offset) or 0
			local rec = {
				Parent = page.Parent, Size = page.Size, ScrollingEnabled = page.ScrollingEnabled,
				Visible = page.Visible, LayoutOrder = page.LayoutOrder, ScrollBarThickness = page.ScrollBarThickness, conns = {},
			}
			saved[page] = rec
			page.ScrollingEnabled = false
			page.ScrollBarThickness = 0
			page.LayoutOrder = order
			page.Visible = true
			page.Size = UDim2.new(1, 0, 0, 120)
			page.Parent = container
			local function fit()
				if layout and page.Parent == container then
					page.Size = UDim2.new(1, 0, 0, layout.AbsoluteContentSize.Y + padY + extra)
				end
			end
			if layout then rec.conns[#rec.conns + 1] = layout:GetPropertyChangedSignal("AbsoluteContentSize"):Connect(fit) end
			task.defer(fit)
		end
		local function mergePages()
			local pages = LrapX_Pages or {}
			for _, rec in ipairs(tabRecs) do
				local n = #rec.def.sources
				for i, src in ipairs(rec.def.sources) do
					local page = pages[src]
					if page then nest(page, rec.container, 10 + i, i == n and 70 or 36) end
				end
			end
		end
		local function restorePages()
			for page, rec in pairs(saved) do
				for _, c in ipairs(rec.conns) do pcall(function() c:Disconnect() end) end
				pcall(function()
					page.Size = rec.Size
					page.ScrollingEnabled = rec.ScrollingEnabled
					page.ScrollBarThickness = rec.ScrollBarThickness
					page.LayoutOrder = rec.LayoutOrder
					page.Visible = rec.Visible
					page.Parent = rec.Parent
				end)
				saved[page] = nil
			end
		end

		-- ===== เปิด/ปิด (แถบสถานะ = ปุ่มเปิดปิด) =====
		local expanded = false
		local function setExpanded(on)
			expanded = on and true or false
			strip.BackgroundColor3 = expanded and tbl6.Background or DARK_STRIP
			local tc = expanded and tbl6.Text or DARK_STRIP_TEXT
			statusLabel.TextColor3 = tc
			arrow.TextColor3 = tc
			square.BackgroundColor3 = tc
			arrow.Rotation = expanded and -90 or 0
			fn8(root, TweenInfo.new(0.28, Enum.EasingStyle.Quint, Enum.EasingDirection.Out), { Size = UDim2.fromOffset(W, expanded and EXPANDED or COLLAPSED) })
		end
		strip.MouseButton1Click:Connect(function() setExpanded(not expanded) end)

		-- ลากย้ายได้ที่หัว
		do
			local dragging, startPos, rootStart = false, nil, nil
			header.InputBegan:Connect(function(input)
				if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
					dragging, startPos, rootStart = true, input.Position, root.Position
				end
			end)
			UserInputService.InputChanged:Connect(function(input)
				if dragging and (input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch) then
					local d = input.Position - startPos
					root.Position = UDim2.new(rootStart.X.Scale, rootStart.X.Offset + d.X, rootStart.Y.Scale, rootStart.Y.Offset + d.Y)
				end
			end)
			UserInputService.InputEnded:Connect(function(input)
				if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then dragging = false end
			end)
		end

		-- ===== ข้อความสถานะ: กำลังฟาร์มอะไร | เงินในธนาคาร — สถานะ =====
		task.spawn(function()
			while root.Parent do
				pcall(function()
					local act, sub = {}, nil
					if LrapX_Stocker and LrapX_Stocker.Running then act[#act + 1] = "STOCKER"; sub = "STOCKING" end
					if LrapX_Swiper and LrapX_Swiper.Running then act[#act + 1] = "SWIPER"; sub = "SWIPING" end
					if not tbl4.AutoFarmActive and tbl4.FarmingEnabled and LrapX_AnyJobRunning and LrapX_AnyJobRunning() then act[#act + 1] = "FARM" end
					if tbl4.AutoFarmActive then
						act[#act + 1] = "FISHING"
						sub = (LrapX_SmartMoving or tbl4.Running) and "TRAVELING" or "CASTING"
						if tbl4.FarmingEnabled then act[#act + 1] = "FARM" end
					end
					local what = #act > 0 and table.concat(act, " + ") or "IDLE"
					statusLabel.Text = what .. " | " .. money(label.Text) .. (sub and (" — " .. sub) or "")
				end)
				task.wait(0.5)
			end
		end)
		pcall(function()
			workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fitScale)
		end)

		-- ===== สลับสไตล์ =====
		LrapX_SetUIStyle = function(style, userInitiated)
			if style ~= "Modern" then style = "Normal" end
			local old = LrapX_UIStyle
			LrapX_UIStyle = style
			if style == "Modern" then
				pcall(function()
					flag5 = false
					Frame4.Visible = false
					Frame3.Visible = false
					Frame.Visible = false
				end)
				mergePages()
				root.Visible = true
				fitScale()
				selectTab(userInitiated and "UI Setting" or current)
				setExpanded(userInitiated and true or false)
			else
				root.Visible = false
				restorePages()
				pcall(function() Frame.Visible = true end)
				if old == "Modern" then pcall(fn10) end
			end
			local want = LrapX_ThemeSlots[style]
			if want and LrapX_Themes[want] then pcall(LrapX_ApplyTheme, want) end
			if LrapX_StyleChips then pcall(LrapX_StyleChips) end
			pcall(function() tbl7.ThemeDropdown:Set(LrapX_CurrentTheme) end)
			pcall(function() tbl7.UIStyleDropdown:Set(style) end)
		end
		selectTab("Main")
	end
	tbl7.UIStyleDropdown = LrapX_Dropdown(v4, "รูปแบบ UI (UI Style)", { "Normal", "Modern" }, LrapX_UIStyle, function(style)
		LrapX_SetUIStyle(style, true)
		pcall(SaveConfig)
	end)
	tbl7.MenuScaleSlider = fn16(v4, "ขนาดเมนู %", 65, 100, 100, function(arg)
		fn22(arg / 100)
	end)
	tbl7.ButtonScaleSlider = fn16(v4, "ขนาดปุ่มเปิดเมนู %", 50, 100, 100, function(arg)
		fn23(arg / 100)
	end)
	fn14(v4, "คืนค่าขนาดเริ่มต้น", function()
		fn22(1)
		fn23(1)
		if tbl7.MenuScaleSlider then
			tbl7.MenuScaleSlider:Set(100)
		end
		if tbl7.ButtonScaleSlider then
			tbl7.ButtonScaleSlider:Set(100)
		end
	end)
	fn12(v4, "ตั้งค่าภาษา / LANGUAGE")
	local function L(text)
		text = tostring(text or "")
		if LrapX_Lang == "EN" then return LrapX_T(text) end
		return LrapX_Rev[text] or text
	end
	local sidebarFrame = ScreenGui:FindFirstChild("Sidebar", true)
	local function LocalizeObject(obj)
		if not (obj:IsA("TextLabel") or obj:IsA("TextButton")) then
			return
		end
		-- ชื่อแท็บ/หัวข้อหมวดในแถบซ้ายเป็นภาษาอังกฤษคงที่ ไม่แปลตามภาษา
		if obj.Name == "Breadcrumb" or (sidebarFrame and obj:IsDescendantOf(sidebarFrame)) then
			return
		end
		local txt = obj.Text
		local new
		if LrapX_Lang == "EN" then
			new = LrapX_T(txt)
		else
			new = LrapX_ToThai(txt)
		end
		if new ~= txt then
			obj.Text = new
		end
	end
	local function ApplyLanguage(lang)
		LrapX_Lang = lang
		for _, obj in ipairs(ScreenGui:GetDescendants()) do
			pcall(LocalizeObject, obj)
		end
		if lang == "EN" then
			ShowToast("LrapX Hub", "Language changed to English")
		else
			ShowToast("LrapX Hub", "เปลี่ยนภาษาเป็นไทยแล้ว")
		end
	end
	fn14(v4, "ภาษาไทย / THAI", function() ApplyLanguage("TH") end)
	fn14(v4, "ภาษาอังกฤษ / ENGLISH", function() ApplyLanguage("EN") end)
	do
		-- แปลข้อความ UI เป็นอังกฤษอัตโนมัติ (รวมข้อความที่ระบบอัปเดตทีหลัง) ตอนภาษาเป็น EN
		local hooked = setmetatable({}, { __mode = "k" })
		local function hook(obj)
			if hooked[obj] or not (obj:IsA("TextLabel") or obj:IsA("TextButton")) then
				return
			end
			hooked[obj] = true
			obj:GetPropertyChangedSignal("Text"):Connect(function()
				if LrapX_Lang == "EN" then
					pcall(LocalizeObject, obj)
				end
			end)
			pcall(LocalizeObject, obj)
		end
		for _, d in ipairs(ScreenGui:GetDescendants()) do
			hook(d)
		end
		ScreenGui.DescendantAdded:Connect(hook)
	end
	local function fn24()
		local moneyTextLabel = playerGui:FindFirstChild("TopRightHud") and playerGui.TopRightHud:FindFirstChild("Holder") and playerGui.TopRightHud.Holder:FindFirstChild("Frame") and playerGui.TopRightHud.Holder.Frame:FindFirstChild("MoneyTextLabel")
		if moneyTextLabel then
			return tonumber(moneyTextLabel.Text:gsub(",", ""):match("%$(%d+)")) or 0
		end
		return 0
	end
	local v5 = nil
	local function fn25()
		if v5 and v5:IsDescendantOf(playerGui) then
			return tonumber(v5.Text:gsub(",", ""):match("%$(%d+)")) or 0
		end
		for _, descendant in ipairs(playerGui:GetDescendants()) do
			if descendant:IsA("TextLabel") and not descendant:IsDescendantOf(ScreenGui) and not descendant:IsDescendantOf(playerGui:FindFirstChild("LrapXHub_Toasts") or ScreenGui) and string.find(descendant.Text, "Bank Balance") then
				v5 = descendant
				return tonumber(descendant.Text:gsub(",", ""):match("%$(%d+)")) or 0
			end
		end
		return 0
	end
	-- อ่านเงินจากข้อมูลเกมโดยตรง (Data.money) ถ้าอ่านไม่ได้ค่อยใช้ตัวเลขบน HUD เป็นทางสำรอง
	local function LrapX_ReadMoney()
		local hand, bank, ready = 0, 0, false
		pcall(function()
			local m = Data and Data.money
			if m and tonumber(m.hand) ~= nil then
				hand = math.floor(tonumber(m.hand))
				bank = math.floor(tonumber(m.bank) or 0)
				ready = true
			end
		end)
		if not ready then
			hand = fn24() or 0
			bank = fn25() or 0
			ready = hand > 0 or bank > 0
		end
		return hand, bank, ready
	end
	-- กำไรตั้งแต่รันสคริปต์ = ทรัพย์สินรวม (เงินสด + ธนาคาร) ตอนนี้ ลบด้วยตอนเริ่มรัน
	-- การฝาก/ถอนเงินไม่ทำให้กำไรเปลี่ยน ส่วนค่าใช้จ่าย (ซื้อเหยื่อ/ซ่อมรถ) จะถูกหักออก
	local startNetWorth = nil
	task.spawn(function()
		while task.wait(0.6) do
			pcall(function()
				local hand, bank, ready = LrapX_ReadMoney()
				label.Text = "$" .. tostring(bank)
				label2.Text = "$" .. tostring(hand)
				if not ready then return end
				local net = hand + bank
				if startNetWorth == nil then startNetWorth = net end
				local profit = net - startNetWorth
				-- [FIX กำไรเป็น 0 ตลอด] profitLabel เป็น local ของบล็อกอื่น (ประกาศไว้ที่แท็บ Money) ตรงนี้อ่านไม่เจอ = nil แล้ว error เงียบ ๆ ทุกรอบ ป้ายเลยไม่เคยขยับ
				-- ใช้ตัวที่ส่งออกไว้เป็น global (LrapX_ProfitLabel) แทน
				local pl = LrapX_ProfitLabel
				if pl then pl.Text = (profit > 0 and "+$" or (profit < 0 and "-$" or "$")) .. tostring(math.abs(profit)) end
			end)
		end
	end)
	local now3 = os.clock()
	task.spawn(function()
		while TextLabel.Parent do
			TextLabel.Text = fn9(os.clock() - now3)
			task.wait(1)
		end
	end)
	v.MouseButton1Click:Connect(function()
		fn11()
	end)
	v2.MouseButton1Click:Connect(function()
		fn11()
		task.wait(0.3)
			ScreenGui:Destroy()
			getgenv().FishFarmLoaded = false
			getgenv().FishFarmLoadedJobId = nil
	end)
	tbl7.BankBalanceBtn = { SetDesc = function(arg, bank)
		label.Text = "เงินในธนาคาร: " .. bank
	end }
	tbl7.HandBalanceBtn = { SetDesc = function(arg, hand)
		label2.Text = "เงินสด: " .. hand
	end }
	local function fn26()
		if tbl4.VehicleType == "Car" then
			if not tbl7.VehicleSelectDropdown then
				fn19()
			else
				local Car = fn17("Car")
				tbl7.VehicleSelectDropdown:SetValues(Car)
				local vehicleSelect2 = vehicleSelect or tbl4.VehicleSelect or "Smart Select"
				if table.find(Car, vehicleSelect2) then
					tbl7.VehicleSelectDropdown:Set(vehicleSelect2)
					tbl4.VehicleSelect = vehicleSelect2
				end
			end
		else
			fn18()
		end
	end
	task.spawn(function()
		while task.wait(2) do
			pcall(function()
				if tbl4.VehicleType == "Car" then
					fn26()
				end
			end)
		end
	end)
	local n13 = 870
	vector2 = Vector3.new(82.11319, 245.16185, 922.22076)
	local function fn27(arg)
		return Vector3.new(arg.X, n7, arg.Z)
	end
	-- ===== โหมดฟาร์ม (Select farm mode) =====
	-- Sky              : ตกปลาบนฟ้า ความสูงเท่าบ่อ 40+ (นั่งอยู่ในรถ เดินทางใต้ดินแล้วยกรถขึ้นที่จุดตกปลา)
	-- Full Underground : ตกปลาใต้ดิน ความสูงประมาณบ่อ 70+ (ลงรถแล้วขึ้นหลังคา)
	-- Normal           : ฟาร์มปกติที่ความสูงพื้นดินปกติ (บ่อ 70+ ใช้ระบบเดิม; บ่อ 1+ ยืนที่พื้นดินจริง)
	LrapX_FarmModes = { "Sky", "Full Underground", "Normal" }
	-- ===== Smart Select บ่อตกปลา: เลือกบ่อสูงสุดที่เลเวลตกปลาถึง =====
	LrapX_SmartZones = {
		{ Name = "Level 70 +", Level = 70 },
		{ Name = "Level 40 +", Level = 40 },
		{ Name = "Level 10 +", Level = 10 },
		{ Name = "Level 1 +", Level = 1 },
	}
	function LrapX_ResolveZone(choice)
		choice = choice or tbl4.ZoneChoice or tbl4.ZoneSelect
		if choice ~= "Smart Select" then return choice end
		local skill = 0
		pcall(function() skill = tonumber(tbl13:GetSkill("Fishing")) or 0 end)
		if skill <= 0 then
			-- อ่านเลเวลไม่ได้ (หน้า Skills ยังไม่พร้อม): คงบ่อเดิมไว้ ไม่ลดบ่อมั่ว
			local cur = tbl4.ZoneSelect
			for _, z in ipairs(LrapX_SmartZones) do
				if z.Name == cur then return cur end
			end
			return "Level 1 +"
		end
		for _, z in ipairs(LrapX_SmartZones) do
			if skill >= z.Level then return z.Name end
		end
		return "Level 1 +"
	end
	-- อัปเดตบ่อจริงเมื่อเลือก Smart Select (คืน true ถ้าบ่อเปลี่ยน)
	function LrapX_ApplySmartZone()
		if tbl4.ZoneChoice ~= "Smart Select" then return false end
		local zone = LrapX_ResolveZone("Smart Select")
		if not zone or zone == tbl4.ZoneSelect then return false end
		tbl4.ZoneSelect = zone
		pcall(LrapX_RefreshFarmModes)
		pcall(function()
			if zone == "Level 70 +" then CreateHopWatch() else DestroyHopWatch() end
		end)
		return true
	end
	task.spawn(function()
		-- เลเวลตกปลาขึ้นระหว่างฟาร์ม -> เปลี่ยนบ่อให้อัตโนมัติ
		while task.wait(5) do
			pcall(LrapX_ApplySmartZone)
		end
	end)
	-- โหมดที่แต่ละบ่อรองรับ (บ่อ 40+ รองรับ Sky และ Full Underground; ยังไม่มี Normal)
	LrapX_ZoneModes = {
		["Level 1 +"] = { Sky = true, Normal = true, ["Full Underground"] = true },
		["Level 10 +"] = { Sky = true, ["Full Underground"] = true }, -- Full Underground แทน Normal เดิมของบ่อ 10+
		["Level 40 +"] = { Sky = true, ["Full Underground"] = true },
		["Level 70 +"] = { ["Full Underground"] = true },
	}
	-- บ่อที่ Normal = ยืนที่พื้นดินจริง (บ่อ 70+ Normal = ระบบเดิมของ 70+ จึงไม่อยู่ในรายการนี้)
	LrapX_NormalToFU = { ["Level 10 +"] = true }
	LrapX_GroundNormalZones = { ["Level 1 +"] = true, ["Level 10 +"] = true }
	function LrapX_EffMode(zone)
		zone = zone or tbl4.ZoneSelect
		local mode = tbl4.FarmMode or "Normal"
		local sup = LrapX_ZoneModes[zone]
		-- [บ่อ 10+] เลือก Normal (ค่าเก่า/ที่เซฟไว้) -> ใช้ Full Underground แทน
		if sup and mode == "Normal" and not sup.Normal and LrapX_NormalToFU and LrapX_NormalToFU[zone] and sup["Full Underground"] then
			return "Full Underground"
		end
		if sup and not sup[mode] then
			-- บ่อนี้ไม่รองรับโหมดที่เลือก: ใช้โหมดที่บ่อนั้นรองรับแทน
			if sup.Normal then mode = "Normal"
			elseif sup.Sky then mode = "Sky"
			else mode = "Full Underground" end
		end
		return mode
	end
	-- รายการโหมดที่เลือกได้ตามบ่อที่เลือก (อัปเดตเมนู Select farm mode ทุกครั้งที่เปลี่ยนบ่อ)
	function LrapX_ModeOptionsFor(zone)
		local sup = LrapX_ZoneModes[zone]
		local opts = {}
		for _, m in ipairs(LrapX_FarmModes) do
			if not sup or sup[m] then table.insert(opts, m) end
		end
		return opts
	end
	function LrapX_RefreshFarmModes()
		local dd = tbl7.FarmModeDropdown
		if not dd then return end
		local opts = LrapX_ModeOptionsFor(tbl4.ZoneSelect)
		tbl4.FarmMode = LrapX_EffMode(tbl4.ZoneSelect)
		dd:SetValues(opts)
		dd:Set(tbl4.FarmMode)
	end
	pcall(LrapX_RefreshFarmModes)
	-- "sky" = ระบบบ่อ 40+ | "ground" = นั่งในรถที่พื้นดินปกติ | "under" = ระบบบ่อ 70+ (ลงรถ ขึ้นหลังคา)
	function LrapX_Style(zone)
		zone = zone or tbl4.ZoneSelect
		local mode = LrapX_EffMode(zone)
		if mode == "Sky" then return "sky" end
		if mode == "Normal" and LrapX_GroundNormalZones[zone] then return "ground" end
		return "under"
	end
	-- ===== บ่อ 40+ Full Underground: เช็กว่าใช้เบ็ด Ultimate Fishing rod อยู่หรือไม่ =====
	-- ดูจากเบ็ดที่ถืออยู่/มีในกระเป๋า (GetRodTool) ถ้าไม่พบเบ็ดเลยจะดูจากที่เลือกในเมนู (Smart Select = ดูเลเวลตกปลา >= 60)
	LrapX_UltRodCache = { t = 0, v = false }
	function LrapX_UsingUltimateRod()
		local now = tick()
		if now - LrapX_UltRodCache.t < 1 then return LrapX_UltRodCache.v end
		local result = false
		pcall(function()
			local tool = GetRodTool and GetRodTool()
			if tool then
				result = string.find(string.lower(tostring(tool.Name)), "ultimate") ~= nil
				LrapX_UltRodLatched = result
				return
			end
			-- [FIX] ตอนเบ็ดไม่อยู่ในมือ/กระเป๋าชั่วคราว (เช่น ระหว่างขายปลา) ใช้ผลล่าสุดที่เจอเบ็ดจริง ไม่สลับไปเดาจากเมนู ไม่งั้นจุดฟาร์มบ่อ 40+ จะเปลี่ยนกลางทางจนเส้นทางเดินทางใต้ดินเพี้ยน
			if LrapX_UltRodLatched ~= nil then
				result = LrapX_UltRodLatched
				return
			end
			local sel = tbl4.RodSelect
			if sel == "Smart Select" or sel == nil then
				result = (tonumber(tbl13:GetSkill("Fishing")) or 0) >= 60
			else
				result = (sel == "FishingRodUltimate")
			end
		end)
		LrapX_UltRodCache.t = now
		LrapX_UltRodCache.v = result
		return result
	end
	-- ===== บ่อ 40+ Full Underground: ตรวจสิ่งกีดขวาง workspace.Map.SandHitbox.Hitbox.Part + หันหน้าไปทางจุดเหวี่ยงเบ็ด =====
	function LrapX_IsZone40Under()
		return tbl4.ZoneSelect == "Level 40 +" and LrapX_Style("Level 40 +") == "under"
	end
	-- ระยะเผื่อรอบ Part (X, Y, Z) ตอนขับใต้ดิน ; ปรับได้ถ้าอยากให้เลี่ยงห่างขึ้น/น้อยลง
	LrapX_SandMargin = Vector3.new(12, 40, 12)
	-- [FIX] ระบบหลบสิ่งกีดขวางตอนขับ: ปิดการหลบเมื่ออยู่ใกล้จุดหมายไม่เกินกี่ studs (กันติดกำแพงล่องหนใกล้จุดฟาร์ม)
	LrapX_AvoidNearTarget = 30
	-- ระยะตรวจสิ่งกีดขวางไปข้างหน้า (studs) ตอนขับใต้ดิน/เดินทาง
	LrapX_AvoidRayLen = 19.5
	-- เวลารอ (วินาที) หลังรถเลื่อนขึ้นถึงจุดฟาร์ม ก่อนลงรถขึ้นหลังคา
	LrapX_RoofExitDelay = 0.3
	-- เวลา (วินาที) ที่ใช้เลื่อนแท่นลงมาระดับเดินทางใต้ดินก่อนออกจากจุดฟาร์ม (ไปขายปลา/ซื้อเหยื่อ/เก็บผัก)
	LrapX_LeaveLowerTime = 0.3
	-- ถ้ารถไม่เข้าใกล้จุดหมายเลยภายในกี่วินาที ให้เลิกหลบชั่วคราว แล้วขับตรงไปจุดหมาย
	LrapX_AvoidStuckTime = 2
	-- เลิกหลบนานกี่วินาทีหลังติดค้าง
	LrapX_AvoidBypassTime = 5
	-- [FIX หลบทางใกล้สุด/ยกข้ามรั้ว] ตั้งค่าระบบหลบสิ่งกีดขวางตอนขับ (ปรับได้ที่ต้นสคริปต์)
	-- LrapX_DetourMax = ระยะเบี่ยงข้างสูงสุด (studs) ที่ลองหาทางอ้อมรอบสิ่งกีดขวาง ; เกินนี้ถือว่าตัน
	LrapX_DetourMax = LrapX_DetourMax or 48
	-- LrapX_GapMargin = ช่องที่แคบกว่า (ความกว้างรถ + ค่านี้ x2) ถือว่าแคบเกินไป ให้เลี่ยงไปทางกว้างแทน (ปรับเพิ่มถ้ายังมุดช่องแคบ / ลดถ้ารถไม่ยอมผ่านช่องที่ผ่านได้)
	LrapX_GapMargin = LrapX_GapMargin or 3
	-- LrapX_ClutterCost = โทษของฝั่งที่มีสิ่งกีดขวางเยอะ (ต่อ 1 จุดที่เจอ เทียบเป็น studs ของระยะเบี่ยง) ยิ่งสูงยิ่งเลี่ยงฝั่งรก แม้จะต้องเบี่ยงไกลกว่า ; 0 = เลือกแค่ฝั่งที่เบี่ยงน้อยสุด
	LrapX_ClutterCost = LrapX_ClutterCost or 8
	-- [เดินทางตามถนน] LrapX_RoadFollow = false เพื่อปิด ; ใช้ PathfindingService คิดเส้นทางโดยให้วัสดุพื้นที่เป็นถนนมีต้นทุนต่ำ (พื้นอื่นแพงกว่า) แล้วขับตามจุดทางเดิน
	-- LrapX_RoadMaterials = ชื่อ Material ของถนนในแมพ (ถ้าไม่ตรงกับถนนจริง เส้นทางจะกลายเป็นเส้นสั้นสุดธรรมดา ไม่พัง) ; LrapX_OffRoadCost = ต้นทุนพื้นที่ไม่ใช่ถนน (ยิ่งสูงยิ่งเกาะถนน)
	LrapX_RoadMaterials = LrapX_RoadMaterials or { "Asphalt", "Concrete", "Pavement", "Cobblestone" }
	LrapX_OffRoadCost = LrapX_OffRoadCost or 6
	LrapX_RoadMinDist = LrapX_RoadMinDist or 40
	-- เปิดระบบตามถนนเป็นค่าเริ่มต้น ; ตั้ง LrapX_RoadFollow = false ที่ต้นสคริปต์ถ้าอยากปิด
	if LrapX_RoadFollow == nil then LrapX_RoadFollow = false end -- ปิดไว้ (เอาระบบ normal ออก) ; ตั้ง true ถ้าอยากเปิด
	-- [เดินทาง normal] LrapX_NormalRaise = ยกความสูงรถตอนขับเดินทางเพิ่มกี่ studs (บ่อ 1+/10+ โหมด Normal และงานจัดเรียงกล่อง) พอถึงปลายทางจะลดกลับระดับเดิม ; ตั้ง 0 = ปิด
	LrapX_NormalRaise = LrapX_NormalRaise or 0
	-- [ขายปลา/ซื้อเหยื่อ] LrapX_SellBaitUnder = false เพื่อปิด : ไปจุดขายปลา/ร้านเหยื่อ เดินทางใต้ดินเสมอ (ทุกโหมด) ; ออกจากจุดซื้อเหยื่อ/จุดขายแล้วถ้าจะไปปลายทางที่ขับบนดินปกติ ให้ยกรถขึ้นมาก่อนที่เดิม
	if LrapX_SellBaitUnder == nil then LrapX_SellBaitUnder = true end
	-- [บ่อ Level 10 + โหมด Normal] ซื้อเหยื่อเสร็จ: ขับใต้ดินไปที่จุดนี้ (X/Z) แล้วยกรถขึ้นที่ความสูง Y ของจุดนี้ จากนั้นค่อยขับบนดินไปบ่อ ; ตั้ง LrapX_L10LiftPoint = nil เพื่อปิด
	-- ปิดไว้ (เอาระบบ normal ออก) ; ถ้าจะเปิดกลับ ตั้ง LrapX_GroundFarmNormal = true และ LrapX_L10LiftPoint = Vector3.new(2.131, 254.942, -39.6) ก่อนสคริปต์ทำงาน
	-- LrapX_HopIfDetourOver = ถ้าสิ่งกีดขวางเตี้ย (ยกข้ามได้) และทางอ้อมต้องเบี่ยงเกินกี่ studs ให้ยกรถข้ามเลย แทนการอ้อม
	LrapX_HopIfDetourOver = LrapX_HopIfDetourOver or 14
	-- LrapX_HopHeight = ความสูงที่ยกรถข้าม ; LrapX_HopDist = ระยะที่ลอยต่อหลังพ้นหน้าสิ่งกีดขวางก่อนลดรถลง
	LrapX_HopHeight = LrapX_HopHeight or 8
	LrapX_HopDist = LrapX_HopDist or 16
	LrapX_SandCache = { t = 0, part = nil }
	function LrapX_GetSandHitbox()
		local now = tick()
		if now - LrapX_SandCache.t < 1 and (LrapX_SandCache.part == nil or LrapX_SandCache.part.Parent) then
			return LrapX_SandCache.part
		end
		local part = nil
		pcall(function()
			local map = workspace:FindFirstChild("Map")
			local sand = map and map:FindFirstChild("SandHitbox")
			local hitbox = sand and sand:FindFirstChild("Hitbox")
			part = hitbox and hitbox:FindFirstChild("Part")
			if not part and hitbox and hitbox:IsA("BasePart") then part = hitbox end
		end)
		if part and not part:IsA("BasePart") then part = nil end
		LrapX_SandCache.t = now
		LrapX_SandCache.part = part
		return part
	end
	-- เส้นตรง origin -> origin+vec ชน Part (กล่องหมุนตาม Part + ระยะเผื่อ) หรือไม่ (ไม่พึ่ง CanQuery ของ Part)
	function LrapX_SandHitboxBlocks(origin, vec, dest)
		if not LrapX_IsZone40Under() then return false end
		local part = LrapX_GetSandHitbox()
		if not part then return false end
		local ok, hit = pcall(function()
			local cf = part.CFrame
			local o = cf:PointToObjectSpace(origin)
			local d = cf:VectorToObjectSpace(vec)
			local half = part.Size / 2 + LrapX_SandMargin
			-- [FIX] ถ้ารถอยู่ในกล่องอยู่แล้ว หรือปลายทางอยู่ในกล่อง ไม่บล็อก (กันหลบวนไม่จบ/ขับออกไม่ได้)
			local function insideBox(pt)
				local lp = cf:PointToObjectSpace(pt)
				return math.abs(lp.X) <= half.X and math.abs(lp.Y) <= half.Y and math.abs(lp.Z) <= half.Z
			end
			if insideBox(origin) then return false end
			if dest and insideBox(dest) then return false end
			local tmin, tmax = 0, 1
			for _, ax in ipairs({ "X", "Y", "Z" }) do
				local oa, da, ha = o[ax], d[ax], half[ax]
				if math.abs(da) < 1e-6 then
					if math.abs(oa) > ha then return false end
				else
					local t1, t2 = (-ha - oa) / da, (ha - oa) / da
					if t1 > t2 then t1, t2 = t2, t1 end
					tmin = math.max(tmin, t1)
					tmax = math.min(tmax, t2)
					if tmin > tmax then return false end
				end
			end
			return true
		end)
		return ok and hit == true
	end
	-- หันหน้า (แกนนอน) ไปทางจุดที่เบ็ดตกของทุกบ่อที่ใช้โหมด Full Underground โดยไม่ขยับตำแหน่ง
	-- (Sky / Normal ไม่หัน) ; เรียกหลังลงรถขึ้นหลังคาทุกครั้งที่ถึงจุดฟาร์ม และก่อนเหวี่ยงเบ็ด
	function LrapX_FaceCastPoint()
		if LrapX_EffMode(tbl4.ZoneSelect) ~= "Full Underground" then return end
		local zone = tbl9 and tbl9[tbl4.ZoneSelect]
		local cast = zone and zone.CastPositions and zone.CastPositions[1]
		if not (cast and humanoidRootPart) then return end
		local p = humanoidRootPart.Position
		local target = Vector3.new(cast.X, p.Y, cast.Z)
		if (target - p).Magnitude < 0.1 then return end
		humanoidRootPart.CFrame = CFrame.lookAt(p, target)
		humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
	end
	-- ===== ทะลุรถผู้เล่นอื่น (ฝั่งเราเท่านั้น: ปิด CanCollide ของรถคนอื่นในเครื่องเรา) =====
	-- true = รถเราขับทะลุรถผู้เล่นอื่นได้ ; false = คืนค่าเดิมให้ทุกคัน
	LrapX_NoVehicleCollide = true
	-- true = ทะลุรถที่จอดว่างอยู่ด้วย (รถของคนที่ลงมายืนฟาร์มบนหลังคาที่จุดเดียวกัน) เฉพาะคันที่อยู่ในระยะ LrapX_NoCollideRadius จากรถเรา
	LrapX_NoCollideParked = true
	-- ระยะ (studs) จากรถเรา ที่จะปิดชนกับรถจอดว่างของคนอื่น
	LrapX_NoCollideRadius = 150
	-- true = ทะลุตัวละครผู้เล่นอื่นด้วย (คนที่ยืนอยู่บนหลังคารถตรงจุดฟาร์ม)
	LrapX_NoCollidePlayers = true
	do
		local origCollide = setmetatable({}, { __mode = "k" })
		local function processVehicle(model, myHum, owned)
			if model == owned then return end
			local attr = model:GetAttribute("OwnerUserId") or model:GetAttribute("Owner") or model:GetAttribute("UserId")
			local lp = game:GetService("Players").LocalPlayer
			if attr ~= nil and (attr == lp.UserId or attr == tostring(lp.UserId) or attr == lp.Name) then return end
			local parts, occupiedByOther, mine, allAnchored = {}, false, false, true
			for _, d in ipairs(model:GetDescendants()) do
				if d:IsA("BasePart") then
					parts[#parts + 1] = d
					if not d.Anchored then allAnchored = false end
				elseif d:IsA("VehicleSeat") or d:IsA("Seat") then
					local occ = d.Occupant
					if occ then
						if occ == myHum then mine = true else occupiedByOther = true end
					end
				end
			end
			if mine then return end
			local near = false
			if LrapX_NoCollideParked then
				local ref = (owned and owned.PrimaryPart and owned.PrimaryPart.Position) or (humanoidRootPart and humanoidRootPart.Position)
				if ref then
					near = (model:GetPivot().Position - ref).Magnitude <= (LrapX_NoCollideRadius or 150)
				else
					near = true
				end
			end
			local pass = LrapX_NoVehicleCollide and (occupiedByOther or allAnchored or near)
			for _, part in ipairs(parts) do
				if pass then
					if part.CanCollide then
						origCollide[part] = true
						part.CanCollide = false
					end
				elseif origCollide[part] then
					part.CanCollide = true
					origCollide[part] = nil
				end
			end
		end
		task.spawn(function()
			while true do
				task.wait(0.2)
				pcall(function()
					if not LrapX_NoVehicleCollide and next(origCollide) == nil then return end
					local owned = tbl13 and tbl13.GetOwnedVehicle and tbl13:GetOwnedVehicle()
					-- [FIX รถหายใต้เท้า] ถ้าหารถของเราไม่เจอชั่วคราว ข้ามรอบนี้ ไม่งั้นอาจปิดชนรถตัวเอง
					local myHum = humanoid
					local folder = workspace:FindFirstChild("Vehicles")
					if folder then
						for _, child in ipairs(folder:GetChildren()) do
							if child:IsA("Model") then processVehicle(child, myHum, owned) end
						end
					else
						for _, child in ipairs(workspace:GetChildren()) do
							if child:IsA("Model") and child:FindFirstChildWhichIsA("VehicleSeat", true) then
								processVehicle(child, myHum, owned)
							end
						end
					end
				end)
			end
		end)
		-- [FIX ทะลุรถ] บังคับ CanCollide=false ทุกเฟรมกับชิ้นส่วนที่เราปิดไว้ (เกม/ฟิสิกส์รีเซ็ตกลับเป็น true ได้)
		game:GetService("RunService").Stepped:Connect(function()
			if not LrapX_NoVehicleCollide then return end
			for part in pairs(origCollide) do
				if part.Parent and part.CanCollide then part.CanCollide = false end
			end
		end)
		-- ทะลุตัวละครผู้เล่นอื่น (เช็กทุกเฟรมเพราะเอนจินรีเซ็ต CanCollide ของตัวละครเอง)
		local charOrig = setmetatable({}, { __mode = "k" })
		game:GetService("RunService").Stepped:Connect(function()
			pcall(function()
				local plrs = game:GetService("Players")
				if not (LrapX_NoVehicleCollide and LrapX_NoCollidePlayers) then
					for part in pairs(charOrig) do
						if part.Parent then part.CanCollide = true end
						charOrig[part] = nil
					end
					return
				end
				for _, pl in ipairs(plrs:GetPlayers()) do
					if pl ~= plrs.LocalPlayer and pl.Character then
						for _, d in ipairs(pl.Character:GetChildren()) do
							if d:IsA("BasePart") and d.CanCollide then
								charOrig[d] = true
								d.CanCollide = false
							end
						end
					end
				end
			end)
		end)
	end
	-- [FIX รถหายตอนฟาร์มบ่อ 40+] เกมไม่ให้รถซ้อนทับกัน ถ้ามีรถ/คนของผู้เล่นอื่นอยู่ที่จุดฟาร์มเดียวกัน รถเราจะหายไปใต้เท้า
	-- เลือกจุดยืนที่ว่างจากรถคนอื่น: ลองจุดเดิมก่อน แล้วเลื่อนไปด้านข้าง/ด้านหลังทีละ LrapX_FarmSpotStep studs ; จำจุดที่เลือกไว้ LrapX_FarmSpotHold วินาที (ไม่ให้ตำแหน่งกระโดดไปมา)
	-- ปิดได้ด้วย LrapX_FarmSpotAvoid = false
	LrapX_FarmSpotAvoid = true
	LrapX_FarmSpotStep = 10
	LrapX_FarmSpotRadius = 9
	LrapX_FarmSpotHold = 20
	LrapX_FarmSpotCache = {}
	function LrapX_FreeFarmPos(key, base, flatDir)
		if not LrapX_FarmSpotAvoid then return base end
		local ok, result = pcall(function()
			local Players = game:GetService("Players")
			local owned = tbl13 and tbl13.GetOwnedVehicle and tbl13:GetOwnedVehicle()
			local others = {}
			local function addVeh(m)
				if m ~= owned and m:IsA("Model") then
					local seat = m:FindFirstChildWhichIsA("VehicleSeat", true) or m:FindFirstChildWhichIsA("Seat", true)
					if seat then
						local mine = false
						if seat.Occupant and humanoid and seat.Occupant == humanoid then mine = true end
						if not mine then others[#others + 1] = m:GetPivot().Position end
					end
				end
			end
			local folder = workspace:FindFirstChild("Vehicles")
			if folder then
				for _, m in ipairs(folder:GetChildren()) do addVeh(m) end
			end
			for _, pl in ipairs(Players:GetPlayers()) do
				if pl ~= Players.LocalPlayer and pl.Character then
					local r = pl.Character:FindFirstChild("HumanoidRootPart")
					if r then others[#others + 1] = r.Position end
				end
			end
			local radius = LrapX_FarmSpotRadius or 9
			local function taken(pt)
				for _, o in ipairs(others) do
					if math.abs(o.Y - pt.Y) < 25 and Vector3.new(o.X - pt.X, 0, o.Z - pt.Z).Magnitude < radius then return true end
				end
				return false
			end
			local cache = LrapX_FarmSpotCache[key]
			if cache and tick() - cache.t < (LrapX_FarmSpotHold or 20) and not taken(cache.pos) then
				return cache.pos
			end
			local dir = flatDir.Magnitude > 0.01 and flatDir.Unit or Vector3.new(0, 0, 1)
			local side = Vector3.new(-dir.Z, 0, dir.X)
			local step = LrapX_FarmSpotStep or 10
			local offsets = { Vector3.zero }
			for i = 1, 4 do
				offsets[#offsets + 1] = side * (step * i)
				offsets[#offsets + 1] = -side * (step * i)
			end
			offsets[#offsets + 1] = -dir * step
			offsets[#offsets + 1] = -dir * step * 2
			local pick = base
			for _, off in ipairs(offsets) do
				local pt = base + off
				if not taken(pt) then pick = pt break end
			end
			LrapX_FarmSpotCache[key] = { t = tick(), pos = pick }
			return pick
		end)
		if ok and result then return result end
		return base
	end
	local function LrapX_MakeModeZone(name, positions, cast)
		-- cast เป็นรายการเดียว (ใช้ทุกโหมด) หรือแยกตามโหมด เช่น { Sky = { ... }, Normal = { ... } }
		local zoneData = { Name = name, ModePos = positions, CastByMode = cast }
		return setmetatable(zoneData, {
			__index = function(t, k)
				if k == "Pos" then
					local p = t.ModePos[LrapX_EffMode(t.Name)] or t.ModePos.Sky
					-- ค่าเป็นฟังก์ชันได้ (ใช้กับบ่อ 40+ Full Underground ที่พิกัดเปลี่ยนตามเบ็ดที่ใช้)
					if type(p) == "function" then return p() end
					return p
				elseif k == "CastPositions" then
					local byMode = t.CastByMode
					if byMode[1] ~= nil then return byMode end
					local selected = byMode[LrapX_EffMode(t.Name)] or byMode.Sky or byMode.Normal
					if type(selected) == "function" then return selected() end
					return selected
				end
			end,
		})
	end
	-- ===== ปรับได้ =====
	-- ลดความสูงโหมด Sky ลงกี่ studs (ยิ่งมากยิ่งต่ำ) ; 0 = ความสูงเดิม 292.382
	LrapX_SkyLower = 0
	-- เวลารอ (วินาที) ก่อนยกรถขึ้นจุดตกปลาโหมด Sky (เดิม 1)
	LrapX_SkyLiftWait = 1
	-- ===== [บ่อ 1+ โหมด Sky] เดินทางใต้ดินปกติ -> ดึงรถไปพิกัด -> เลื่อนขึ้น ~50 studs -> ตกปลา =====
	-- ห้าม TP/PivotTo ยกรถ : ใช้การ "ดึง" (ลากทีละเฟรม) ทั้ง 2 ขั้นตอน
	LrapX_Z1SkyPoint = LrapX_Z1SkyPoint or Vector3.new(200.04, 242.08, -828.53) -- พิกัดที่ให้ดึงรถไปก่อน
	LrapX_Z1SkyLift = LrapX_Z1SkyLift or 50                                     -- เลื่อนรถขึ้นอีกกี่ studs แล้วค่อยตก
	LrapX_Z1SkyPullTime = LrapX_Z1SkyPullTime or 1.2                             -- วินาทีที่ใช้ดึงรถไปพิกัด
	LrapX_Z1SkyNoPreLift = LrapX_Z1SkyNoPreLift ~= false                         -- ไม่เลื่อน/TP รถขึ้นก่อนถึงพิกัด
	function LrapX_IsZ1Sky()
		return tbl4.ZoneSelect == "Level 1 +" and LrapX_EffMode("Level 1 +") == "Sky"
	end
	function LrapX_Z1SkyTopY()
		return LrapX_Z1SkyPoint.Y + LrapX_Z1SkyLift - (LrapX_SkyLower or 0)
	end
	-- ลดระดับรถตอนออกจากจุดขายปลา (วินาที ยิ่งมากยิ่งช้า) และเวลารอหลังขาย (เดิม 0.3 / 1)
	-- ลดความสูงตอนยกรถขึ้นจุดขายปลา (studs) ; ยิ่งมากยิ่งต่ำ ถ้าต่ำไปจนขายไม่ติดให้ลดเลข 0 = ความสูงเดิม 249.839
	-- [Ground Activity] เดิม 5 = จอดรถต่ำกว่าจุดขาย 5 studs (ใต้ดิน) ตอน sell_all_fish ; 0 = ขึ้นมาที่จุดขายจริง 249.839
	LrapX_SellLower = 0
	LrapX_SellLeaveTime = 0.1
	LrapX_SellLeaveWait = 0
	-- เวลารอสูงสุด (วินาที) หลังเหวี่ยงเบ็ดว่ามินิเกมจะขึ้นไหม ถ้าไม่ขึ้นจะเหวี่ยงใหม่ (เดิม 12)
	-- เหวี่ยงไม่ติด/ไม่มีมินิเกมจะรอนานเท่าค่านี้ ยิ่งน้อยยิ่งเหวี่ยงใหม่ไว แต่ถ้าน้อยไปอาจตัดมินิเกมที่ขึ้นช้า
	LrapX_CastWait = 12
	-- บ่อ 40+: จบมินิเกมแล้วเหวี่ยงเบ็ดทันที (true/false)
	-- [Safe Mode] ปิดไว้: เดิมส่ง reel_ended แล้ว equip_ammo_on_item + throw_rod ในเฟรมเดียวกัน = ไม่มี cooldown เหวี่ยงเบ็ด
	-- ต้องการกลับไปใช้ค่าเดิม: ตั้ง LrapX_SafeMode = false และ LrapX_InstantRecast = true ก่อนรัน
	LrapX_InstantRecast = (LrapX_InstantRecast == true) and not LrapX_SafeMode
	tbl9 = {
		-- บ่อ 1+: Pos เปลี่ยนตามโหมด (Sky = ดึงรถไป LrapX_Z1SkyPoint แล้วเลื่อนขึ้น ~50 studs, Full Underground = ความสูงประมาณบ่อ 70+, Normal = พื้นดินปกติ)
		["Level 1 +"] = LrapX_MakeModeZone("Level 1 +", {
			-- [ใหม่] จุดตกปลาจริง = พิกัดที่ดึงรถ + LrapX_Z1SkyLift (เดินทางยังไปใต้ดินเหมือนเดิม เพราะ Y > 245)
			Sky = Vector3.new(LrapX_Z1SkyPoint.X, LrapX_Z1SkyTopY(), LrapX_Z1SkyPoint.Z),
			-- [Full Underground บ่อ 1+] จุดฟาร์ม X/Z = (203.787, -705.952) ความสูงเท่าบ่อ 40+ Full Underground (242.217 ; เบ็ด Ultimate 241.717) แล้วยกขึ้นอีก 2 studs
			["Full Underground"] = function()
				-- [FIX รถสูงเกินที่บ่อ 1+] ความสูงยกจุดฟาร์มบ่อ 1+ (ค่าเริ่มต้น 1.2 ; เดิม 2 สูงเกินไป) ปรับได้ด้วย LrapX_Z1Lift เช่น 0.5 / 1.5
				local y = ((LrapX_UsingUltimateRod and LrapX_UsingUltimateRod()) and 241.717 or 242.217) + (LrapX_Z1Lift or 1.2)
				return LrapX_FreeFarmPos("z1under", Vector3.new(203.787, y, -705.952), Vector3.new(205.16679382324219 - 203.787, 0, -766.73699951171875 + 705.952))
			end,
			Normal = Vector3.new(204.3, 255.186, -841.4),
		}, {
			-- [บ่อ 1+ Sky] ตั้ง LrapX_Z1SkyCast = Vector3.new(...) ก่อนรัน ถ้าต้องการย้ายจุดเหวี่ยงเบ็ดให้เข้ากับพิกัดใหม่
			Sky = { LrapX_Z1SkyCast or Vector3.new(220.24868774414062, 249.84375, -785.5100708007812) },
			Normal = { Vector3.new(220.24868774414062, 249.84375, -785.5100708007812) },
			-- จุดที่เบ็ดเหวี่ยงไปของ Full Underground บ่อ 1+
			["Full Underground"] = { Vector3.new(205.16679382324219, 249.84375, -766.73699951171875) },
		}),
		-- บ่อ 10+: Sky ใช้พิกัด X/Z เหมือน Normal แต่ความสูงเท่าบ่อ 40+ (292.382)
		["Level 10 +"] = LrapX_MakeModeZone("Level 10 +", {
			Sky = Vector3.new(540.4, 292.382 - LrapX_SkyLower, -917.2),
			Normal = Vector3.new(540.4, 255.186, -917.2),
			-- [Full Underground บ่อ 10+] จุดฟาร์ม X/Z = (992.892, -711.225) ; ความสูง/ระดับโผล่ครึ่งตัวใช้ของบ่อ 1+ (241.717 ถ้าเบ็ด Ultimate ไม่งั้น 242.217 + LrapX_Z1Lift)
			["Full Underground"] = function()
				local y = ((LrapX_UsingUltimateRod and LrapX_UsingUltimateRod()) and 241.717 or 242.217) + (LrapX_Z1Lift or 1.2)
				return LrapX_FreeFarmPos("z10under", Vector3.new(992.892, y, -711.225), Vector3.new(995.1331176757812 - 992.892, 0, -771.1832885742188 + 711.225))
			end,
		}, {
			-- จุดเหวี่ยงเบ็ดบ่อ 10+ โหมด Sky: ทิศเดียวกับ Normal แต่ขยับเข้าใกล้จุดฟาร์ม 30% (ระยะ 3D ~70 จากเดิม ~90)
			-- เพราะรถอยู่สูงกว่าพื้น ถ้าไกลเกินเบ็ดอาจเหวี่ยงไม่สำเร็จแล้วต้องรอหมดเวลาก่อนเหวี่ยงใหม่
			Sky = { Vector3.new(488.2, 249.84375, -935.9) },
			Normal = { Vector3.new(465.94451904296875, 249.84375, -943.9434814453125) },
			-- จุดที่เบ็ดเหวี่ยงไปของ Full Underground บ่อ 10+
			["Full Underground"] = { Vector3.new(995.1331176757812, 249.84375, -771.1832885742188) },
		}),
		-- บ่อ 40+: Sky = ระบบเดิม (นั่งรถ ยกรถขึ้นฟ้า) | Full Underground = ระบบเหมือนบ่อ 70+ (ความสูงเท่าบ่อ 70+, ลงรถแล้วขึ้นหลังคา)
		["Level 40 +"] = LrapX_MakeModeZone("Level 40 +", {
			-- จุดฟาร์มบ่อ 40+ โหมด Sky: ลดระดับลง 5 studs เพื่อแก้ปัญหาไปถึงจุดแล้วอยู่ใต้ดิน
			Sky = Vector3.new(-277.656, 292.382 - LrapX_SkyLower, 830.413),
			-- โหมด Full Underground:
			-- เบ็ด Ultimate ใช้จุดฟาร์มเดิม ส่วนเบ็ดอื่นใช้พิกัดใหม่ที่ผู้ใช้ให้มา
			-- [FIX] เบ็ดทุกชนิด (รวม Ultimate) ใช้พิกัดเดียวกัน ; ขยับเข้าใกล้จุดเหวี่ยงเบ็ด 5 studs (เดิม -261.015, 616.212)
			-- [Ultimate Fishing Rod] ยืนตกที่ -307.555, 507.091 ความสูง 242.217 ลดลง 0.5 stud (= 241.717) ; เบ็ดอื่นใช้จุดเดิม
			["Full Underground"] = function()
				if LrapX_UsingUltimateRod and LrapX_UsingUltimateRod() then
					-- [FIX] จุดยืนใหม่ของเบ็ด Ultimate (X/Z ใหม่ ความสูงเท่าเดิม 241.717)
					local farmP = Vector3.new(-309.069, 242.217 - 0.5, 508.862)
					local castP = Vector3.new(-317.8910217285156, 245.671875, 793.54443359375)
					local flat = Vector3.new(castP.X - farmP.X, 0, castP.Z - farmP.Z)
					return LrapX_FreeFarmPos("z40ult", farmP, flat)
				end
				return LrapX_FreeFarmPos("z40other", Vector3.new(-260.735, 242.217, 621.204), Vector3.new(-252.7124 + 260.735, 0, 764.1534 - 621.204))
			end,
		}, {
			-- จุดเหวี่ยงเบ็ดบ่อ 40+ แยกจากบ่อ 70+
			-- Sky คงพิกัดเดิม; Full Underground ใช้จุดใหม่สำหรับเบ็ดที่ไม่ใช่ Ultimate
			Sky = { Vector3.new(-307.12, 245.671875, 795.09) },
			-- [FIX] เบ็ดทุกชนิด (รวม Ultimate) ใช้จุดเหวี่ยงเดียวกัน
			-- [Ultimate Fishing Rod] เหวี่ยงเบ็ดที่ -317.891, 245.672, 793.544 ; เบ็ดอื่นใช้จุดเดิม
			["Full Underground"] = function()
				if LrapX_UsingUltimateRod and LrapX_UsingUltimateRod() then
					return { Vector3.new(-317.8910217285156, 245.671875, 793.54443359375) }
				end
				return { Vector3.new(-252.7124481201172, 245.671875, 764.1534423828125) }
			end,
		}),
		["Level 70 +"] = {
			-- ลดตำแหน่งตกปลาแนวตั้งลง 0.5 หน่วย โดยคงแกน X/Z เดิม
			Pos = Vector3.new(21.745, 241.854, 643.734),
			-- พิกัดโยนเบ็ดใหม่สำหรับ Level 70+ เท่านั้น
			CastPositions = { Vector3.new(82.11319, 245.16185, 922.22076) },
		},
	}
	tbl10 = {
		{ Name = "FishingRodUltimate", Level = 60, Price = 5000 },
		{ Name = "FishingRodAdvanced", Level = 35, Price = 2300 },
		{ Name = "FishingRodPro", Level = 20, Price = 800 },
		{ Name = "FishingRodRegular", Level = 1, Price = 100 },
	}
	tbl11 = {
		{ Name = "PrawntecUltimate", Level = 45, Price = 45 },
		{ Name = "PrawntecPro", Level = 30, Price = 40 },
		{ Name = "PrawntecRegular", Level = 25, Price = 35 },
		{ Name = "WormtecUltimate", Level = 15, Price = 30 },
		{ Name = "WormtecPro", Level = 8, Price = 25 },
		{ Name = "WormtecRegular", Level = 1, Price = 20 },
	}
	local str = "NEE_Fishing_Configs"
	local function fn28()
		return str .. "/" .. localPlayer.Name .. ".json"
	end
	local function fn29()
		pcall(function()
			if makefolder and not isfolder("NEE_Fishing_Configs") then
				makefolder("NEE_Fishing_Configs")
			end
		end)
	end
	SaveConfig = function()
		fn29()
		local tbl14 = {
			AutoBuyEnabled = tbl4.AutoBuyEnabled,
			RodSelect = tbl4.RodSelect,
			BaitSelect = tbl4.BaitSelect,
			BaitAmount = tbl4.BaitAmount,
			WalkSpeed = tbl4.WalkSpeed,
			ZoneSelect = tbl4.ZoneSelect,
			ZoneChoice = tbl4.ZoneChoice,
			FarmingEnabled = tbl4.FarmingEnabled,
			FarmSeed = tbl4.FarmSeed,
			FarmSoil = tbl4.FarmSoil,
			FarmAutoUpgrade = tbl4.FarmAutoUpgrade,
			SwiperChip = tbl4.SwiperChip,
			SwiperAmount = tbl4.SwiperAmount,
			SwiperMode = tbl4.SwiperMode,
			FarmHouseName = tbl4.FarmHouseName,
			FarmHouseJob = tbl4.FarmHouseJob,
			FarmMode = tbl4.FarmMode,
			VehicleFront = tbl4.VehicleFront,
			Respawn = tbl4.Respawn,
			AntiKick = flag,
			ServerSwitch = flag2,
			ServerSwitchInterval = n2,
			UIThemeV2 = (LrapX_ThemeSlots and LrapX_ThemeSlots.Normal) or LrapX_CurrentTheme,
			UIThemeModernV2 = LrapX_ThemeSlots and LrapX_ThemeSlots.Modern,
			UIStyle = LrapX_UIStyle,
			AutoFarmActive = tbl4.AutoFarmActive and not LrapX_JobFarming,
			SkipBadFishEnabled = flag6,
			SkipDelay = n10,
			SkipFishSelected = tbl8,
			UseVehicle = tbl4.UseVehicle,
			VehicleType = tbl4.VehicleType,
			VehicleSelect = tbl4.VehicleSelect,
			VehicleSpeed = tbl4.VehicleSpeed,
			AutoRepairVehicle = tbl4.AutoRepairVehicle,
			SellAfterFishCount = tbl4.SellAfterFishCount,
			SellMode = tbl4.SellMode,
			SellFishSelected = tbl4.SellFishSelected,
			AutoDepositAfterSell = tbl4.AutoDepositAfterSell,
			AutoDepositThreshold = tbl4.AutoDepositThreshold,
			StockerAutoDeposit = tbl4.StockerAutoDeposit,
			StockerDepositMin = tbl4.StockerDepositMin,
			ScaleValue = n11,
			WindowW = udim2 and udim2.X.Offset,
			WindowH = udim2 and udim2.Y.Offset,
			ButtonScaleValue = n12,
			HopNoFishEnabled = tbl4.HopNoFishEnabled,
			HopNoFishMinutes = tbl4.HopNoFishMinutes,
			HopWatchFish = tbl4.HopWatchFish,
		}
		pcall(function()
			local jsonEncode = HttpService.JSONEncode
			local encoded = jsonEncode(HttpService, tbl14)
			if encoded == LrapX_LastSaved then return end
			writefile(fn28(), encoded)
			LrapX_LastSaved = encoded
		end)
	end
	-- ===== บันทึกคอนฟิกอัตโนมัติ: ทุกครั้งที่ปรับค่า (สวิตช์/สไลเดอร์/เมนู รวมถึงตั้งค่าขาย-ฝากเงิน) =====
	LrapX_ConfigReady = false
	LrapX_LastSaved = nil
	LrapX_RawSaveConfig = SaveConfig
	SaveConfig = function(...)
		if not LrapX_ConfigReady then return end
		return LrapX_RawSaveConfig(...)
	end
	task.spawn(function()
		while task.wait(1.5) do
			if LrapX_ConfigReady then
				pcall(SaveConfig)
			end
		end
	end)
	LoadConfig = function()
		local ok, result = pcall(function()
			if not isfile(fn28()) then
				return false
			end
			local data = HttpService:JSONDecode(readfile(fn28()))
			if data.VehicleType then
				tbl4.VehicleType = data.VehicleType
				pcall(function()
					tbl7.VehicleTypeDropdown:Set(data.VehicleType)
				end)
			end
			if data.VehicleSelect then
				tbl4.VehicleSelect = data.VehicleSelect
				if data.VehicleSelect ~= "Smart Select" then
					vehicleSelect = data.VehicleSelect
					n9 = tick()
				end
			end
			task.spawn(function()
				task.wait(0.2)
				pcall(function()
					tbl7.VehicleTypeDropdown:Set(tbl4.VehicleType)
				end)
				fn26()
				task.wait(0.5)
				fn26()
			end)
			if data.AutoBuyEnabled ~= nil then
				tbl4.AutoBuyEnabled = data.AutoBuyEnabled
				pcall(function()
					tbl7.AutoBuyToggle:Set(data.AutoBuyEnabled)
				end)
			end
			if data.RodSelect then
				tbl4.RodSelect = data.RodSelect
				pcall(function()
					tbl7.RodDropdown:Set(data.RodSelect)
				end)
			end
			if data.BaitSelect then
				tbl4.BaitSelect = data.BaitSelect
				pcall(function()
					tbl7.BaitDropdown:Set(data.BaitSelect)
				end)
			end
			if data.BaitAmount then
				tbl4.BaitAmount = data.BaitAmount
				pcall(function()
					tbl7.BaitAmountSlider:Set(data.BaitAmount)
				end)
			end
			if data.UseVehicle ~= nil then
				tbl4.UseVehicle = data.UseVehicle
				pcall(function()
					tbl7.UseVehicleToggle:Set(data.UseVehicle)
				end)
			end
			if data.VehicleSpeed then
				tbl4.VehicleSpeed = data.VehicleSpeed
				pcall(function()
					tbl7.VehicleSpeedSlider:Set(data.VehicleSpeed)
				end)
			end
			if data.AutoRepairVehicle ~= nil then
				tbl4.AutoRepairVehicle = data.AutoRepairVehicle
				pcall(function()
					tbl7.AutoRepairToggle:Set(data.AutoRepairVehicle)
				end)
			end
			if data.HopNoFishEnabled ~= nil then
				tbl4.HopNoFishEnabled = data.HopNoFishEnabled == true
			end
			if data.HopNoFishMinutes then
				tbl4.HopNoFishMinutes = data.HopNoFishMinutes
			end
			if data.HopWatchFish then
				tbl4.HopWatchFish = data.HopWatchFish
				getgenv().NEE_WatchFish = getgenv().NEE_WatchFish or {}
				for k, v6 in pairs(data.HopWatchFish) do
					local neeWatchFish = getgenv().NEE_WatchFish
					v6 = v6 and true or false
					neeWatchFish[k] = v6
				end
			end
			if data.ZoneSelect then
				tbl4.ZoneSelect = data.ZoneSelect
				tbl4.ZoneChoice = data.ZoneSelect
				pcall(function()
					tbl7.ZoneDropdown:Set(data.ZoneSelect)
				end)
			end
			if data.ZoneChoice then
				-- ตัวเลือกที่บันทึกไว้ (เช่น Smart Select) ทับค่าบ่อจริงที่โหลดมาก่อนหน้า
				tbl4.ZoneChoice = data.ZoneChoice
				pcall(function()
					tbl7.ZoneDropdown:Set(data.ZoneChoice)
				end)
				tbl4.ZoneChoice = data.ZoneChoice
				local okResolve, resolved = pcall(LrapX_ResolveZone, data.ZoneChoice)
				if okResolve and resolved then tbl4.ZoneSelect = resolved end
			end
			if data.FarmingEnabled ~= nil then
				tbl4.FarmingEnabled = data.FarmingEnabled == true
				pcall(function() tbl7.AutoFarmingToggle:Set(tbl4.FarmingEnabled) end)
				tbl4.FarmingEnabled = data.FarmingEnabled == true
			end
			if data.FarmSeed == "SunflowerSeeds" then tbl4.FarmSeed = data.FarmSeed end
			if data.SwiperChip == "Smart Select" or data.SwiperChip == "HackToolBasic" or data.SwiperChip == "HackToolPro" or data.SwiperChip == "HackToolUltimate" then
				tbl4.SwiperChip = data.SwiperChip
				pcall(function() tbl7.SwiperChipDropdown:Set(data.SwiperChip) end)
			end
			if data.SwiperMode == "Semi Underground" then
				tbl4.SwiperMode = data.SwiperMode
				pcall(function() tbl7.SwiperModeDropdown:Set(data.SwiperMode) end)
			end
			if tonumber(data.SwiperAmount) then
				tbl4.SwiperAmount = math.clamp(math.floor(tonumber(data.SwiperAmount)), 1, 500)
				pcall(function() tbl7.SwiperAmountSlider:Set(tbl4.SwiperAmount) end)
			end
			if data.FarmSoil == "RegularSoil" then tbl4.FarmSoil = data.FarmSoil end
			if data.FarmAutoUpgrade ~= nil then
				tbl4.FarmAutoUpgrade = data.FarmAutoUpgrade == true
				pcall(function() tbl7.AutoUpgradeToggle:Set(tbl4.FarmAutoUpgrade) end)
			end
			if type(data.FarmHouseName) == "string" then tbl4.FarmHouseName = data.FarmHouseName end
			if type(data.FarmHouseJob) == "string" then tbl4.FarmHouseJob = data.FarmHouseJob end
			if data.VehicleFront == "Auto" or data.VehicleFront == "0°" or data.VehicleFront == "90°" or data.VehicleFront == "180°" or data.VehicleFront == "-90°" then
				tbl4.VehicleFront = data.VehicleFront
				pcall(function() tbl7.VehicleFrontDropdown:Set(data.VehicleFront) end)
				pcall(LrapX_ApplyVehicleFront, data.VehicleFront)
			end
			if data.FarmMode then
				tbl4.FarmMode = data.FarmMode
				pcall(function()
					tbl7.FarmModeDropdown:Set(data.FarmMode)
				end)
			end
			pcall(LrapX_RefreshFarmModes)
			if tbl4.ZoneSelect == "Level 70 +" then
				pcall(CreateHopWatch)
			else
				pcall(DestroyHopWatch)
			end
			if HopRemainLabel then
				HopRemainLabel.Visible = tbl4.HopNoFishEnabled == true
			end
			if data.SellMode == "ปลาที่เลือก" then
				tbl4.SellMode = data.SellMode
				pcall(function() tbl7.SellModeDropdown:Set(data.SellMode) end)
			elseif data.SellMode == "ขายเมื่อครบจำนวน" or data.SellMode == "ขายเมื่อกระเป๋าเต็ม" then
				tbl4.SellMode = "ขายเมื่อกระเป๋าเต็ม"
				pcall(function() tbl7.SellModeDropdown:Set("ขายเมื่อกระเป๋าเต็ม") end)
			end
			pcall(function() tbl7.UpdateSellFishVisibility() end)
			if data.SellAfterFishCount then
				tbl4.SellAfterFishCount = data.SellAfterFishCount
				pcall(function()
					tbl7.SellAfterFishSlider:Set(data.SellAfterFishCount)
				end)
			end
			if data.AutoDepositAfterSell ~= nil then tbl4.AutoDepositAfterSell = data.AutoDepositAfterSell == true end
			if tonumber(data.AutoDepositThreshold) then tbl4.AutoDepositThreshold = math.max(1000, tonumber(data.AutoDepositThreshold)) end
			if data.StockerAutoDeposit ~= nil then
				tbl4.StockerAutoDeposit = data.StockerAutoDeposit == true
				pcall(function() tbl7.StockerAutoDepositToggle:Set(tbl4.StockerAutoDeposit) end)
			end
			if tonumber(data.StockerDepositMin) then
				tbl4.StockerDepositMin = math.max(1, math.floor(tonumber(data.StockerDepositMin)))
				pcall(function() tbl7.StockerDepositSlider:Set(tbl4.StockerDepositMin) end)
			end
			if type(data.SellFishSelected) == "table" then
				tbl4.SellFishSelected = data.SellFishSelected
				for fishName, toggle in pairs(tbl7.SellFishToggles or {}) do
					pcall(function() toggle:Set(tbl4.SellFishSelected[fishName] == true) end)
				end
			end
			pcall(function() tbl7.UpdateSellFishVisibility() end)
			if data.Respawn ~= nil then
				tbl4.Respawn = data.Respawn
				pcall(function()
					tbl7.RespawnToggle:Set(data.Respawn)
				end)
			end
			if data.ScaleValue then
				fn22(data.ScaleValue)
				pcall(function()
					tbl7.MenuScaleSlider:Set(math.floor(data.ScaleValue * 100))
				end)
			end
			if data.ButtonScaleValue then
				fn23(data.ButtonScaleValue)
				pcall(function()
					tbl7.ButtonScaleSlider:Set(math.floor(data.ButtonScaleValue * 100))
				end)
			end
			if tonumber(data.WindowW) and tonumber(data.WindowH) and LrapX_SetWindowSize then
				local savedW = tonumber(data.WindowW)
				if savedW == 920 or savedW == 960 then savedW = savedW + 140 end -- [FIX] ขนาดเดิมของสคริปต์เก่า -> ใช้ความกว้างใหม่
				pcall(LrapX_SetWindowSize, savedW, data.WindowH)
			end
			if data.SkipBadFishEnabled ~= nil then
				flag6 = data.SkipBadFishEnabled
				pcall(function()
					tbl7.SkipBadFishToggle:Set(data.SkipBadFishEnabled)
				end)
			end
			if data.SkipDelay then
				n10 = data.SkipDelay
				pcall(function()
					tbl7.SkipDelaySlider:Set(data.SkipDelay)
				end)
			end
			if data.SkipFishSelected then
				for k, v6 in pairs(data.SkipFishSelected) do
					if tbl8[k] ~= nil then
						tbl8[k] = v6
						if tbl7.SkipFishToggles[k] then
							pcall(function()
								tbl7.SkipFishToggles[k]:Set(v6)
							end)
						end
					end
				end
			end
			if data.AntiKick ~= nil then
				flag = data.AntiKick
				pcall(function()
					tbl7.AntiKickToggle:Set(data.AntiKick)
				end)
			end
			if data.ServerSwitch ~= nil then
				flag2 = data.ServerSwitch
				pcall(function()
					tbl7.ServerSwitchToggle:Set(data.ServerSwitch)
				end)
			end
			if data.UIThemeV2 and LrapX_Themes and LrapX_Themes[data.UIThemeV2] then
				pcall(LrapX_ApplyTheme, data.UIThemeV2)
				pcall(function() tbl7.ThemeDropdown:Set(data.UIThemeV2) end)
				if LrapX_ThemeSlots then LrapX_ThemeSlots.Normal = data.UIThemeV2 end
			end
			if data.UIThemeModernV2 and LrapX_Themes and LrapX_Themes[data.UIThemeModernV2] and LrapX_ThemeSlots then
				LrapX_ThemeSlots.Modern = data.UIThemeModernV2
			end
			if data.UIStyle == "Modern" and LrapX_SetUIStyle then
				pcall(LrapX_SetUIStyle, "Modern", false)
			end
			if data.ServerSwitchInterval then
				n2 = data.ServerSwitchInterval
				pcall(function()
					tbl7.ServerIntervalSlider:Set(data.ServerSwitchInterval)
				end)
			end
			if flag then
				EnableAntiKick(true)
			else
				EnableAntiKick(false)
			end
			return true
		end)
		return ok == true and result == true
	end
	DeleteConfig = function()
		pcall(function()
			if isfile(fn28()) then
				delfile(fn28())
			end
		end)
	end
	task.spawn(function()
		task.wait(0.2)
		pcall(fn10)
		task.wait(0.3)
		if LoadConfig() then
			pcall(function()
				if flag then
					EnableAntiKick(true)
					if tbl7.AntiKickToggle then
						tbl7.AntiKickToggle:Set(true)
					end
				end
			end)
		end
		task.wait(1)
		LrapX_ConfigReady = true
	end)
	task.spawn(function()
		while task.wait(1) do
			pcall(function()
				if not HopRemainLabel or not HopRemainLabel.Parent then
					return
				end
				if tbl4.ZoneSelect ~= "Level 70 +" or not tbl4.HopNoFishEnabled then
					HopRemainLabel.Visible = false
					return
				end
				HopRemainLabel.Visible = true
				local n14 = (tonumber(tbl4.HopNoFishMinutes) or 30) * 60
				lastWatchedCatchTime = getgenv().NEE_HopWatchTick or lastWatchedCatchTime or tick()
				local v6 = lastWatchedCatchTime
				local n15 = math.max(0, n14 - tick() - v6)
				local n16 = math.floor(n15 / 3600)
				local n17 = math.floor(n15 % 3600 / 60)
				local n18 = math.floor(n15 % 60)
				if n16 > 0 then
					HopRemainLabel.Text = string.format("เวลาที่เหลือ: %02d:%02d:%02d", n16, n17, n18)
				else
					HopRemainLabel.Text = string.format("เวลาที่เหลือ: %02d:%02d", n17, n18)
				end
			end)
		end
	end)
	SwitchToSmallestServer = function()
		-- [Safe Mode] กันย้ายเซิร์ฟเวอร์ถี่เกินไป (ทั้งสัญญาณบอทและ Roblox teleport rate limit)
		if not LrapX_HopAllowed() then return end
		local tbl14 = {}
		local response = game:HttpGet(string.format("https://games.roblox.com/v1/games/%d/servers/Public?sortOrder=Asc&limit=100", game.PlaceId))
		local ok, result = pcall(function()
			return HttpService:JSONDecode(response)
		end)
		if ok and result and result.data then
			local jobId = game.JobId
			for _, v6 in pairs(result.data) do
				if v6.playing < v6.maxPlayers and v6.id ~= jobId then
					table.insert(tbl14, v6.id)
				end
			end
		end
		if #tbl14 > 0 then
			local v6 = tbl14[math.random(1, #tbl14)]
			pcall(SaveConfig)
			task.wait(0.2)
			TeleportService:TeleportToPlaceInstance(game.PlaceId, v6, game.Players.LocalPlayer)
		end
	end
	task.spawn(function()
		while true do
			task.wait(60)
			if flag2 and tbl4.AutoFarmActive then
				if not (n2 <= (tick() - now) / 60) then
					continue
				end
				now = tick()
				task.spawn(SwitchToSmallestServer)
			end
		end
	end)
	tbl12 = { rods = {}, baits = {}, fishCount = 0, inventoryCount = 0, lastUpdate = 0 }
	-- อ่านข้อมูลไอเท็มจาก Data โดยตรง ไม่เปิดหน้า Inventory และไม่เรียก open_inventory
	fn20 = function(forceRefresh)
		local now4 = tick()
		if not forceRefresh and now4 - tbl12.lastUpdate < 1 then
			return true
		end
		tbl12.lastUpdate = now4
		local rods, baits = {}, {}
		local inventoryCount, fishCount = 0, 0
		local scanned = false
		if ItemUtils and Data and type(ItemUtils.iterate_through_items) == "function" then
			local ok = pcall(function()
				ItemUtils.iterate_through_items(Data, function(item, itemType)
					if not item or not item.name then return end
					-- นับเฉพาะไอเท็มที่อยู่กับผู้เล่น ไม่รวมของที่เก็บในธนาคาร/ที่อื่น
					if item.location and item.location ~= "hand" then return end
					inventoryCount += 1
					local name = tostring(item.name)
					local lowerName = string.lower(name)
					local kind = itemType
					if not kind and ItemUtils.get_item_type then
						local typeOk, result = pcall(ItemUtils.get_item_type, name)
						if typeOk then kind = result end
					end
					kind = string.lower(tostring(kind or ""))
					if kind == "fish" then fishCount += 1 end
					if string.find(lowerName, "rod", 1, true) then
						local instance = ItemUtils.get_item_instance and ItemUtils.get_item_instance(name)
						local equipped = false
						if instance then
							local marker = instance:FindFirstChild("ItemEquipped")
							if marker then equipped = marker.Visible end
						end
						table.insert(rods, { name = name, uid = item.guid or name, equipped = equipped })
					end
					if string.find(lowerName, "wormtec", 1, true) or string.find(lowerName, "prawntec", 1, true) or string.find(lowerName, "squidtec", 1, true) then
						table.insert(baits, { name = name, uid = item.guid or name })
					end
				end)
			end)
			scanned = ok
		end
		if not scanned then return false end
		tbl12.rods = rods
		tbl12.baits = baits
		tbl12.fishCount = fishCount
		tbl12.inventoryCount = inventoryCount
		return true
	end
	local v6 = nil
	local n14 = 0
	tbl13 = {
		dist = function(arg, arg2)
			if typeof(arg2) == "Vector3" then
				return (arg2 - humanoidRootPart.Position).Magnitude
			end
			if typeof(arg2) == "CFrame" then
				return (arg2.Position - humanoidRootPart.Position).Magnitude
			end
			if typeof(arg2) == "Instance" and arg2:IsA("BasePart") then
				return (arg2.Position - humanoidRootPart.Position).Magnitude
			end
			return 9999
		end,
		GetMoney = function()
			local money = Data.money
			return money and money.hand and money.hand or 0
		end,
		GetBankMoney = function()
			local money = Data.money
			return money and money.bank and money.bank or 0
		end,
		GetSkill = function(arg, arg2)
			local skills = playerGui:FindFirstChild("Skills")
			if not skills then
				return 0
			end
			local skillsScrollingFrame = skills:FindFirstChild("SkillsHolder") and skills.SkillsHolder:FindFirstChild("SkillsScrollingFrame")
			if not skillsScrollingFrame then
				return 0
			end
			for _, child in pairs(skillsScrollingFrame:GetChildren()) do
				if child.Name == "SkillOptionTemplate" and string.find(child:FindFirstChild("SkillTitle").Text, arg2) then
					return tonumber(child:FindFirstChild("SkillTitle").Text:match("%d+")) or 0
				end
			end
			return 0
		end,
		HasAnyRod = function()
			fn20()
			if #tbl12.rods > 0 then
				local v7 = tbl12.rods[1]
				return true, v7.name, v7.uid, v7.equipped
			end
			return false, nil, nil, false
		end,
		HasAnyBait = function()
			-- ตรวจรายการเหยื่อในกระเป๋าใหม่ทุกครั้ง ไม่ใช้ผลเก่าที่อาจค้างระหว่างตกปลา
			local scanned = fn20(true)
			-- หากหน้า Items ยังไม่พร้อม ให้ถือว่ายังตรวจไม่ได้ ไม่ใช่เหยื่อหมด
			if scanned == false then
				return true, nil, nil
			end
			if #tbl12.baits > 0 then
				local v7 = tbl12.baits[1]
				return true, v7.name, v7.uid
			end
			return false, nil, nil
		end,
		GetFishCount = function()
			return tbl3.totalFish
		end,
		GetInventoryCount = function()
			fn20()
			return tbl12.inventoryCount
		end,
		GetTotalLevel = function()
			local ok, result = pcall(function()
				if Data and Data.xp and Data.xp.total_level and XPFormula then
					return XPFormula.xp_to_level(Data.xp.total_level) or 0
				end
				return 0
			end)
			return ok and result or 0
		end,
		IsInventoryFull = function(arg)
			local totalLevel = arg:GetTotalLevel() or 0
			local n15 = 15
			if totalLevel >= 8 then
				n15 = 17
			end
			local items = playerGui:FindFirstChild("Items")
			local itemsScrollingFrame = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
			local n16 = 0
			if itemsScrollingFrame then
				for _, child in pairs(itemsScrollingFrame:GetChildren()) do
					if child.Name ~= "Folder" and child.Name ~= "UIGridLayout" and child.Name ~= "ItemTemplate" then
						n16 += 1
					end
				end
			end
			if ItemUtils and Data then
				local n17 = 0
				if pcall(function()
					ItemUtils.iterate_through_items(Data, function(arg2)
						if arg2 and arg2.location == "hand" then
							n17 += 1
						end
					end)
				end) then
					n16 = n17
				end
			end
			return n16 >= n15, n16, n15
		end,
		IsRodEquipped = function(arg, arg2)
			fn20()
			for _, rod in ipairs(tbl12.rods) do
				if rod.name == arg2 then
					return rod.equipped
				end
			end
			return false
		end,
		GetOwnedVehicle = function()
			local now4 = tick()
			if now4 - n14 < 0.2 and v6 and v6.Parent then
				return v6
			end
			n14 = now4
			v6 = nil
			local vehicles = workspace:FindFirstChild("Vehicles") or workspace
			local v7 = nil
			local huge = math.huge
			local v8 = humanoidRootPart
			local position
			if humanoidRootPart then
				position = humanoidRootPart.Position
			else
				position = v8
			end
			local function fn30(arg)
				if not arg or not arg:IsA("Model") then
					return
				end
				local primaryPart = arg.PrimaryPart or arg:FindFirstChildWhichIsA("BasePart")
				if not primaryPart then
					return
				end
				local attribute = arg:GetAttribute("OwnerUserId") or arg:GetAttribute("Owner") or arg:GetAttribute("UserId")
				local flag8 = attribute == userId or attribute == tostring(userId) or attribute == localPlayer.Name
				if not flag8 then
					for _, descendant in ipairs(arg:GetDescendants()) do
						if descendant:IsA("VehicleSeat") and descendant.Occupant == humanoid then
							flag8 = true
							break
						end
					end
				end
				-- ใช้กฎ "รถที่อยู่ใกล้ตัว" เฉพาะรถที่ไม่มีป้ายเจ้าของเลย ; รถที่มีเจ้าของเป็นคนอื่น (รถผู้เล่นอื่น/รถจอดแถวจุดเกิด) ห้ามนับเป็นรถเรา
				-- ไม่งั้นเกิดใกล้รถคนอื่นแล้วสคริปต์คิดว่ามีรถแล้ว เลยไม่เสกรถของเรา
				if not flag8 and position and attribute == nil then
					if (primaryPart.Position - position).Magnitude <= 28 then
						flag8 = true
					end
				end
				if flag8 then
					local magnitude = position and (primaryPart.Position - position).Magnitude or 0
					if magnitude < huge then
						v7 = arg
						huge = magnitude
					end
				end
			end
			if vehicles then
				for _, child in ipairs(vehicles:GetChildren()) do
					fn30(child)
				end
			end
			if not v7 then
				for _, child in ipairs(workspace:GetChildren()) do
					if child:IsA("Model") and child:FindFirstChildWhichIsA("VehicleSeat", true) then
						fn30(child)
					end
				end
			end
			v6 = v7
			return v7
		end,
		GetVehicleNameFromInventory = function()
			fn20()
			local itemsScrollingFrame = playerGui:FindFirstChild("Items") and playerGui.Items:FindFirstChild("ItemsHolder") and playerGui.Items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
			-- [FIX] GUI คลังของไม่พร้อม/เกมเปลี่ยนโครงสร้าง -> อ่านชื่อรถจาก Data แทน
			local function nameFromData()
				local d = tbl13:GetVehicleDataFromData(tbl4.VehicleType == "Car" and tbl4.VehicleSelect or nil) or tbl13:GetVehicleDataFromData(nil)
				return d and d.name or nil
			end
			if not itemsScrollingFrame then
				return nameFromData()
			end
			local str2 = tbl4.VehicleType == "Bike" and "bike" or "car"
			if tbl4.VehicleType == "Car" and tbl4.VehicleSelect and tbl4.VehicleSelect ~= "Smart Select" then
				for _, child in ipairs(itemsScrollingFrame:GetChildren()) do
					if child:GetAttribute("ItemType") == str2 and child.ItemName.Text == tbl4.VehicleSelect then
						return tbl4.VehicleSelect
					end
				end
				tbl4.VehicleSelect = "Smart Select"
				if tbl7.VehicleSelectDropdown then
					pcall(function()
						tbl7.VehicleSelectDropdown:Set("Smart Select")
					end)
				end
			end
			for _, child in ipairs(itemsScrollingFrame:GetChildren()) do
				if child:GetAttribute("ItemType") == str2 and child:FindFirstChild("ItemName") then
					return child.ItemName.Text
				end
			end
			return nameFromData()
		end,
		GetVehicleDataFromData = function(arg, arg2)
			local str2 = tbl4.VehicleType == "Car" and "car" or "bike"
			local tbl14 = nil
			if not ItemUtils or not Data then
				return nil
			end
			pcall(function()
				ItemUtils.iterate_through_items(Data, function(arg3, arg4)
					if not arg3 or not arg3.name then
						return
					end
					if not arg4 and ItemUtils.get_item_type then
						arg4 = ItemUtils.get_item_type(arg3.name)
					end
					if arg4 ~= str2 then
						return
					end
					if arg2 and arg2 ~= "" and arg2 ~= "Smart Select" then
						if arg3.name ~= arg2 then
							return
						end
					end
					if not tbl14 then
						local v7 = ItemUtils.get_item_instance(arg3.name)
						local attribute = v7 and v7:GetAttribute("Health")
						local n15 = 1500
						if attribute then
							n15 = v7:GetAttribute("Health")
						end
						tbl14 = {
							name = arg3.name,
							guid = arg3.guid,
							health = arg3.health or arg3.durability,
							maxHealth = n15,
							destroyed = arg3.destroyed == true,
							rawItem = arg3,
						}
					end
				end)
			end)
			return tbl14
		end,
		GetVehicleHealth = function(arg, arg2)
			local vehicleDataFromData = tbl13:GetVehicleDataFromData(arg2)
			if vehicleDataFromData then
				return vehicleDataFromData.health, vehicleDataFromData.maxHealth, vehicleDataFromData.guid, vehicleDataFromData.name, vehicleDataFromData.destroyed, vehicleDataFromData.rawItem
			end
			local num = nil
			local n15 = 1000
			local name = nil
			local v7 = nil
			pcall(function()
				for _, child in ipairs(playerGui.Items.ItemsHolder.ItemsScrollingFrame:GetChildren()) do
					local attribute = child:GetAttribute("ItemType")
					if attribute == "car" or attribute == "bike" then
						local itemName = child:FindFirstChild("ItemName")
						itemName = itemName and itemName.Text or ""
						local flag8 = arg2 and arg2 ~= "" and arg2 ~= "Smart Select"
						local flag9 = true
						if flag8 then
							flag9 = itemName == arg2 or string.find(string.lower(itemName), string.lower(arg2), 1, true) ~= nil
						end
						if flag9 then
							local itemHealth = child:FindFirstChild("ItemHealth")
							if itemHealth and itemHealth.Text then
								local match, v8 = itemHealth.Text:match("(%d+)%s*/%s*(%d+)")
								if match then
									num = tonumber(match)
									n15 = tonumber(v8)
									name = child.Name
									v7 = itemName
									if arg2 and itemName == arg2 then
										return
									end
									continue
								end
								continue
							end
						end
					end
				end
			end)
			return num, n15, name, v7, num == 0, nil
		end,
		GetRepairCost = function(arg, arg2, arg3, arg4, arg5)
			local n15 = tonumber(arg2) or 0
			local n16 = tonumber(arg3) or 1000
			if Recovery and Recovery.get_repair_price_for_vehicle and arg4 then
				local ok, result = pcall(function()
					return Recovery.get_repair_price_for_vehicle(arg4, n15, arg5)
				end)
				if ok and type(result) == "number" and result > 0 then
					return math.floor(result)
				end
			end
			local n17 = math.floor(math.max(0, n16 - n15) * 2.5)
			if n17 < 1 then
				n17 = 1000
			end
			return n17
		end,
		BuyBikeCrate = function()
			local bikeCrate = workspace:FindFirstChild("Map") and workspace.Map:FindFirstChild("Tiles") and workspace.Map.Tiles:FindFirstChild("BurgerPlaceTile") and workspace.Map.Tiles.BurgerPlaceTile:FindFirstChild("UrbanCyclesAndSkates") and workspace.Map.Tiles.BurgerPlaceTile.UrbanCyclesAndSkates:FindFirstChild("Interior") and workspace.Map.Tiles.BurgerPlaceTile.UrbanCyclesAndSkates.Interior:FindFirstChild("Crates") and workspace.Map.Tiles.BurgerPlaceTile.UrbanCyclesAndSkates.Interior.Crates:FindFirstChild("Bike Crate")
			if not bikeCrate then
				return false
			end
			local touchPart = bikeCrate:FindFirstChild("Beacon") and bikeCrate.Beacon:FindFirstChild("TouchPart")
			if not touchPart then
				return false
			end
			if tbl13:GetMoney() < n13 then
				if not (tbl13:GetBankMoney() >= n13) then
					return false
				end
				tbl13:SmartMoveTo(touchPart.Position)
				task.wait(0.2)
				local n15 = n13 - tbl13:GetMoney()
				if n15 > 0 then
					pcall(function()
						LrapX_ActGet("transfer_funds", "bank", "hand", n15)
					end)
					task.wait(0.2)
				end
			end
			tbl13:SmartMoveTo(touchPart.Position)
			task.wait(0.2)
			pcall(function()
				LrapX_ActGet("open_crate", bikeCrate:WaitForChild("CrateOptions"):WaitForChild("Basic"), "money")
			end)
			task.wait(0.5)
			return true
		end,
		GetVehicleUidFromInventory = function()
			local itemsScrollingFrame = playerGui:FindFirstChild("Items") and playerGui.Items:FindFirstChild("ItemsHolder") and playerGui.Items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
			-- [FIX] ถ้า GUI หารถไม่เจอ ให้ใช้ Data (name, guid) แทน แล้วค่อย toggle_equip_item ด้วย guid
			local function uidFromData()
				local sel = (tbl4.VehicleType == "Car" and tbl4.VehicleSelect ~= "Smart Select") and tbl4.VehicleSelect or nil
				local d = tbl13:GetVehicleDataFromData(sel) or tbl13:GetVehicleDataFromData(nil)
				if d and d.guid then
					return d.name, tostring(d.guid), false
				end
				return nil, nil, false
			end
			if not itemsScrollingFrame then
				return uidFromData()
			end
			local str2 = tbl4.VehicleType == "Bike" and "bike" or "car"
			local flag8 = tbl4.VehicleType == "Car" and tbl4.VehicleSelect and tbl4.VehicleSelect ~= "Smart Select"
			local vehicleSelect2 = nil
			if flag8 then
				vehicleSelect2 = tbl4.VehicleSelect
			end
			for _, child in ipairs(itemsScrollingFrame:GetChildren()) do
				if child:GetAttribute("ItemType") == str2 and child:FindFirstChild("ItemName") then
					if not vehicleSelect2 or child.ItemName.Text == vehicleSelect2 then
						return child.ItemName.Text, child.Name, child:FindFirstChild("ItemEquipped") and child.ItemEquipped.Visible or false
					end
				end
			end
			return uidFromData()
		end,
		RespawnAndMountVehicle = function()
			local ownedVehicle = tbl13:GetOwnedVehicle()
			if ownedVehicle and ownedVehicle.PrimaryPart then
				if humanoid and humanoid.Sit then
					pcall(function()
						Net.send("lock_vehicle", ownedVehicle, true)
					end)
					return ownedVehicle
				end
				tbl13:EnterVehicle(ownedVehicle)
				local n15 = 0
				while humanoid and not humanoid.Sit and n15 < 6 and tbl4.AutoFarmActive do
					tbl13:EnterVehicle(ownedVehicle)
					task.wait(0.08)
					n15 += 1
				end
				if humanoid and humanoid.Sit then
					return ownedVehicle
				end
			end
			if humanoid and humanoid.Sit then
				tbl13:ExitVehicle()
				task.wait(0.12)
			end
			local vehicleUidFromInventory, v7, v8 = tbl13:GetVehicleUidFromInventory()
			if not vehicleUidFromInventory then
				local v9 = tbl13:EnsureVehicle()
				if v9 then
					tbl13:EnterVehicle(v9)
					task.wait(0.1)
					return v9
				end
				return nil
			end
			local n15 = 0
			while true do
				if (tbl13:GetOwnedVehicle() or v8) and n15 < 8 and tbl4.AutoFarmActive then
					pcall(function()
						Net.get("toggle_equip_item", tostring(v7))
					end)
					task.wait(0.15)
					local vehicleUidFromInventory2
					vehicleUidFromInventory2, v7, v8 = tbl13:GetVehicleUidFromInventory()
					_ = vehicleUidFromInventory2
					if not (not tbl13:GetOwnedVehicle() and not v8) then
						n15 += 1
						continue
					end
				end
				break
			end
			task.wait(0.08)
			pcall(function()
				Net.get("toggle_equip_item", tostring(v7))
			end)
			local ownedVehicle2 = nil
			local n16 = 0
			while true do
				if n16 < 20 and tbl4.AutoFarmActive then
					ownedVehicle2 = tbl13:GetOwnedVehicle()
					if not (ownedVehicle2 and ownedVehicle2.PrimaryPart) then
						task.wait(0.08)
						n16 += 1
						continue
					end
				end
				break
			end
			if not ownedVehicle2 then
				return nil
			end
			task.wait(0.06)
			tbl13:EnterVehicle(ownedVehicle2)
			pcall(function()
				Net.send("lock_vehicle", ownedVehicle2, true)
			end)
			local n17 = 0
			while humanoid and not humanoid.Sit and n17 < 12 and tbl4.AutoFarmActive do
				tbl13:EnterVehicle(ownedVehicle2)
				task.wait(0.08)
				n17 += 1
			end
			return ownedVehicle2
		end,
		-- หันหน้ารถไปทางทิศเหนือ (-Z) หลังเสกรถ/เรียกรถ
		FaceVehicleNorth = function(vehicle)
			-- [ปิดการหันหน้ารถ] ไม่หมุนรถแล้ว (คงทิศที่เกมเสกมา) ; เก็บฟังก์ชันไว้ให้ที่เรียกอยู่ไม่พัง
			return vehicle ~= nil and vehicle.Parent ~= nil
		end,
		EnsureVehicle = function()
			local ownedVehicle = tbl13:GetOwnedVehicle()
			if ownedVehicle then
				tbl13:FaceVehicleNorth(ownedVehicle)
				return ownedVehicle
			end
			local vehicleNameFromInventory = tbl13:GetVehicleNameFromInventory()
			if not vehicleNameFromInventory then
				if tbl4.VehicleType == "Bike" then
					tbl13:BuyBikeCrate()
					task.wait(0.5)
					vehicleNameFromInventory = tbl13:GetVehicleNameFromInventory()
				end
				if not vehicleNameFromInventory then
					return nil
				end
			end
			local items = playerGui:FindFirstChild("Items")
			local itemsScrollingFrame = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
			local equippedViaGui = false
			if itemsScrollingFrame then
				for _, child in pairs(itemsScrollingFrame:GetChildren()) do
					if child:FindFirstChild("ItemName") and child.ItemName.Text == vehicleNameFromInventory then
						local itemEquipped = child:FindFirstChild("ItemEquipped")
						if not (itemEquipped and itemEquipped.Visible) then
							pcall(function()
								Net.get("toggle_equip_item", tostring(child.Name))
							end)
							task.wait(0.05)
						end
						equippedViaGui = true
						break
					end
				end
			end
			-- [FIX] GUI หาไม่เจอ -> เสกรถด้วย guid จาก Data
			if not equippedViaGui then
				local _, uid = tbl13:GetVehicleUidFromInventory()
				if uid then
					pcall(function()
						Net.get("toggle_equip_item", tostring(uid))
					end)
					task.wait(0.05)
				end
			end
			task.wait(0.05)
			-- [FIX] รอรถเกิดจริงสูงสุด ~3 วิ (เดิมรอแค่ 0.25 วิ รถเลยยังไม่ทันเกิดก็คืน nil)
			do
				-- [FIX เสกรถช้า] เช็กถี่ขึ้นทุก 0.05 วิ (เดิมทุก 0.25 วิ) รถเกิดปุ๊บไปต่อทันที ; รอสูงสุดเท่าเดิม ~3 วิ
				local w = 0
				while not tbl13:GetOwnedVehicle() and w < 60 do
					task.wait(0.05)
					w += 1
				end
			end
			-- [FIX เสกรถไม่ออกเพราะมีของขวางจุดเสก] ถ้ารอแล้วรถยังไม่เกิด -> ย้ายตัวไปจุดโล่งใกล้ ๆ แล้วลองเสกใหม่ (สูงสุด 3 รอบ)
			if not tbl13:GetOwnedVehicle() then
				local function waitCar(sec)
					local t0 = os.clock()
					while os.clock() - t0 < sec do
						if tbl13:GetOwnedVehicle() then return true end
						task.wait(0.2)
					end
					return tbl13:GetOwnedVehicle() ~= nil
				end
				local function waitCooldown()
					local t0 = os.clock()
					while os.clock() - t0 < 8 do
						local nxt = localPlayer:GetAttribute("SpawnVehicleNext")
						local ok, nowSrv = pcall(function() return workspace:GetServerTimeNow() end)
						if not (nxt and ok and nxt - nowSrv > 0) then break end
						task.wait(0.3)
					end
				end
				local function findClearSpot(root)
					local ch = localPlayer.Character
					local ov = OverlapParams.new()
					ov.FilterType = Enum.RaycastFilterType.Exclude
					ov.FilterDescendantsInstances = { ch }
					local rp = RaycastParams.new()
					rp.FilterType = Enum.RaycastFilterType.Exclude
					rp.FilterDescendantsInstances = { ch }
					local base = root.Position
					local function clearAt(pos)
						-- ต้องมีพื้นรองรับ
						local hit = workspace:Raycast(pos + Vector3.new(0, 6, 0), Vector3.new(0, -30, 0), rp)
						if not hit then return nil end
						local ground = hit.Position
						-- กล่องขนาดรถ ต้องไม่มีของแข็งทับอยู่
						local parts = workspace:GetPartBoundsInBox(CFrame.new(ground + Vector3.new(0, 5, 0)), Vector3.new(16, 7, 24), ov)
						for _, p in ipairs(parts) do
							if p.CanCollide and p.Transparency < 1 then return nil end
						end
						return ground + Vector3.new(0, 3, 0)
					end
					for _, radius in ipairs({ 14, 26, 42, 64 }) do
						for i = 0, 7 do
							local ang = math.rad(i * 45)
							local spot = clearAt(base + Vector3.new(math.cos(ang) * radius, 0, math.sin(ang) * radius))
							if spot then return spot end
						end
					end
					return nil
				end
				for attempt = 1, 3 do
					local ch = localPlayer.Character
					local root = ch and ch:FindFirstChild("HumanoidRootPart")
					if not root then break end
					local spot = nil
					pcall(function() spot = findClearSpot(root) end)
					if spot then
						pcall(function()
							local hum = ch:FindFirstChildOfClass("Humanoid")
							if hum and hum.Sit then hum.Sit = false end
							ch:PivotTo(CFrame.new(spot))
						end)
						task.wait(0.4)
					end
					waitCooldown()
					-- สลับเสก 2 จังหวะ (กันกรณีเกมนับว่าสวมอยู่แล้วแต่รถไม่เกิด)
					local _, uid2 = tbl13:GetVehicleUidFromInventory()
					if uid2 then
						pcall(function() Net.get("toggle_equip_item", tostring(uid2)) end)
						if waitCar(2.5) then break end
						pcall(function() Net.get("toggle_equip_item", tostring(uid2)) end)
						if waitCar(2.5) then break end
					end
				end
			end
			local spawnedVehicle = tbl13:GetOwnedVehicle()
			if spawnedVehicle then
				tbl13:FaceVehicleNorth(spawnedVehicle)
			end
			return spawnedVehicle
		end,
		ExitVehicle = function()
			local zone40Vehicle = nil
			local zone40FarmPos = tbl9 and tbl9[tbl4.ZoneSelect] and tbl9[tbl4.ZoneSelect].Pos
			if LrapX_Style(tbl4.ZoneSelect) ~= "under" and zone40FarmPos then
				zone40Vehicle = tbl13:GetOwnedVehicle()
				if zone40Vehicle and zone40Vehicle.PrimaryPart then
					local vp = zone40Vehicle.PrimaryPart.Position
					local dist = (Vector3.new(vp.X, 0, vp.Z) - Vector3.new(zone40FarmPos.X, 0, zone40FarmPos.Z)).Magnitude
					if dist < 35 and math.abs(vp.Y - zone40FarmPos.Y) < 35 then
						for _, bp in ipairs(zone40Vehicle:GetDescendants()) do
							if bp:IsA("BasePart") then
								bp.AssemblyLinearVelocity = Vector3.zero
								bp.AssemblyAngularVelocity = Vector3.zero
							end
						end
						tbl13:UpdateHiddenPlatform(zone40Vehicle)
					end
				end
			end
			if humanoid and humanoid.Sit then
				pcall(function()
					Net.get("exit_seat")
				end)
				task.wait(0.12)
				if humanoidRootPart then
					humanoidRootPart.CFrame = humanoidRootPart.CFrame * CFrame.new(-4, 0, 0)
				end
				-- กันแรงเฉื่อยทำให้รถไหล/หมุนตอนลงรถที่บ่อ 40+
				if zone40Vehicle and zone40Vehicle.Parent and zone40Vehicle.PrimaryPart then
					for _, bp in ipairs(zone40Vehicle:GetDescendants()) do
						if bp:IsA("BasePart") then
							bp.AssemblyLinearVelocity = Vector3.zero
							bp.AssemblyAngularVelocity = Vector3.zero
						end
					end
					tbl13:UpdateHiddenPlatform(zone40Vehicle)
				end
				task.wait(0.06)
			end
		end,
	}
	fn21 = function()
		local flag8 = humanoid
		if humanoid then
			flag8 = humanoid.Health <= 0
			if not flag8 then
				local dead = Enum.HumanoidStateType.Dead
				flag8 = humanoid:GetState() == dead
			end
		end
		if flag8 then
			return true
		end
		local deathScreen = playerGui and playerGui:FindFirstChild("DeathScreen")
		if deathScreen then
			local deathScreenHolder = deathScreen:FindFirstChild("DeathScreenHolder")
			if deathScreenHolder and deathScreenHolder.Visible then
				return true
			end
		end
		return false
	end
	tbl13.PullVehicle = function(arg, arg2)
		if not arg2 or not arg2.PrimaryPart then
			return false
		end
		if not humanoidRootPart then
			return false
		end
		-- โหมดกระเป๋าเต็ม: ระหว่างฟาร์มไม่ดึงรถมารบกวนตำแหน่งตัวละคร
		if tbl4.AutoFarmActive and tbl4.SellMode == "ขายเมื่อกระเป๋าเต็ม" then
			local inventoryFull = select(1, tbl13:IsInventoryFull())
			local zone = tbl9 and tbl9[tbl4.ZoneSelect]
			if not inventoryFull and zone and zone.Pos
				and (humanoidRootPart.Position - zone.Pos).Magnitude < 100 then
				return false
			end
		end
		local lookVector = humanoidRootPart.CFrame.LookVector
		local n15 = tbl4.VehicleType == "Bike" and 3 or 7
		local cframe = CFrame.Angles
		local n16 = CFrame.new(humanoidRootPart.Position + Vector3.new(0, n15, 0)) * cframe(0, math.atan2(lookVector.X, lookVector.Z), 0)
		pcall(function()
			arg2:PivotTo(n16)
			for _, descendant in ipairs(arg2:GetDescendants()) do
				if descendant:IsA("BasePart") then
					descendant.AssemblyLinearVelocity = Vector3.zero
					descendant.AssemblyAngularVelocity = Vector3.zero
				end
			end
		end)
		return true
	end
	tbl13.EnterVehicle = function(arg, arg2)
		if fn21() then
			return false
		end
		if not arg2 then
			return false
		end
		if not arg2.PrimaryPart then
			arg2.PrimaryPart = arg2:FindFirstChildWhichIsA("BasePart")
		end
		if humanoid and humanoid.Sit then
			return true
		end
		-- [FIX เด้งขึ้นฟ้าตอนจะขึ้นรถไปขายปลา] ยืนบนหลังคารถอยู่ (ห่างรถไม่เกิน 14 studs) -> ยังไม่ปลดตรึงรถ กดขึ้นรถทั้งที่รถยังนิ่งอยู่ ปลดตรึงหลังนั่งแล้วเท่านั้น
		-- (เดิมปลดตรึงก่อน ช่วงล่างรถสะบัดตอนถูกปลดแล้วดีดตัวที่ยืนบนหลังคาขึ้นฟ้า) ; ปิดได้ด้วย LrapX_NoPullOnRoof = false
		local nearRoof = false
		pcall(function()
			if LrapX_NoPullOnRoof ~= false and humanoidRootPart and arg2.PrimaryPart
				and (humanoidRootPart.Position - arg2:GetPivot().Position).Magnitude < 14 then
				nearRoof = true
			end
		end)
		local function releaseCarAfterSeat()
			if nearRoof and LrapX_FishCarPauseNow then pcall(LrapX_FishCarPauseNow, 10) end
		end
		if not nearRoof and LrapX_FishCarPauseNow then pcall(LrapX_FishCarPauseNow, 10) end -- ปลดตรึงรถที่ล็อกตอนยืนตกปลา ก่อนดึงรถ/ขึ้นรถ
		local flag8 = false
		if humanoidRootPart then
			local y = humanoidRootPart.Position.Y
			if y < 150 or y > 400 then
				flag8 = true
			end
			local abs = math.abs
			local n15 = n7
			if not n7 then
				n15 = 230
			end
			if abs(y - n15) < 8 then
				flag8 = true
			end
		end
		-- [FIX เด้งสูงตอนไปขายปลา บ่อ 1+ Full Underground] ยืนบนหลังคารถอยู่แล้ว (ห่างรถไม่เกิน 14 studs) ไม่ต้อง PullVehicle ดึงรถมาวางทับตัว (รถตกใส่ตัวแล้วดีดตัวกระโดดสูง)
		-- ลองกดขึ้นรถจากตรงนั้นก่อน ถ้านั่งไม่สำเร็จค่อยดึงรถเป็นแผนสำรอง ; ปิดได้ด้วย LrapX_NoPullOnRoof = false
		local skippedPull = false
		if not flag8 and nearRoof then
			flag8 = true
			skippedPull = true
		end
		if not flag8 then
			tbl13:PullVehicle(arg2)
			task.wait(0.2)
		end
		pcall(function()
			Net.send("lock_vehicle", arg2, true)
		end)
		pcall(function()
			Net.get("lock_vehicle", arg2, true)
		end)
		pcall(function()
			Net.get("set_vehicle_locked", arg2, true)
		end)
		for i = 1, 5 do
			pcall(function()
				for _, descendant in pairs(arg2.PrimaryPart:GetDescendants()) do
					if descendant:IsA("ProximityPrompt") then
						fireproximityprompt(descendant)
					end
				end
			end)
			if humanoid and humanoid.Sit then
				releaseCarAfterSeat()
				task.wait(0.4)
				pcall(function()
					Net.send("lock_vehicle", arg2, true)
				end)
				return true
			end
			task.wait(0.25)
		end
		if skippedPull and humanoid and not humanoid.Sit then
			-- แผนสำรอง: กดจากหลังคาไม่ติด -> ปลดตรึงรถ แล้วดึงรถมาแบบเดิมแล้วลองใหม่
			if LrapX_FishCarPauseNow then pcall(LrapX_FishCarPauseNow, 10) end
			tbl13:PullVehicle(arg2)
			task.wait(0.2)
			for i = 1, 4 do
				pcall(function()
					for _, descendant in pairs(arg2.PrimaryPart:GetDescendants()) do
						if descendant:IsA("ProximityPrompt") then
							fireproximityprompt(descendant)
						end
					end
				end)
				if humanoid.Sit then break end
				task.wait(0.25)
			end
		end
		local n15 = tick() + 5
		while humanoid and not humanoid.Sit and tick() < n15 do
			task.wait(0.1)
		end
		if humanoid.Sit then
			releaseCarAfterSeat()
			pcall(function()
				Net.send("lock_vehicle", arg2, true)
			end)
			pcall(function()
				Net.get("lock_vehicle", arg2, true)
			end)
			pcall(function()
				Net.get("set_vehicle_locked", arg2, true)
			end)
		elseif nearRoof then
			releaseCarAfterSeat() -- นั่งไม่สำเร็จ: อย่าปล่อยรถค้างตรึงไว้
		end
		return humanoid.Sit
	end
	local v7 = nil
	tbl13.CreateHiddenPlatform = function(arg, arg2)
		-- ใช้แท่นเดิมต่อ ไม่ลบแล้วสร้างใหม่ทุกครั้ง: ตอนลบ/สร้างใหม่ล้อจะหลุดแท่นแว้บหนึ่งแล้วกระแทกกลับ ทำให้รถเด้ง
		if v7 and v7.Parent then
			if arg2 and arg2.Parent then
				local bc, bs = arg2:GetBoundingBox()
				v7.CFrame = CFrame.new(bc.Position.X, bc.Position.Y - bs.Y / 2 - 1.05, bc.Position.Z)
			end
			return v7
		end
		local part = Instance.new("Part")
		part.Name = "HiddenFlightPlatform"
		-- แท่นกว้างขึ้นและวางใต้จุดต่ำสุดของตัวรถ เพื่อให้ล้อทั้งสี่แตะพื้นพร้อมกัน
		part.Size = Vector3.new(28, 2, 28)
		part.Transparency = 1
		part.CanCollide = true
		part.CanTouch = false
		-- เปิด CanQuery ให้ระบบช่วงล่าง/เรย์แคสต์ของล้อรถมองเห็นแท่น (เดิมปิดไว้ ล้อเลยหาพื้นไม่เจอเป็นช่วง ๆ แล้วเด้งขึ้นลง)
		part.CanQuery = true
		part.Anchored = true
		part.Massless = true
		part.Material = Enum.Material.SmoothPlastic
		part.Parent = workspace
		if arg2 and arg2.Parent then
			local boxCFrame, boxSize = arg2:GetBoundingBox()
			local bottomY = boxCFrame.Position.Y - boxSize.Y / 2
			part.CFrame = CFrame.new(boxCFrame.Position.X, bottomY - 1.05, boxCFrame.Position.Z)
		else
			part.CFrame = CFrame.new(0, n7 - 1.5, 0)
		end
		v7 = part
		return part
	end
	tbl13.UpdateHiddenPlatform = function(arg, arg2)
		if not v7 or not v7.Parent then
			return
		end
		if not arg2 or not arg2.Parent then
			return
		end
		local boxCFrame, boxSize = arg2:GetBoundingBox()
		local bottomY = boxCFrame.Position.Y - boxSize.Y / 2
		-- อิงฐานตัวรถแทน PrimaryPart เพื่อกันล้อลอย/เด้งเมื่อรถเคลื่อนที่
		v7.Size = Vector3.new(28, 2, 28)
		v7.CFrame = CFrame.new(boxCFrame.Position.X, bottomY - 1.05, boxCFrame.Position.Z)
	end
	tbl13.DestroyHiddenPlatform = function()
		if v7 and v7.Parent then
			v7:Destroy()
		end
		v7 = nil
	end
	tbl13.SmoothVerticalMove = function(arg, arg2, arg3, arg4)
		arg3 = arg3 or 0.6
		if not humanoidRootPart or not humanoid then
			return
		end
		local ownedVehicle = tbl13:GetOwnedVehicle()
		local primaryPart = tbl4.UseVehicle and ownedVehicle and ownedVehicle.PrimaryPart
		if primaryPart then
			if not humanoid.Sit then
				tbl13:EnterVehicle(ownedVehicle)
				task.wait(0.1)
			end
			ownedVehicle = tbl13:GetOwnedVehicle()
			if not (ownedVehicle and ownedVehicle.PrimaryPart) then
				primaryPart = false
			end
		end
		local pivot = primaryPart and ownedVehicle:GetPivot() or humanoidRootPart.CFrame
		local y = pivot.Position.Y
		local vector3 = Vector3.new(pivot.Position.X, 0, pivot.Position.Z)
		local n15 = pivot - pivot.Position
		local now4 = tick()
		if primaryPart then
			tbl13:CreateHiddenPlatform(ownedVehicle)
		end
		-- ปลดล็อกรถระหว่างยกขึ้น/ลง/ทำรายการ และกันระบบตรึงรถไม่ให้ล็อกซ้ำจนกว่าจะเสร็จ
		LrapX_MoveLock = tick() + (arg3 or 0.6) + 2
		if LrapX_VehRelease then pcall(LrapX_VehRelease) end -- ปลดล็อกก่อนขยับ เพราะรถที่ Anchored ขยับแล้วเซิร์ฟเวอร์ไม่เห็น (ซื้อของ/ขายปลาจะไม่ผ่าน)
		local function fn30(cFrame)
			if primaryPart and ownedVehicle and ownedVehicle.PrimaryPart then
				ownedVehicle:PivotTo(cFrame)
				for _, descendant in ipairs(ownedVehicle:GetDescendants()) do
					if descendant:IsA("BasePart") then
						descendant.AssemblyLinearVelocity = Vector3.zero
						descendant.AssemblyAngularVelocity = Vector3.zero
					end
				end
				tbl13:UpdateHiddenPlatform(ownedVehicle)
				if humanoid then
					humanoid.Sit = true
				end
				if humanoidRootPart then
					humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
					humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
				end
			elseif humanoidRootPart then
				humanoidRootPart.CFrame = cFrame
				humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
				humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
			end
		end
		while tick() - now4 < arg3 and (arg4 or tbl4.AutoFarmActive and not flag3) do
			local n16 = math.clamp((tick() - now4) / arg3, 0, 1)
			fn30(CFrame.new(Vector3.new(vector3.X, y + (arg2 - y) * n16 * n16 * (3 - 2 * n16), vector3.Z)) * n15)
			task.wait(0.012)
		end
		local n16 = CFrame.new(Vector3.new(vector3.X, arg2, vector3.Z)) * n15
		-- ขึ้นไปที่ระดับตกปลา/จุดขาย: ค้างท่านิ่งนานขึ้นหน่อย (ล้างความเร็วทุกเฟรม) ให้ล้อวางบนแท่นเงียบ ๆ ก่อนปล่อย ไม่เด้ง
		local n17 = tick() + ((arg2 >= n7 + 10) and 0.4 or 0.1)
		while tick() < n17 and (arg4 or tbl4.AutoFarmActive) do
			fn30(n16)
			task.wait(0.012)
		end
		LrapX_MoveLock = 0
		fn4()
	end
	-- ===== [Ground Activity] ก่อนส่งรีโมต "ทำกิจกรรม" ต้องอยู่บนพื้นปกติ =====
	-- ใช้ SmoothVerticalMove (ลากทีละเฟรม ไม่ใช่ TP) และเช็กทั้งรถกับตัวละคร
	tbl13.EnsureGroundActivity = function(arg)
		if not LrapX_GroundActivity or not humanoidRootPart or not humanoid then return true end
		local groundY = LrapX_ActivityY and LrapX_ActivityY() or 251.81
		local veh = tbl13:GetOwnedVehicle()
		local y = (veh and veh.PrimaryPart and veh.PrimaryPart.Position.Y) or humanoidRootPart.Position.Y
		if y >= groundY - 2 then return true end
		-- ส่ง true ตัวที่ 3 = บังคับให้ลากจนเสร็จแม้ยังไม่ได้เปิด Auto Farm (เช่นกดปุ่มใน UI)
		tbl13:SmoothVerticalMove(groundY, math.max((groundY - y) / 16, 0.8), true)
		if veh and veh.Parent then tbl13:UpdateHiddenPlatform(veh) end
		return true
	end
	-- รีโมตที่เป็น "กิจกรรม" (ไม่ใช่แค่เดินทาง/ล็อกรถ/ขึ้นรถ)
	LrapX_ActivityRemotes = {
		throw_rod = true, reel_ended = true, equip_ammo_on_item = true,
		sell_all_fish = true, purchase_consumable = true, transfer_funds = true,
		open_crate = true, rent_home = true, add_to_pot = true, drop_item = true,
		repair_vehicle = true, apply_for_job = true,
	}
	function LrapX_ActGet(name, ...)
		if LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end
		return Net.get(name, ...)
	end
	function LrapX_ActSend(name, ...)
		if LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end
		return Net.send(name, ...)
	end
	-- ===== [บ่อ 1+ โหมด Sky] ดึงรถไปพิกัด 3 มิติแบบลากทีละเฟรม (ไม่ใช่ TP) =====
	-- เหมือน SmoothVerticalMove แต่ขยับได้ทั้ง X/Y/Z และคงทิศหันเดิมของรถไว้
	tbl13.SmoothPullVehicleTo = function(arg, arg2, arg3, arg4, arg5)
		local veh = arg2 -- เรียกแบบ ":" -> arg = self, arg2 = รถ
		local target = arg3
		if not (veh and veh.Parent and veh.PrimaryPart) or not target or not humanoid or not humanoidRootPart then
			return false
		end
		if not humanoid.Sit then
			tbl13:EnterVehicle(veh)
			task.wait(0.1)
			veh = tbl13:GetOwnedVehicle() or veh
		end
		if not (veh and veh.Parent and veh.PrimaryPart) then
			return false
		end
		tbl13:CreateHiddenPlatform(veh)
		local duration = math.max(tonumber(arg4) or 1.2, 0.2)
		local startPivot = veh:GetPivot()
		local startPos = startPivot.Position
		local rot = startPivot - startPivot.Position
		local function stillGoing()
			if type(arg5) == "function" then return arg5() end
			if arg5 ~= nil then return arg5 end
			return tbl4.AutoFarmActive and not flag3
		end
		LrapX_MoveLock = tick() + duration + 2
		if LrapX_VehRelease then pcall(LrapX_VehRelease) end
		local t0 = tick()
		while tick() - t0 < duration and stillGoing() do
			if not (veh and veh.Parent and veh.PrimaryPart) then break end
			local a = math.clamp((tick() - t0) / duration, 0, 1)
			local e = a * a * (3 - 2 * a)
			veh:PivotTo(CFrame.new(startPos:Lerp(target, e)) * rot)
			for _, d in ipairs(veh:GetDescendants()) do
				if d:IsA("BasePart") then
					d.AssemblyLinearVelocity = Vector3.zero
					d.AssemblyAngularVelocity = Vector3.zero
				end
			end
			tbl13:UpdateHiddenPlatform(veh)
			humanoid.Sit = true
			humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
			humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
			task.wait(0.012)
		end
		-- จบงานด้วยการ snap เฉพาะระยะสั้น ๆ เท่านั้น (ถ้าถูกตัดกลางทาง ห้าม TP รถข้ามระยะไกล)
		if veh and veh.Parent and veh.PrimaryPart then
			if (veh:GetPivot().Position - target).Magnitude < 2 then
				veh:PivotTo(CFrame.new(target) * rot)
				tbl13:UpdateHiddenPlatform(veh)
			end
		end
		LrapX_MoveLock = 0
		fn4()
		return true
	end
	tbl13.QuickAction = function(arg, arg2, arg3)
		local n15 = arg3 or 0.3
		if not humanoidRootPart or not humanoid then
			return
		end
		local ownedVehicle = tbl13:GetOwnedVehicle()
		local primaryPart = tbl4.UseVehicle and ownedVehicle and ownedVehicle.PrimaryPart
		if primaryPart then
			if not humanoid.Sit then
				tbl13:EnterVehicle(ownedVehicle)
				task.wait(0.1)
			end
			ownedVehicle = tbl13:GetOwnedVehicle()
			if not (ownedVehicle and ownedVehicle.PrimaryPart) then
				primaryPart = false
			end
		end
		-- [Ground Activity] เดิม 252 - n8 = 244 (ใต้ดิน) ใช้ตอนซื้อ/ฝาก/ใส่ดิน -> เกมปฏิเสธ
		local n16 = LrapX_ActivityY()
		local pivot = primaryPart and ownedVehicle:GetPivot() or humanoidRootPart.CFrame
		local y = pivot.Position.Y
		local vector3 = Vector3.new(pivot.Position.X, 0, pivot.Position.Z)
		local n17 = pivot - pivot.Position
		local now4 = tick()
		if primaryPart then
			tbl13:CreateHiddenPlatform(ownedVehicle)
		end
		LrapX_MoveLock = tick() + n15 + 2
		if LrapX_VehRelease then pcall(LrapX_VehRelease) end -- ปลดล็อกก่อนขยับ เพราะรถที่ Anchored ขยับแล้วเซิร์ฟเวอร์ไม่เห็น (ซื้อของ/ขายปลาจะไม่ผ่าน)
		local function fn30(cFrame)
			if primaryPart and ownedVehicle and ownedVehicle.PrimaryPart then
				ownedVehicle:PivotTo(cFrame)
				for _, descendant in ipairs(ownedVehicle:GetDescendants()) do
					if descendant:IsA("BasePart") then
						descendant.AssemblyLinearVelocity = Vector3.zero
						descendant.AssemblyAngularVelocity = Vector3.zero
					end
				end
				tbl13:UpdateHiddenPlatform(ownedVehicle)
				if humanoid then
					humanoid.Sit = true
				end
				if humanoidRootPart then
					humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
					humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
				end
			elseif humanoidRootPart then
				humanoidRootPart.CFrame = cFrame
				humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
				humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
			end
		end
		while tick() - now4 < n15 and tbl4.AutoFarmActive do
			local n18 = math.clamp((tick() - now4) / n15, 0, 1)
			fn30(CFrame.new(Vector3.new(vector3.X, y + (n16 - y) * n18 * n18 * (3 - 2 * n18), vector3.Z)) * n17)
			task.wait(0.012)
		end
		local n18 = CFrame.new(Vector3.new(vector3.X, n16, vector3.Z)) * n17
		local n19 = tick() + 0.08
		while tick() < n19 and tbl4.AutoFarmActive do
			fn30(n18)
			task.wait(0.012)
		end
		if arg2 then
			pcall(arg2)
		end
		local n20 = tick() + 0.08
		while tick() < n20 and tbl4.AutoFarmActive do
			fn30(n18)
			task.wait(0.012)
		end
		LrapX_MoveLock = 0
		fn4()
	end
	-- [FIX หันหน้ารถไปทางที่ไป] หาว่า "หน้ารถ" ชี้ไปทางไหนของโมเดลจากทิศของที่นั่งคนขับ (VehicleSeat/Seat ที่นั่งอยู่) แล้วคืนมุมชดเชย (เรเดียน) ปัดเป็นทีละ 90°
	-- ใช้ร่วมกับทุกที่ที่ขับรถ (Drive / Stocker / Swiper) ; ตั้ง LrapX_DriveYawOffset (องศา) เองได้ถ้าอยากฝืน ; เก็บผลไว้ต่อรถ 1 คัน
	local vehYawCache = setmetatable({}, { __mode = "k" })
	function LrapX_VehYawOffset(veh)
		if type(LrapX_DriveYawOffset) == "number" then return math.rad(LrapX_DriveYawOffset) end
		if not veh then return 0 end
		local cached = vehYawCache[veh]
		if cached then return cached end
		local off
		-- แกนยาวของตัวรถ (หน้า-หลัง) ต้องขนานกับทิศที่ขับ ไม่งั้นรถหันข้าง ตัวกว้างชนกำแพง/ขอบทางใต้ดินแล้วไปไม่ถึงจุดหมาย
		local longAxis -- "X" / "Z" / nil (ไม่ชัด)
		pcall(function()
			local _, bs = veh:GetBoundingBox()
			if bs.X > bs.Z * 1.15 then longAxis = "X" elseif bs.Z > bs.X * 1.15 then longAxis = "Z" end
		end)
		local lx, lz
		pcall(function()
			local seat
			local ch = localPlayer and localPlayer.Character
			local hum = ch and ch:FindFirstChildOfClass("Humanoid")
			if hum and hum.SeatPart and hum.SeatPart:IsDescendantOf(veh) then seat = hum.SeatPart end
			seat = seat or veh:FindFirstChildWhichIsA("VehicleSeat", true)
			if seat then
				local l = veh:GetPivot():VectorToObjectSpace(seat.CFrame.LookVector)
				lx, lz = l.X, l.Z
			end
		end)
		if longAxis == "X" then
			-- หน้ารถอยู่แนวแกน X: ใช้ทิศที่นั่งเลือกซ้าย/ขวา (ไม่มีข้อมูลที่นั่งใช้ +90 แบบเดิม)
			off = (lx and lx > 0.1) and -math.pi / 2 or math.pi / 2
		elseif longAxis == "Z" then
			off = (lz and lz < -0.1) and math.pi or 0
		elseif lx and lz and (lx * lx + lz * lz) > 0.25 then
			off = math.round(-math.atan2(lx, lz) / (math.pi / 2)) * (math.pi / 2)
		end
		if off == nil then off = 0 end
		vehYawCache[veh] = off
		pcall(function()
			local sz = select(2, veh:GetBoundingBox())
			LrapX_warn(("[LrapX] VehYaw: รถ=%s มุมชดเชย=%d° ขนาดรถ X=%.1f Z=%.1f (ถ้าหันผิด ตั้ง LrapX_DriveYawOffset = 0/90/-90/180)"):format(veh.Name, math.floor(math.deg(off) + 0.5), sz.X, sz.Z))
		end)
		return off
	end
	-- [FIX หันหน้ารถ v2] หา "หน้ารถ" และ "บนรถ" เป็นแกนของ Pivot โดยอิงทิศจริงใน world (ไม่พึ่งว่า Pivot ต้องหันตรงกับตัวรถ)
	-- แล้วสร้าง CFrame ใหม่ให้ หน้ารถชี้ไปทาง dir (แนวนอน) และตั้งรถตรง ; ถ้าตั้ง LrapX_DriveYawOffset เองหรือ LrapX_NewFrontDetect = false จะใช้สูตรเดิม
	local vehBasisCache = setmetatable({}, { __mode = "k" })
	local function pivotAxisFor(axes, worldVec)
		local best, bestAbs, bestSign = 1, -1, 1
		for i = 1, 3 do
			local d = axes[i]:Dot(worldVec)
			if math.abs(d) > bestAbs then best, bestAbs, bestSign = i, math.abs(d), (d >= 0) and 1 or -1 end
		end
		return best, bestSign
	end
	local function axisVec(i, sign)
		return Vector3.new(i == 1 and sign or 0, i == 2 and sign or 0, i == 3 and sign or 0)
	end
	local function getVehBasis(veh)
		local cached = vehBasisCache[veh]
		if cached then return cached end
		local pv = veh:GetPivot()
		local axes = { pv.XVector, pv.YVector, pv.ZVector }
		local seat
		local ch = localPlayer and localPlayer.Character
		local hum = ch and ch:FindFirstChildOfClass("Humanoid")
		if hum and hum.SeatPart and hum.SeatPart:IsDescendantOf(veh) then seat = hum.SeatPart end
		seat = seat or veh:FindFirstChildWhichIsA("VehicleSeat", true)
		local seatAxis, seatSign, seatLook
		if seat then
			seatLook = seat.CFrame.LookVector
			seatAxis, seatSign = pivotAxisFor(axes, seatLook)
		end
		-- แกนยาวของตัวรถ (ใช้ bounding box แล้วแปลงเป็นแกนของ Pivot ให้ถูกเฟรม)
		local bc, bs = veh:GetBoundingBox()
		local longVec
		if bs.X > bs.Z * 1.15 then longVec = bc.XVector elseif bs.Z > bs.X * 1.15 then longVec = bc.ZVector end
		-- [FIX รถหันข้าง] bounding box ของโมเดลรวมชิ้นล่องหน/Colliders/Hitbox ที่อาจกว้างกว่าตัวรถจริง ทำให้เลือกแกนยาวผิด (รถเลยหันข้างเข้าหาจุดหมาย)
		-- วัดความยาวตามแกน X/Z ของ Pivot จากเฉพาะชิ้นที่มองเห็นจริง (Transparency < 0.95) แล้วเลือกแกนที่ยาวกว่าเป็นแกนหน้า-หลัง
		local visAxis, visCenter
		pcall(function()
			local minX, maxX, minZ, maxZ = math.huge, -math.huge, math.huge, -math.huge
			local n = 0
			for _, d in ipairs(veh:GetDescendants()) do
				if d:IsA("BasePart") and d.Transparency < 0.95 then
					local lcf = pv:ToObjectSpace(d.CFrame)
					local sz = d.Size
					local rv, uv, lv = lcf.RightVector, lcf.UpVector, lcf.LookVector
					local hx = (math.abs(rv.X) * sz.X + math.abs(uv.X) * sz.Y + math.abs(lv.X) * sz.Z) / 2
					local hz = (math.abs(rv.Z) * sz.X + math.abs(uv.Z) * sz.Y + math.abs(lv.Z) * sz.Z) / 2
					local p = lcf.Position
					minX = math.min(minX, p.X - hx) maxX = math.max(maxX, p.X + hx)
					minZ = math.min(minZ, p.Z - hz) maxZ = math.max(maxZ, p.Z + hz)
					n += 1
				end
			end
			if n >= 3 then
				local lenX, lenZ = maxX - minX, maxZ - minZ
				if lenX > lenZ * 1.15 then visAxis = 1 elseif lenZ > lenX * 1.15 then visAxis = 3 end
				visCenter = Vector3.new((minX + maxX) / 2, 0, (minZ + maxZ) / 2)
			end
		end)
		local fAxis, fSign
		if visAxis then
			fAxis = visAxis
			if seatAxis == fAxis then
				fSign = seatSign
			else
				-- ที่นั่งไม่ได้หันไปตามแกนยาว: ใช้ตำแหน่งที่นั่งเทียบกลางตัวรถ (ที่นั่งคนขับมักอยู่ครึ่งหน้า) ไม่ชัดใช้ +
				fSign = 1
				pcall(function()
					if seat and visCenter then
						local sp = pv:PointToObjectSpace(seat.Position)
						local off = (fAxis == 1) and (sp.X - visCenter.X) or (sp.Z - visCenter.Z)
						if math.abs(off) > 0.5 then fSign = (off >= 0) and 1 or -1 end
					end
				end)
			end
		elseif longVec then
			fAxis = pivotAxisFor(axes, longVec)
			if seatAxis == fAxis then
				fSign = seatSign
			else
				fSign = (seatLook and axes[fAxis]:Dot(seatLook) < 0) and -1 or 1
			end
		elseif seatAxis then
			fAxis, fSign = seatAxis, seatSign
		end
		if not fAxis then return nil end
		-- แกนบนของรถ: ใช้ทิศบนของที่นั่ง (กันรถคว่ำตอนตรวจ) ไม่มีที่นั่งใช้ทิศขึ้นของโลก
		local uAxis, uSign = pivotAxisFor(axes, seat and seat.CFrame.UpVector or Vector3.new(0, 1, 0))
		if uAxis == fAxis then
			uAxis, uSign = pivotAxisFor(axes, Vector3.new(0, 1, 0))
			if uAxis == fAxis then return nil end
		end
		local basis = { f = axisVec(fAxis, fSign), u = axisVec(uAxis, uSign) }
		vehBasisCache[veh] = basis
		pcall(function()
			LrapX_warn(("[LrapX] VehFront: รถ=%s แกนหน้า=%s%s แกนยาว=%s แกนที่นั่ง=%s ขนาด X=%.1f Z=%.1f (ถ้าหันผิด ตั้ง LrapX_DriveYawOffset = 0/90/-90/180)"):format(
				veh.Name, fSign > 0 and "+" or "-", ({ "X", "Y", "Z" })[fAxis],
				longVec and "มี" or "ไม่ชัด", seatAxis and ({ "X", "Y", "Z" })[seatAxis] or "ไม่มี", bs.X, bs.Z))
		end)
		return basis
	end
	function LrapX_VehFaceCF(veh, pos, dir)
		-- มุมชดเชยล็อกที่ 180° (LrapX_DriveYawOffset = 180) : หัน = ทิศที่ขับ + 180°
		return CFrame.new(pos) * CFrame.Angles(0, math.atan2(dir.X, dir.Z) + LrapX_VehYawOffset(veh), 0)
	end
	tbl13.Drive = function(arg, arg2, arg3, arg4)
		if not arg2 or not arg2.PrimaryPart then
			return
		end
		tbl4.StopWalking = false
		tbl4.Running = true
		if typeof(arg3) == "CFrame" then
			arg3 = arg3.Position
		end
		-- เดินทางโดยค่อย ๆ เปลี่ยนความสูงจากระดับรถปัจจุบันไปยังระดับเป้าหมาย
		-- หลีกเลี่ยงการกระชากแกน Y ซึ่งอาจทำให้รถค้างหรือเสียการควบคุม
		local targetY = arg3.Y
		local startY = arg2.PrimaryPart.Position.Y
		local y = startY
		local verticalStartTick = tick()
		local verticalDuration = math.max(math.abs(targetY - startY) / 16, 0.8)
		local vector3 = Vector3.new(arg3.X, targetY, arg3.Z)
		tbl13:CreateHiddenPlatform(arg2)
		if not humanoid.Sit then
			tbl13:EnterVehicle(arg2)
			task.wait(0.1)
		end
		local vector4 = Vector3.new(vector3.X, y, vector3.Z)
		local vehicleSpeed = tbl4.VehicleSpeed or 55
		local now4 = tick()
		local now5 = tick()
		local cachedRayParams, cachedRayAt = nil, 0
		local function fn30()
			if cachedRayParams and tick() - cachedRayAt < 2 then
				return cachedRayParams
			end
			local raycastParams = RaycastParams.new()
			raycastParams.FilterType = Enum.RaycastFilterType.Exclude
			local filterDescendantsInstances = { character }
			if arg2 then
				table.insert(filterDescendantsInstances, arg2)
			end
			if v7 then
				table.insert(filterDescendantsInstances, v7)
			end
			-- ไม่ให้ Raycast หลบกำแพงล่องหนปลอมของ SandHitbox ซึ่งอาจทำให้เลี้ยวผิดทาง
			local mapForIgnore = workspace:FindFirstChild("Map")
			local sandForIgnore = mapForIgnore and mapForIgnore:FindFirstChild("SandHitbox")
			local hitboxForIgnore = sandForIgnore and sandForIgnore:FindFirstChild("Hitbox")
			if hitboxForIgnore then
				table.insert(filterDescendantsInstances, hitboxForIgnore)
			end
			-- [FIX] ไม่หลบรถ/ตัวละครผู้เล่นอื่น (ขับซ้อนได้) : Raycast ไม่สน CanCollide เลยต้องตัดออกจากการตรวจ
			if LrapX_NoVehicleCollide then
				local vehFolder = workspace:FindFirstChild("Vehicles")
				if vehFolder then table.insert(filterDescendantsInstances, vehFolder) end
				for _, pl in ipairs(game:GetService("Players"):GetPlayers()) do
					if pl ~= localPlayer and pl.Character then table.insert(filterDescendantsInstances, pl.Character) end
				end
			end
			raycastParams.FilterDescendantsInstances = filterDescendantsInstances
			raycastParams.IgnoreWater = true
			cachedRayParams, cachedRayAt = raycastParams, tick()
			return raycastParams
		end
		-- เก็บรายการชิ้นส่วนรถไว้ครั้งเดียว ไม่ต้อง GetDescendants ทุกเฟรม (ลดภาระ/เฟรมตก)
		local vParts = {}
		for _, d in ipairs(arg2:GetDescendants()) do
			if d:IsA("BasePart") then
				vParts[#vParts + 1] = d
			end
		end
		local frameN = 0
		-- [FIX] หมุนหัวรถให้ตรงทิศทางที่ขับ: เดิมใช้แกน +Z ของ Pivot เป็นหน้ารถเสมอ ถ้าโมเดลรถยาวตามแกน X จะขับแบบข้างรถนำ
		-- LrapX_DriveYawOffset (องศา) = ตั้งเองได้ เช่น 0 / 90 / -90 / 180 ; nil = ตรวจอัตโนมัติจากความยาวรถ
		local driveYaw = LrapX_VehYawOffset(arg2)
		-- [FIX] ตัวตรวจว่าติดค้าง (ไม่คืบหน้าเข้าหาจุดหมาย) เพื่อปิดการหลบชั่วคราว
		local progDist, progTick, bypassUntil = nil, tick(), 0
		-- [FIX หลบสิ่งกีดขวางใต้ดิน] ความกว้างรถ (ไว้ยิงเรย์ซ้าย/ขวาด้วย ไม่ใช่แค่เส้นกลาง) + ตัวช่วยเบี่ยงข้างตอนติด
		local halfW = 3.5
		pcall(function()
			local _, vsz = arg2:GetBoundingBox()
			halfW = math.clamp(math.min(vsz.X, vsz.Z) / 2, 2, 6) * 0.9
		end)
		local stuckCount, sideDir, sideUntil = 0, 1, 0
		-- [FIX หลบทางที่ใกล้สุด + ยกรถข้ามสิ่งกีดขวางเตี้ย] avoidSide = ข้างที่เลือกหลบ (-1 ซ้าย / 1 ขวา) จำไว้สั้น ๆ กันสลับซ้ายขวาไปมา ; hop* = ระบบยกรถข้ามรั้วเล็ก
		-- ใช้เฉพาะตอนขับบนพื้นปกติ (ไม่ใช่เส้นทางใต้ดิน) ; ปิดได้ด้วย LrapX_AvoidHop = false ; ปรับความสูงที่ยกได้ที่ LrapX_HopHeight (ค่าเริ่มต้น 8) และระยะที่ลอยข้ามที่ LrapX_HopDist (ค่าเริ่มต้น 16)
		local avoidSide, avoidSideUntil = 0, 0
		local hopActive, hopOff, hopStartPos, hopTries = false, 0, nil, 0
		-- [FIX] hopNeed = ระยะที่ต้องลอยจากจุดเริ่มยก (ระยะถึงหน้าสิ่งกีดขวาง + LrapX_HopDist) ; เดิมนับแค่ 16 จากจุดตรวจเจอ ทำให้ลดรถลงทับรั้วพอดี
		-- detourPt = จุดอ้อมที่เลือกไว้ (ล็อกข้างเดียวจนถึงจุดนั้น ไม่สลับไปมา) ; lastDetourSide/At = ข้างที่เลี่ยงครั้งล่าสุด
		local hopNeed = 16
		local detourPt, detourUntil, lastDetourSide, lastDetourAt = nil, 0, 0, 0
		local function startHop(dist, pos)
			hopActive = true
			hopTries += 1
			hopStartPos = Vector3.new(pos.X, 0, pos.Z)
			hopNeed = (dist or 6) + (LrapX_HopDist or 16)
			detourPt = nil
			progTick = tick() -- กันระบบตรวจติดค้างทำงานซ้อนระหว่างกำลังยก
		end
		local canHop = LrapX_AvoidHop ~= false and targetY > (n7 or 227) + 8
		-- ตรวจจับ Hitbox ของกำแพงล่องหนที่ Raycast ปกติอาจมองไม่เห็น
		-- ยกเว้น workspace.Map.SandHitbox.Hitbox ตามที่ตั้งค่าไว้ก่อนหน้า
		local hiddenWallCache, hiddenWallCacheAt = {}, 0
		local function getHiddenWallHitboxes()
			if tick() - hiddenWallCacheAt < 2 then return hiddenWallCache end
			hiddenWallCache = {}
			hiddenWallCacheAt = tick()
			pcall(function()
				local map = workspace:FindFirstChild("Map")
				local sand = map and map:FindFirstChild("SandHitbox")
				local ignoredSandHitbox = sand and sand:FindFirstChild("Hitbox")
				if map then
					for _, obj in ipairs(map:GetDescendants()) do
						if obj:IsA("BasePart") and obj.Name == "Hitbox"
							and obj ~= ignoredSandHitbox
							and not (sand and obj:IsDescendantOf(sand)) then
							-- ใช้เฉพาะ Hitbox ที่โปร่งใส/ชนได้ ซึ่งมักเป็นกำแพงล่องหน
							if obj.Transparency >= 0.8 or obj.CanCollide then
								table.insert(hiddenWallCache, obj)
							end
						end
					end
				end
			end)
			return hiddenWallCache
		end
		local function segmentHitsPartBox(origin, direction, part, length)
			if not part or not part.Parent then return false end
			local ok, hit = pcall(function()
				local cf = part.CFrame
				local o = cf:PointToObjectSpace(origin)
				local d = cf:VectorToObjectSpace(direction.Unit * length)
				local half = part.Size / 2 + Vector3.new(2, 5, 2)
				local tmin, tmax = 0, 1
				for _, axis in ipairs({"X", "Y", "Z"}) do
					local oa, da, ha = o[axis], d[axis], half[axis]
					if math.abs(da) < 1e-6 then
						if math.abs(oa) > ha then return false end
					else
						local t1, t2 = (-ha - oa) / da, (ha - oa) / da
						if t1 > t2 then t1, t2 = t2, t1 end
						tmin, tmax = math.max(tmin, t1), math.min(tmax, t2)
						if tmin > tmax then return false end
					end
				end
				return true
			end)
			return ok and hit == true
		end
		-- probeHit: ตรวจสิ่งกีดขวางตามทิศ arg6 ยาว arg7 (ยิง 3 เส้น กลาง/ซ้าย/ขวา ตามความกว้างรถ)
		-- yOff = ยกเรย์ขึ้นกี่ studs (ใช้เช็กว่ายกรถข้ามพ้นไหม) ; wantDist = true คืนระยะถึงสิ่งกีดขวางที่ใกล้สุด (ไม่ชนคืน nil)
		-- เรย์ใช้ความสูงรถจริง (y + hopOff) ตอนยกรถข้ามรั้ว เรย์จะไม่ชนรั้วที่รถลอยพ้นแล้ว
		-- clearW = ครึ่งความกว้างรถ + ระยะเผื่อ : ยิงเรย์กว้างกว่าตัวรถ ช่องแคบ ๆ จะนับเป็นทางตัน รถเลยไปหาทางกว้างแทนการมุด
		local clearW = halfW + (LrapX_GapMargin or 3)
		local function probeHit(arg5, arg6, arg7, yOff, wantDist)
			if arg6.Magnitude < 0.05 then return nil end
			local dir = arg6.Unit
			local n15 = dir * arg7
			local side = Vector3.new(-dir.Z, 0, dir.X)
			local params = fn30()
			local by = y + hopOff + (yOff or 0)
			local best = nil
			for _, off in ipairs({ 0, -clearW, clearW, -clearW * 0.5, clearW * 0.5 }) do
				local o = Vector3.new(arg5.X + side.X * off, by, arg5.Z + side.Z * off)
				local r = workspace:Raycast(o, n15, params)
				if r then
					if not wantDist then return r.Distance end
					if not best or r.Distance < best then best = r.Distance end
				end
			end
			local rayOrigin = Vector3.new(arg5.X, y, arg5.Z)
			-- [FIX] หลบ SandHitbox (บ่อ 40+ Full Underground) ตอนขับใต้ดิน
			if LrapX_SandHitboxBlocks and LrapX_SandHitboxBlocks(rayOrigin, n15, vector4) then
				if not wantDist then return 0 end
				best = math.min(best or math.huge, arg7 * 0.5)
			end
			for _, wallHitbox in ipairs(getHiddenWallHitboxes()) do
				if segmentHitsPartBox(rayOrigin, n15, wallHitbox, arg7) then
					if not wantDist then return 0 end
					best = math.min(best or math.huge, arg7 * 0.5)
				end
			end
			return best
		end
		local function fn31(arg5, arg6, arg7, yOff)
			return probeHit(arg5, arg6, arg7, yOff, false) ~= nil
		end
		-- ===== [เดินทางตามถนน] คิดเส้นทางครั้งเดียวตอนเริ่มขับ (เฉพาะขับบนพื้นปกติ ไม่ใช่เส้นทางใต้ดิน) ถ้าคิดไม่ได้ก็ขับตรงเหมือนเดิม =====
		local roadWps, roadIdx, lastRoadIdx = nil, 1, 1
		if LrapX_RoadFollow ~= false and canHop then
			pcall(function()
				local startP = arg2.PrimaryPart.Position
				if Vector3.new(vector4.X - startP.X, 0, vector4.Z - startP.Z).Magnitude < (LrapX_RoadMinDist or 40) then return end
				local rp = fn30()
				local function groundOf(p)
					local r = workspace:Raycast(Vector3.new(p.X, p.Y + 5, p.Z), Vector3.new(0, -300, 0), rp)
					return r and r.Position or Vector3.new(p.X, p.Y, p.Z)
				end
				local roadSet = {}
				for _, m in ipairs(LrapX_RoadMaterials) do roadSet[m] = true end
				local costs = {}
				for _, m in ipairs(Enum.Material:GetEnumItems()) do
					if m.Name ~= "Air" then costs[m.Name] = roadSet[m.Name] and 1 or LrapX_OffRoadCost end
				end
				costs.Water = math.huge
				local path = PathfindingService:CreatePath({
					AgentRadius = math.max(clearW, 4), AgentHeight = 6, AgentCanJump = false, AgentCanClimb = false,
					WaypointSpacing = 24, Costs = costs,
				})
				path:ComputeAsync(groundOf(startP), groundOf(vector4))
				if path.Status == Enum.PathStatus.Success then
					local wps = path:GetWaypoints()
					if #wps >= 3 then
						roadWps = {}
						for i = 2, #wps - 1 do -- ข้ามจุดแรก (ตำแหน่งปัจจุบัน) และจุดสุดท้าย (ใช้พิกัดจริง vector4 แทน)
							roadWps[#roadWps + 1] = Vector3.new(wps[i].Position.X, 0, wps[i].Position.Z)
						end
					end
				end
			end)
		end
		-- [FIX] Auto Stocker ใช้ลูปขับนี้ด้วย (มีระบบหลบสิ่งกีดขวาง) โดยไม่ต้องเปิด AutoFarmActive
		while (tbl4.AutoFarmActive or LrapX_StockerDriving) and not tbl4.StopWalking and not flag3 do
			task.wait()
			if isDeadGlobal and isDeadGlobal() then
				tbl4.Running = false
				return
			end
			if not arg2 or not arg2.PrimaryPart then
				tbl4.Running = false
				return
			end
			if arg4 and not arg4() then
				break
			end
			if tick() - now4 > 60 then
				break
			end
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(arg2)
			end
			local verticalAlpha = math.clamp((tick() - verticalStartTick) / verticalDuration, 0, 1)
			local easedAlpha = verticalAlpha * verticalAlpha * (3 - 2 * verticalAlpha)
			y = startY + (targetY - startY) * easedAlpha
			local vector5 = Vector3.new(arg2.PrimaryPart.Position.X, y, arg2.PrimaryPart.Position.Z)
			-- goal = จุดทางเดินถัดไปตามถนน (ถ้ามี) ไม่งั้นพิกัดปลายทางจริง ; ถึงจุดทางเดินในระยะ 7 studs ก็ไปจุดถัดไป
			local goal = vector4
			if roadWps then
				while roadIdx <= #roadWps do
					local w = roadWps[roadIdx]
					if Vector3.new(w.X - vector5.X, 0, w.Z - vector5.Z).Magnitude <= 7 then roadIdx += 1 else break end
				end
				goal = roadWps[roadIdx] or vector4
				if roadIdx ~= lastRoadIdx then lastRoadIdx = roadIdx progDist = nil end
			end
			local vector6 = Vector3.new(goal.X - vector5.X, 0, goal.Z - vector5.Z)
			local remainFinal = Vector3.new(vector4.X - vector5.X, 0, vector4.Z - vector5.Z).Magnitude
			if goal == vector4 and vector6.Magnitude <= 4 then
				break
			end
			local unit = vector6.Unit
			local vector7 = Vector3.new(-unit.Z, 0, unit.X)
			-- [FIX] เช็กความคืบหน้า: ถ้าไม่ใกล้จุดหมายขึ้นอย่างน้อย 1.5 studs ภายใน AvoidStuckTime วินาที = ติดกำแพง/หลบวนอยู่
			local remain = vector6.Magnitude
			local nowAvoid = tick()
			if progDist == nil or progDist - remain >= 1.5 then
				progDist = remain
				progTick = nowAvoid
				stuckCount = 0
				if not hopActive then hopTries = 0 end
			elseif nowAvoid - progTick > (LrapX_AvoidStuckTime or 2) then
				stuckCount = stuckCount + 1
				if roadWps and stuckCount >= 3 and roadIdx <= #roadWps then roadIdx += 1 end -- ติดที่จุดทางเดินนานเกิน ข้ามไปจุดถัดไป
				progDist = remain
				progTick = nowAvoid
				-- [FIX] ติดครั้งแรก: เบี่ยงออกข้างที่โล่งก่อน (ไม่ขับทะลุ) ; ถ้าเบี่ยงไม่ได้/ติดซ้ำ ค่อยปิดระบบหลบชั่วคราวเหมือนเดิม
				local didSide = false
				if canHop and not hopActive and hopTries < 4 then
					-- ติดค้างกลางทาง (เช่นรั้วเตี้ยที่เรย์มองไม่เห็น) -> ยกรถข้ามไปเลย
					startHop(probeHit(vector5, unit, 20, 0, true) or 6, vector5)
					didSide = true
				end
				if not didSide and stuckCount % 2 == 1 then
					local lOk = not fn31(vector5, vector7 * -1, 14)
					local rOk = not fn31(vector5, vector7, 14)
					if lOk or rOk then
						if lOk and rOk then sideDir = -sideDir elseif lOk then sideDir = -1 else sideDir = 1 end
						sideUntil = nowAvoid + 1.5
						didSide = true
					end
				end
				if not didSide then
					bypassUntil = nowAvoid + (LrapX_AvoidBypassTime or 5)
					pcall(function() LrapX_warn("[LrapX] Drive: ติดสิ่งกีดขวาง ปิดระบบหลบชั่วคราว แล้วขับตรงไปจุดหมาย") end)
				end
			end
			-- ไม่หลบเมื่ออยู่ใกล้จุดหมาย (กำแพงล่องหนรอบจุดฟาร์ม) หรือกำลังอยู่ในช่วงเลิกหลบ ; ตรวจเฉพาะระหว่างรถกับจุดหมาย (ไม่เกินระยะที่เหลือ)
			local avoidOn = remainFinal > (LrapX_AvoidNearTarget or 30) and nowAvoid >= bypassUntil and not hopActive
			-- [FIX] ตรวจไกลขึ้นตามความเร็วรถ (เดิมคงที่ 8 studs ที่ความเร็ว 55 = เห็นสิ่งกีดขวางแค่ 0.15 วินาทีก่อนชน)
			local rayLen = math.min(LrapX_AvoidRayLen or 19.5, remain) -- ระยะตรวจคงที่ (ไม่คูณตามความเร็วรถแล้ว)
			local hopHeightWant = LrapX_HopHeight or 8
			-- ===== ขับตามจุดอ้อมที่เลือกไว้ (ล็อกข้างเดิม ไม่คำนวณใหม่ทุกเฟรม กันสลับซ้ายขวา) =====
			if detourPt then
				local toQ = Vector3.new(detourPt.X - vector5.X, 0, detourPt.Z - vector5.Z)
				if not avoidOn or hopActive or toQ.Magnitude <= 4 or nowAvoid >= detourUntil then
					detourPt = nil
				else
					unit = toQ.Unit
				end
			end
			-- ===== เจอสิ่งกีดขวางบนเส้นตรงไปจุดหมาย =====
			if avoidOn and not detourPt and fn31(vector5, unit, rayLen) then
				local hitD = probeHit(vector5, unit, rayLen, 0, true) or rayLen
				local maxL = LrapX_DetourMax or 48
				-- หาว่าต้องเบี่ยงข้าง sgn (-1 ซ้าย / 1 ขวา) กี่ studs ถึงพ้นปลายสิ่งกีดขวางจริง ๆ (เดิมลองแค่หมุนมุมแล้วเช็กเรย์สั้น ๆ ทำให้เลือกข้างผิด/วนไปมา)
				-- เงื่อนไข: เดินเบี่ยงข้างไปถึงจุด Q ได้ไม่ชน และจาก Q มองไปจุดหมายโล่ง ; คืน (ระยะเบี่ยง, จุด Q) ข้างไหนเบี่ยงน้อยกว่า = ทางหลบที่ใกล้สุด
				local function gapFor(sgn)
					local sdir = vector7 * sgn
					local room = probeHit(vector5, sdir, maxL + clearW + 2, 0, true)
					local limit = maxL
					if room then limit = math.min(maxL, room - clearW - 1) end
					local L = clearW + 1
					while L <= limit do
						local Q = Vector3.new(vector5.X + sdir.X * L, y, vector5.Z + sdir.Z * L)
						local dQ = Vector3.new(goal.X - Q.X, 0, goal.Z - Q.Z)
						if dQ.Magnitude < 0.5 or not fn31(Q, dQ, math.min(rayLen, dQ.Magnitude)) then
							return L, Vector3.new(vector5.X + sdir.X * (L + 2.5), y, vector5.Z + sdir.Z * (L + 2.5))
						end
						L += 3
					end
					return nil
				end
				local gL, QL = gapFor(-1)
				local gR, QR = gapFor(1)
				-- [FIX] เลือกทางที่ "ใกล้ + โล่ง" : ฝั่งที่มีสิ่งกีดขวางเยอะ (เรย์กวาดมุม 15-75 องศาฝั่งนั้น + ไกลต่อจากจุดอ้อม) ถูกบวกโทษเพิ่ม ไม่ได้ดูแค่ระยะเบี่ยง
				local function clutterOf(sgn, Q)
					local c = 0
					local reach = rayLen * 1.5
					for _, deg in ipairs({ 15, 35, 55, 75 }) do
						local th = math.rad(deg)
						local d = (unit * math.cos(th) + vector7 * (sgn * math.sin(th))).Unit
						local dist = probeHit(vector5, d, reach, 0, true)
						if dist then c += 1 + (1 - dist / reach) end -- เจอใกล้ = แย่กว่า
					end
					local dQ = Vector3.new(goal.X - Q.X, 0, goal.Z - Q.Z)
					if dQ.Magnitude > 0.5 then
						local dist2 = probeHit(Q, dQ, rayLen * 2, 0, true)
						if dist2 then c += 1 + (1 - dist2 / (rayLen * 2)) end
					end
					return c
				end
				local ck = LrapX_ClutterCost or 8
				local costL = gL and (gL + clutterOf(-1, QL) * ck) or nil
				local costR = gR and (gR + clutterOf(1, QR) * ck) or nil
				local pick = nil
				local recent = lastDetourSide ~= 0 and nowAvoid - lastDetourAt < 4
				if gL and gR then
					local diff = costL - costR
					if math.abs(diff) <= 6 then
						-- ใกล้เท่ากัน: ใช้ข้างเดิมที่เพิ่งหลบ ถ้าไม่มีเลือกข้างที่จุดอ้อมอยู่ใกล้จุดหมายกว่า
						if recent then
							pick = lastDetourSide
						else
							pick = ((QL - goal).Magnitude <= (QR - goal).Magnitude) and -1 or 1
						end
					else
						pick = (costL < costR) and -1 or 1
						-- ต่างกันไม่มาก และเพิ่งหลบข้างอื่นอยู่ ใช้ข้างเดิมต่อ กันสลับ
						if recent and pick ~= lastDetourSide and math.abs(diff) < 12 then pick = lastDetourSide end
					end
				elseif gL then
					pick = -1
				elseif gR then
					pick = 1
				end
				local gap = pick and ((pick == -1) and gL or gR) or nil
				-- สิ่งกีดขวางเตี้ยไหม: ยกเรย์ขึ้นเท่าความสูงที่ยกรถ ถ้าโล่ง = ยกรถข้ามได้
				local canHopOver = canHop and hopTries < 4 and not fn31(vector5, unit, rayLen, hopHeightWant)
				if canHopOver and (not pick or gap > (LrapX_HopIfDetourOver or 14)) then
					-- ทางตัน (หลบข้างไม่ได้) หรือต้องอ้อมไกล + ข้ามได้ -> ยกรถข้ามเลย
					startHop(hitD, vector5)
				elseif pick then
					local Q = (pick == -1) and QL or QR
					detourPt = Q
					detourUntil = nowAvoid + 3
					lastDetourSide, lastDetourAt = pick, nowAvoid
					unit = Vector3.new(Q.X - vector5.X, 0, Q.Z - vector5.Z).Unit
				end
				-- ถ้าตันและยกข้ามไม่ได้ (กำแพงสูง) : ปล่อยให้ระบบตรวจติดค้างด้านบนจัดการต่อ
			end
			if nowAvoid < sideUntil and not hopActive then
				unit = (unit * 0.35 + vector7 * sideDir).Unit
			end
			local now6 = tick()
			local n15 = math.min(vehicleSpeed * math.clamp(now6 - now5, 0, 0.1), vector6.Magnitude)
			-- [ยกรถข้ามสิ่งกีดขวางเตี้ย] ยกขึ้นด้วยความเร็ว 16 studs/วิ (เท่าระบบยกเดิม กัน Anti teleport) รอยกพ้นก่อนค่อยเดินหน้า ลอยข้ามระยะ LrapX_HopDist แล้วค่อยลดกลับ
			do
				local dtHop = math.clamp(now6 - now5, 0, 0.1)
				if hopActive then
					local want = LrapX_HopHeight or 8
					hopOff = math.min(hopOff + 16 * dtHop, want)
					local traveled = hopStartPos and (Vector3.new(vector5.X, 0, vector5.Z) - hopStartPos).Magnitude or 0
					if hopOff < want - 0.5 then
						-- ยกไปด้วยเดินหน้าไปด้วย แต่คุมความเร็วให้ยกพ้นพอดีตอนถึงหน้าสิ่งกีดขวาง (ไม่ชนก่อนยกพ้น)
						local lead = (hopNeed - (LrapX_HopDist or 16)) - traveled - 3
						local riseT = math.max((want - hopOff) / 16, 0.05)
						local allow = lead > 0 and (lead / riseT) * dtHop or 0
						n15 = math.min(n15, allow)
					end
					if traveled >= hopNeed then
						hopActive = false
						progDist, progTick = remain, nowAvoid
					end
				elseif hopOff > 0 then
					hopOff = math.max(hopOff - 16 * dtHop, 0)
				end
			end
			-- [FIX] เช็กอีกรอบว่าทิศที่เลือกหลังเลี้ยวไม่ชนจริง ถ้ายังชนอยู่ให้หยุดรอก่อน (ระบบตรวจติดค้างจะเบี่ยง/หลบต่อเอง)
			if avoidOn and nowAvoid >= sideUntil and fn31(vector5, unit, n15 + 2) then n15 = 0 detourPt = nil end
			local vector8 = Vector3.new(vector5.X + unit.X * n15, y + hopOff, vector5.Z + unit.Z * n15)
			local cframe = CFrame.Angles
			arg2:PivotTo(LrapX_VehFaceCF(arg2, vector8, unit))
			-- ย้ายแท่นให้ตรงกับฐานรถ (ทุก 2 เฟรม เพราะแท่นกว้าง 28 studs) แล้วล้างแรงเด้ง/แรงหมุนที่สะสมในล้อ
			frameN += 1
			if frameN % 2 == 0 then
				tbl13:UpdateHiddenPlatform(arg2)
			end
			for i = 1, #vParts do
				local part = vParts[i]
				if part.Parent then
					part.AssemblyLinearVelocity = Vector3.zero
					part.AssemblyAngularVelocity = Vector3.zero
				end
			end
			now5 = now6
		end
		tbl4.Running = false
		fn4()
	end
	-- [บ่อ Level 10 + โหมด Normal] ซื้อของเสร็จที่ร้าน (เหยื่อ/เบ็ด/เมล็ด/ดิน/กระถาง): ขับใต้ดินไปจุด LrapX_L10LiftPoint แล้วยกรถขึ้นตรงนั้นทันที ไม่รอตอนเริ่มเดินทางไปบ่อ
	tbl13.L10LiftAfterShop = function(arg)
		if LrapX_SellBaitUnder == false or not LrapX_L10LiftPoint then return false end
		if not tbl4.AutoFarmActive or flag3 then return false end
		if tbl4.ZoneSelect ~= "Level 10 +" or tbl4.FarmMode ~= "Normal" then return false end
		local v = tbl13:GetOwnedVehicle()
		if not (v and v.PrimaryPart) then return false end
		local lp = LrapX_L10LiftPoint
		local pos = v.PrimaryPart.Position
		if pos.Y >= lp.Y - 6 then return false end -- ขึ้นมาอยู่แล้ว
		tbl13:CreateHiddenPlatform(v)
		if humanoid and not humanoid.Sit then
			tbl13:EnterVehicle(v)
			task.wait(0.1)
		end
		if Vector3.new(pos.X - lp.X, 0, pos.Z - lp.Z).Magnitude > 6 then
			tbl13:Drive(v, Vector3.new(lp.X, pos.Y, lp.Z), function() return tbl4.AutoFarmActive and not flag3 end)
		end
		v = tbl13:GetOwnedVehicle() or v
		if tbl4.AutoFarmActive and not flag3 and v and v.PrimaryPart then
			tbl13:SmoothVerticalMove(lp.Y, math.max((lp.Y - v.PrimaryPart.Position.Y) / 16, 0.8))
			return true
		end
		return false
	end
	tbl13.WalkTo = function(arg, arg2, arg3)
		if flag3 then
			return
		end
		tbl4.StopWalking = false
		tbl4.Running = true
		local v8 = PathfindingService:CreatePath({
			AgentCanJump = true,
			AgentJumpHeight = 2.5,
			AgentHeight = 8,
			AgentRadius = 2.5,
			AgentMaxSlope = 90,
			Costs = { BlockedNode = 50, DoorArea = 1 },
		})
		if not pcall(function()
			v8:ComputeAsync(humanoidRootPart.Position, arg2)
		end) or v8.Status ~= Enum.PathStatus.Success then
			-- [FIX] ระหว่างไปงานจัดเรียงกล่อง หาเส้นทางไม่ได้ (เช่นอยู่ใต้ดิน/บนจุดฟาร์ม) -> เดินเส้นตรงไปที่จุดหมายเลย ไม่ยอมยืนค้าง
			if LrapX_NormalHeightTravel and humanoidRootPart and humanoid then
				local startPos = humanoidRootPart.Position
				local dist = (arg2 - startPos).Magnitude
				if dist > 1 then
					local speed = math.max(tbl4.WalkSpeed or 20, 20)
					local dir = (arg2 - startPos).Unit
					local t0 = tick()
					while true do
						task.wait()
						if flag3 or not tbl4.AutoFarmActive or tbl4.StopWalking then break end
						if humanoid.Health <= 0 then break end
						if arg3 and not arg3() then break end
						local d = math.min((tick() - t0) * speed, dist)
						if humanoid.Sit then humanoid.Sit = false end
						humanoidRootPart:PivotTo(CFrame.new(startPos + dir * d))
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						pcall(function() Net.send("set_sprinting_1", true) end)
						if d >= dist then break end
					end
				end
			end
			tbl4.Running = false
			return
		end
		local waypoints = v8:GetWaypoints()
		local walkSpeed = tbl4.WalkSpeed or 20
		for _, waypoint in pairs(waypoints) do
			if flag3 or not tbl4.AutoFarmActive or tbl4.StopWalking then
				tbl4.Running = false
				return
			end
			if arg3 and not arg3() then
				tbl4.Running = false
				return
			end
			local n15 = waypoint.Position + Vector3.new(0, waypoint.Action == Enum.PathWaypointAction.Jump and 10 or 4, 0)
			local position = humanoidRootPart.Position
			local unit = (n15 - position).Unit
			local magnitude = (n15 - position).Magnitude
			local now4 = tick()
			local n16 = 0
			while true do
				if n16 < magnitude and tbl4.AutoFarmActive and not tbl4.StopWalking and not flag3 then
					task.wait()
					if not (humanoid.Health <= 0) then
						if not (arg3 and not arg3()) then
							n16 = math.min((tick() - now4) * walkSpeed, magnitude)
							local n17 = position + unit * n16
							if humanoid.Sit then
								humanoid.Sit = false
							end
							humanoidRootPart:PivotTo(CFrame.new(n17))
							pcall(function()
								Net.send("set_sprinting_1", true)
							end)
							continue
						end
					end
				end
				break
			end
		end
		tbl4.Running = false
		fn4()
	end
	tbl13.WalkToSurface = function(arg, arg2, arg3)
		local flag8 = arg3 ~= false
		tbl4.StopWalking = false
		tbl4.Running = true
		local character2 = localPlayer.Character or localPlayer.CharacterAdded:Wait()
		local humanoidRootPart2 = character2:WaitForChild("HumanoidRootPart")
		local humanoid2 = character2:WaitForChild("Humanoid")
		local v8 = PathfindingService:CreatePath({
			AgentCanJump = true,
			AgentJumpHeight = 2.5,
			AgentHeight = 8,
			AgentRadius = 2.5,
			AgentMaxSlope = 90,
			Costs = { BlockedNode = 50, DoorArea = 1 },
		})
		if not pcall(function()
			v8:ComputeAsync(humanoidRootPart2.Position, arg2)
		end) then
			tbl4.Running = false
			return
		end
		if v8.Status == Enum.PathStatus.Success then
			local waypoints = v8:GetWaypoints()
			for _, waypoint in pairs(waypoints) do
				local n15 = waypoint.Position + Vector3.new(0, waypoint.Action == Enum.PathWaypointAction.Jump and 10 or 4, 0)
				local position = humanoidRootPart2.Position
				local unit = (n15 - position).Unit
				local magnitude = (n15 - position).Magnitude
				local walkSpeed = tbl4.WalkSpeed or 20
				local now4 = tick()
				local n16 = 0
				while true do
					if n16 < magnitude and not tbl4.StopWalking and flag8 then
						task.wait()
						tbl4.Running = true
						if tbl4.StopWalking or not flag8 or humanoid2.Health <= 0 then
							tbl4.Running = false
							break
						else
							n16 = math.min((tick() - now4) * walkSpeed, magnitude)
							local n17 = position + unit * n16
							if humanoid2.Sit then
								humanoid2.Sit = false
							end
							humanoidRootPart2:PivotTo(CFrame.new(n17))
							pcall(function()
								Net.send("set_sprinting_1", true)
							end)
							continue
						end
					end
					break
				end
				tbl4.Running = false
				if flag8 then
					continue
				end
				break
			end
		end
		tbl4.Running = false
	end
	tbl13.SmartMoveTo = function(arg, arg2, arg3)
		if not tbl4.AutoFarmActive or flag3 then
			return
		end
		-- กู้ระดับรถก่อนเริ่มเดินทางออกจากบ่อ 40+: หลังจบการตกปลา
		-- ระบบเดิมอาจลดรถไว้ที่ระดับเดินทาง Y=227.038 ซึ่งเป็นระดับเดินทางใต้ดิน
		-- ยกรถขึ้นที่ตำแหน่ง X/Z ปัจจุบันก่อน แล้วจึงเริ่มเส้นทางระดับต่ำตามระบบเดิม
		local recoveryZone = tbl9 and tbl9[tbl4.ZoneSelect]
		local recoveryVehicle = tbl13:GetOwnedVehicle()
		-- [บ่อ 1+ Sky] ห้าม TP/เลื่อนรถขึ้นก่อนถึงพิกัด (ให้ดึงรถไปพิกัดแล้วค่อยเลื่อนขึ้น ~50 studs แทน)
		if not (LrapX_Z1SkyNoPreLift and LrapX_IsZ1Sky())
			and LrapX_Style(tbl4.ZoneSelect) ~= "under" and recoveryZone and recoveryZone.Pos
			and recoveryVehicle and recoveryVehicle.PrimaryPart then
			local currentPos = recoveryVehicle.PrimaryPart.Position
			local near40Farm = (Vector3.new(currentPos.X, 0, currentPos.Z) - Vector3.new(recoveryZone.Pos.X, 0, recoveryZone.Pos.Z)).Magnitude < 220
			if near40Farm and currentPos.Y < recoveryZone.Pos.Y - 4 then
				tbl13:CreateHiddenPlatform(recoveryVehicle)
				if humanoid and not humanoid.Sit then
					tbl13:EnterVehicle(recoveryVehicle)
					task.wait(0.12)
				end
				local currentPivot = recoveryVehicle:GetPivot()
				recoveryVehicle:PivotTo(CFrame.new(currentPos.X, recoveryZone.Pos.Y - 5, currentPos.Z) * (currentPivot - currentPivot.Position))
				for _, part in ipairs(recoveryVehicle:GetDescendants()) do
					if part:IsA("BasePart") then
						part.AssemblyLinearVelocity = Vector3.zero
						part.AssemblyAngularVelocity = Vector3.zero
					end
				end
				tbl13:UpdateHiddenPlatform(recoveryVehicle)
				task.wait(0.18)
			end
		end
		-- เก็บพิกัดปลายทางจริงไว้ก่อน แล้วเดินทางที่ระดับใต้ดิน
		-- เมื่อถึงจุดฟาร์มหรือจุดขายปลา ค่อยยกรถ/แท่นขึ้นไปยังระดับใช้งาน
		local requestedTarget = arg2
		local sellPoint = Vector3.new(-252.056, 249.839, 381.075)
		local targetXZ = Vector3.new(arg2.X, 0, arg2.Z)
		local sellXZ = Vector3.new(sellPoint.X, 0, sellPoint.Z)
		local isSellDestination = (targetXZ - sellXZ).Magnitude <= 12
		-- [Ground Activity] ปลายทางที่อยู่เหนือระดับใต้ดิน = จุดทำกิจกรรม (ขาย/ซื้อ/ฝาก/เช่า/ตกปลา)
		-- เดินทางลงใต้ดินได้ แต่ต้องยกรถกลับขึ้นมาบนพื้นก่อนส่งรีโมต ไม่ใช่เฉพาะจุดขายปลา
		local liftAtDestination = arg2.Y > 245
		local activeFarmZone = tbl9 and tbl9[tbl4.ZoneSelect]
		-- [FIX] จุดฟาร์มโหมด Full Underground (บ่อ 40 / 70+) มี Y ต่ำกว่า 245 เลยถูกข้ามระบบ "เดินทางที่ระดับใต้ดินแล้วค่อยยกขึ้น" ไปตลอด (รถไต่ระดับไปหาจุดฟาร์มระหว่างทาง)
		-- ตอนนี้ถ้าปลายทางคือจุดฟาร์มของบ่อที่เลือก: ขับที่ความสูงเดินทางใต้ดินปกติ (Y 227.038) ตลอดทาง พอถึงจุดฟาร์มแล้วค่อยเลื่อนขึ้นไปความสูงจุดฟาร์ม
		local farmUnderTravel = false
		if activeFarmZone and activeFarmZone.Pos then
			local farmXZ = Vector3.new(activeFarmZone.Pos.X, 0, activeFarmZone.Pos.Z)
			if (targetXZ - farmXZ).Magnitude < 12 then
				if arg2.Y > 245 then
					liftAtDestination = true
				elseif LrapX_Style(tbl4.ZoneSelect) == "under" and arg2.Y > n7 + 3 then
					farmUnderTravel = true
					liftAtDestination = true
				end
			end
		end
		-- [FIX] ระหว่างไปทำงานจัดเรียงกล่องเพราะเงินไม่พอ (ซ่อมรถ/ซื้อเบ็ด/เหยื่อ ฯลฯ): เดินทางที่ความสูงปกติ ไม่ลงใต้ดิน และไม่ต้องยกรถขึ้นที่ปลายทาง
		-- [FIX] บ่อ 1+ / 10+ โหมด Normal (ยืนที่พื้นดินจริง = สไตล์ "ground"): ขับไปจุดฟาร์มที่ความสูงปกติ ไม่ลงใต้ดินแล้วค่อยยกขึ้น
		local groundFarmTravel = false
		if LrapX_GroundFarmNormal == true and activeFarmZone and activeFarmZone.Pos and LrapX_Style(tbl4.ZoneSelect) == "ground" then
			local gFarmXZ = Vector3.new(activeFarmZone.Pos.X, 0, activeFarmZone.Pos.Z)
			if (targetXZ - gFarmXZ).Magnitude < 12 then groundFarmTravel = true end
		end
		-- [FIX] ไปจุดขายปลา/ร้านเหยื่อ ต้องเดินทางใต้ดินเสมอ แม้อยู่โหมด Normal / กำลังตั้งโหมดเดินทางความสูงปกติ
		local baitXZ = Vector3.new(-135.802, 0, 153.361)
		local isBaitDestination = (targetXZ - baitXZ).Magnitude <= 12
		local forceUnder = LrapX_SellBaitUnder ~= false and (isSellDestination or isBaitDestination)
		local normalHeight = (LrapX_NormalHeightTravel or groundFarmTravel) and not forceUnder
		if normalHeight then
			liftAtDestination = false
			farmUnderTravel = false
		end
		-- จุดขายปลาก็ใช้เส้นทางใต้ดินเหมือนจุดหมายอื่น ห้ามขับบนดินตลอดทาง
		if (arg2.Y > 245 or farmUnderTravel) and not normalHeight then
			arg2 = fn27(arg2)
		end
		-- [เดินทาง normal] ขับที่ความสูง +LrapX_NormalRaise (ค่าเริ่มต้น 0 = ความสูงปกติ) เหนือสิ่งกีดขวางเตี้ย แล้วค่อยลดลงระดับปลายทางตอนถึง
		local normalRaise = (normalHeight and (LrapX_NormalRaise or 0) > 0) and (LrapX_NormalRaise or 0) or 0
		local driveTarget = arg2
		if normalRaise > 0 then
			driveTarget = Vector3.new(arg2.X, arg2.Y + normalRaise, arg2.Z)
		end
		local n15 = 70
		local now4 = tick()
		local function fn30()
			return tbl4.AutoFarmActive and not flag3 and tick() - now4 < n15
		end
		character = localPlayer.Character
		humanoid = character and character:FindFirstChildOfClass("Humanoid")
		humanoidRootPart = character and character:FindFirstChild("HumanoidRootPart")
		-- [FIX] ไปหาเงินที่งานจัดเรียงกล่อง (ซ่อมรถ/ซื้อเบ็ด/เหยื่อ ฯลฯ) ตอนรถพัง: ไม่พยายามเสก/ขับรถที่พัง ให้เดินเท้าที่ความสูงปกติแทน
		local walkOnly = false
		if LrapX_NormalHeightTravel then
			pcall(function()
				local hp, _, _, _, destroyed = tbl13:GetVehicleHealth(nil)
				walkOnly = (destroyed == true) or (hp ~= nil and hp <= 0)
			end)
		end
		local v8 = (not walkOnly) and tbl13:EnsureVehicle() or nil
		if v8 then
			tbl13:CreateHiddenPlatform(v8)
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(v8)
				task.wait(0.08)
			end
			-- [FIX] ออกจากจุดฟาร์ม/จุดที่รถลอยอยู่สูงกว่าระดับเดินทาง (ไปขายปลา ซื้อเหยื่อ เก็บผัก ฯลฯ): เลื่อนแท่น+รถลงมาที่ระดับเดินทางใต้ดินปกติ (Y 227.038) ก่อน แล้วค่อยเริ่มขับ
			-- (เดิมขับไปพร้อมค่อย ๆ ลดระดับระหว่างทาง)
			if fn30() and arg2.Y <= (n7 or 227) + 1 and v8.PrimaryPart and v8.PrimaryPart.Position.Y > arg2.Y + 3 then
				pcall(function()
					tbl13:SmoothVerticalMove(arg2.Y, LrapX_LeaveLowerTime or 0.3)
				end)
				v8 = tbl13:GetOwnedVehicle() or v8
			end
			-- [บ่อ Level 10 + โหมด Normal] ออกจากร้านเหยื่อ (รถอยู่ใต้ดิน): ขับใต้ดินไปจุดยกขึ้น LrapX_L10LiftPoint แล้วยกรถขึ้นตรงนั้น (ไม่ยกขึ้นที่ร้านเหยื่อ)
			local didPointLift = false
			if fn30() and LrapX_SellBaitUnder ~= false and LrapX_L10LiftPoint and groundFarmTravel and normalHeight
				and tbl4.ZoneSelect == "Level 10 +" and tbl4.FarmMode == "Normal"
				and v8.PrimaryPart and v8.PrimaryPart.Position.Y < LrapX_L10LiftPoint.Y - 6 then
				local lp = LrapX_L10LiftPoint
				local underY = v8.PrimaryPart.Position.Y
				if Vector3.new(v8.PrimaryPart.Position.X - lp.X, 0, v8.PrimaryPart.Position.Z - lp.Z).Magnitude > 6 then
					tbl13:Drive(v8, Vector3.new(lp.X, underY, lp.Z), function() return fn30() end)
				end
				v8 = tbl13:GetOwnedVehicle() or v8
				if fn30() and v8 and v8.PrimaryPart then
					pcall(function()
						tbl13:SmoothVerticalMove(lp.Y, math.max((lp.Y - v8.PrimaryPart.Position.Y) / 16, 0.8))
					end)
					v8 = tbl13:GetOwnedVehicle() or v8
					didPointLift = true
				end
			end
			-- [FIX] ออกจากจุดซื้อเหยื่อ/จุดขาย (รถอยู่ใต้ดิน) แล้วจะไปปลายทางที่ขับบนดินปกติ (โหมดอื่น): ยกรถขึ้นมาที่เดิมก่อน ไม่ไต่ขึ้นระหว่างขับทะลุสิ่งของ
			if fn30() and not didPointLift and LrapX_SellBaitUnder ~= false and normalHeight and v8.PrimaryPart and v8.PrimaryPart.Position.Y < driveTarget.Y - 6 then
				pcall(function()
					tbl13:SmoothVerticalMove(driveTarget.Y, math.max((driveTarget.Y - v8.PrimaryPart.Position.Y) / 16, 0.8))
				end)
				v8 = tbl13:GetOwnedVehicle() or v8
			end
			if fn30() then
				tbl13:Drive(v8, driveTarget, function()
					return fn30() and (arg3 and arg3() or true)
				end)
				-- หากยังห่างจากเป้าหมาย ให้ลองเดินทางต่ออีกครั้งแบบจำกัดจำนวน
				-- ใช้กับจุดฟาร์ม จุดขาย จุดฝากเงิน และร้านค้า เพื่อไม่ให้หยุดค้างกลางทาง
				for retry = 1, 2 do
					if not tbl4.AutoFarmActive or flag3 or not v8 or not v8.PrimaryPart then break end
					local checkPos = v8.PrimaryPart.Position
					local remaining = (Vector3.new(checkPos.X, 0, checkPos.Z) - Vector3.new(arg2.X, 0, arg2.Z)).Magnitude
					if remaining <= 8 then break end
					pcall(function() LrapX_warn(("[LrapX] Drive: ยังห่างเป้าหมาย %d studs ลองขับซ้ำครั้งที่ %d"):format(math.floor(remaining), retry)) end)
					task.wait(0.15)
					tbl13:Drive(v8, driveTarget, function()
						return tbl4.AutoFarmActive and not flag3 and (not arg3 or arg3())
					end)
				end
				-- ถึงปลายทางแล้ว ลดรถจากความสูงเดินทางกลับระดับปลายทางจริง (16 studs/วิ เท่าระบบยกเดิม)
				if normalRaise > 0 and tbl4.AutoFarmActive and not flag3 then
					pcall(function()
						local arrived = tbl13:GetOwnedVehicle()
						if arrived and arrived.PrimaryPart then
							tbl13:SmoothVerticalMove(arg2.Y, math.max(normalRaise / 16, 0.8))
						end
					end)
				end
				if liftAtDestination and tbl4.AutoFarmActive and flag3 then
					local pausedAt = tick()
					while flag3 and tbl4.AutoFarmActive and tick() - pausedAt < 8 do
						task.wait(0.2)
					end
				end
				-- ยกรถขึ้นที่ปลายทางทุกครั้ง ไม่ใช่เฉพาะจุดฟาร์ม
				-- แก้บัคไปขายปลา/ซื้อเหยื่อแล้วรถกับผู้เล่นค้างอยู่ใต้ดิน
				if liftAtDestination and tbl4.AutoFarmActive and not flag3 then
					-- ===== [บ่อ 1+ โหมด Sky] มาถึงใต้ดินแล้ว: ดึงรถไปพิกัด -> เลื่อนขึ้น ~50 studs -> ตกปลา =====
					-- ข้ามระบบยกเดิมทั้งหมด (รอ 1 วิ / ยก Y-5 / ลอง 3 รอบ / PivotTo สำรอง) เพราะต้องการ "ดึง" ไม่ใช่ TP
					if LrapX_IsZ1Sky() and activeFarmZone and activeFarmZone.Pos
						and (Vector3.new(requestedTarget.X, 0, requestedTarget.Z) - Vector3.new(LrapX_Z1SkyPoint.X, 0, LrapX_Z1SkyPoint.Z)).Magnitude < 12 then
						local stage = LrapX_Z1SkyPoint
						local z1veh = tbl13:GetOwnedVehicle()
						if z1veh and z1veh.PrimaryPart then
							-- 1) ดึงรถ (ลากทีละเฟรม ทั้ง X/Y/Z) ไปที่พิกัด (200.04, 242.08, -828.53)
							tbl13:SmoothPullVehicleTo(z1veh, stage, LrapX_Z1SkyPullTime, fn30)
							z1veh = tbl13:GetOwnedVehicle() or z1veh
							-- 2) เลื่อนรถขึ้น ~50 studs แบบลาก (SmoothVerticalMove) ไม่ใช่ PivotTo/TP
							if z1veh and z1veh.PrimaryPart then
								local topY = LrapX_Z1SkyTopY()
								tbl13:SmoothVerticalMove(topY, math.max((topY - z1veh.PrimaryPart.Position.Y) / 16, 0.8))
							end
							z1veh = tbl13:GetOwnedVehicle() or z1veh
							-- 3) ตั้งรถให้ตรง + ล้างความเร็ว + กลับเข้าที่นั่ง (หมุนอย่างเดียว ไม่ย้ายตำแหน่ง)
							if z1veh and z1veh.PrimaryPart then
								pcall(function()
									local pv = z1veh:GetPivot()
									local _, yaw = pv:ToEulerAnglesYXZ()
									z1veh:PivotTo(CFrame.new(pv.Position) * CFrame.Angles(0, yaw, 0))
									for _, part in ipairs(z1veh:GetDescendants()) do
										if part:IsA("BasePart") then
											part.AssemblyLinearVelocity = Vector3.zero
											part.AssemblyAngularVelocity = Vector3.zero
										end
									end
									tbl13:UpdateHiddenPlatform(z1veh)
									if LrapX_VehForget then pcall(LrapX_VehForget) end
									if humanoid and not humanoid.Sit then tbl13:EnterVehicle(z1veh) end
								end)
							end
						end
						return
					end
					-- บ่อ 40+: รอ 1 วินาทีก่อนยกรถ/แท่นจากเส้นทางใต้ดินขึ้นจุดตกปลา
					if LrapX_Style(tbl4.ZoneSelect) == "sky" and activeFarmZone and activeFarmZone.Pos
						and (Vector3.new(requestedTarget.X, 0, requestedTarget.Z) - Vector3.new(activeFarmZone.Pos.X, 0, activeFarmZone.Pos.Z)).Magnitude < 12 then
						task.wait(LrapX_SkyLiftWait or 1)
					else
						task.wait(0.18)
					end
					local arrivedVehicle = tbl13:GetOwnedVehicle()
					-- บ่อ 40+: ลดเฉพาะระดับที่ยกรถ/แท่นขึ้นจากทางใต้ดิน 5 studs
					-- ไม่แก้ tbl9["Level 40 +"].Pos ซึ่งเป็นพิกัดจุดตกปลาจริง
					local liftTargetY = requestedTarget.Y
					if LrapX_Style(tbl4.ZoneSelect) == "sky" and activeFarmZone and activeFarmZone.Pos
						and (Vector3.new(requestedTarget.X, 0, requestedTarget.Z) - Vector3.new(activeFarmZone.Pos.X, 0, activeFarmZone.Pos.Z)).Magnitude < 12 then
						liftTargetY = requestedTarget.Y - 5
					end
					-- [FIX7] จุดขายปลา: ลดความสูงที่ยกรถขึ้นลง LrapX_SellLower studs กันรถโผล่ขึ้นบนดินตอนขาย (ตั้ง 0 = ความสูงเดิม)
				if isSellDestination then
					liftTargetY = requestedTarget.Y - (LrapX_SellLower or 0)
				end
				-- [Ground Activity] จุดฟาร์มโหมด Full Underground (Y ~241-243) / จุดขายที่ลดระดับไว้
				-- ให้ยกขึ้นมาบนพื้นปกติก่อนตกปลา/ทำรายการ (เฉพาะตอนถึงปลายทาง ไม่แตะการเดินทางใต้ดิน)
				if LrapX_GroundActivity and liftTargetY < (LrapX_GroundActivityY or 251.81) then
					liftTargetY = LrapX_GroundActivityY or 251.81
				end
					-- หากระบบเทเลพอร์ต/ฟิสิกส์ขัดจังหวะตอนยกขึ้น ให้รอ 1 วินาทีแล้วลองใหม่
					-- ตรวจระดับ Y จริงหลังยก และลองซ้ำได้สูงสุด 3 ครั้งเพื่อไม่ให้ค้างวนไม่จบ
					for liftAttempt = 1, 3 do
						if not tbl4.AutoFarmActive or flag3 then break end
						arrivedVehicle = tbl13:GetOwnedVehicle()
						if arrivedVehicle and arrivedVehicle.PrimaryPart then
							tbl13:SmoothVerticalMove(liftTargetY, 0.8)
							task.wait(0.12)
							arrivedVehicle = tbl13:GetOwnedVehicle()
							if arrivedVehicle and arrivedVehicle.PrimaryPart then
								tbl13:UpdateHiddenPlatform(arrivedVehicle)
								if math.abs(arrivedVehicle.PrimaryPart.Position.Y - liftTargetY) <= 4 then break end
							end
						elseif humanoidRootPart then
							tbl13:SmoothVerticalMove(liftTargetY, 0.8)
							task.wait(0.12)
							if math.abs(humanoidRootPart.Position.Y - liftTargetY) <= 4 then break end
						end
						if liftAttempt < 3 then task.wait(1) end
					end
					-- สำรอง: ยกครบแล้วรถยังต่ำกว่าระดับ ให้ย้ายรถขึ้นตรง ๆ ที่ X/Z เดิม
					pcall(function()
						local v = tbl13:GetOwnedVehicle()
						if tbl4.AutoFarmActive and not flag3 and v and v.PrimaryPart and v.PrimaryPart.Position.Y < liftTargetY - 4 then
							tbl13:CreateHiddenPlatform(v)
							local pv = v:GetPivot()
							v:PivotTo(CFrame.new(pv.Position.X, liftTargetY, pv.Position.Z) * (pv - pv.Position))
							for _, part in ipairs(v:GetDescendants()) do
								if part:IsA("BasePart") then
									part.AssemblyLinearVelocity = Vector3.zero
									part.AssemblyAngularVelocity = Vector3.zero
								end
							end
							tbl13:UpdateHiddenPlatform(v)
							if humanoid and not humanoid.Sit then tbl13:EnterVehicle(v) end
						end
					end)
					-- โหมด Sky: ปรับรถให้อยู่ท่าสมดุล (ตั้งตรง ไม่เอียง/คว่ำ) คงทิศหันเดิม แล้วหยุดความเร็วทั้งหมด
					if tbl4.AutoFarmActive and not flag3 and LrapX_Style(tbl4.ZoneSelect) == "sky" and activeFarmZone and activeFarmZone.Pos
						and (Vector3.new(requestedTarget.X, 0, requestedTarget.Z) - Vector3.new(activeFarmZone.Pos.X, 0, activeFarmZone.Pos.Z)).Magnitude < 12 then
						pcall(function()
							local v = tbl13:GetOwnedVehicle()
							if v and v.PrimaryPart then
								local pv = v:GetPivot()
								local _, yaw = pv:ToEulerAnglesYXZ()
								v:PivotTo(CFrame.new(pv.Position) * CFrame.Angles(0, yaw, 0))
								for _, part in ipairs(v:GetDescendants()) do
									if part:IsA("BasePart") then
										part.AssemblyLinearVelocity = Vector3.zero
										part.AssemblyAngularVelocity = Vector3.zero
									end
								end
								tbl13:UpdateHiddenPlatform(v)
								if humanoid and not humanoid.Sit then tbl13:EnterVehicle(v) end
							end
						end)
					end
				end
				return
			end
		elseif fn30() then
			tbl13:WalkTo(arg2, function()
				return fn30() and (arg3 and arg3() or true)
			end)
		end
	end
end
do
	local originalSmartMoveTo = tbl13.SmartMoveTo
	tbl13.SmartMoveTo = function(...)
		LrapX_SmartMoving = true
		-- [FIX7] ออกเดินทางแล้ว: ธง "เคยวาปขึ้นหลังคาแล้ว" ของรอบก่อนใช้ไม่ได้อีก ต้องลงรถ/วาปขึ้นหลังคาใหม่เมื่อกลับถึงจุดฟาร์ม
		LrapX_RoofStale = true
		local ok, err = pcall(originalSmartMoveTo, ...)
		LrapX_RoofStale = true
		LrapX_SmartMoving = false
		if not ok then error(err, 0) end
	end
end
-- ===== ตรึงรถเมื่อหยุดอยู่บนที่สูง (บ่อ 40+ Sky / จุดขายปลา ฯลฯ) ไม่ให้ล้อเด้งขึ้นลง =====
-- การล้างความเร็วทุกเฟรมยังไม่พอ เพราะฟิสิกส์ช่วงล่างทำงานก่อนแล้วค่อยถึงสคริปต์ จึงยังสั่นอยู่
-- รอบนี้: เมื่อรถนิ่ง 0.3 วิ จะวางแท่นใต้รถหนึ่งครั้ง แล้ว Anchored ชิ้นส่วนรถทั้งคันไว้ (ฟิสิกส์หยุดจริง ไม่เด้ง)
-- ระบบเดิมใช้ PivotTo ย้ายรถอยู่แล้ว ซึ่งใช้ได้กับรถที่ Anchored ; พอรถถูกย้าย/ขับ/ลงรถ/ปิดฟาร์ม จะปลดล็อกให้เอง
-- ปิดได้ด้วย LrapX_HoldVehicle = false
LrapX_HoldVehicle = true
LrapX_MoveLock = 0
do
	local held, heldVeh, stableSince = nil, nil, 0
	local anchored, anchoredVeh = {}, nil
	local function release()
		for part, was in pairs(anchored) do
			pcall(function()
				if part and part.Parent then part.Anchored = was end
			end)
		end
		anchored = {}
		anchoredVeh = nil
	end
	local function lock(veh)
		if anchoredVeh == veh then return end
		release()
		for _, d in ipairs(veh:GetDescendants()) do
			if d:IsA("BasePart") then
				anchored[d] = d.Anchored
				d.AssemblyLinearVelocity = Vector3.zero
				d.AssemblyAngularVelocity = Vector3.zero
				d.Anchored = true
			end
		end
		anchoredVeh = veh
	end
	LrapX_VehLock = lock
	LrapX_VehRelease = function()
		release()
		if LrapX_FishCarPauseNow then pcall(LrapX_FishCarPauseNow, 3) end
	end
	-- [FIX หันหน้ารถ] ให้ระบบอื่นสั่งลืมท่ารถที่จำไว้ (held) หลังหมุนรถ ไม่งั้น PivotTo(held) จะหมุนรถกลับเป็นท่าเดิม (หันข้าง)
	LrapX_VehForget = function() held = nil end
	-- [FIX รถตกใต้แมพ บ่อ40+] ส่งต่อการตรึงรถ (พร้อมค่า Anchored เดิม) ให้ระบบตรึงตอนยืนตกปลาแบบไม่มีช่วงที่รถหลุดล็อก
	LrapX_VehHandoff = function()
		local map, veh = anchored, anchoredVeh
		anchored = {}
		anchoredVeh = nil
		return map, veh
	end
	RunService.Heartbeat:Connect(function()
		local ok = pcall(function()
			local moveLocked = tick() < (LrapX_MoveLock or 0) or tick() < (LrapX_RoofHoldUntil or 0) -- [FIX รถตกใต้แมพ บ่อ40+] ช่วงลงรถ->ขึ้นหลังคา ห้ามปลดล็อกรถ
			if not LrapX_HoldVehicle or not tbl4.AutoFarmActive or flag3 or LrapX_SmartMoving or tbl4.Running
				or not (humanoid and humanoid.Sit) then
				held = nil
				if not moveLocked then release() end
				return
			end
			local veh = tbl13:GetOwnedVehicle()
			if not (veh and veh.Parent and veh.PrimaryPart) then
				held = nil
				if not moveLocked then release() end
				return
			end
			local pivot = veh:GetPivot()
			-- ทำงานเฉพาะตอนรถอยู่บนที่สูง (เหนือระดับเดินทางใต้ดิน)
			if pivot.Position.Y < n7 + 10 then
				held = nil
				if not moveLocked then release() end
				return
			end
			if moveLocked then
				held = nil
				return
			end
			local now = tick()
			local limit = (anchoredVeh == veh) and 0.05 or 2.5
			if not held or heldVeh ~= veh or (pivot.Position - held.Position).Magnitude > limit then
				-- รถถูกย้าย/ยกโดยระบบเดิม: จำท่าใหม่ (ถ้าล็อกอยู่แล้วคงล็อกไว้ ไม่ปล่อยให้ล้อเด้ง)
				if anchoredVeh ~= veh then release() end
				held = pivot
				heldVeh = veh
				stableSince = now
				return
			end
			if anchoredVeh == veh then return end
			-- ยังไม่ล็อก: ล้างความเร็วระหว่างรอให้นิ่ง
			for _, part in ipairs(veh:GetDescendants()) do
				if part:IsA("BasePart") then
					part.AssemblyLinearVelocity = Vector3.zero
					part.AssemblyAngularVelocity = Vector3.zero
				end
			end
			if now - stableSince >= 0.3 then
				veh:PivotTo(held)
				tbl13:UpdateHiddenPlatform(veh)
				lock(veh)
			end
		end)
		if not ok then
			held = nil
			pcall(release)
		end
	end)
end
task.spawn(function()
	local stuckCount = 0
	while task.wait(1) do
		pcall(function()
			if not tbl4.AutoFarmActive or flag3 or LrapX_SmartMoving or LrapX_Style(tbl4.ZoneSelect) ~= "sky" then
				stuckCount = 0
				return
			end
			local zone = tbl9 and tbl9[tbl4.ZoneSelect]
			local farmPos = zone and zone.Pos
			local vehicle = tbl13:GetOwnedVehicle()
			local curPos = (vehicle and vehicle.PrimaryPart and vehicle.PrimaryPart.Position) or (humanoidRootPart and humanoidRootPart.Position)
			if not farmPos or not curPos then
				stuckCount = 0
				return
			end
			local flatDist = (Vector3.new(curPos.X, 0, curPos.Z) - Vector3.new(farmPos.X, 0, farmPos.Z)).Magnitude
			if flatDist < 25 and curPos.Y < farmPos.Y - 12 then
				stuckCount = stuckCount + 1
				if stuckCount >= 3 then
					stuckCount = 0
					LrapX_SmartMoving = true
					pcall(function() tbl13:SmoothVerticalMove(farmPos.Y - 5, 0.8) end)
					LrapX_SmartMoving = false
				end
			else
				stuckCount = 0
			end
		end)
	end
end)
task.spawn(function()
	while task.wait(0.4) do
		if not (not tbl4.AutoFarmActive or not tbl4.UseVehicle) then
			pcall(function()
				local vehicles = workspace:FindFirstChild("Vehicles")
				if not vehicles then
					return
				end
				for _, child in pairs(vehicles:GetChildren()) do
					if child:GetAttribute("OwnerUserId") == userId and child.PrimaryPart then
						if child.PrimaryPart.Position.Y < n7 - 1 then
							child:PivotTo(CFrame.new(child.PrimaryPart.Position.X, n7, child.PrimaryPart.Position.Z) * child:GetPivot().Rotation)
							for _, descendant in pairs(child:GetDescendants()) do
								if descendant:IsA("BasePart") then
									descendant.AssemblyLinearVelocity = Vector3.zero
									descendant.AssemblyAngularVelocity = Vector3.zero
								end
							end
						end
					end
				end
			end)
		end
	end
end)
do
	local function fn22()
		if not tbl4.AutoFarmActive then
			return
		end
		character = localPlayer.Character
		humanoid = character and character:FindFirstChildOfClass("Humanoid")
		humanoidRootPart = character and character:FindFirstChild("HumanoidRootPart")
		local ownedVehicle = tbl13:GetOwnedVehicle()
		if ownedVehicle and ownedVehicle.PrimaryPart then
			for _, descendant in pairs(ownedVehicle:GetDescendants()) do
				if descendant:IsA("BasePart") then
					descendant.AssemblyLinearVelocity = Vector3.zero
					descendant.AssemblyAngularVelocity = Vector3.zero
				end
			end
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(ownedVehicle)
				task.wait(0.15)
			end
		end
		tbl4.StopWalking = false
		tbl4.Running = false
		flag3 = false
		fn4()
	end
	local function fn23()
		if flag3 then
			return
		end
		if tick() - n4 < n5 then
			return
		end
		flag3 = true
		n4 = tick()
		tbl4.StopWalking = true
		tbl4.Running = false
		if humanoidRootPart then
			humanoidRootPart.Anchored = false
			humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
			humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
		end
		task.wait(2.5)
		if tbl4.AutoFarmActive then
			fn22()
		else
			flag3 = false
		end
	end
	task.spawn(function()
		ReplicatedStorage:WaitForChild("Remotes"):WaitForChild("Send").OnClientEvent:Connect(function(arg, ...)
			if arg == "notification" then
				local str = tostring(({ ... })[2] or "")
				for _, v5 in ipairs({
					"Anti noclip triggered",
					"Teleport detected",
					"Speed hack detected",
					"Exploit detected",
					"Cheat detected",
					"Suspicious movement",
					"Invalid position",
					"Anti teleport",
				}) do
					if str:lower():find(v5:lower()) then
						if tbl4.AutoFarmActive and not flag3 then
							task.spawn(fn23)
						end
						break
					end
				end
			end
		end)
	end)
end
task.spawn(function()
	while task.wait(3) do
		if tbl4.AutoFarmActive then
			if tbl4.AutoRepairVehicle then
				if not flag3 then
					pcall(function()
						local vehicleHealth, v5, v6, v7, v8 = tbl13:GetVehicleHealth(nil)
						if not vehicleHealth then
							return
						end
						local v9 = fn3()
						if v8 == true or vehicleHealth and type(vehicleHealth) == "number" and vehicleHealth < v9 then
							local attribute = localPlayer:GetAttribute("SpawnVehicleNext")
							local serverTimeNow = workspace:GetServerTimeNow()
							attribute = attribute and attribute - serverTimeNow > 0
							local ownedVehicle = tbl13:GetOwnedVehicle()
							if v8 and attribute and not ownedVehicle then
								while tbl4.AutoFarmActive do
									local attribute2 = localPlayer:GetAttribute("SpawnVehicleNext")
									local serverTimeNow2 = workspace:GetServerTimeNow()
									if not (not attribute2 or attribute2 - serverTimeNow2 <= 0) then
										task.wait(0.4)
										continue
									end
									break
								end
							end
							tbl13:TryAutoRepair()
						end
					end)
				end
			end
		end
	end
end)
do
	local function fn22(arg)
		if not arg then
			return nil
		end
		local str = tostring(arg)
		if tbl2[str] ~= nil then
			return str
		end
		return nil
	end
	local function fn23(arg)
		if not arg or arg == "" then
			return nil
		end
		local str = tostring(arg)
		local v5 = fn22(str)
		if v5 then
			return v5
		end
		local v6 = string.match(str, "%(([^%)]+)%)")
		if v6 then
			local v7 = string.gsub(string.gsub(v6, "^%s+", ""), "%s+$", "")
			local v8 = fn22(v7)
			if v8 then
				return v8
			end
		end
		return nil
	end
	local function fn24(arg)
		for i = 1, 8 do
			if not arg then
				break
			end
			local v5 = fn22(arg.Name)
			if v5 then
				return v5
			end
			arg = arg.Parent
		end
		return nil
	end
	local function fn25(arg)
		if not arg then
			return nil
		end
		local v5 = fn24(arg)
		if v5 then
			return v5
		end
		local v6 = fn23(arg.Name)
		if v6 then
			return v6
		end
		if arg:IsA("StringValue") or arg:IsA("ObjectValue") then
			local v7 = fn23(tostring(arg.Value))
			if v7 then
				return v7
			end
		end
		for _, v7 in pairs(arg:GetAttributes()) do
			local v8 = fn23(tostring(v7))
			if v8 then
				return v8
			end
		end
		if arg:IsA("BillboardGui") or arg:IsA("SurfaceGui") or arg:IsA("TextLabel") or arg:IsA("TextButton") then
			local text = arg.Text
			if text then
				local v7 = fn23(text)
				if v7 then
					return v7
				end
			end
		end
		for _, child in ipairs(arg:GetChildren()) do
			if child:IsA("BillboardGui") or child:IsA("SurfaceGui") then
				for _, child2 in ipairs(child:GetChildren()) do
					if child2:IsA("TextLabel") or child2:IsA("TextButton") then
						local v7 = fn23(child2.Text)
						if v7 then
							return v7
						end
					end
				end
				continue
			end
			if child:IsA("TextLabel") or child:IsA("TextButton") then
				local v7 = fn23(child.Text)
				if v7 then
					return v7
				end
			end
		end
		return nil
	end
	local function fn26()
		local character2 = localPlayer.Character
		if not character2 then
			return nil
		end
		local tool = character2:FindFirstChildOfClass("Tool")
		if tool then
			local v5 = string.lower(tostring(tool.Name))
			if string.find(v5, "rod") or string.find(v5, "سنار") then
				return tool
			end
		end
		for _, v5 in ipairs({ "FishingRodUltimate", "FishingRodAdvanced", "FishingRodPro", "FishingRodRegular" }) do
			local v6 = character2:FindFirstChild(v5)
			if v6 then
				return v6
			end
		end
		return nil
	end
	local function fn27()
		local function fn28(arg, arg2)
			while arg do
				if arg == arg2 then
					return true
				end
				arg = arg.Parent
			end
			return false
		end
		local function fn29(arg, arg2)
			local tbl14 = {}
			for _, v5 in ipairs({ "Attachment0", "Attachment1", "Part0", "Part1" }) do
				local ok, result = pcall(function()
					return arg[v5]
				end)
				if ok and typeof(result) == "Instance" then
					if result:IsA("Attachment") then
						table.insert(tbl14, result.Parent)
					else
						table.insert(tbl14, result)
					end
				end
			end
			for _, v5 in ipairs(tbl14) do
				if v5 and not fn28(v5, arg2) then
					return v5
				end
			end
			return tbl14[2]
		end
		local fn30 = nil
		fn30 = function(arg, arg2)
			if not arg then
				return nil
			end
			arg2 = arg2 or 0
			local v5 = fn25(arg)
			if v5 then
				return v5
			end
			if arg2 >= 3 then
				return nil
			end
			for _, child in ipairs(arg:GetChildren()) do
				local v6 = fn30(child, arg2 + 1)
				if v6 then
					return v6
				end
			end
			if arg.Parent and arg.Parent ~= workspace and not arg.Parent:IsA("Tool") then
				return fn25(arg.Parent)
			end
			return nil
		end
		local function fn31(arg)
			if not arg then
				return nil
			end
			local v5 = nil
			pcall(function()
				local v6 = fn30(arg, 0)
				if v6 then
					v5 = v6
					return
				end
				for _, descendant in ipairs(arg:GetDescendants()) do
					local v7 = fn25(descendant)
					if v7 then
						v5 = v7
						return
					end
					if descendant:IsA("Beam") or descendant:IsA("Trail") or descendant:IsA("RopeConstraint") or descendant:IsA("RodConstraint") or descendant:IsA("SpringConstraint") then
						local parent = fn29(descendant, arg)
						if parent then
							local v8 = fn30(parent, 0)
							if v8 then
								v5 = v8
								return
							end
							for i = 1, 6 do
								if not parent then
									break
								end
								local v9 = fn25(parent)
								if v9 then
									v5 = v9
									return
								end
								parent = parent.Parent
								if not parent or parent == workspace or parent:IsA("Tool") then
									break
								end
							end
						end
					end
				end
			end)
			return v5
		end
		local ok, result = pcall(function()
			local v5 = fn26()
			if not v5 then
				return nil
			end
			return fn31(v5)
		end)
		if ok then
			return result
		end
		return nil
	end
	local function fn28(arg)
		if not flag6 then
			return false
		end
		if not arg then
			return false
		end
		return tbl8[arg] == true
	end
	local n11 = 0
	local function fn29()
		local flag8 = flag7
		if flag7 then
			flag8 = tick() - (n11 or 0) < 0.12
		end
		if flag8 then
			return false
		end
		flag7 = true
		n11 = tick()
		if not flag6 then
			flag7 = false
			return false
		end
		-- ใช้ตัวโหลดเหยื่อชุดเดียวกัน เพื่อให้เหยื่อชิ้นสุดท้ายเก็บเบ็ด/ใส่เหยื่อ/ถือเบ็ดใหม่ได้ถูกลำดับ
		pcall(function()
			if EquipBaitOnRod then EquipBaitOnRod() end
		end)
		pcall(function()
			EquipRod()
		end)
		pcall(function()
			local v5 = GetRodTool()
			if v5 and humanoid and v5.Parent == backpack then
				humanoid:EquipTool(v5)
				v5 = GetRodTool()
			end
			if v5 and Vector3.new(82.11319, 245.16185, 922.22076) then
				LrapX_ActGet("throw_rod", v5, (tbl9[tbl4.ZoneSelect] and tbl9[tbl4.ZoneSelect].CastPositions[1]) or Vector3.new(82.11319, 245.16185, 922.22076))
				lastThrowTick = tick()
			end
		end)
		ForceNextCast = false
		flag7 = false
		n11 = 0
		fn4()
		return true
	end
	task.spawn(function()
		while task.wait(0.3) do
			if flag7 and n11 > 0 and tick() - n11 > 1 then
				flag7 = false
				ForceNextCast = true
			end
			-- isSliderOpen ไม่มีนิยามในสคริปต์ (เดิมเรียกแล้ว error สีแดงแล้วลูปนี้หยุด) -> หยุดลูปนี้แบบเงียบ ๆ พฤติกรรมเหมือนเดิมแต่ไม่มี error ในคอนโซล
			if tbl4.AutoFarmActive and type(isSliderOpen) ~= "function" then return end
			local flag8 = tbl4.AutoFarmActive and not isSliderOpen() and not flag3 and lastThrowTick
			if flag8 then
				local v5 = lastThrowTick
				flag8 = tick() - v5 > 1.2
			end
			if flag8 then
				ForceNextCast = true
			end
		end
	end)
	-- เฝ้าดูการตกปลา: ถ้าอยู่ที่บ่อแต่ไม่มีปลาเพิ่ม ให้ลองถือเบ็ดและโยนใหม่ก่อน
	-- หากลองกู้การโยนเบ็ดแล้วยังไม่ดีขึ้น จึงค่อยรีตัวละครเป็นขั้นสุดท้าย
	local stuckRecoveryBusy = false
	local stuckRecoveryFishCount = tbl3.totalFish or 0
	local stuckRecoveryLastFishTime = tick()
	local stuckRecoveryAttempts = 0
	task.spawn(function()
		while task.wait(5) do
			local currentFishCount = tbl3.totalFish or 0
			if currentFishCount ~= stuckRecoveryFishCount then
				stuckRecoveryFishCount = currentFishCount
				stuckRecoveryLastFishTime = tick()
				stuckRecoveryAttempts = 0
			end
			if tbl4.AutoFarmActive and not flag3 and type(isSliderOpen) ~= "function" then return end -- เหมือนข้างบน: หยุดลูปแบบเงียบ ๆ
			if not tbl4.AutoFarmActive or flag3 or isSliderOpen() or stuckRecoveryBusy then
				stuckRecoveryLastFishTime = tick()
				continue
			end
			local fishingZone = tbl9 and tbl9[tbl4.ZoneSelect]
			local currentCharacter = localPlayer.Character
			local currentRoot = currentCharacter and currentCharacter:FindFirstChild("HumanoidRootPart")
			if not fishingZone or not fishingZone.Pos or not currentRoot then
				continue
			end
			-- [FIX] ไม่มีคันเบ็ด/เหยื่อ (เงินไม่พอซื้อ) หรือกำลังไปทำงานหาเงิน = ตกปลาไม่ได้อยู่แล้ว ไม่ใช่อาการค้าง ห้ามรีตัว
			local cannotFish = LrapX_NormalHeightTravel == true
			if not cannotFish then
				pcall(function()
					local hasRod = select(1, tbl13:HasAnyRod()) or GetRodTool() ~= nil
					local hasBait = select(1, tbl13:HasAnyBait())
					cannotFish = not (hasRod and hasBait)
				end)
			end
			if cannotFish then
				stuckRecoveryLastFishTime = tick()
				stuckRecoveryAttempts = 0
				continue
			end
			-- ทำงานเฉพาะเมื่ออยู่ใกล้บ่อ ไม่รบกวนช่วงเดินทางไปขายปลา/ซื้อเหยื่อ
			if (currentRoot.Position - fishingZone.Pos).Magnitude <= 120 and tick() - stuckRecoveryLastFishTime >= 25 then
				stuckRecoveryBusy = true
				stuckRecoveryLastFishTime = tick()
				stuckRecoveryAttempts += 1
				if stuckRecoveryAttempts < 3 then
					-- กู้การตกปลาโดยไม่รีตัว: เคลียร์สถานะค้าง ใส่เบ็ดกลับ และบังคับโยนใหม่
					flag7 = false
					ForceNextCast = true
					lastThrowTick = 0
					pcall(function()
						local currentHumanoid = currentCharacter:FindFirstChildOfClass("Humanoid")
						local currentBackpack = localPlayer:FindFirstChild("Backpack")
						local rod = GetRodTool()
						if rod and currentHumanoid and currentBackpack and rod.Parent == currentBackpack then
							currentHumanoid:EquipTool(rod)
						end
						EnsureRodEquipped()
						EquipBaitOnRod()
					end)
				else
					local oldCharacter = currentCharacter
					ForceNextCast = false
					flag7 = false
					pcall(function()
						local currentHumanoid = oldCharacter:FindFirstChildOfClass("Humanoid")
						if currentHumanoid then
							currentHumanoid.Health = 0
						else
							Net.send("request_respawn")
							Net.send("death_screen_request_respawn")
						end
					end)
					local waited = 0
					while tbl4.AutoFarmActive and not flag3 and waited < 25 do
						task.wait(0.25)
						waited += 0.25
						local newCharacter = localPlayer.Character
						if newCharacter and newCharacter ~= oldCharacter and newCharacter:FindFirstChild("HumanoidRootPart") and newCharacter:FindFirstChildOfClass("Humanoid") then
							character = newCharacter
							humanoid = newCharacter:FindFirstChildOfClass("Humanoid")
							humanoidRootPart = newCharacter:FindFirstChild("HumanoidRootPart")
							backpack = localPlayer:FindFirstChild("Backpack")
							task.wait(1)
							if tbl4.AutoFarmActive and not flag3 then
								local currentZone = tbl9 and tbl9[tbl4.ZoneSelect]
								if currentZone and currentZone.Pos then tbl13:SmartMoveTo(currentZone.Pos) end
								ForceNextCast = true
								lastThrowTick = 0
								stuckRecoveryLastFishTime = tick()
							end
							break
						end
					end
					stuckRecoveryAttempts = 0
				end
				stuckRecoveryBusy = false
			end
		end
	end)
	task.spawn(function()
		while true do
			task.wait(0.4)
			if tbl4.AutoFarmActive then
				if not flag7 then
					if not flag6 then
						continue
					end
					local v5 = fn27()
					if v5 and tbl8[v5] == true then
						fn29(v5)
					end
				end
			end
		end
	end)
	tbl13.SellAllFish = function()
		pcall(function()
			LrapX_ActGet("sell_all_fish")
		end)
	end
	tbl13.CanSellSelectedFishOnly = function()
		local selected = tbl4.SellFishSelected or {}
		local anySelected = false
		for _, fishName in ipairs(tbl) do
			if selected[fishName] == true then anySelected = true break end
		end
		if not anySelected then return true end -- preserve legacy behavior when no fish are selected
		local items = playerGui:FindFirstChild("Items")
		local holder = items and items:FindFirstChild("ItemsHolder")
		local scrolling = holder and holder:FindFirstChild("ItemsScrollingFrame")
		if not scrolling then return false end
		local selectedCount = 0
		for _, child in ipairs(scrolling:GetChildren()) do
			if child.Name ~= "Folder" and child.Name ~= "UIGridLayout" and child.Name ~= "ItemTemplate" then
				local itemType = child:GetAttribute("ItemType")
				if itemType and string.lower(tostring(itemType)) == "fish" then
					local label = child:FindFirstChild("ItemName")
					local fishName = label and label.Text or ""
					if selected[fishName] ~= true then return false end
					selectedCount += 1
				end
			end
		end
		return selectedCount > 0
	end
	tbl13.ShouldSellByMode = function(currentCount)
		if tbl4.SellMode == "ปลาที่เลือก" then
			return tbl4.SellTargetCaught == true
		end
		-- ใช้ IsInventoryFull แทนระบบนับจำนวนปลา
		local scanOk = fn20(true)
		if not scanOk then return false end
		return select(1, tbl13:IsInventoryFull()) == true
	end
	tbl13.SellFishWithPath = function(forceForEmptyBait, forceNow)
		-- forceNow = true: ขายทันทีโดยไม่เช็กว่ากระเป๋าเต็ม/เหยื่อหมด (ใช้ตอนเปิดฟาร์มแล้วมีปลาค้างในกระเป๋า)
		-- โหมดครบจำนวน: ห้ามขายก่อนครบเป้า ยกเว้นตรวจจากกระเป๋าได้ชัดเจนว่าไม่มีเหยื่อทุกชนิดที่รองรับ
		-- เหยื่อหมด (ผู้เรียกเช็ก HasAnyBait แล้ว): ขายปลาเสมอ ไม่ต้องสแกนเหยื่อซ้ำ เพราะสแกนซ้ำเคยพลาดแล้วข้ามการขายไปซื้อเหยื่อเลย
		if not forceNow and not forceForEmptyBait and tbl4.SellMode == "ขายเมื่อกระเป๋าเต็ม" then
			-- ตรวจด้วย IsInventoryFull จริง: ขายเฉพาะเมื่อกระเป๋าเต็มแล้วเท่านั้น
			local scanOk = fn20(true)
			if not scanOk then return false end
			local inventoryFull = select(1, tbl13:IsInventoryFull())
			if not inventoryFull then return false end
		end
		tbl4.SellTargetCaught = false
		pcall(function() if humanoid then humanoid:UnequipTools() end end)
		local v5 = tbl13:EnsureVehicle()
		if v5 and humanoid and not humanoid.Sit then
			tbl13:EnterVehicle(v5)
			task.wait(0.15)
		end
		tbl13:SmartMoveTo(Vector3.new(-252.056, 249.839, 381.075))
		if not tbl4.AutoFarmActive or flag3 then
			return false
		end
		tbl13:QuickAction(function()
			tbl13:SellAllFish()
		end, 0.3)
		-- หลังขายปลา ลดระดับรถลงจากจุดขาย 10 studs แล้วรอ 1 วินาทีก่อนทำขั้นตอนถัดไป
		if not tbl4.AutoFarmActive or flag3 then
			return false
		end
		-- [FIX-SELLDROP] เดิม: ขายเสร็จแล้วกระชากรถลง 5 studs ภายใน 0.1 วิ (ค้างที่ Y 239.839 ซึ่งยังสูงกว่าระดับเดินทาง) แล้วค่อยให้ Drive ไต่ลงไประดับใต้ดิน 227.038 ระหว่างขับ
		-- เส้นทางนี้ทั้งตกเร็วเกินและเป็นแนวเฉียง ทำให้ระบบ Anti teleport ของเกมจับได้ -> รถค้าง/ระเบิด
		-- ตอนนี้: ลดรถลงมาที่ระดับเดินทางใต้ดิน (n7) ทีละน้อยด้วยความเร็วเท่าที่ Drive ใช้ (16 studs/วิ) ที่ตำแหน่ง X/Z เดิมของจุดขาย ก่อนเริ่มขับไปไหนต่อ
		LrapX_SellDescendSpeed = LrapX_SellDescendSpeed or 16   -- studs/วินาที (ยิ่งน้อยยิ่งช้าและปลอดภัย)
		LrapX_SellDescendMinTime = LrapX_SellDescendMinTime or 0 -- เวลาขั้นต่ำ (วินาที) [FIX] 0 = ลดรถ/เลื่อนแท่นเสร็จแล้วไปต่อทันที ไม่รอให้ครบเวลา
		pcall(function()
			local sellVeh = tbl13:GetOwnedVehicle()
			local travelY = n7 or 227.038
			if tbl4.UseVehicle and sellVeh and sellVeh.PrimaryPart then
				local curY = sellVeh:GetPivot().Position.Y
				if curY > travelY + 0.5 then
					local dur = math.max((curY - travelY) / LrapX_SellDescendSpeed, LrapX_SellDescendMinTime)
					tbl13:SmoothVerticalMove(travelY, dur)
				end
			else
				-- ไม่ได้ใช้รถ: คงพฤติกรรมเดิม
				tbl13:SmoothVerticalMove(239.839, LrapX_SellLeaveTime or 0.3)
			end
		end)
		-- [FIX-SELLPLATFORM] ตรวจซ้ำหลังลดรถ: ถ้ารถ/แท่นยังสูงกว่าระดับเดินทางใต้ดิน (แท่นไม่ตามลงมา) ให้ลดซ้ำจนถึงระดับเดินทาง แล้วดึงแท่นกลับมาอยู่ใต้รถ กันรถตกจากแท่นแล้วระเบิด
		pcall(function()
			if not tbl4.UseVehicle then return end
			local travelY2 = n7 or 227.038
			for _ = 1, 3 do
				if not tbl4.AutoFarmActive or flag3 then return end
				local v = tbl13:GetOwnedVehicle()
				if not (v and v.PrimaryPart) then return end
				local cy = v:GetPivot().Position.Y
				if cy > travelY2 + 0.5 then
					tbl13:SmoothVerticalMove(travelY2, math.max((cy - travelY2) / (LrapX_SellDescendSpeed or 16), LrapX_SellDescendMinTime or 0))
				else
					break
				end
			end
			local v2 = tbl13:GetOwnedVehicle()
			if v2 and v2.PrimaryPart then
				tbl13:CreateHiddenPlatform(v2)
				tbl13:UpdateHiddenPlatform(v2)
			end
		end)
		if (LrapX_SellLeaveWait or 0) > 0 then task.wait(LrapX_SellLeaveWait) end -- ขายเสร็จไปต่อทันที ไม่รอ
		if not tbl4.AutoFarmActive or flag3 then
			return false
		end
		-- เริ่มรอบนับใหม่หลังสั่งขายแล้วเท่านั้น
		tbl4.FishCountSinceLastSell = 0
		-- อย่าลด/ยกรถไปที่ระดับเดินทางระหว่างธุรกรรม เพราะอาจทำให้รถปีนขึ้นบนดินหรือจมใต้พื้น
		-- รอให้เงินจากการขายปลาเข้ากระเป๋าก่อนตรวจยอด
		if tbl4.AutoFarmActive and not flag3 and tbl4.AutoDepositAfterSell then
			task.wait(2)
			if not tbl4.AutoFarmActive or flag3 then
				fn4()
				return false
			end
			local cashNow = tbl13:GetMoney() or 0
			local threshold = tonumber(tbl4.AutoDepositThreshold) or 20000
			if cashNow >= threshold then
				DepositAllMoney()
			end
		end
		-- หลังขายปลา ให้ตรวจ/ซื้อเหยื่อก่อนกลับไปจุดฟาร์มเสมอ
		-- BuyEquipment จะเดินทางไปร้านและซื้อเหยื่อเมื่อเหยื่อหมด (หรือซื้ออุปกรณ์ที่ขาด)
		if tbl4.AutoFarmActive and not flag3 and tbl4.AutoBuyEnabled then
			pcall(function()
				BuyEquipment()
			end)
		end
		-- เมื่อจัดการเหยื่อเสร็จแล้ว ค่อยกลับไปจุดตกปลา
		if not forceForEmptyBait and tbl4.AutoFarmActive and not flag3 then
			local fishingZone = tbl9 and tbl9[tbl4.ZoneSelect]
			if fishingZone and fishingZone.Pos then
				tbl13:SmartMoveTo(fishingZone.Pos)
				if not LrapX_GroundActivity and tbl4.AutoFarmActive and not flag3 and LrapX_Style(tbl4.ZoneSelect) == "under" then
					-- [Ground Activity] ห้ามลดรถกลับลงใต้ดินก่อนเหวี่ยงเบ็ด
					-- โซนอื่นคงพฤติกรรมเดิม; บ่อ 40+ ต้องค้างบนจุดฟาร์มด้านบน
					tbl13:SmoothVerticalMove(n7, 0.3)
				end
			end
		end
		fn4()
		return true
	end
	-- ===== ระบบหา ATM (ปรับให้แม่นยำขึ้น) =====
	-- ตู้ที่ลองแล้วทำรายการไม่สำเร็จจริง (เงินไม่ลด/ไม่เพิ่ม) จะถูกพักไว้ชั่วคราว กันเดินวนกลับไปตู้เดิมที่ใช้ไม่ได้
	LrapX_ATMBad = LrapX_ATMBad or {}
	LrapX_ATMBadTime = 45 -- วินาทีที่พักตู้ที่ทำรายการไม่สำเร็จ
	LrapX_ATMAttrLogged = LrapX_ATMAttrLogged or {}
	local atmBlockWords = { "busy", "inuse", "in_use", "using", "occupied", "taken", "cooldown", "broken", "disabled", "robbed", "robbery", "hacked", "locked", "closed", "unavailable", "damaged", "destroyed" }
	local atmOkWords = { "available", "enabled", "usable", "working", "functional" }
	local atmUserWords = { "usedby", "occupant", "currentuser", "inuseby" }
	local function atmHasWord(lk, words)
		for _, w in ipairs(words) do
			if string.find(lk, w, 1, true) then return true end
		end
		return false
	end
	tbl13.IsATMAvailable = function(arg, arg2)
		if not arg2 or not arg2.Parent or not arg2:IsDescendantOf(workspace) then
			return false
		end
		local badUntil = LrapX_ATMBad[arg2]
		if badUntil then
			if tick() < badUntil then return false end
			LrapX_ATMBad[arg2] = nil
		end
		local ok, result = pcall(function()
			local area = arg2:FindFirstChild("Area")
			if not area or not area:IsA("BasePart") then
				return false
			end
			-- อ่านสถานะตู้ "ตามชื่อ Attribute" (ไม่พึ่งลำดับ จึงไม่เพี้ยนเมื่อเกมเพิ่ม/เปลี่ยน Attribute)
			local matched, blocked = false, false
			local attrs = arg2:GetAttributes()
			for k, v in pairs(attrs) do
				local lk = string.lower(tostring(k))
				if type(v) == "boolean" then
					if atmHasWord(lk, atmBlockWords) then
						matched = true
						if v == true then blocked = true end
					elseif atmHasWord(lk, atmOkWords) then
						matched = true
						if v == false then blocked = true end
					end
				elseif atmHasWord(lk, atmUserWords) then
					matched = true
					local me = localPlayer
					local mine = me and (v == me.UserId or v == me.Name or v == me.DisplayName)
					if v ~= nil and v ~= "" and v ~= 0 and v ~= false and not mine then blocked = true end
				end
			end
			if matched then
				return not blocked
			end
			-- ไม่มี Attribute ที่ชื่อสื่อความหมายเลย: ใช้กติกาเดิม (Attribute ตัวที่ 3 ตามลำดับตัวอักษร) เป็นตัวสำรอง
			local names = {}
			for k in pairs(attrs) do
				table.insert(names, k)
			end
			table.sort(names)
			if not LrapX_ATMAttrLogged.done then
				LrapX_ATMAttrLogged.done = true
				local parts = {}
				for _, k in ipairs(names) do parts[#parts + 1] = tostring(k) .. "=" .. tostring(attrs[k]) end
				pcall(function() LrapX_warn("[LrapX] ATM attributes (ใช้กติกาสำรอง): " .. table.concat(parts, ", ")) end)
			end
			if names[3] and arg2:GetAttribute(names[3]) == true then
				return false
			end
			return true
		end)
		return ok and result == true
	end
	tbl13.FindClosestAvailableATM = function(arg, arg2)
		local ok, result = pcall(function()
			local map = workspace:FindFirstChild("Map")
			local props = map and map:FindFirstChild("Props")
			local atMs = props and props:FindFirstChild("ATMs")
			if not atMs then
				atMs = workspace:FindFirstChild("ATMs", true) -- สำรอง: โฟลเดอร์ย้ายที่
			end
			if not atMs or not humanoidRootPart then
				return nil
			end
			local rp = humanoidRootPart.Position
			local best, bestScore = nil, math.huge
			for _, child in ipairs(atMs:GetChildren()) do
				if child ~= arg2 and child:IsA("Model") and string.find(string.lower(child.Name), "atm", 1, true) and child:FindFirstChild("Area") then
					if tbl13:IsATMAvailable(child) then
						local ap = child.Area.Position
						-- รถวิ่งใต้ดินตัดตรงไป จึงวัดระยะแนวราบเป็นหลัก (ไม่ให้ชั้น/ความสูงของตู้มาบิดผล) บวกค่าถ่วงความสูงเล็กน้อยกรณีเดินเท้า
						local dx, dz = ap.X - rp.X, ap.Z - rp.Z
						local score = math.sqrt(dx * dx + dz * dz) + 0.3 * math.abs(ap.Y - rp.Y)
						if score < bestScore then
							bestScore = score
							best = child
						end
					end
				end
			end
			return best
		end)
		return ok and result or nil
	end
	DepositAllMoney = function()
		return (pcall(function()
			pcall(function() if humanoid then humanoid:UnequipTools() end end)
			if tbl13:GetMoney() <= 0 then
				return true
			end
			local now3 = tick()
			local tbl14 = {}
			while tbl4.AutoFarmActive and tick() - now3 < 40 do
				if tbl13:GetMoney() <= 0 then
					return true
				end
				local v5 = tbl13:FindClosestAvailableATM()
				local n12 = 0
				while v5 and tbl14[v5] and n12 < 5 do
					v5 = tbl13:FindClosestAvailableATM(v5)
					n12 += 1
				end
				if not v5 or not v5:FindFirstChild("Area") then
					return false
				end
				local position = v5.Area.Position
				local now4 = tick()
				local flag8 = false
				local flag9 = false
				tbl4.StopWalking = false
				task.spawn(function()
					tbl13:SmartMoveTo(position, function()
						if not tbl4.AutoFarmActive then
							return false
						end
						if not tbl13:IsATMAvailable(v5) then
							flag9 = true
							return false
						end
						return true
					end)
					flag8 = true
				end)
				while true do
					if not flag8 and tick() - now4 < 15 and tbl4.AutoFarmActive then
						task.wait(0.2)
						if not tbl13:IsATMAvailable(v5) then
							flag9 = true
							tbl4.StopWalking = true
							task.wait(0.1)
							tbl4.StopWalking = false
							break
						else
							continue
						end
					end
					break
				end
				if flag9 or not tbl13:IsATMAvailable(v5) then
					tbl14[v5] = true
					tbl4.StopWalking = true
					task.wait(0.1)
					tbl4.StopWalking = false
					continue
				end
				if tick() - now4 >= 15 and not flag8 then
					tbl4.StopWalking = true
					task.wait(0.15)
					tbl4.StopWalking = false
					tbl14[v5] = true
					continue
				end
				if not tbl13:IsATMAvailable(v5) then
					tbl14[v5] = true
					continue
				end
				local money = tbl13:GetMoney()
				if money > 0 then
					tbl13:QuickAction(function()
						if tbl13:IsATMAvailable(v5) then
							pcall(function()
								LrapX_ActGet("transfer_funds", "hand", "bank", money)
							end)
						end
					end, 0.3)
					task.wait(0.3)
					-- ตรวจผลจริง: ถ้าเงินสดไม่ลดเลย (รอเผื่อหน้าจออัปเดตช้าแล้ว) แปลว่าตู้นี้ใช้ไม่ได้ พักตู้ไว้แล้วไปตู้ถัดไป
					if (tbl13:GetMoney() or 0) >= money then
						task.wait(0.5)
						if (tbl13:GetMoney() or 0) >= money then
							local near = true
							if humanoidRootPart then
								local rp = humanoidRootPart.Position
								local dx, dz = position.X - rp.X, position.Z - rp.Z
								near = math.sqrt(dx * dx + dz * dz) <= 30
							end
							-- อยู่ใกล้แล้วยังฝากไม่ได้ = ตู้เสีย/ถูกใช้ พักนาน ; ถ้ายังไปไม่ถึง พักสั้น ๆ
							LrapX_ATMBad[v5] = tick() + (near and (LrapX_ATMBadTime or 45) or 10)
						end
					else
						LrapX_ATMBad[v5] = nil
					end
				end
				if tbl13:GetMoney() <= 0 then
					if humanoid and humanoid.Sit and tbl13:GetOwnedVehicle() then
						tbl13:SmoothVerticalMove(n7, 0.3)
					end
					return true
				end
				tbl14[v5] = true
			end
			return tbl13:GetMoney() <= 0
		end))
	end
	tbl13.WithdrawFromBank = function(arg, arg2, arg3)
		if arg2 <= 0 then
			return true
		end
		if tbl13:GetMoney() >= arg2 then
			return true
		end
		local bankMoney = tbl13:GetBankMoney() or 0
		if bankMoney <= 0 then
			return false
		end
		if math.min(arg2 - (tbl13:GetMoney() or 0), bankMoney) <= 0 then
			return true
		end
		local tbl14 = {}
		local now3 = tick()
		while tbl4.AutoFarmActive and tick() - now3 < 45 do
			if (tbl13:GetMoney() or 0) >= arg2 then
				return true
			end
			local v5 = tbl13:FindClosestAvailableATM()
			local n12 = 0
			while v5 and tbl14[v5] and n12 < 6 do
				v5 = tbl13:FindClosestAvailableATM(v5)
				n12 += 1
			end
			if not v5 then
				return (tbl13:GetMoney() or 0) >= arg2
			end
			local position = v5.Area and v5.Area.Position or v5.PrimaryPart and v5.PrimaryPart.Position
			if not position then
				tbl14[v5] = true
				continue
			end
			if arg3 then
				if humanoid then
					humanoid.WalkSpeed = (LrapX_SafeMode and 20) or 32 -- [Safe Mode] คงความเร็วเดินตามค่าปกติของเกม (20)
				end
				if humanoid and humanoid.Sit then
					tbl13:ExitVehicle()
					task.wait(0.1)
				end
				if humanoid then
					humanoid.WalkSpeed = (LrapX_SafeMode and 20) or 32 -- [Safe Mode] คงความเร็วเดินตามค่าปกติของเกม (20)
				end
			end
			local flag8 = false
			tbl13:SmartMoveTo(position, function()
				if not tbl4.AutoFarmActive then
					return false
				end
				if not tbl13:IsATMAvailable(v5) then
					flag8 = true
					return false
				end
				return true
			end)
			if flag8 or not tbl13:IsATMAvailable(v5) then
				tbl14[v5] = true
				continue
			end
			local n13 = math.min(arg2 - (tbl13:GetMoney() or 0), tbl13:GetBankMoney() or 0)
			local moneyBefore = tbl13:GetMoney() or 0
			if n13 > 0 then
				tbl13:QuickAction(function()
					if tbl13:IsATMAvailable(v5) then
						pcall(function()
							LrapX_ActGet("transfer_funds", "bank", "hand", n13)
						end)
					end
				end, 0.35)
				task.wait(0.2)
				-- ตรวจผลจริง: เงินสดไม่เพิ่มเลย = ตู้นี้ถอนไม่ได้ พักตู้ไว้
				if (tbl13:GetMoney() or 0) <= moneyBefore then
					task.wait(0.5)
					if (tbl13:GetMoney() or 0) <= moneyBefore then
						LrapX_ATMBad[v5] = tick() + (LrapX_ATMBadTime or 45)
					end
				else
					LrapX_ATMBad[v5] = nil
				end
			end
			if (tbl13:GetMoney() or 0) >= arg2 then
				return true
			end
			tbl14[v5] = true
		end
		return (tbl13:GetMoney() or 0) >= arg2
	end
	-- งานจัดเรียงชั้นวางของที่ปั๊ม: ใช้เป็นทางเลือกเมื่อเงินสด+เงินธนาคารไม่พอซ่อม/ซื้อของ
	RunShelfStockingJob = function(requiredMoney, reason, manualRun)
		if shelfJobRunning or (not manualRun and not tbl4.AutoFarmActive) or flag3 then return false end
		requiredMoney = math.max(0, math.floor(tonumber(requiredMoney) or 0))
		local function totalMoney()
			return math.floor(tonumber(tbl13:GetMoney()) or 0) + math.floor(tonumber(tbl13:GetBankMoney()) or 0)
		end
		if totalMoney() >= requiredMoney then return true end
		shelfJobRunning = true
		LrapX_NormalHeightTravel = true -- เดินทางไปงานจัดเรียงกล่องที่ความสูงปกติ (ดู SmartMoveTo)
		local okJob, errJob = pcall(function()
			local map = workspace:FindFirstChild("Map")
			local tiles = map and map:FindFirstChild("Tiles")
			local gas = tiles and tiles:FindFirstChild("GasStationTile")
			local quick = gas and gas:FindFirstChild("Quick11")
			local interior = quick and quick:FindFirstChild("Interior")
			local beacon = interior and quick:FindFirstChild("Quick11Beacon")
			local jobFolder = interior and interior:FindFirstChild("ShelfStockingJob")
			if not (beacon and jobFolder) then
				ShowToast("LrapX Hub", "หาอุปกรณ์งานจัดเรียงของไม่พบ")
				return
			end
			ShowToast("LrapX Hub", "เงินไม่พอ" .. (reason and (" (" .. reason .. ")") or "") .. " กำลังไปทำงานจัดเรียงของ")
			-- จุดสมัครงาน
			tbl13:SmartMoveTo(Vector3.new(165.533, 255.467, 202.922))
			if (not manualRun and not tbl4.AutoFarmActive) or (manualRun and not manualShelfJobActive) or flag3 then return end
			pcall(function()
				local remotes = game:GetService("ReplicatedStorage"):WaitForChild("Remotes")
				remotes:WaitForChild("Send"):FireServer(56, "apply_for_job", beacon)
			end)
			task.wait(0.5)
			local box = jobFolder:FindFirstChild("NormalBox", true)
			local boxPrompt = box and box:FindFirstChildWhichIsA("ProximityPrompt", true)
			local shelves = jobFolder:FindFirstChild("Shelves")
			if not (boxPrompt and shelves) then
				ShowToast("LrapX Hub", "หา prompt กล่องหรือชั้นวางไม่พบ")
				return
			end
			local startedAt = tick()
			local maxJobSeconds = 1800
			while (manualRun and manualShelfJobActive or (not manualRun and tbl4.AutoFarmActive)) and not flag3 and totalMoney() < requiredMoney and tick() - startedAt < maxJobSeconds do
				-- รับกล่องใหม่เมื่อไม่มีของในมือ/กล่องเดิมหมด
				tbl13:SmartMoveTo(Vector3.new(149.162, 255.467, 207.487))
				if (not manualRun and not tbl4.AutoFarmActive) or (manualRun and not manualShelfJobActive) or flag3 then break end
				pcall(function()
					if typeof(fireproximityprompt) == "function" then fireproximityprompt(boxPrompt)
					else boxPrompt:InputHoldBegin(); task.wait(0.2); boxPrompt:InputHoldEnd() end
				end)
				task.wait(0.25)
				local shelfList = {}
				for _, obj in ipairs(shelves:GetDescendants()) do
					if obj.Name == "Shelf" then table.insert(shelfList, obj) end
				end
				-- จุดส่งกล่องมีหลายชั้น: วนลองทุก Shelf ที่พบ ไม่ยึดจุดเดียว
				for _, shelf in ipairs(shelfList) do
					if (not manualRun and not tbl4.AutoFarmActive) or (manualRun and not manualShelfJobActive) or flag3 or totalMoney() >= requiredMoney then break end
					local part = shelf:IsA("BasePart") and shelf or shelf:FindFirstChildWhichIsA("BasePart", true)
					if part then tbl13:SmartMoveTo(part.Position + Vector3.new(0, 2, 0)) end
					pcall(function()
					local remotes = game:GetService("ReplicatedStorage"):WaitForChild("Remotes")
					remotes:WaitForChild("Get"):InvokeServer(38, "player_stocked_shelf", shelf)
				end)
					task.wait(0.12)
				end
				task.wait(0.25)
			end
			if totalMoney() >= requiredMoney then
				ShowToast("LrapX Hub", "ทำงานเสร็จ เงินถึงเป้าหมายแล้ว กำลังกลับไปทำงานฟาร์ม")
			else
				ShowToast("LrapX Hub", "งานจัดเรียงของหยุดหรือหมดเวลา")
			end
		end)
		shelfJobRunning = false
		LrapX_NormalHeightTravel = false
		if not okJob then LrapX_warn("[LrapX Hub] Shelf job error: " .. tostring(errJob)) end
		return okJob and totalMoney() >= requiredMoney
	end


	-- ===== Auto Stocker (แท็บ Stocker) =====
	-- เปิด: เดินทางใต้ดินด้วยรถที่เลือก -> จุดจอด -> ลงรถ -> จุดสมัครงาน -> สมัครงาน
	--       -> ไปยกกล่องที่จุดกล่อง -> ส่งกล่องที่ชั้นวาง -> วนซ้ำจนกว่าจะปิด
	do
		LrapX_Stocker = LrapX_Stocker or {}
		local S = LrapX_Stocker
		local COORDS = {
			Park = Vector3.new(161.3, 255.2, 251.4),  -- จุดลงรถ (รถขึ้นจากใต้ดินที่นี่)
			Job = Vector3.new(165.8, 255.3, 203.3),   -- จุดสมัครงาน
			Box = Vector3.new(148.8, 255.3, 208.3),   -- จุดยกกล่อง
		}
		S.Running = false
		S.Token = S.Token or 0
		S.UseStockedCall = true -- ส่ง player_stocked_shelf ต่อท้าย (เหมือนระบบเดิมของสคริปต์) ตั้งเป็น false ถ้าไม่ต้องการ

		local function alive(token)
			return S.Running and S.Token == token and not flag3
		end
		local function note(msg)
			pcall(function() ShowToast("LrapX Hub", msg) end)
		end
		local function sleep(sec, token)
			local t0 = tick()
			while tick() - t0 < sec do
				if not alive(token) then return false end
				task.wait(0.05)
			end
			return alive(token)
		end
		local function zeroVel(model)
			for _, p in ipairs(model:GetDescendants()) do
				if p:IsA("BasePart") then
					p.AssemblyLinearVelocity = Vector3.zero
					p.AssemblyAngularVelocity = Vector3.zero
				end
			end
		end
		local function netSend(name, fallbackId, ...)
			if LrapX_ActivityRemotes and LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end -- [Ground Activity]
			local args = { ... }
			local ok = pcall(function() Net.send(name, unpack(args)) end)
			if not ok then
				pcall(function()
					game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Send"):FireServer(fallbackId, name, unpack(args))
				end)
			end
		end
		local function netGet(name, fallbackId, ...)
			if LrapX_ActivityRemotes and LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end -- [Ground Activity]
			local args = { ... }
			local ok, res = pcall(function() return Net.get(name, unpack(args)) end)
			if ok then return res end
			local ok2, res2 = pcall(function()
				return game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Get"):InvokeServer(fallbackId, name, unpack(args))
			end)
			if ok2 then return res2 end
			return nil
		end

		-- ขับใต้ดิน (ระดับ n7 = 227.038) ไปยัง X/Z ของเป้าหมาย โดยไม่พึ่ง AutoFarmActive
		local driveUndergroundStraight
		-- [FIX] ขับใต้ดินแบบมีระบบหลบสิ่งกีดขวาง (ใช้ tbl13:Drive เดียวกับฟาร์ม) ถ้า Drive ใช้ไม่ได้ค่อยถอยไปขับตรงแบบเดิม
		local function driveUnderground(veh, target, token)
			if not (veh and veh.PrimaryPart) then return false end
			local okDrive = false
			LrapX_StockerDriving = true
			local ok, err = pcall(function()
				tbl13:Drive(veh, Vector3.new(target.X, n7, target.Z), function() return alive(token) end)
			end)
			LrapX_StockerDriving = false
			if ok and veh.PrimaryPart then
				local pp = veh.PrimaryPart.Position
				okDrive = (Vector3.new(pp.X, 0, pp.Z) - Vector3.new(target.X, 0, target.Z)).Magnitude <= 8
			end
			if not ok then LrapX_warn("[LrapX Stocker] Drive error: " .. tostring(err)) end
			if not alive(token) then return false end
			if okDrive then return true end
			LrapX_print("[LrapX Stocker] Drive ยังไม่ถึงจุดจอด ใช้ขับตรงเดิมต่อ")
			return driveUndergroundStraight(veh, target, token)
		end
		driveUndergroundStraight = function(veh, target, token)
			if not (veh and veh.PrimaryPart) then return false end
			tbl13:CreateHiddenPlatform(veh)
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(veh)
				task.wait(0.1)
			end
			local startY = veh.PrimaryPart.Position.Y
			local vertDur = math.max(math.abs(n7 - startY) / 16, 0.8)
			local speed = tbl4.VehicleSpeed or 55
			local t0 = tick()
			local last = t0
			local frameN = 0
			while alive(token) do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then return false end
				if tick() - t0 > 120 then return false end
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				local a = math.clamp((tick() - t0) / vertDur, 0, 1)
				a = a * a * (3 - 2 * a)
				local y = startY + (n7 - startY) * a
				local pos = veh.PrimaryPart.Position
				local delta = Vector3.new(target.X - pos.X, 0, target.Z - pos.Z)
				if delta.Magnitude <= 4 and a >= 1 then break end
				local now = tick()
				local step = math.min(speed * math.clamp(now - last, 0, 0.1), delta.Magnitude)
				local dir = delta.Magnitude > 0.05 and delta.Unit or Vector3.zero
				veh:PivotTo(LrapX_VehFaceCF(veh, Vector3.new(pos.X + dir.X * step, y, pos.Z + dir.Z * step), dir))
				frameN += 1
				if frameN % 2 == 0 then tbl13:UpdateHiddenPlatform(veh) end
				zeroVel(veh)
				last = now
			end
			return alive(token)
		end

		-- ยกรถขึ้นจากใต้ดินที่ตำแหน่ง X/Z เดิม ไปยังความสูงเป้าหมาย
		local function liftVehicle(veh, targetY, token)
			if not (veh and veh.Parent and veh.PrimaryPart) then return false end
			if LrapX_VehRelease then pcall(LrapX_VehRelease) end
			local pv = veh:GetPivot()
			local rot = pv - pv.Position
			local startY = pv.Position.Y
			local dur = math.max(math.abs(targetY - startY) / 16, 0.8)
			local t0 = tick()
			while alive(token) do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then return false end
				local a = math.clamp((tick() - t0) / dur, 0, 1)
				a = a * a * (3 - 2 * a)
				veh:PivotTo(CFrame.new(pv.Position.X, startY + (targetY - startY) * a, pv.Position.Z) * rot)
				zeroVel(veh)
				tbl13:UpdateHiddenPlatform(veh)
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				if a >= 1 then break end
			end
			task.wait(0.15)
			return alive(token)
		end

		local function exitVehicle()
			if humanoid and humanoid.Sit then
				pcall(function() Net.get("exit_seat") end)
				task.wait(0.15)
				if humanoid and humanoid.Sit then humanoid.Sit = false end
				task.wait(0.1)
			end
		end

		-- เดินไปยังจุด (พยายามใช้ Pathfinding ถ้าไม่ได้ก็เดินตรง)
		local function walkTo(pos, token)
			if not humanoidRootPart then return false end
			if humanoid and humanoid.Sit then humanoid.Sit = false end
			local points = {}
			local path = PathfindingService:CreatePath({
				AgentCanJump = true,
				AgentJumpHeight = 2.5,
				AgentHeight = 8,
				AgentRadius = 2.5,
				AgentMaxSlope = 90,
				Costs = { BlockedNode = 50, DoorArea = 1 },
			})
			local okPath = pcall(function() path:ComputeAsync(humanoidRootPart.Position, pos) end)
			if okPath and path.Status == Enum.PathStatus.Success then
				for _, wp in ipairs(path:GetWaypoints()) do
					points[#points + 1] = wp.Position + Vector3.new(0, wp.Action == Enum.PathWaypointAction.Jump and 10 or 4, 0)
				end
			end
			points[#points + 1] = pos
			pcall(function() Net.send("set_sprinting_1", true) end)
			local walkSpeed = tbl4.WalkSpeed or 20
			for _, p in ipairs(points) do
				if not alive(token) then return false end
				if not humanoidRootPart then return false end
				local from = humanoidRootPart.Position
				local dist = (p - from).Magnitude
				local t0 = tick()
				while dist > 0.05 do
					task.wait()
					if not alive(token) then return false end
					if not humanoidRootPart or (humanoid and humanoid.Health <= 0) then return false end
					local travelled = math.min((tick() - t0) * walkSpeed, dist)
					if humanoid and humanoid.Sit then humanoid.Sit = false end
					humanoidRootPart:PivotTo(CFrame.new(from + (p - from).Unit * travelled))
					if travelled >= dist then break end
				end
			end
			return alive(token)
		end

		local function findStore()
			local map = workspace:FindFirstChild("Map")
			local tiles = map and map:FindFirstChild("Tiles")
			local gas = tiles and tiles:FindFirstChild("GasStationTile")
			local quick = gas and gas:FindFirstChild("Quick11")
			local interior = quick and quick:FindFirstChild("Interior")
			if not interior then return nil end
			return interior:FindFirstChild("Quick11Beacon"), interior:FindFirstChild("ShelfStockingJob")
		end

		-- เดินไปที่ชั้นวาง (ไม่กด TouchInterest แล้ว เพราะทำให้ส่งกล่องไม่ได้)
		local function goToShelf(shelf, token)
			local part = shelf:IsA("BasePart") and shelf or shelf:FindFirstChildWhichIsA("BasePart", true)
			if not part then return alive(token) end
			return walkTo(part.Position + Vector3.new(0, 3, 0), token)
		end

		-- ===== หาชั้นจุดหมาย =====
		-- จากคอนโซล: ทุกชั้นชื่อ "Shelf" เป็น Part ไม่มีไฮไลต์อยู่ข้างในเลย (score=0) เลยต้องหาตัวชี้ทางจากที่อื่นด้วย
		local function isOnShelf(inst, shelf)
			return inst ~= nil and (inst == shelf or inst:IsDescendantOf(shelf))
		end
		local function isEnabled(d)
			local ok, v = pcall(function() return d.Enabled end)
			if ok then return v ~= false end
			ok, v = pcall(function() return d.Visible end)
			if ok then return v ~= false end
			return true
		end

		-- สแกนตัวชี้ทาง (Highlight/SelectionBox/Billboard/Beam/Prompt) ใน JobFolder, ตัวละคร, PlayerGui, กล้อง
		-- ที่ชี้มาที่ชั้นใดชั้นหนึ่ง (ไม่จำเป็นต้องอยู่ข้างในชั้นนั้น)
		local function collectExternal(shelves)
			local hits = {}
			local shelfList = shelves:GetChildren()
			local roots = {}
			if shelves.Parent then roots[#roots + 1] = shelves.Parent end
			if humanoidRootPart and humanoidRootPart.Parent then roots[#roots + 1] = humanoidRootPart.Parent end
			local lp = game:GetService("Players").LocalPlayer
			local pg = lp and lp:FindFirstChildOfClass("PlayerGui")
			if pg then roots[#roots + 1] = pg end
			if workspace.CurrentCamera then roots[#roots + 1] = workspace.CurrentCamera end
			local function mark(target, desc)
				if not target then return end
				for _, shelf in ipairs(shelfList) do
					if isOnShelf(target, shelf) then
						hits[shelf] = hits[shelf] or {}
						table.insert(hits[shelf], desc)
					end
				end
			end
			for _, root in ipairs(roots) do
				for _, d in ipairs(root:GetDescendants()) do
					local cls = d.ClassName
					if cls == "Highlight" or cls == "SelectionBox" or cls == "BillboardGui" then
						if isEnabled(d) then mark(d.Adornee or d.Parent, cls .. ":" .. d.Name) end
					elseif cls == "ProximityPrompt" then
						if d.Enabled then mark(d.Parent, cls .. ":" .. d.Name) end
					elseif cls == "Beam" then
						if isEnabled(d) then
							mark(d.Attachment0 and d.Attachment0.Parent, "Beam.A0:" .. d.Name)
							mark(d.Attachment1 and d.Attachment1.Parent, "Beam.A1:" .. d.Name)
						end
					end
				end
			end
			return hits
		end

		-- ถ้าชั้นเดียวมี สี/ความโปร่งใส/วัสดุ ไม่เหมือนชั้นอื่น ถือว่าเป็นชั้นจุดหมาย
		local function propSig(p)
			if not p:IsA("BasePart") then return "?" end
			return tostring(p.Color) .. "|" .. tostring(p.Transparency) .. "|" .. tostring(p.Material)
		end
		local function outlierShelf(list)
			if #list < 3 then return nil end
			local count = {}
			for _, sh in ipairs(list) do
				local k = propSig(sh)
				count[k] = (count[k] or 0) + 1
			end
			local found, n = nil, 0
			for _, sh in ipairs(list) do
				if count[propSig(sh)] == 1 then found = sh; n += 1 end
			end
			if n == 1 then return found end
			return nil
		end

		local function findDestination(shelves)
			local hits = collectExternal(shelves)
			local best, bestScore = nil, 0
			for _, shelf in ipairs(shelves:GetChildren()) do
				local sc = hits[shelf] and #hits[shelf] or 0
				if sc > bestScore then best, bestScore = shelf, sc end
			end
			if best then return best, bestScore, hits end
			local o = outlierShelf(shelves:GetChildren())
			if o then return o, 1, hits end
			return nil, 0, hits
		end

		-- ===== จำนวนกล่องที่ยกได้ตามเลเวล Stocker =====
		-- เลเวล 1+ = 1 กล่อง | 15+ = 2 | 25+ = 3 | 40+ = 4 | 60+ = 5 | 80+ = 6
		S.CapacityTable = { { 80, 6 }, { 60, 5 }, { 40, 4 }, { 25, 3 }, { 15, 2 }, { 1, 1 } }
		S.SkillNames = { "Stocking", "Stocker", "Stock", "Shelf" } -- ชื่อสกิลในหน้า Skills ของเกม (ลองทีละชื่อจนอ่านได้)
		S.CarryOverride = nil -- ใส่ตัวเลขเพื่อบังคับจำนวนกล่องเอง เช่น S.CarryOverride = 3 (nil = ดูจากเลเวล)
		S.PickGap = 0.5       -- เวลารอระหว่างยกแต่ละกล่อง (วินาที)
		function S.GetLevel()
			for _, nm in ipairs(S.SkillNames) do
				local lv = 0
				pcall(function() lv = tonumber(tbl13:GetSkill(nm)) or 0 end)
				if lv > 0 then return lv, nm end
			end
			return 0, nil
		end
		function S.GetCapacity()
			if tonumber(S.CarryOverride) and S.CarryOverride >= 1 then return math.floor(S.CarryOverride) end
			local lv, nm = S.GetLevel()
			local cap = 1
			for _, row in ipairs(S.CapacityTable) do
				if lv >= row[1] then cap = row[2]; break end
			end
			LrapX_print("[LrapX Stocker] เลเวล Stocker =", lv, nm and ("(" .. nm .. ")") or "(อ่านไม่ได้ ใช้ 1 กล่อง)", "-> ยกได้", cap, "กล่อง")
			return cap
		end

		S.MaxPerBox = 1   -- ส่งกี่ครั้งต่อ 1 กล่อง: 1 = ส่งชั้นเดียวแล้วกลับไปรับกล่องใหม่ทุกครั้ง แล้วค่อยไปชั้นถัดไปที่เกมสั่ง
		S.StockWait = 10  -- วินาทีที่รอหลังเริ่มจัดของ (อย่างต่ำ 10) ก่อนส่ง player_stocked_shelf
		S.StockCallAt = 10     -- ถ้าเงินยังไม่เพิ่ม ให้ยิง player_stocked_shelf เองหลังเริ่มจัดของกี่วิ (ค่าเดิมของสคริปต์ = 10)
		S.StockRetryGap = 2    -- ยิงซ้ำห่างกันกี่วิ
		S.StockMaxWait = 18    -- รอ/เช็กนานสุดกี่วิต่อ 1 รอบ ถ้าเกินถือว่ายังส่งไม่เสร็จ
		S.StockRetries = 3 -- ถ้า player_stocked_shelf ยังไม่สำเร็จ ลองซ้ำกี่ครั้ง (ห่างครั้งละ 2 วิ)
		S.FallbackIdx = S.FallbackIdx or 0 -- ถ้าหาชั้นจุดหมายไม่เจอ จะวนไปทีละชั้น (ไม่ติดชั้นเดิม)

		-- พิมพ์ในคอนโซล (F9): ข้อมูลทุกชั้น + ตัวชี้ทางที่เจอ + ชั้นจุดหมายที่เลือก เอาไว้ส่งมาให้เช็ค
		local function dumpShelves(shelves, dest, score, hits)
			LrapX_print("[LrapX Stocker] ===== Shelves check =====")
			local kids = {}
			for _, c in ipairs(shelves.Parent and shelves.Parent:GetChildren() or {}) do kids[#kids + 1] = c.Name .. "(" .. c.ClassName .. ")" end
			LrapX_print("[LrapX Stocker] JobFolder children:", table.concat(kids, ", "))
			local destIdx = nil
			for i, shelf in ipairs(shelves:GetChildren()) do
				if shelf == dest then destIdx = i end
				local ch = {}
				for _, c in ipairs(shelf:GetChildren()) do ch[#ch + 1] = c.Name .. "(" .. c.ClassName .. ")" end
				local prop = "?"
				if shelf:IsA("BasePart") then
					prop = string.format("pos=%s color=%s transp=%s mat=%s size=%s", tostring(shelf.Position), tostring(shelf.Color), tostring(shelf.Transparency), tostring(shelf.Material.Name), tostring(shelf.Size))
				end
				local attrs = {}
				for k, v in pairs(shelf:GetAttributes()) do attrs[#attrs + 1] = k .. "=" .. tostring(v) end
				LrapX_print(string.format("[%d] %s | children: %s | attrs: %s | pointers: %s", i, prop, table.concat(ch, ","), table.concat(attrs, ","), hits[shelf] and table.concat(hits[shelf], ",") or "-"))
			end
			LrapX_print("[LrapX Stocker] DESTINATION index =", tostring(destIdx), "| score =", score, "| (nil = หาไม่เจอ ใช้ชั้นวนแทน)")
		end

		-- ===== หา "วงกลม" จุดส่งกล่องที่เกมสร้างขึ้นตอนรับกล่อง =====
		-- วิธี: ถ่าย snapshot ของวัตถุในโลกก่อนรับกล่อง แล้วเทียบหลังรับกล่อง สิ่งที่โผล่ใหม่ใกล้ชั้นวางคือวงกลมจุดส่ง
		S.RingRadius = 150 -- รัศมี (studs) รอบชั้นวางที่ยอมรับว่าเป็นวงกลมจุดส่ง
		S.RingWait = 4     -- รอวงกลมโผล่ได้นานสุดกี่วิ หลังรับกล่อง
		S.SnapCap = 40000  -- จำกัดจำนวนวัตถุที่ snapshot กันแล็ก
		S.Snap = nil

		local function shelfPart(shelf)
			return shelf:IsA("BasePart") and shelf or shelf:FindFirstChildWhichIsA("BasePart", true)
		end
		local function areaCenter(shelves)
			local sum, n = Vector3.zero, 0
			for _, sh in ipairs(shelves:GetChildren()) do
				local pt = shelfPart(sh)
				if pt then sum += pt.Position; n += 1 end
			end
			if n > 0 then return sum / n end
			return COORDS.Box
		end
		local function nearestShelf(shelves, pos)
			local best, bestD = nil, math.huge
			for _, sh in ipairs(shelves:GetChildren()) do
				local pt = shelfPart(sh)
				if pt then
					local d = (pt.Position - pos).Magnitude
					if d < bestD then best, bestD = sh, d end
				end
			end
			return best, bestD
		end
		local function inAnyCharacter(inst)
			local cur = inst
			while cur and cur ~= workspace do
				if cur:IsA("Model") and cur:FindFirstChildOfClass("Humanoid") then return true end
				cur = cur.Parent
			end
			return false
		end
		local function scanRoots()
			local roots = {}
			local map = workspace:FindFirstChild("Map")
			local tiles = map and map:FindFirstChild("Tiles")
			local gas = tiles and tiles:FindFirstChild("GasStationTile")
			if gas then roots[#roots + 1] = gas end
			if map then
				for _, c in ipairs(map:GetChildren()) do
					if c ~= tiles then roots[#roots + 1] = c end
				end
			end
			for _, c in ipairs(workspace:GetChildren()) do
				if c ~= map and c.ClassName ~= "Terrain" and c ~= workspace.CurrentCamera
					and not (c:IsA("Model") and c:FindFirstChildOfClass("Humanoid")) then
					roots[#roots + 1] = c
				end
			end
			if workspace.CurrentCamera then roots[#roots + 1] = workspace.CurrentCamera end
			return roots
		end
		local function takeSnapshot()
			local set, n = {}, 0
			for _, root in ipairs(scanRoots()) do
				set[root] = true
				for _, d in ipairs(root:GetDescendants()) do
					set[d] = true
					n += 1
					if n >= S.SnapCap then return set end
				end
		end
			return set
		end
		local ringWords = { "ring", "circle", "marker", "target", "zone", "drop", "deliver", "point", "goal", "stock", "dest" }
		local function ringScore(d)
			local sc = 0
			local nm = string.lower(d.Name)
			for _, w in ipairs(ringWords) do
				if string.find(nm, w, 1, true) then sc += 3; break end
			end
			if d:IsA("Part") and d.Shape == Enum.PartType.Cylinder then sc += 2 end
			local sz = d.Size
			if math.min(sz.X, sz.Y, sz.Z) < 1 then sc += 1 end
			return sc
		end

		-- คืนค่า Part ของวงกลมจุดส่ง (ใหม่หลังรับกล่อง) หรือ nil
		S.RingQueue = {}  -- วงกลมจุดส่งของกล่องที่ 2,3,... (เกมอาจโผล่พร้อมกันตอนยกหลายกล่อง)
		S.RingSettle = 0  -- รอเพิ่มกี่วิหลังเจอวงกลมแรก เผื่อวงกลมของกล่องอื่นโผล่ตามมา (ตั้งตอนยกหลายกล่อง)
		local function findRing(shelves, token)
			if not S.Snap then return nil end
			local center = areaCenter(shelves)
			local t0 = tick()
			local cands = {}
			local function scanNew()
				local out = {}
				for _, root in ipairs(scanRoots()) do
					local list = root:GetDescendants()
					list[#list + 1] = root
					for _, d in ipairs(list) do
						if d:IsA("BasePart") and not S.Snap[d] and not inAnyCharacter(d)
							and (d.Position - center).Magnitude <= S.RingRadius then
							out[#out + 1] = d
						end
					end
				end
				return out
			end
			while true do
				cands = scanNew()
				if #cands > 0 then break end
				if tick() - t0 >= S.RingWait then break end
				if not sleep(1, token) then return nil end
			end
			if #cands > 0 and (S.RingSettle or 0) > 0 then
				if not sleep(S.RingSettle, token) then return nil end
				local more = scanNew()
				if #more >= #cands then cands = more end
			end
			S.Snap = nil
			LrapX_print("[LrapX Stocker] ===== Ring check (ของใหม่หลังรับกล่อง) =====")
			if #cands == 0 then
				LrapX_print("[LrapX Stocker] ไม่พบวัตถุใหม่ใกล้ชั้นวาง")
				return nil
			end
			-- กล่องที่ 2,3,... : ถ้ามีวัตถุใหม่ที่ชื่อ/ชนิดเดียวกับวงกลมของกล่องแรก ให้ใช้เฉพาะพวกนั้น (ตัดเอฟเฟกต์อื่นที่โผล่ตอนส่งออก)
			if S.RingSig then
				local same = {}
				for _, d in ipairs(cands) do
					if d.Name == S.RingSig.Name and d.ClassName == S.RingSig.Class then same[#same + 1] = d end
				end
				if #same > 0 then cands = same end
			end
			local best, bestSc, bestD = nil, -1, math.huge
			local hrpPos = humanoidRootPart and humanoidRootPart.Position or center
			for i, d in ipairs(cands) do
				local sc = ringScore(d)
				local dist = (d.Position - hrpPos).Magnitude
				if i <= 25 then
					LrapX_print(string.format("[ring %d] %s | %s | pos=%s size=%s transp=%s score=%d", i, d.ClassName, d:GetFullName(), tostring(d.Position), tostring(d.Size), tostring(d.Transparency), sc))
				end
				if sc > bestSc or (sc == bestSc and dist < bestD) then best, bestSc, bestD = d, sc, dist end
			end
			-- วงกลมอื่นที่คะแนนเท่าวงที่ดีที่สุดและอยู่ห่างกัน (>6 studs) = จุดส่งของกล่องถัดไป เก็บไว้ในคิว
			S.RingQueue = {}
			if (S.RingSettle or 0) > 0 then
				local picked = { best }
				for _, d in ipairs(cands) do
					if d ~= best and ringScore(d) == bestSc then
						local far = true
						for _, q in ipairs(picked) do
							if (q.Position - d.Position).Magnitude < 6 then far = false; break end
						end
						if far then picked[#picked + 1] = d end
					end
				end
				table.sort(picked, function(a, b)
					return (a.Position - best.Position).Magnitude < (b.Position - best.Position).Magnitude
				end)
				for k = 2, #picked do S.RingQueue[#S.RingQueue + 1] = picked[k] end
				LrapX_print("[LrapX Stocker] พบวงกลมจุดส่ง", #picked, "จุด (กล่องถัดไปอีก", #S.RingQueue, "กล่อง)")
			end
			LrapX_print("[LrapX Stocker] RING =", best and best:GetFullName() or "nil", "| pos =", best and tostring(best.Position) or "-")
			if best then
				S.RingPart = best -- จำตัววงกลมไว้ เผื่อเกมย้ายตัวเดิมไปจุดส่งของกล่องถัดไป
				S.RingSig = { Name = best.Name, Class = best.ClassName }
			end
			return best
		end

		-- [FIX กล่องที่ 2 ส่งไม่ตรงวง] หลังส่งกล่องก่อนหน้าเสร็จ รอให้วงกลม "ของกล่องถัดไป" ปรากฏ/ย้ายที่ แล้วใช้ตำแหน่งปัจจุบันของมัน
		-- เกมอาจย้ายวงกลมตัวเดิมไปจุดใหม่ (ไม่ใช่วัตถุใหม่ เลยหาด้วย snapshot ไม่เจอ) หรือสร้างวงใหม่ที่ชื่อ/ชนิดเดียวกัน
		S.RingMoveMin = 3 -- ตำแหน่งต้องต่างจากวงเดิมเกินกี่ studs ถึงนับว่าเป็นวงของกล่องถัดไป
		local function waitNextRing(shelves, token, lastPos)
			local center = areaCenter(shelves)
			local t0 = tick()
			local lastScan = 0
			while tick() - t0 < S.RingWait do
				local part = S.RingPart
				if part and part.Parent and (part.Position - lastPos).Magnitude > S.RingMoveMin then
					LrapX_print("[LrapX Stocker] วงกลมถัดไป (ตัวเดิมย้ายที่) pos =", tostring(part.Position))
					return part.Position
				end
				if S.RingSig and tick() - lastScan >= 0.75 then
					lastScan = tick()
					local found = nil
					for _, root in ipairs(scanRoots()) do
						local list = root:GetDescendants()
						list[#list + 1] = root
						for _, d in ipairs(list) do
							if d:IsA("BasePart") and d.Name == S.RingSig.Name and d.ClassName == S.RingSig.Class
								and not inAnyCharacter(d)
								and (d.Position - center).Magnitude <= S.RingRadius
								and (d.Position - lastPos).Magnitude > S.RingMoveMin then
								found = d
								break
							end
						end
						if found then break end
					end
					if found then
						S.RingPart = found
						LrapX_print("[LrapX Stocker] วงกลมถัดไป (ค้นจากชื่อ/ชนิด) pos =", tostring(found.Position))
						return found.Position
					end
				end
				if not sleep(0.2, token) then return nil end
			end
			LrapX_print("[LrapX Stocker] ไม่พบวงกลมของกล่องถัดไป")
			return nil
		end

		-- ส่งกล่อง: เดินไปที่วงกลมจุดส่งที่เกมให้ -> player_started_stocking_shelf (19) -> รอ >=10 วิ -> player_stocked_shelf (20)
		-- ใช้ชั้นที่ใกล้วงกลมที่สุดเป็นพารามิเตอร์ shelf ถ้าหาวงกลมไม่เจอจะลองหาจากตัวชี้ทาง/วนชั้นแทน
		-- คืนค่า: (alive, completed)
		--   alive = false  -> ถูกสั่งหยุด/ตาย ให้ออกจากลูป
		--   completed = true -> ส่งกล่องเสร็จจริง (player_stocked_shelf สำเร็จ) ถึงจะไปรับกล่องใหม่ได้
		-- ถ้าส่งยังไม่เสร็จ (completed = false) ผู้เรียกต้องลองส่งกล่องเดิมซ้ำ ห้ามกลับไปรับกล่องใหม่
		S.CurRing = nil -- วงกลมจุดส่งของกล่องที่ถืออยู่ (เก็บไว้ใช้ตอนลองส่งซ้ำ เพราะ snapshot ใช้ได้ครั้งเดียว)
		local function deliverBox(shelves, token, moreAfter)
			local dest, score, hits, ringPos
			-- ลองส่งซ้ำกล่องเดิม (มีวงกลมอยู่แล้ว) ไม่ต้องหาวงใหม่
			local ring = (not S.CurRing) and findRing(shelves, token) or nil
			if not alive(token) then return false, false end
			if ring then
				S.CurRing = ring.Position
			end
			-- กล่องที่ 2,3,... : รอวงกลมของกล่องถัดไป (ตัวเดิมย้ายที่ หรือวงใหม่ชื่อ/ชนิดเดียวกัน) หลังส่งกล่องก่อนหน้า
			if not S.CurRing and S.LastRingPos then
				local np = waitNextRing(shelves, token, S.LastRingPos)
				if not alive(token) then return false, false end
				if np then S.CurRing = np end
			end
			-- สำรอง: ใช้วงกลมจากคิว (ข้ามวงที่หายไปแล้ว)
			while not S.CurRing and #S.RingQueue > 0 do
				local nextRing = table.remove(S.RingQueue, 1)
				if nextRing and nextRing.Parent then
					S.CurRing = nextRing.Position
					LrapX_print("[LrapX Stocker] ใช้วงกลมถัดไปจากคิว pos =", tostring(S.CurRing))
				end
			end
			if S.CurRing then
				ringPos = S.CurRing
				dest = nearestShelf(shelves, ringPos)
				score = 1
			else
				dest, score, hits = findDestination(shelves)
				dumpShelves(shelves, dest, score, hits)
			end
			if not dest then
				local all = shelves:GetChildren()
				if #all > 0 then
					S.FallbackIdx = (S.FallbackIdx % #all) + 1
					dest = all[S.FallbackIdx] -- หาไม่เจอ: วนไปทีละชั้น ไม่ติดชั้นเดิม
				end
			end
			if not dest then return alive(token), false end

			local moved
			if ringPos then
				moved = walkTo(ringPos + Vector3.new(0, 3, 0), token)
			else
				moved = goToShelf(dest, token)
			end
			if not moved then return alive(token), false end

			local r1 = netGet("player_started_stocking_shelf", 19, dest)
			pcall(function()
				local dp = shelfPart(dest)
				LrapX_print("[LrapX Stocker] started_stocking_shelf ->", tostring(r1), "| dist to shelf =", dp and humanoidRootPart and math.floor((humanoidRootPart.Position - dp.Position).Magnitude) or "?", "| dist to ring =", ringPos and humanoidRootPart and math.floor((humanoidRootPart.Position - ringPos).Magnitude) or "-", "| shelf =", dest:GetFullName())
			end)
			-- ยังเหลือกล่องอีก: ถ่าย snapshot ตอนนี้ (วงกลมของกล่องถัดไปยังไม่โผล่ เพราะกล่องนี้ยังส่งไม่เสร็จ)
			-- พอส่งเสร็จ จะหาวงกลมถัดไปด้วยวิธีเดียวกับกล่องแรก (เทียบของใหม่ที่โผล่หลัง snapshot นี้)
			if moreAfter then
				S.Snap = takeSnapshot()
			end
			-- [FIX หลอดเต็มแล้วส่งไม่ได้] รอบก่อนยิง player_stocked_shelf ถี่ ๆ ตั้งแต่วินาทีแรก ระหว่างหลอดยังไม่เต็ม ซึ่งเสี่ยงให้เซิร์ฟเวอร์ปฏิเสธ/รีเซ็ตการจัดของ
			-- ใหม่: ระหว่างรอ "ไม่ยิงอะไรเลย" แค่ดูว่า เงินเพิ่มขึ้นไหม (เกม/ไคลเอนต์ส่งให้เองตอนหลอดเต็ม = ส่งเสร็จ) ถ้าเงินเพิ่มก็ไปยกกล่องใหม่ได้ทันที ไม่ต้องรอครบเวลา
			-- ถ้าถึงเวลา S.StockCallAt แล้วเงินยังไม่เพิ่ม ค่อยยิง player_stocked_shelf เอง (ห่างครั้งละ S.StockRetryGap) และยังดูเงินเพิ่มควบคู่ไปด้วย
			local function curMoney()
				local okm, m = pcall(function() return tbl13:GetMoney() end)
				return okm and tonumber(m) or nil
			end
			local completed = not S.UseStockedCall
			if S.UseStockedCall then
				local tStart = tick()
				local money0 = curMoney()
				local function moneyRose()
					local m = curMoney()
					return money0 ~= nil and m ~= nil and m > money0
				end
				local lastCall = -math.huge
				local tries = 0
				while tick() - tStart < S.StockMaxWait do
					if moneyRose() then
						LrapX_print(string.format("[LrapX Stocker] ส่งเสร็จ (เงินเพิ่ม %s -> %s) หลัง %.1fs", tostring(money0), tostring(curMoney()), tick() - tStart))
						completed = true
						break
					end
					local elapsed = tick() - tStart
					if elapsed >= S.StockCallAt and tick() - lastCall >= S.StockRetryGap then
						lastCall = tick()
						tries += 1
						-- ยิง remote ตามที่ดักมา: Remotes.Get:InvokeServer(38, "player_stocked_shelf", Shelf) ก่อน ถ้าไม่สำเร็จค่อยใช้ Net.get ของเกม
						local r2 = nil
						do
							local okRaw, resRaw = pcall(function()
								return game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Get"):InvokeServer(38, "player_stocked_shelf", dest)
							end)
							if okRaw and resRaw ~= nil and resRaw ~= false then r2 = resRaw end
						end
						if r2 == nil then r2 = netGet("player_stocked_shelf", 38, dest) end
						LrapX_print(string.format("[LrapX Stocker] stocked_shelf try %d (%.1fs) -> %s | money %s -> %s", tries, tick() - tStart, tostring(r2), tostring(money0), tostring(curMoney())))
						if (r2 ~= nil and r2 ~= false) or moneyRose() then completed = true; break end
					end
					if not sleep(0.25, token) then return false, false end
				end
			end
			return alive(token), completed
		end

		-- ===== ฝากเงินเข้าธนาคารที่ ATM ใกล้ ๆ (เดินไป) =====
		local function depositCash(token)
			local startMoney = math.floor(tonumber(tbl13:GetMoney()) or 0)
			if startMoney <= 0 then return true end
			local tried = {}
			for _ = 1, 3 do
				if not alive(token) then return false end
				local atm = tbl13:FindClosestAvailableATM()
				local guard = 0
				while atm and tried[atm] and guard < 5 do
					atm = tbl13:FindClosestAvailableATM(atm)
					guard += 1
				end
				if not atm or tried[atm] or not atm:FindFirstChild("Area") then break end
				tried[atm] = true
				LrapX_print("[LrapX Stocker] เดินไปฝากเงินที่ ATM | cash =", startMoney, "|", atm:GetFullName())
				if not walkTo(atm.Area.Position + Vector3.new(0, 3, 0), token) then return false end
				if not sleep(0.2, token) then return false end
				if tbl13:IsATMAvailable(atm) then
					local amount = math.floor(tonumber(tbl13:GetMoney()) or 0)
					if amount > 0 then
						pcall(function() LrapX_ActGet("transfer_funds", "hand", "bank", amount) end)
					end
					if not sleep(0.5, token) then return false end
					local after = math.floor(tonumber(tbl13:GetMoney()) or 0)
					if after < startMoney then
						LrapX_print("[LrapX Stocker] ฝากเงินสำเร็จ:", startMoney, "->", after)
						return true
					end
				end
			end
			LrapX_print("[LrapX Stocker] ฝากเงินไม่สำเร็จ")
			return false
		end

		local function runStocker(token)
			while alive(token) do
				-- รอจนกว่าตัวละครจะมีชีวิต
				while alive(token) and fn21() do task.wait(0.5) end
				if not alive(token) then return end

				local beacon, jobFolder = findStore()
				if not (beacon and jobFolder) then
					note("Stocking job equipment not found")
					return
				end
				local boxPrompt = jobFolder:FindFirstChild("NormalBox")
				boxPrompt = boxPrompt and boxPrompt:FindFirstChildWhichIsA("ProximityPrompt", true)
				local shelves = jobFolder:FindFirstChild("Shelves")
				if not (boxPrompt and shelves) then
					note("Box prompt or shelves not found")
					return
				end

				-- 1) เดินทางใต้ดินด้วยรถที่เลือก แล้วยกรถขึ้นที่จุดจอด
				local veh = tbl13:EnsureVehicle()
				if not veh then
					note("Vehicle not found")
					return
				end
				LrapX_SmartMoving = true
				if LrapX_VehRelease then pcall(LrapX_VehRelease) end
				local okDrive = driveUnderground(veh, COORDS.Park, token)
				local okLift = okDrive and liftVehicle(veh, COORDS.Park.Y, token)
				LrapX_SmartMoving = false
				if not okLift then
					if alive(token) then note("Could not reach the parking point") end
					return
				end

				-- 2) ลงรถ -> จุดสมัครงาน -> สมัครงาน
				exitVehicle()
				if not walkTo(COORDS.Job, token) then
					if fn21() then continue end
					return
				end
				netSend("apply_for_job", 15, beacon)
				if not sleep(0.5, token) then return end

				-- 3) วนยกกล่อง -> ส่งกล่อง
				--    ส่งกล่องยังไม่เสร็จ = ถือกล่องเดิมอยู่ ต้องลองส่งซ้ำ ห้ามกลับไปยกกล่องใหม่
				local heldBoxes = 0 -- จำนวนกล่องที่ถืออยู่ (ยกได้สูงสุดตามเลเวล Stocker)
				local deliverFails = 0
				S.MaxDeliverFails = S.MaxDeliverFails or 6 -- ส่งไม่สำเร็จติดกันกี่ครั้งถึงยอมทิ้งกล่องนี้ไปยกใหม่
				while alive(token) do
					if fn21() then break end
					if heldBoxes <= 0 then
						-- [ฟาร์มผักพร้อมอาชีพ] แวะปลูก/เก็บผักเฉพาะตอนไม่ได้ถือกล่อง
						if LrapX_JobFarmTick then
							local okFarm, wentFarm = pcall(LrapX_JobFarmTick)
							if not alive(token) then return end
							-- [FIX กลับมาทำอาชีพหลังฟามผัก] ไปบ้าน/ปลูก/เก็บผักมาแล้ว ตัวละครไม่ได้อยู่ที่ร้านแล้ว -> เริ่มรอบ Stocker ใหม่ตั้งแต่ขับรถไปจุดจอด + สมัครงาน
							if okFarm and wentFarm == true then break end
						end
						if not alive(token) then return end
						-- ฝากเงินก่อนไปยกกล่องชุดใหม่ (ตอนนี้ไม่ได้ถือกล่อง) เมื่อเงินสดถึงขั้นต่ำที่ตั้งไว้
						if tbl4.StockerAutoDeposit and tick() >= (S.NextDepositTry or 0) then
							local cash = tonumber(tbl13:GetMoney()) or 0
							if cash >= math.max(1, tonumber(tbl4.StockerDepositMin) or 1) then
								local okDep = depositCash(token)
								if not alive(token) then return end
								if not okDep then S.NextDepositTry = tick() + 60 end -- ฝากไม่ได้ พักไว้ 1 นาทีค่อยลองใหม่ ไม่ให้เสียเวลาทุกรอบ
							end
						end
						local cap = S.GetCapacity()
						if not walkTo(COORDS.Box, token) then break end
						S.Snap = takeSnapshot() -- ถ่ายภาพโลกก่อนรับกล่อง เพื่อหาวงกลมจุดส่งที่โผล่ใหม่
						S.CurRing = nil
						S.RingQueue = {}
						S.RingSettle = 0 -- ไม่ใช้คิววงกลมแล้ว (เดาผิดจุด) ใช้การตามวงกลมของกล่องถัดไปแทน
						S.LastRingPos = nil
						S.RingPart = nil
						for _ = 1, cap do
							pcall(function()
								if typeof(fireproximityprompt) == "function" then
									fireproximityprompt(boxPrompt)
								else
									boxPrompt:InputHoldBegin()
									task.wait(math.max(boxPrompt.HoldDuration, 0.2) + 0.1)
									boxPrompt:InputHoldEnd()
								end
							end)
							heldBoxes += 1
							if not sleep(cap > 1 and S.PickGap or 0.3, token) then return end
						end
						deliverFails = 0
					end
					local stillAlive, completed = deliverBox(shelves, token, heldBoxes > 1)
					if not stillAlive then break end
					if completed then
						-- ส่งเสร็จ 1 กล่อง: ถ้ายังถือเหลือ ส่งต่อให้หมด แล้วค่อยกลับไปยกกล่องใหม่
						heldBoxes -= 1
						S.LastRingPos = S.CurRing -- จำจุดที่เพิ่งส่ง เพื่อรอวงกลมจุดใหม่ของกล่องถัดไป
						S.CurRing = nil
						deliverFails = 0
					else
						deliverFails += 1
						LrapX_print("[LrapX Stocker] ส่งกล่องยังไม่เสร็จ ลองส่งซ้ำ (" .. deliverFails .. "/" .. S.MaxDeliverFails .. ")")
						if deliverFails >= S.MaxDeliverFails then
							heldBoxes = 0 -- ส่งไม่ได้จริง ๆ: ยอมกลับไปยกกล่องใหม่
							S.CurRing = nil
						end
					end
					if not sleep(0.25, token) then return end
				end
			end
		end

		S.Toggle = function(enabled)
			if enabled then
				if S.Running then return end
				if tbl4.AutoFarmActive then
					note("Turn off Auto Farm first")
					if tbl7 and tbl7.AutoStockerToggle then tbl7.AutoStockerToggle:Set(false) end
					return
				end
				if LrapX_Swiper and LrapX_Swiper.Running then
					note("Turn off Auto Swiper first")
					if tbl7 and tbl7.AutoStockerToggle then tbl7.AutoStockerToggle:Set(false) end
					return
				end
				S.Running = true
				S.Token += 1
				local token = S.Token
				task.spawn(function()
					-- [FIX ไปเช่าบ้านก่อน Stocker] ถ้า Stocker เริ่มเองตอนโหลด (จำค่าเปิดไว้) LrapX_JobFarmEnsure ยังเป็น nil -> เดิมข้ามการเช่าบ้านไปเลย
					-- ตอนนี้: รอให้ประกาศเสร็จ (สูงสุด 20 วิ) แล้วเช่าบ้าน/ปลูกผักให้เสร็จก่อน ค่อยเริ่มอาชีพ (เหมือน Swiper)
					local waitFn = os.clock()
					while not LrapX_JobFarmEnsure and S.Running and S.Token == token and os.clock() - waitFn < 20 do task.wait(0.25) end
					if not (S.Running and S.Token == token) then return end
					if tbl4.FarmingEnabled == true then LrapX_JobFarmPending = true end -- เช่าบ้านรอบนี้ไม่สำเร็จ -> ให้ลูป Stocker ไปเช่าต่อรอบแรก
					if LrapX_JobFarmEnsure then pcall(LrapX_JobFarmEnsure, function() return S.Running and S.Token == token end) elseif LrapX_JobFarmNow then pcall(LrapX_JobFarmNow) end
					local ok, err = pcall(runStocker, token)
					LrapX_SmartMoving = false
					if not ok then LrapX_warn("[LrapX Hub] Auto Stocker error: " .. tostring(err)) end
					if S.Token == token then
						S.Running = false
						if tbl7 and tbl7.AutoStockerToggle then pcall(function() tbl7.AutoStockerToggle:Set(false) end) end
					end
				end)
			else
				S.Running = false
				S.Token += 1
				LrapX_SmartMoving = false
			end
		end
	end

	-- ===== Swiper (แท็บ Swiper) =====
	-- วนลูป: ซื้อชิปแฮ็ก (HackToolBasic/Pro/Ultimate) -> หาตู้ ATM ที่ใกล้ที่สุด -> ลงรถ -> วาปไปหน้าตู้ -> แฮ็ก -> เล่นมินิเกม
	--       -> ไปตู้ถัดไปที่ใกล้ที่สุด ทำต่อจนชิปหมด -> ไปซื้อชิปใหม่แล้วทำต่อ
	do
		LrapX_Swiper = LrapX_Swiper or {}
		local S = LrapX_Swiper
		local CHIPS = {
			{ Name = "HackToolBasic", Level = 1, Price = 10 },
			{ Name = "HackToolPro", Level = 12, Price = 150 },
			{ Name = "HackToolUltimate", Level = 50, Price = 350 },
		}
		-- จุดซื้อชิป: X/Z ตามที่กำหนด ส่วนความสูง (Y) เท่าจุดซื้อเหยื่อ (251.81)
		local SHOP_POS = Vector3.new(-213.197, 251.81, 387.265)
		local ATM_COOLDOWN = 90 -- วินาทีที่พักตู้หลังแฮ็กแล้ว ไม่ให้วนกลับมาตู้เดิม
		S.Running = false
		S.Token = S.Token or 0
		S.Hacked = S.Hacked or 0
		local atmCool = setmetatable({}, { __mode = "k" })
		local antiCount = setmetatable({}, { __mode = "k" }) -- จำนวนครั้งที่โดน anti-noclip ที่ตู้นี้

		-- [FIX ติด anti noclip ตอนไปแฮ็กตู้แล้วบัค] ตัวจัดการเดิมดูแลแค่ฟามตกปลา ฝั่ง Swiper ไม่มี : พอโดนเตือน ตัวละครค้าง (ตรึง/noclip/ท่าลอย) ตำแหน่งไม่ตรงตู้ คำสั่งแฮ็กถูกเซิร์ฟเวอร์ทิ้งทุกรอบ
		-- ตอนนี้ดักการแจ้งเตือนแล้วจดเวลาไว้ที่ S.AntiHitAt ให้ goToATM/hackATM เรียกกู้คืน (ปลดตรึง -> รอ -> ขึ้นรถ -> วาปใหม่ ; โดนซ้ำที่ตู้เดิมข้ามตู้นั้น)
		S.AntiHitAt = 0
		task.spawn(function()
			pcall(function()
				local sendRemote = ReplicatedStorage:WaitForChild("Remotes"):WaitForChild("Send")
				sendRemote.OnClientEvent:Connect(function(arg, ...)
					if arg ~= "notification" then return end
					local str = string.lower(tostring(({ ... })[2] or ""))
					for _, w in ipairs({ "anti noclip", "teleport detected", "anti teleport", "invalid position", "suspicious movement" }) do
						if string.find(str, w, 1, true) then
							if S.Running then S.AntiHitAt = tick() end
							break
						end
					end
				end)
			end)
		end)

		local function alive(token)
			return S.Running and S.Token == token and not flag3
		end
		local function note(msg)
			pcall(function() ShowToast("LrapX Hub", msg) end)
		end
		local function setLive(key, text)
			pcall(function()
				local live = LrapX_SwiperLive
				if live and live[key] then live[key].Text = tostring(text) end
			end)
		end
		local function sleep(sec, token)
			local t0 = tick()
			while tick() - t0 < sec do
				if not alive(token) then return false end
				task.wait(0.05)
			end
			return alive(token)
		end
		local function zeroVel(model)
			for _, p in ipairs(model:GetDescendants()) do
				if p:IsA("BasePart") then
					p.AssemblyLinearVelocity = Vector3.zero
					p.AssemblyAngularVelocity = Vector3.zero
				end
			end
		end
		local function netSend(name, fallbackId, ...)
			if LrapX_ActivityRemotes and LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end -- [Ground Activity]
			local args = { ... }
			local ok = pcall(function() Net.send(name, unpack(args)) end)
			if not ok then
				pcall(function()
					game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Send"):FireServer(fallbackId, name, unpack(args))
				end)
			end
		end

		-- ===== เลเวลสกิลแฮ็ก (ใช้เลือกชิปแบบ Smart Select) =====
		-- ตั้งเลขเองได้ที่ LrapX_HackLevelOverride (nil = อ่านเอง)
		LrapX_HackLevelOverride = LrapX_HackLevelOverride or nil
		local function hackLevel()
			local ov = tonumber(LrapX_HackLevelOverride)
			if ov and ov >= 1 then return math.floor(ov) end
			local lv = 0
			pcall(function() lv = tonumber(tbl13:GetSkill("Hack")) or 0 end)
			if lv <= 0 then
				pcall(function()
					if Data and type(Data.xp) == "table" and XPFormula and type(XPFormula.xp_to_level) == "function" then
						for k, v in pairs(Data.xp) do
							if type(v) == "number" and string.find(string.lower(tostring(k)), "hack", 1, true) then
								local l = tonumber(XPFormula.xp_to_level(v))
								if l and l > lv then lv = math.floor(l) end
							end
						end
					end
				end)
			end
			return lv
		end

		-- นับชิปในกระเป๋า (นับเฉพาะของที่อยู่กับตัว)
		local function chipCount(name)
			local n = 0
			if ItemUtils and Data and type(ItemUtils.iterate_through_items) == "function" then
				pcall(function()
					ItemUtils.iterate_through_items(Data, function(item)
						if not item or not item.name then return end
						if item.location and item.location ~= "hand" then return end
						if tostring(item.name) == name then
							n += tonumber(item.amount or item.count or item.quantity) or 1
						end
					end)
				end)
			end
			return n
		end
		local function totalChips()
			local n = 0
			for _, c in ipairs(CHIPS) do n += chipCount(c.Name) end
			return n
		end
		local function chipInfo(name)
			for _, c in ipairs(CHIPS) do if c.Name == name then return c end end
			return CHIPS[1]
		end
		-- ชิปที่จะใช้แฮ็ก: เลือกเอง = ชิปนั้น / Smart Select = ชิปที่ดีที่สุดที่มีในกระเป๋าและเลเวลถึง
		local function chipToUse()
			local sel = tbl4.SwiperChip or "Smart Select"
			if sel ~= "Smart Select" then
				local c = chipInfo(sel)
				if chipCount(c.Name) > 0 then return c.Name end
				return nil
			end
			local lvl = hackLevel()
			for i = #CHIPS, 1, -1 do
				local c = CHIPS[i]
				if (lvl <= 0 or lvl >= c.Level) and chipCount(c.Name) > 0 then return c.Name end
			end
			return nil
		end
		-- ชิปที่จะซื้อ: เลือกเอง = ชิปนั้น / Smart Select = ชิปที่ดีที่สุดที่เลเวลถึงและเงินพอซื้ออย่างน้อย 1 ชิ้น
		local function chipToBuy()
			local sel = tbl4.SwiperChip or "Smart Select"
			if sel ~= "Smart Select" then return chipInfo(sel) end
			local lvl = math.max(hackLevel(), 1)
			local cash = (tbl13:GetMoney() or 0) + (tbl13:GetBankMoney() or 0)
			for i = #CHIPS, 1, -1 do
				local c = CHIPS[i]
				if lvl >= c.Level and cash >= c.Price then return c end
			end
			return CHIPS[1]
		end

		-- ===== การเดินทาง (คัดลอกแนวทางเดียวกับ Auto Stocker: ขับใต้ดิน -> ยกรถขึ้น -> ลงรถ) =====
		local driveUndergroundStraight
		local function driveUnderground(veh, target, token, travelY, abortIf)
			if not (veh and veh.PrimaryPart) then return false end
			local okDrive = false
			LrapX_StockerDriving = true
			local ok, err = pcall(function()
				tbl13:Drive(veh, Vector3.new(target.X, travelY or n7, target.Z), function() return alive(token) and not (abortIf and abortIf()) end)
			end)
			LrapX_StockerDriving = false
			-- [เปลี่ยนตู้กลางทาง] ตู้ที่จะไปมีคนอื่นใช้อยู่ = เลิกขับไปตู้นี้ทันที
			if abortIf and abortIf() then return false end
			if ok and veh.PrimaryPart then
				local pp = veh.PrimaryPart.Position
				okDrive = (Vector3.new(pp.X, 0, pp.Z) - Vector3.new(target.X, 0, target.Z)).Magnitude <= 8
			end
			if not ok then LrapX_warn("[LrapX Swiper] Drive error: " .. tostring(err)) end
			if not alive(token) then return false end
			if okDrive then return true end
			return driveUndergroundStraight(veh, target, token, travelY)
		end
		driveUndergroundStraight = function(veh, target, token, travelY)
			local travelLevel = travelY or n7
			if not (veh and veh.PrimaryPart) then return false end
			tbl13:CreateHiddenPlatform(veh)
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(veh)
				task.wait(0.1)
			end
			local startY = veh.PrimaryPart.Position.Y
			local vertDur = math.max(math.abs(travelLevel - startY) / 16, 0.8)
			local speed = tbl4.VehicleSpeed or 55
			local t0 = tick()
			local last = t0
			local frameN = 0
			while alive(token) do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then return false end
				if tick() - t0 > 120 then return false end
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				local a = math.clamp((tick() - t0) / vertDur, 0, 1)
				a = a * a * (3 - 2 * a)
				local y = startY + (travelLevel - startY) * a
				local pos = veh.PrimaryPart.Position
				local delta = Vector3.new(target.X - pos.X, 0, target.Z - pos.Z)
				if delta.Magnitude <= 4 and a >= 1 then break end
				local now = tick()
				local step = math.min(speed * math.clamp(now - last, 0, 0.1), delta.Magnitude)
				local dir = delta.Magnitude > 0.05 and delta.Unit or Vector3.zero
				veh:PivotTo(LrapX_VehFaceCF(veh, Vector3.new(pos.X + dir.X * step, y, pos.Z + dir.Z * step), dir))
				frameN += 1
				if frameN % 2 == 0 then tbl13:UpdateHiddenPlatform(veh) end
				zeroVel(veh)
				last = now
			end
			return alive(token)
		end
		local function liftVehicle(veh, targetY, token)
			if not (veh and veh.Parent and veh.PrimaryPart) then return false end
			if LrapX_VehRelease then pcall(LrapX_VehRelease) end
			local pv = veh:GetPivot()
			local rot = pv - pv.Position
			local startY = pv.Position.Y
			local dur = math.max(math.abs(targetY - startY) / 16, 0.8)
			local t0 = tick()
			while alive(token) do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then return false end
				local a = math.clamp((tick() - t0) / dur, 0, 1)
				a = a * a * (3 - 2 * a)
				veh:PivotTo(CFrame.new(pv.Position.X, startY + (targetY - startY) * a, pv.Position.Z) * rot)
				zeroVel(veh)
				tbl13:UpdateHiddenPlatform(veh)
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				if a >= 1 then break end
			end
			task.wait(0.15)
			return alive(token)
		end
		local function exitVehicle()
			if humanoid and humanoid.Sit then
				if LrapX_VehRelease then pcall(LrapX_VehRelease) end
				pcall(function() Net.get("exit_seat") end)
				task.wait(0.15)
				if humanoid and humanoid.Sit then humanoid.Sit = false end
				-- [FIX ติดในรถแล้ววาปติด noclip] รอจนลงจากรถจริง ๆ (สูงสุด ~1.5 วิ) ค่อยวาป
				local t0 = tick()
				while humanoid and humanoid.Sit and tick() - t0 < 1.5 do
					humanoid.Sit = false
					pcall(function() humanoid:ChangeState(Enum.HumanoidStateType.Jumping) end)
					-- [กันติดเบาะ] ยังไม่หลุดเกิน 0.5 วิ ลบ SeatWeld ฝั่งเรา
					if tick() - t0 > 0.5 then
						pcall(function()
							local sp = humanoid.SeatPart
							local w = sp and sp:FindFirstChild("SeatWeld")
							if w then w:Destroy() end
						end)
					end
					task.wait(0.1)
				end
				task.wait(0.1)
			end
		end
		local function teleportRoot(pos)
			for _ = 1, 3 do
				if not humanoidRootPart then return false end
				humanoidRootPart.CFrame = CFrame.new(pos)
				humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
				humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
				task.wait(0.05)
			end
			return true
		end

		-- ยืนหน้าตู้: วาปที่ความสูงเท่าตู้ (Y ของ Area) + noclip + ตรึงตัวไว้ ไม่ให้ติดหลังคา/ตกทะลุพื้น ; ปลดเมื่อขึ้นรถหรือหยุด
		local noclipConn
		local noclipSaved = {} -- ชิ้นส่วนที่เราปิด CanCollide ไว้ (จำไว้คืนค่าให้ครบตอนปลด)
		-- [FIX ติด noclip] เดิมตอนปลดคืนค่าแค่ HumanoidRootPart ส่วนอื่นของตัว (หัว/ลำตัว/แขนขา) ที่เราปิดไว้ไม่ถูกคืน ทำให้ตัวยังทะลุอยู่
		local function restoreCollide()
			for p in pairs(noclipSaved) do
				pcall(function() if p and p.Parent then p.CanCollide = true end end)
				noclipSaved[p] = nil
			end
			pcall(function()
				local ch = humanoidRootPart and humanoidRootPart.Parent
				if not ch then return end
				-- ชิ้นส่วนหลักที่ตามปกติต้องชนพื้น (ตอนนั่งรถระบบอาจปิดไว้ก่อนเราเปิด noclip เลยไม่อยู่ในรายการที่จำไว้)
				for _, nm in ipairs({ "HumanoidRootPart", "Head", "Torso", "UpperTorso", "LowerTorso" }) do
					local part = ch:FindFirstChild(nm)
					if part and part:IsA("BasePart") then part.CanCollide = true end
				end
			end)
		end
		local function setNoclip(on)
			S.NoClip = on and true or false
			if on and not noclipConn then
				noclipConn = RunService.Stepped:Connect(function()
					if not S.NoClip then return end
					local ch = humanoidRootPart and humanoidRootPart.Parent
					if not ch then return end
					for _, p in ipairs(ch:GetDescendants()) do
						if p:IsA("BasePart") and p.CanCollide then
							noclipSaved[p] = true
							p.CanCollide = false
						end
					end
				end)
			elseif not on then
				if noclipConn then
					noclipConn:Disconnect()
					noclipConn = nil
				end
				restoreCollide()
				-- Humanoid/ระบบรถอาจปิดการชนซ้ำทันทีหลังปลด -> คืนอีกรอบหลังจากนั้นเล็กน้อย
				task.delay(0.25, function() if not S.NoClip then restoreCollide() end end)
			end
		end

		-- [ท่าลอยฟ้า] ตอนยืนหน้าตู้แฮ็ก บังคับ Humanoid ให้อยู่สถานะ Freefall ตลอด ตัวจะทำท่าลอย/ตกเหมือนอยู่กลางอากาศ
		-- แม้จะยืนอยู่บนพื้น (ตรึงตัวไว้ไม่ให้ร่วงจริง) ; ปลดเมื่อขึ้นรถหรือหยุด
		local airPoseConn
		local function setAirPose(on)
			if on and not airPoseConn then
				airPoseConn = RunService.Heartbeat:Connect(function()
					pcall(function()
						if humanoid and humanoid.Health > 0 and not humanoid.Sit then
							humanoid:ChangeState(Enum.HumanoidStateType.Freefall)
						end
					end)
				end)
			elseif not on and airPoseConn then
				airPoseConn:Disconnect()
				airPoseConn = nil
			end
		end
		-- [FIX รถหล่นใต้แมพตอนลงไปแฮ็ก] แท่นล่องหนเป็นของฝั่งเราคนเดียว (เซิร์ฟเวอร์ไม่เห็น) พอลงจากรถ/วาปออกไป รถไม่มีคนนั่งคุมฟิสิกส์
		-- รถเลยตกทะลุแท่นลงใต้แมพ -> ตรึงรถ (Anchored ฝั่งเรา) ตั้งแต่ก่อนลงรถ แล้วคอยดึงรถ+แท่นกลับที่เดิมทุกเฟรมจนกว่าจะกลับมาขึ้นรถ
		-- ใช้ระบบตรึงของตัวเอง (ไม่ใช้ LrapX_VehLock เพราะ Heartbeat เดิมจะปล่อยทันทีเมื่อไม่ได้นั่งรถ) ; ปลดอัตโนมัติใน releaseHold() ตอนกลับไปขึ้นรถ/หยุดฟาร์ม
		local carAnch, carKeepConn, carKeepVeh, carKeepCF, carKeepLog, carKeepATM = {}, nil, nil, nil, 0, nil
		local function unlockCar()
			if carKeepConn then carKeepConn:Disconnect() carKeepConn = nil end
			local v = carKeepVeh
			carKeepVeh, carKeepCF, carKeepATM = nil, nil, nil
			for part, was in pairs(carAnch) do
				pcall(function()
					if part and part.Parent then
						part.AssemblyLinearVelocity = Vector3.zero
						part.AssemblyAngularVelocity = Vector3.zero
						part.Anchored = was
					end
				end)
				carAnch[part] = nil
			end
			if v and v.Parent then pcall(function() tbl13:UpdateHiddenPlatform(v) end) end
		end
		local function lockCar(veh, atm)
			if not (veh and veh.Parent and veh.PrimaryPart) then return end
			if carKeepVeh == veh and carKeepConn then return end
			unlockCar()
			carKeepVeh = veh
			carKeepCF = veh:GetPivot()
			carKeepATM = atm
			local fellMarked = false
			pcall(function() tbl13:CreateHiddenPlatform(veh) end)
			local function anchorAll()
				for _, d in ipairs(veh:GetDescendants()) do
					if d:IsA("BasePart") then
						if carAnch[d] == nil then carAnch[d] = d.Anchored end
						d.AssemblyLinearVelocity = Vector3.zero
						d.AssemblyAngularVelocity = Vector3.zero
						d.Anchored = true
					end
				end
			end
			anchorAll()
			carKeepConn = RunService.Heartbeat:Connect(function()
				pcall(function()
					if carKeepVeh ~= veh or not veh.Parent then
						unlockCar()
						return
					end
					-- ถ้ารถหลุดจากจุดเดิม (ตก/ถูกดึง/ถูกปลดตรึง) ดึงกลับ + ตรึงใหม่
					local moved = (veh:GetPivot().Position - carKeepCF.Position).Magnitude > 0.5
					local loose = false
					for _, d in ipairs(veh:GetDescendants()) do
						if d:IsA("BasePart") and not d.Anchored then loose = true break end
					end
					if loose then anchorAll() end
					-- [FIX รถตกใต้แมพที่ตู้เดิม] รถหล่นต่ำกว่าจุดจอด > 3 stud = ตู้นี้มีปัญหา : ดึงรถกลับ + จำไว้ว่าตู้นี้รถตก แล้วไม่ไปตู้นี้อีก (ทั้งแฮ็ก/ฝาก/ถอน)
					if moved and carKeepATM and not fellMarked and (carKeepCF.Position.Y - veh:GetPivot().Position.Y) > 3 then
						fellMarked = true
						local a = carKeepATM
						atmCool[a] = tick() + 86400
						pcall(function() LrapX_ATMBad[a] = tick() + 86400 end)
						pcall(function()
							LrapX_print("[LrapX Swiper] รถตกใต้แมพที่ตู้", a.Name, "พิกัด", tostring(a:FindFirstChild("Area") and a.Area.Position), "-> ข้ามตู้นี้ตลอดเซสชัน (อยากข้ามถาวรใส่พิกัดใน LrapX_SwiperSkipPositions)")
						end)
					end
					if moved or loose then
						if tick() - (carKeepLog or 0) > 1 then
							carKeepLog = tick()
							local pf = workspace:FindFirstChild("HiddenFlightPlatform")
							LrapX_print("[LrapX DEBUG] รถหลุดตอนแฮ็ก | moved=", moved, "loose=", loose, "carY=", math.floor(veh:GetPivot().Position.Y), "savedY=", math.floor(carKeepCF.Position.Y), "แท่นมี=", pf ~= nil, "นั่งอยู่=", humanoid and humanoid.Sit)
						end
					end
					if moved then veh:PivotTo(carKeepCF) end
					-- แท่นใต้รถ: สร้างใหม่ถ้าหาย / จัดให้อยู่ใต้รถทุกเฟรม
					tbl13:CreateHiddenPlatform(veh)
				end)
			end)
		end
		local function releaseHold()
			unlockCar()
			setAirPose(false)
			pcall(function() if humanoidRootPart then humanoidRootPart.Anchored = false end end)
			setNoclip(false)
		end
		-- [FIX ลอยสูงเกิน] หาพื้นจริงใต้ตู้ด้วย Raycast แล้วยืนที่ความสูงปกติของตัวละคร (HipHeight + ครึ่งความสูง HRP)
		-- เดิมวาปไปที่ Y ของ Area ตรง ๆ แล้วตรึงตัวไว้ ถ้า Area ลอยสูงกว่าพื้น ตัวละครจะลอย
		local function standPos(pos, ignoreModel)
			local result = pos
			pcall(function()
				local hum = humanoid
				local hrp = humanoidRootPart
				local stand = ((hum and hum.HipHeight) or 2) + ((hrp and hrp.Size.Y / 2) or 1)
				local params = RaycastParams.new()
				params.FilterType = Enum.RaycastFilterType.Exclude
				local ignore = {}
				if hrp and hrp.Parent then ignore[#ignore + 1] = hrp.Parent end
				local veh = nil
				pcall(function() veh = tbl13:GetOwnedVehicle() end)
				if veh then ignore[#ignore + 1] = veh end
				-- [FIX บางตู้ไม่แฮ็ก] ไม่ให้ Raycast ชนตัวตู้เอง/ชิ้นส่วนที่ไม่มี collision (เช่น Area) แล้วไปยืนบนหลังตู้/ผิดที่
				if ignoreModel then ignore[#ignore + 1] = ignoreModel end
				params.RespectCanCollide = true
				params.FilterDescendantsInstances = ignore
				local hit = workspace:Raycast(pos + Vector3.new(0, 2, 0), Vector3.new(0, -40, 0), params)
				if hit then
					local y = hit.Position.Y + stand + 0.2 -- +0.2 stud เหนือพื้นปกติ
					-- พื้นที่เจอห่างจาก Area มากผิดปกติ (ชั้นอื่น/หลังคา/ของวางบังตู้นี้) = ไม่เชื่อ ใช้ตำแหน่ง Area เดิม
					if math.abs(y - pos.Y) <= 6 then
						result = Vector3.new(pos.X, y, pos.Z)
					end
				end
			end)
			return result
		end
		-- [FIX รถชิดพื้น] หาพื้นใต้ตู้ แล้วคืนค่า Y ของ pivot รถที่ทำให้ล้อแตะพื้น (พื้น + ครึ่งความสูงตัวรถ)
		local function vehicleGroundY(veh, pos, fallbackY, ignoreModel)
			local y = fallbackY
			pcall(function()
				local params = RaycastParams.new()
				params.FilterType = Enum.RaycastFilterType.Exclude
				local ignore = { veh }
				if humanoidRootPart and humanoidRootPart.Parent then ignore[#ignore + 1] = humanoidRootPart.Parent end
				if ignoreModel then ignore[#ignore + 1] = ignoreModel end
				params.RespectCanCollide = true
				params.FilterDescendantsInstances = ignore
				local hit = workspace:Raycast(pos + Vector3.new(0, 2, 0), Vector3.new(0, -60, 0), params)
				if hit then
					local half = veh:GetExtentsSize().Y / 2
					local pv = veh:GetPivot()
					local bb, bsize = veh:GetBoundingBox()
					local pivotToCenter = bb.Position.Y - pv.Position.Y
					y = hit.Position.Y + half - pivotToCenter
				end
			end)
			return y
		end
		local function holdAt(pos, raw, ignoreModel)
			setNoclip(true)
			pcall(function() if humanoidRootPart then humanoidRootPart.Anchored = false end end)
			local target = raw and pos or standPos(pos, ignoreModel) -- ปกติยืนบนพื้น ; raw = วาปที่ Y ของ Area ตรง ๆ (ใช้สำรองตอนแฮ็กไม่ติด)
			local ok = teleportRoot(target)
			-- [FIX วาปไปตู้แล้วแฮ็กตู้ปัจจุบันไม่ได้] ตัวที่ถูกตรึง (Anchored) จะไม่ส่งตำแหน่งใหม่ให้เซิร์ฟเวอร์ ถ้าตรึงทันทีหลังวาป
			-- เซิร์ฟเวอร์อาจยังเห็นเราอยู่ตู้/จุดก่อนหน้า (ห่างจากตู้นี้) แล้วทิ้งคำสั่งแฮ็ก -> ปล่อยให้ตำแหน่งซิงก์ก่อน ค่อยวางซ้ำที่เดิมแล้วตรึง
			task.wait(0.35)
			pcall(function()
				if humanoidRootPart then
					humanoidRootPart.CFrame = CFrame.new(target)
					humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
					humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
				end
			end)
			pcall(function() if humanoidRootPart then humanoidRootPart.Anchored = true end end)
			setAirPose(true)
			return ok
		end

		-- ขึ้นรถเองโดยตรง: วาปตัวไปที่รถแล้วกดขึ้น (ไม่ดึงรถมาหาตัว) ; ถ้าขึ้นไม่ได้ค่อยปล่อยให้ระบบเดิมดึงรถมาให้
		local function boardVehicle(token)
			releaseHold()
			if humanoid and humanoid.Sit then return true end
			if not tbl4.UseVehicle then return false end
			local veh = tbl13:GetOwnedVehicle()
			if not (veh and veh.Parent) then return false end
			if not veh.PrimaryPart then veh.PrimaryPart = veh:FindFirstChildWhichIsA("BasePart") end
			if not veh.PrimaryPart then return false end
			if LrapX_VehRelease then pcall(LrapX_VehRelease) end
			setLive("Status", "Boarding vehicle")
			for _ = 1, 3 do
				if not alive(token) then return false end
				teleportRoot(veh.PrimaryPart.Position + Vector3.new(0, 4, 0))
				for _ = 1, 4 do
					pcall(function()
						for _, d in pairs(veh.PrimaryPart:GetDescendants()) do
							if d:IsA("ProximityPrompt") then fireproximityprompt(d) end
						end
					end)
					task.wait(0.25)
					if humanoid and humanoid.Sit then
						pcall(function() Net.send("lock_vehicle", veh, true) end)
						return true
					end
				end
			end
			return false -- ขึ้นไม่ได้: EnterVehicle เดิมจะดึงรถมาหาตัวให้เอง
		end

		-- กู้คืนหลังโดน anti-noclip : ปลดทุกอย่างที่ตรึง/noclip/ท่าลอย -> รอเซิร์ฟเวอร์ปรับตำแหน่ง -> ขึ้นรถ (รีเซ็ตตำแหน่งที่เซิร์ฟเวอร์เห็น)
		-- คืน "retry" = ให้วาปมาแฮ็กตู้เดิมใหม่ ; "skip" = โดนซ้ำที่ตู้เดิม พักตู้นี้ไว้นาน ๆ แล้วไปตู้อื่น ; false = หยุดฟาร์ม
		local function recoverAnti(atm, token)
			S.AntiHitAt = 0
			antiCount[atm] = (antiCount[atm] or 0) + 1
			setLive("Status", "Anti-noclip hit, recovering")
			LrapX_print("[LrapX Swiper] โดน anti-noclip ที่ตู้", atm and atm.Name or "?", "ครั้งที่", antiCount[atm])
			releaseHold()
			if not sleep(3, token) then return false end
			boardVehicle(token)
			if not sleep(1, token) then return false end
			S.AntiHitAt = 0
			if antiCount[atm] >= 2 then
				antiCount[atm] = 0
				atmCool[atm] = tick() + 600
				pcall(function() LrapX_ATMBad[atm] = tick() + 600 end)
				return "skip"
			end
			return "retry"
		end

		-- ===== ตู้ ATM =====
		local function atmFolder()
			local map = workspace:FindFirstChild("Map")
			local props = map and map:FindFirstChild("Props")
			return (props and props:FindFirstChild("ATMs")) or workspace:FindFirstChild("ATMs", true)
		end
		local function atmBlocked(atm)
			local blocked = false
			pcall(function()
				for k, v in pairs(atm:GetAttributes()) do
					if type(v) == "boolean" and v == true then
						local lk = string.lower(tostring(k))
						for _, w in ipairs({ "busy", "inuse", "in_use", "occupied", "cooldown", "broken", "disabled", "hacked", "hacking", "destroyed" }) do
							if string.find(lk, w, 1, true) then blocked = true end
						end
					end
				end
			end)
			return blocked
		end
		-- ตู้ที่มีคนอื่นใช้/แฮ็กอยู่หรือไม่: สถานะตู้ไม่ว่าง หรือมีผู้เล่นอื่นยืนอยู่ใกล้ตู้ (รัศมี LrapX_ATMOtherRadius แนวราบ ค่าเริ่มต้น 6)
		local function atmTaken(atm)
			if not tbl13:IsATMAvailable(atm) then return true end
			local area = atm and atm:FindFirstChild("Area")
			if not area then return true end
			local rad = LrapX_ATMOtherRadius or 6
			for _, pl in ipairs(game:GetService("Players"):GetPlayers()) do
				if pl ~= localPlayer then
					local hrp = pl.Character and pl.Character:FindFirstChild("HumanoidRootPart")
					if hrp then
						local d = hrp.Position - area.Position
						if math.sqrt(d.X * d.X + d.Z * d.Z) <= rad and math.abs(d.Y) <= 12 then return true end
					end
				end
			end
			return false
		end
		-- ตู้ที่ใกล้ที่สุดจากตำแหน่งตัวละคร/รถ (ข้ามตู้ที่เพิ่งแฮ็กไป)
		local function nearestATM()
			local folder = atmFolder()
			if not folder or not humanoidRootPart then return nil end
			local rp = humanoidRootPart.Position
			local best, bestScore = nil, math.huge
			-- ตู้ที่ไม่ต้องไปตอนฟาร์มชิป: workspace.Map.Props.ATMs:GetChildren()[10] และ [11] (แก้เลขได้ที่ LrapX_SwiperSkipATMs)
			LrapX_SwiperSkipATMs = LrapX_SwiperSkipATMs or { [10] = true, [11] = true }
			LrapX_SwiperSkipPositions = LrapX_SwiperSkipPositions or {
				Vector3.new(-506.605, 256.675, 179.202),
				Vector3.new(-599.367, 258.133, -168.731),
			}
			LrapX_SwiperSkipRadius = LrapX_SwiperSkipRadius or 30
			for idx, atm in ipairs(folder:GetChildren()) do
				if LrapX_SwiperSkipATMs[idx] then continue end
				if atm:IsA("Model") and atm:FindFirstChild("Area") and (atmCool[atm] or 0) <= tick() and not atmTaken(atm) then
					local ap = atm.Area.Position
					-- [ข้ามตู้ตามพิกัด] ตู้ที่อยู่ใกล้พิกัดใน LrapX_SwiperSkipPositions (ในรัศมี LrapX_SwiperSkipRadius แนวราบ) ไม่ต้องไป
					local skipByPos = false
					for _, sp in ipairs(LrapX_SwiperSkipPositions) do
						local sx, sz = ap.X - sp.X, ap.Z - sp.Z
						if math.sqrt(sx * sx + sz * sz) <= LrapX_SwiperSkipRadius then skipByPos = true break end
					end
					if skipByPos then continue end
					local dx, dz = ap.X - rp.X, ap.Z - rp.Z
					local score = math.sqrt(dx * dx + dz * dz) + 0.3 * math.abs(ap.Y - rp.Y)
					if score < bestScore then best, bestScore = atm, score end
				end
			end
			return best
		end
		-- หาจุดจอดรถที่ไม่ซ้อนกับของแข็ง : ลองความสูงที่ตั้งไว้ก่อน (ถ้าโล่งก็ใช้เลย เหมือนเดิม) ไม่โล่งค่อยลองขยับความสูง แล้วขยับข้างไม่เกิน ~8 stud
		-- ปิดเช็กได้ด้วย LrapX_ATMClearCheck = false
		local function pickClearSpot(veh, baseY)
			local bestDX, bestDZ, bestY, found = 0, 0, baseY, false
			if LrapX_ATMClearCheck == false then return bestDX, bestDZ, bestY, true end
			pcall(function()
				local pv = veh:GetPivot()
				local bbCF, bbSize = veh:GetBoundingBox()
				local offset = bbCF.Position - pv.Position
				local rot = bbCF - bbCF.Position
				local params = OverlapParams.new()
				params.FilterType = Enum.RaycastFilterType.Exclude
				params.RespectCanCollide = true
				local ignore = { veh }
				local ch = humanoidRootPart and humanoidRootPart.Parent
				if ch then ignore[#ignore + 1] = ch end
				for _, o in ipairs(workspace:GetChildren()) do
					if o.Name == "HiddenFlightPlatform" then ignore[#ignore + 1] = o end
				end
				params.FilterDescendantsInstances = ignore
				local size = bbSize + Vector3.new(2, 2, 2)
				local function clear(dx, dz, y)
					local center = Vector3.new(pv.Position.X + dx, y, pv.Position.Z + dz) + offset
					return #workspace:GetPartBoundsInBox(CFrame.new(center) * rot, size, params) == 0
				end
				local lat = { { 0, 0 }, { 6, 0 }, { -6, 0 }, { 0, 6 }, { 0, -6 }, { 8, 8 }, { -8, 8 }, { 8, -8 }, { -8, -8 } }
				local yoff = { 0, 1, -1, 2, -2, 3, -3, 4, -4, 6, -6 }
				for _, l in ipairs(lat) do
					for _, yo in ipairs(yoff) do
						local y = baseY + yo
						if y >= n7 + 1 and y <= LrapX_ActivityY() + 6 and clear(l[1], l[2], y) then
							bestDX, bestDZ, bestY, found = l[1], l[2], y, true
							return
						end
					end
				end
			end)
			return bestDX, bestDZ, bestY, found
		end
		-- ลงรถแล้ววาปไปหน้าตู้
		local function goToATM(atm, token)
			local goStart = tick()
			local area = atm and atm:FindFirstChild("Area")
			if not area then return false end
			if atmTaken(atm) then return false end -- ตู้นี้มีคนใช้อยู่ ไปตู้อื่นแทน
			local lastChk, lastRes = 0, false
			local function taken()
				if tick() - lastChk > 0.5 then lastChk = tick() lastRes = atmTaken(atm) end
				return lastRes
			end
			-- ขับรถใต้ดินไปถึงตู้ก่อน (X/Z ของตู้) แล้วค่อยลงรถ + วาปไปหน้าตู้
			boardVehicle(token)
			local veh
			if tbl4.UseVehicle then veh = tbl13:EnsureVehicle() end
			if veh then
				setLive("Status", "Driving to ATM")
				LrapX_SmartMoving = true
				if LrapX_VehRelease then pcall(LrapX_VehRelease) end
				-- ขับใต้ดินไปถึงตู้ (เหมือนเดิม)
				local okDrive = driveUnderground(veh, area.Position, token, nil, taken)
				if atmTaken(atm) then LrapX_SmartMoving = false return false end
				-- [ความสูงเท่าตอนฝากเงิน] ตอนฝากเงิน QuickAction ยกรถขึ้นที่ 252 - n8 ; ถึงตู้แล้วยกรถขึ้นความสูงนี้ แล้วค่อยลงรถ + วาปไปหน้าตู้
				-- [ลดความสูงตอนถึงตู้] ลดลงอีก LrapX_ATMLowerStuds สเต็ป (ค่าเริ่มต้น 2) จากความสูงเดิม แล้วค่อยลงรถ + วาป (แก้เลขได้ ; 0 = เท่าเดิม)
				LrapX_ATMLowerStuds = LrapX_ATMLowerStuds or 6 -- [FIX] ลดเพิ่มอีก 2 สเต็ป (เดิม 2)
				if okDrive then
					-- [FIX ติดในรถ/ขาทะลุ/โดน anti noclip ตามตู้ที่มี 2 ตู้ติดกัน] เช็กว่าตัวรถที่ความสูงนี้ไม่ซ้อนกับของแข็งรอบตู้ ถ้าซ้อนให้ขยับความสูง/ขยับข้างเล็กน้อยไปจุดโล่ง
					-- [Ground Activity] เดิม 252 - n8 - ATMLowerStuds = 238 (ลึกใต้ดิน) ; ห้ามต่ำกว่าพื้นตอนฝากเงิน
					local baseY = LrapX_ActivityY() - (LrapX_ATMLowerStuds or 0)
					if LrapX_GroundActivity then baseY = math.max(baseY, LrapX_GroundActivityY or 251.81) end
					local dx, dz, liftY, foundClear = pickClearSpot(veh, baseY)
					if dx ~= 0 or dz ~= 0 then
						pcall(function()
							veh:PivotTo(veh:GetPivot() + Vector3.new(dx, 0, dz))
							zeroVel(veh)
							tbl13:UpdateHiddenPlatform(veh)
						end)
					end
					LrapX_print("[LrapX Swiper] จุดจอดรถหน้าตู้", atm.Name, "dx", dx, "dz", dz, "Y", liftY, "โล่ง =", foundClear)
					liftVehicle(veh, liftY, token)
				end
				LrapX_SmartMoving = false
				if not alive(token) then return false end
				if atmTaken(atm) then return false end
			end
			if veh and veh.Parent then lockCar(veh, atm) end -- [FIX] ตรึงรถก่อนลง กันรถหล่นใต้แมพตอนเราวาปไปแฮ็ก
			exitVehicle()
			if not alive(token) then return false end
			if atmTaken(atm) then return false end -- เพิ่งมีคนมาใช้ตู้นี้ ไม่วาปไป เปลี่ยนตู้
			-- [ขึ้นหลังคารถก่อน] ลงรถแล้วขึ้นไปยืนบนหลังคารถ รอให้ตำแหน่งซิงก์ แล้วค่อยวาปขึ้นไปแฮ็ก (ปิดได้ด้วย LrapX_ATMRoofStep = false)
			if veh and veh.Parent and LrapX_ATMRoofStep ~= false then
				pcall(function()
					local bbCF, bbSize = veh:GetBoundingBox()
					local top = bbCF.Position.Y + bbSize.Y / 2
					local stand = ((humanoid and humanoid.HipHeight) or 2) + ((humanoidRootPart and humanoidRootPart.Size.Y / 2) or 1)
					teleportRoot(Vector3.new(bbCF.Position.X, top + stand + 0.3, bbCF.Position.Z))
				end)
				task.wait(0.3)
				if not alive(token) then return false end
			end
			local okHold = holdAt(area.Position, false, atm)
			if not sleep(0.8, token) then return false end
			if (S.AntiHitAt or 0) >= goStart then
				recoverAnti(atm, token)
				return false -- ให้ลูปหลักเลือกตู้ใหม่ (ตู้เดิมถ้าโดนซ้ำจะถูกพัก)
			end
			return okHold
		end

		-- ===== มินิเกม (เหมือนตกปลา: กดเมื่อเข็มอยู่ในโซน) =====
		local mgMods
		local function minigames()
			if mgMods then return mgMods end
			mgMods = {}
			pcall(function()
				local folder = ReplicatedStorage.Modules.Game.Minigames
				for _, m in ipairs(folder:GetChildren()) do
					if m:IsA("ModuleScript") then
						local ok, mod = pcall(require, m)
						if ok and type(mod) == "table" then mgMods[#mgMods + 1] = mod end
					end
				end
			end)
			return mgMods
		end
		local function activeMinigame()
			for _, mod in ipairs(minigames()) do
				local on = false
				pcall(function() on = mod.enabled and mod.enabled.get and mod.enabled.get() == true end)
				if on then return mod end
			end
			return nil
		end
		local function clickMinigame()
			if LrapX_MinigameClick then
				pcall(LrapX_MinigameClick)
				return
			end
			pcall(function()
				local vim = game:GetService("VirtualInputManager")
				local cam = workspace.CurrentCamera
				local vs = cam and cam.ViewportSize or Vector2.new(400, 400)
				vim:SendMouseButtonEvent(vs.X * 0.5, vs.Y * 0.5, 0, true, game, 1)
				vim:SendMouseButtonEvent(vs.X * 0.5, vs.Y * 0.5, 0, false, game, 1)
			end)
		end
		-- รอให้มินิเกมขึ้น แล้วเล่นจนจบ; คืน true ถ้าเคยมีมินิเกมขึ้น
		local function playMinigame(token)
			local t0 = tick()
			local mod
			while alive(token) and tick() - t0 < 6 do
				mod = activeMinigame()
				if mod then break end
				task.wait(0.05)
			end
			if not mod then return false end
			pcall(function() if mod.tries and mod.tries.set then mod.tries.set(99) end end)
			local started = tick()
			local lastBlind = 0
			while alive(token) and tick() - started < 40 do
				local on = false
				pcall(function() on = mod.enabled.get() == true end)
				if not on then break end
				if mod.needle_pos and mod.target_pos and mod.target_size then
					local inZone = false
					pcall(function()
						local p = mod.needle_pos.get()
						local t = mod.target_pos.get()
						local h = mod.target_size.get() / 2
						inZone = p >= t - h and p <= t + h
					end)
					if inZone then clickMinigame() end
				elseif tick() - lastBlind > 0.2 then
					-- มินิเกมรูปแบบอื่นที่อ่านค่าเข็มไม่ได้: กดเป็นจังหวะ
					lastBlind = tick()
					clickMinigame()
				end
				RunService.Heartbeat:Wait()
			end
			return true
		end

		-- ฝากเงินสดทั้งหมดที่ตู้ที่ยืนอยู่ (เงินจากตู้ที่แฮ็กรอบก่อน) ก่อนแฮ็กตู้นี้
		local function depositHere(token)
			pcall(function() if humanoid then humanoid:UnequipTools() end end)
			local money = tbl13:GetMoney() or 0
			if money <= 0 then return true end
			setLive("Status", "Depositing $" .. money)
			for _ = 1, 2 do
				if not alive(token) then return false end
				-- ยิงแบบไม่รอผล (ถ้าเซิร์ฟเวอร์ไม่ตอบ Net.get จะค้างตรงนี้จนไม่ถึงขั้นแฮ็ก) แล้วเช็กจากเงินในมือเอา
				task.spawn(function() pcall(function() LrapX_ActGet("transfer_funds", "hand", "bank", money) end) end)
				task.wait(0.4)
				if (tbl13:GetMoney() or 0) < money then return true end
				task.wait(0.5)
				if (tbl13:GetMoney() or 0) < money then return true end
			end
			LrapX_print("[LrapX Swiper] ฝากเงินที่ตู้นี้ไม่สำเร็จ แฮ็กต่อเลย")
			return false
		end
		-- แฮ็กตู้ 1 ตู้ด้วยชิปที่เลือก (ใช้ได้ทุกตู้/ทุกชิป)
		-- ตู้แรกแฮ็กได้แต่ตู้ถัดไปเงียบ = คำสั่งถูกเซิร์ฟเวอร์ทิ้ง (ตำแหน่งยังไม่ซิงก์/ยังติดคูลดาวน์/มินิเกมเก่าค้าง)
		-- จึงรอให้มินิเกมเก่าจบ -> รอตำแหน่งซิงก์ -> ส่งคำสั่ง -> ถ้ามินิเกมไม่ขึ้นก็ส่งซ้ำ (สลับ Net.send / FireServer ตรง) อยู่ที่ตู้เดิม
		local function sendHack(atm, chip, attempt)
			if attempt % 2 == 1 then
				netSend("request_begin_hacking_3", 29, atm, chip)
			else
				pcall(function()
					game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Send"):FireServer(29, "request_begin_hacking_3", atm, chip)
				end)
			end
		end
		-- มีคนอื่นมาถึงตู้พร้อมเราแล้วแฮ็คตัดหน้า: สถานะตู้ไม่ว่าง หรือมีผู้เล่นอื่นยืนติดตู้ (รัศมี LrapX_ATMCutInRadius แนวราบ ค่าเริ่มต้น 4)
		-- เรียกเฉพาะตอนเรายังไม่ได้แฮ็กสำเร็จ (ชิปยังไม่ถูกใช้) จึงไม่เอาสถานะที่เกิดจากตัวเราเองมานับ
		local function otherCutIn(atm)
			if not atm or not atm.Parent then return true end
			if not tbl13:IsATMAvailable(atm) then return true end
			local area = atm:FindFirstChild("Area")
			if not area then return true end
			local rad = LrapX_ATMCutInRadius or 4
			for _, pl in ipairs(game:GetService("Players"):GetPlayers()) do
				if pl ~= localPlayer then
					local hrp = pl.Character and pl.Character:FindFirstChild("HumanoidRootPart")
					if hrp then
						local d = hrp.Position - area.Position
						if math.sqrt(d.X * d.X + d.Z * d.Z) <= rad and math.abs(d.Y) <= 12 then return true end
					end
				end
			end
			return false
		end
		local function hackATM(atm, chip, token)
			local before = chipCount(chip)
			-- มินิเกมรอบก่อนต้องจบสนิทก่อน
			local w0 = tick()
			while alive(token) and activeMinigame() and tick() - w0 < 8 do task.wait(0.1) end
			local area = atm:FindFirstChild("Area")
			local played = false
			local MAX_TRY = 6
			local hackStart = tick()
			for attempt = 1, MAX_TRY do
				if not alive(token) then return false end
				-- [FIX anti noclip] โดนเตือนระหว่างรอบก่อน/ตอนวาป = กู้คืนก่อน แล้วค่อยวาปมาแฮ็กใหม่ (หรือข้ามตู้ถ้าโดนซ้ำ)
				if (S.AntiHitAt or 0) >= hackStart then
					local r = recoverAnti(atm, token)
					hackStart = tick()
					if r ~= "retry" then return false end
				end
				-- ยืนอยู่หน้าตู้แล้ว (เพิ่งฝากเงินที่ตู้นี้) ไม่ต้องวาปซ้ำ ; วาปเฉพาะตอนที่หลุดห่างจากตู้เท่านั้น
				-- ยืนบนพื้นหน้าตู้ทุกครั้ง ไม่วาปสูงขึ้นเวลาแฮ็กไม่ติด
								local far = area and humanoidRootPart and (humanoidRootPart.Position - area.Position).Magnitude > 10
				if area and humanoidRootPart and far then
					if humanoid and humanoid.Sit then humanoid.Sit = false end
					holdAt(area.Position, false, atm)
					if not sleep(0.8, token) then return false end
				end
				-- รอให้ตำแหน่งตัวละครซิงก์กับเซิร์ฟเวอร์ก่อนส่งคำสั่งแฮ็ก (ครั้งแรกเดิมรอแค่ 0.1 วิ ทำให้คำสั่งถูกทิ้งเงียบ ๆ)
				if not sleep(attempt == 1 and 0.6 or 1.2, token) then return false end
				-- ก่อนส่งแฮ็ก ต้องอยู่ใกล้ตู้นี้จริง (หลุดไปอยู่ตู้อื่น/จุดเดิม = วาปมาใหม่) กันส่งคำสั่งของตู้ที่เราไม่ได้ยืนอยู่
				if area and humanoidRootPart and (humanoidRootPart.Position - area.Position).Magnitude > 12 then
					if humanoid and humanoid.Sit then humanoid.Sit = false end
					holdAt(area.Position, false, atm)
					if not sleep(0.5, token) then return false end
				end
				-- วาป/รอซิงก์เสร็จแล้วแต่โดนเตือน = ตำแหน่งที่เซิร์ฟเวอร์เห็นไม่ตรงตู้ ห้ามส่งแฮ็ก (จะถูกทิ้ง) กู้คืนแล้วลองใหม่
				if (S.AntiHitAt or 0) >= hackStart then
					local r = recoverAnti(atm, token)
					hackStart = tick()
					if r ~= "retry" then return false end
					continue
				end
				-- [โดนตัดหน้า] ชิปยังไม่ถูกใช้ แต่ตู้ไม่ว่าง/มีคนอื่นติดตู้ = ไปตู้อื่นเลย (ไม่นับเป็นแฮ็กพลาด)
				if chipCount(chip) >= before and otherCutIn(atm) then
					LrapX_print("[LrapX Swiper] ตู้ " .. atm.Name .. " มีคนอื่นใช้ตัดหน้า ไปตู้อื่น")
					atmCool[atm] = tick() + 30
					setLive("Status", "ATM taken, switching")
					boardVehicle(token)
					return "taken"
				end
				setLive("Status", "Hack " .. atm.Name .. " try " .. attempt)
				LrapX_print("[LrapX Swiper] แฮ็ก " .. atm.Name .. " ด้วย " .. chip .. " ครั้งที่ " .. attempt)
				sendHack(atm, chip, attempt)
				played = playMinigame(token)
				if played then break end
				-- มินิเกมไม่ขึ้น: ชิปถูกใช้ไปแล้วหรือไม่? ถ้าใช่ถือว่าแฮ็กผ่าน (ไม่มีมินิเกม)
				if chipCount(chip) < before then break end
				-- รอสักพักก่อนส่งซ้ำ (เผื่อคูลดาวน์ระหว่างแฮ็ก)
				if not sleep(attempt <= 2 and 2 or 5, token) then return false end
			end
			if not alive(token) then return false end
			-- รอให้เกมสรุปผลการแฮ็ก แล้วขึ้นรถเลย (ขึ้นไม่ได้ค่อยดึงรถมา ตอนเดินทางครั้งถัดไป)
			sleep(1.2, token)
			boardVehicle(token)
			local after = chipCount(chip)
			atmCool[atm] = tick() + ((played or after < before) and ATM_COOLDOWN or 30)
			-- ตู้ที่แฮ็กไม่ติด พักในระบบหาตู้ของสคริปต์ด้วย (เหมือนตู้ฝากเงินที่ใช้ไม่ได้)
			if not (played or after < before) then
				pcall(function() LrapX_ATMBad[atm] = tick() + (LrapX_ATMBadTime or 45) end)
			end
			if played or after < before then
				S.Hacked += 1
				setLive("Hacked", S.Hacked)
				return true
			end
			LrapX_print("[LrapX Swiper] ตู้ " .. atm.Name .. " แฮ็กไม่ติด ข้ามไปตู้ถัดไป")
			return false
		end

		-- ===== ซื้อชิป =====
		local function findShop()
			local nm = LrapX_SwiperShopName
			if nm then
				local o = workspace:FindFirstChild(nm, true)
				if o then return o end
			end
			local best, bd = nil, math.huge
			local function consider(inst)
				local pos
				pcall(function() pos = inst:GetPivot().Position end)
				if pos then
					local d = (Vector3.new(pos.X, 0, pos.Z) - Vector3.new(SHOP_POS.X, 0, SHOP_POS.Z)).Magnitude
					if d < bd then best, bd = inst, d end
				end
			end
			for _, c in ipairs(workspace:GetChildren()) do
				if string.find(c.Name, "ShopZone", 1, true) then consider(c) end
			end
			if not best or bd > 150 then
				for _, d in ipairs(workspace:GetDescendants()) do
					if string.find(d.Name, "ShopZone", 1, true) and (d:IsA("BasePart") or d:IsA("Model")) then consider(d) end
				end
			end
			if best then LrapX_print("[LrapX Swiper] ร้านชิป: " .. best:GetFullName() .. " (ห่าง " .. math.floor(bd) .. " studs)") end
			return best
		end
		local function buyAll(shop, chip, amount, token)
			for _ = 1, amount do
				if not alive(token) then return end
				pcall(function() LrapX_ActGet("purchase_consumable", shop, chip) end)
				task.wait(0.05)
			end
			task.wait(0.3)
		end
		-- เงินสดไม่พอ: ไปถอนจากธนาคารที่ตู้ที่ใกล้ที่สุด
		local function withdrawFor(cost, token)
			if (tbl13:GetMoney() or 0) >= cost then return true end
			if (tbl13:GetBankMoney() or 0) <= 0 then return false end
			local atm = nearestATM()
			if not atm then
				for k in pairs(atmCool) do atmCool[k] = nil end
				atm = nearestATM()
			end
			if not atm or not goToATM(atm, token) then return false end
			task.wait(0.3)
			local need = math.min(cost - (tbl13:GetMoney() or 0), tbl13:GetBankMoney() or 0)
			if need > 0 then
				pcall(function() LrapX_ActGet("transfer_funds", "bank", "hand", need) end)
				task.wait(0.5)
			end
			return (tbl13:GetMoney() or 0) >= math.min(cost, 1) and alive(token)
		end
		local function buyChips(token)
			local chip = chipToBuy()
			local amount = math.clamp(math.floor(tonumber(tbl4.SwiperAmount) or 10), 1, 500)
			-- [จำกัดตามช่องว่างกระเป๋าแบบเรียลไทม์] จำนวนซื้อ = ค่าที่ตั้งในสไลเดอร์ แต่ไม่เกินช่องว่าง = ความจุกระเป๋า - ของที่ถืออยู่ตอนนั้น (รวมรถ) เช่น จุ 17 มีรถ 1 = ซื้อได้สูงสุด 16
			do
				local okInv, _, usedSlots, capSlots = pcall(function() return tbl13:IsInventoryFull() end)
				if okInv and tonumber(capSlots) then
					local freeSlots = math.floor(capSlots) - math.floor(tonumber(usedSlots) or 0)
					if freeSlots <= 0 then
						note("กระเป๋าเต็ม ซื้อชิปเพิ่มไม่ได้")
						return false
					end
					amount = math.min(amount, freeSlots)
				end
			end
			local cost = chip.Price * amount
			setLive("Status", "Buying " .. chip.Name .. " x" .. amount)
			-- ถอนเงินถ้าเงินสดไม่พอ แล้วลดจำนวนลงให้เท่าที่ซื้อไหว
			if (tbl13:GetMoney() or 0) < cost then
				withdrawFor(cost, token)
				if not alive(token) then return false end
			end
			local afford = math.floor((tbl13:GetMoney() or 0) / chip.Price)
			if afford <= 0 then
				note("เงินไม่พอซื้อ " .. chip.Name .. " (ราคา $" .. chip.Price .. ")")
				return false
			end
			amount = math.min(amount, afford)
			local before = chipCount(chip.Name)
			local shop = findShop()
			if not shop then
				note("หาร้านขายชิปไม่พบ")
				return false
			end
			-- 1) ขับรถใต้ดินไปที่จุดซื้อ แล้วยกรถขึ้นเท่าความสูงจุดซื้อเหยื่อ
			boardVehicle(token)
			local veh
			if tbl4.UseVehicle then veh = tbl13:EnsureVehicle() end
			if veh then
				LrapX_SmartMoving = true
				if LrapX_VehRelease then pcall(LrapX_VehRelease) end
				local okDrive = driveUnderground(veh, SHOP_POS, token)
				-- ยกรถขึ้นเท่าความสูงตอนซื้อเหยื่อจริง (252 - n8 เหมือน QuickAction) ไม่โผล่ขึ้นพื้นดิน
				local okLift = okDrive and liftVehicle(veh, LrapX_ActivityY(), token) -- [Ground Activity] ยกขึ้นบนพื้นก่อนซื้อชิป
				LrapX_SmartMoving = false
				if not alive(token) then return false end
				if okLift then
					-- [FIX รถร่วงตอนซื้อชิป] ตอนซื้อเหยื่อ (QuickAction) ระบบจับท่ารถ + ล้างความเร็ว + เลื่อนแท่นล่องหนตามรถทุกเฟรม
					-- ที่นี่เดิมยกรถเสร็จแล้วปล่อยเฉย ๆ ระหว่างซื้อ แท่นไม่ตามรถ รถเลยหลุดแท่นแล้วร่วง -> จับรถไว้ตลอดช่วงซื้อ
					local holdCF = veh:GetPivot()
					local holdConn = RunService.Heartbeat:Connect(function()
						pcall(function()
							if not (veh and veh.Parent and veh.PrimaryPart) then return end
							veh:PivotTo(holdCF)
							zeroVel(veh)
							tbl13:UpdateHiddenPlatform(veh)
							if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
						end)
					end)
					buyAll(shop, chip.Name, amount, token)
					holdConn:Disconnect()
				end
			end
			-- 2) ถ้ายังไม่ได้ชิปเพิ่ม (ไม่มีรถ/ซื้อบนรถไม่ผ่าน) ลงรถแล้ววาปไปซื้อที่จุดซื้อ
			if chipCount(chip.Name) <= before then
				exitVehicle()
				if not alive(token) then return false end
				teleportRoot(SHOP_POS + Vector3.new(0, 3, 0))
				buyAll(shop, chip.Name, amount, token)
			end
			local gained = chipCount(chip.Name) - before
			setLive("Chips", totalChips())
			if gained <= 0 then
				note("ซื้อชิปไม่สำเร็จ ตรวจสอบเงิน/เลเวล/ร้าน")
				return false
			end
			note("ซื้อ " .. chip.Name .. " ได้ " .. gained .. " ชิ้น")
			return true
		end

		-- ===== ลูปหลัก =====
		local function runSwiper(token)
			local buyFails = 0
			local hackFails = 0
			while alive(token) do
				while alive(token) and fn21() do task.wait(0.5) end
				if not alive(token) then return end
				-- [ฟาร์มผักพร้อมอาชีพ] แวะปลูก/เก็บผักเฉพาะระหว่างตู้ (ไม่ใช่ตอนแฮ็ก/ยืนล็อกหน้าตู้)
				if LrapX_JobFarmTick then pcall(LrapX_JobFarmTick) end
				if not alive(token) then return end
				local chip = chipToUse()
				setLive("Chips", totalChips())
				if not chip then
					-- ชิปหมด: ไปซื้อ
					if buyChips(token) then
						buyFails = 0
					else
						buyFails += 1
						if buyFails >= 3 then
							note("Swiper หยุด: ซื้อชิปไม่สำเร็จติดกัน 3 ครั้ง")
							return
						end
						if not sleep(2, token) then return end
					end
				else
					local atm = nearestATM()
					if not atm then
						setLive("Status", "No ATM available, waiting")
						if not sleep(4, token) then return end
						for k in pairs(atmCool) do atmCool[k] = nil end
					else
						setLive("Status", "Hacking with " .. chip)
						if not goToATM(atm, token) then
							atmCool[atm] = tick() + 20
						else
							-- ฝากเงินจากตู้ที่แล้วที่ตู้นี้ก่อน แล้วค่อยแฮ็กตู้เดียวกันนี้
							depositHere(token)
							if not alive(token) then return end
							local hackResult = hackATM(atm, chip, token)
							if hackResult == true then
								hackFails = 0
							elseif hackResult == "taken" then
								-- ถูกคนอื่นตัดหน้า ไม่นับเป็นแฮ็กพลาด วนไปเลือกตู้ถัดไป
							else
								hackFails += 1
								if hackFails >= 8 then
									note("Swiper หยุด: แฮ็กไม่สำเร็จติดกัน 8 ครั้ง")
									return
								end
							end
						end
						if not sleep(0.6, token) then return end
					end
				end
			end
		end

		S.Toggle = function(enabled)
			if enabled then
				if S.Running then return end
				if tbl4.AutoFarmActive then
					note("Turn off Auto Farm first")
					if tbl7 and tbl7.AutoSwiperToggle then tbl7.AutoSwiperToggle:Set(false) end
					return
				end
				if LrapX_Stocker and LrapX_Stocker.Running then
					note("Turn off Auto Stocker first")
					if tbl7 and tbl7.AutoSwiperToggle then tbl7.AutoSwiperToggle:Set(false) end
					return
				end
				S.Running = true
				S.Token += 1
				local token = S.Token
				setLive("Status", "Running")
				task.spawn(function()
					-- [FIX ไปเช่าบ้านก่อน Swiper] ฟังก์ชันฟาร์มผัก (LrapX_JobFarmEnsure) ถูกประกาศท้ายสคริปต์ ถ้า Swiper เริ่มเองตอนโหลด (จำค่าเปิดไว้) มันยังเป็น nil
					-- แล้วข้ามการเช่าบ้านไปเลย -> รอให้ประกาศเสร็จก่อน (สูงสุด 20 วิ) แล้วค่อยเช่าบ้าน/ปลูกผัก จากนั้นค่อยเริ่ม Swiper
					local waitFn = os.clock()
					while not LrapX_JobFarmEnsure and S.Running and S.Token == token and os.clock() - waitFn < 20 do task.wait(0.25) end
					if not (S.Running and S.Token == token) then return end
					if tbl4.FarmingEnabled == true then LrapX_JobFarmPending = true end -- ถ้าเช่าบ้านรอบนี้ไม่สำเร็จ ให้ลูป Swiper ไปเช่าต่อทันทีรอบแรก
					if LrapX_JobFarmEnsure then pcall(LrapX_JobFarmEnsure, function() return S.Running and S.Token == token end) elseif LrapX_JobFarmNow then pcall(LrapX_JobFarmNow) end
					local ok, err = pcall(runSwiper, token)
					LrapX_SmartMoving = false
					LrapX_StockerDriving = false
					releaseHold()
					if not ok then LrapX_warn("[LrapX Hub] Auto Swiper error: " .. tostring(err)) end
					if S.Token == token then
						S.Running = false
						setLive("Status", "Stopped")
						if tbl7 and tbl7.AutoSwiperToggle then pcall(function() tbl7.AutoSwiperToggle:Set(false) end) end
					end
				end)
			else
				S.Running = false
				S.Token += 1
				LrapX_SmartMoving = false
				LrapX_StockerDriving = false
				releaseHold()
				setLive("Status", "Stopped")
			end
		end
	end


	-- ===== Auto Janitor (แท็บ Janitor) =====
	-- ย้ายฟังก์ชันจากแท็บ Janitor ของ AutoFarm_Cook_ATM_Skillet_v4 : ถูพื้นออโต้ (เดินด้วย A* TWEEN) / เช็คงาน / เช็คเลเวล / สแกนพื้น / ซื้อไม้ถูพื้น
	-- เปิดแล้ว: เช่าบ้าน/ปลูกผักก่อน (ถ้าติ๊ก Auto Farming) -> ขับรถไปจุดเริ่ม -> ลงรถ -> รับงาน -> ถูพื้น ; ฟามผักทำควบคู่ได้ผ่าน LrapX_JobFarmTick
	do
		LrapX_Janitor = LrapX_Janitor or {}
		local J = LrapX_Janitor
		J.Running = false
		J.Token = J.Token or 0
		LrapX_ExtraJobs = LrapX_ExtraJobs or {}
		table.insert(LrapX_ExtraJobs, function() return J.Running == true end)

		local function setupJanitor()
		local function notify(title, msg, icon, dur)
			pcall(function() ShowToast("LrapX Hub", tostring(title) .. ": " .. tostring(msg)) end)
		end
		local function setLive(text)
			pcall(function()
				local live = LrapX_JanitorLive
				if live and live.Status then live.Status.Text = tostring(text) end
			end)
		end
			local PathfindingService = game:GetService("PathfindingService")
			local LP = Players.LocalPlayer

			local APPLY_CFRAME = CFrame.new(179.309097, 258.570984, -239.262024, -1, 0, 0, 0, 1, 0, 0, 0, -1)
			local APPLY_DIST   = 6
			local JOB_NAME     = "janitor"

			local autoFarmActive = false
			local autoFarmRunId = 0

			local TP_LIMIT = 5
			local tpCount = 0
			local lastTpAt = 0

			local PUDDLE_TYPES = {
				{ name = "SmallPuddle", level = 1  },
				{ name = "LargePuddle", level = 5  },
				{ name = "OilPuddle",   level = 20 },
				{ name = "ToxicPuddle", level = 35 },
				{ name = "NastyPuddle", level = 50 },
			}
			local PUDDLE_BY_NAME = {}
			for i, t in ipairs(PUDDLE_TYPES) do
				PUDDLE_BY_NAME[t.name] = { tier = i, level = t.level }
			end

			local JANITOR_SKILL_NAMES = { "janitor", "cleaning" }
			local LEVEL_CACHE_TIME = 8
			local levelCache = { value = nil, at = 0 }

			local function sendRemote(name, ...)
				if LrapX_ActivityRemotes and LrapX_ActivityRemotes[name] then tbl13:EnsureGroundActivity() end -- [Ground Activity]
				local args = table.pack(...)
				pcall(function()
					if Net and type(Net.send) == "function" then
						Net.send(name, table.unpack(args, 1, args.n))
					else
						v_u_1.send(name, table.unpack(args, 1, args.n))
					end
				end)
			end

			local function getParts()
				local char = LP.Character
				if not char then return nil end
				local hrp = char:FindFirstChild("HumanoidRootPart")
				local hum = char:FindFirstChildOfClass("Humanoid")
				if not hrp or not hum or hum.Health <= 0 then return nil end
				return char, hrp, hum
			end

			local function hasJob() return LP:GetAttribute("Job") == JOB_NAME end

			local function readJanitorLevel()
				if levelCache.value and os.clock() - levelCache.at < LEVEL_CACHE_TIME then
					return levelCache.value
				end
				local found
				pcall(function()
					local skills = LP.PlayerGui:FindFirstChild("Skills")
					local holder = skills and skills:FindFirstChild("SkillsHolder")
					local scroll = holder and holder:FindFirstChild("SkillsScrollingFrame")
					if not scroll then return end
					for _, v in ipairs(scroll:GetChildren()) do
						if v.Name == "SkillOptionTemplate" then
							local title = v:FindFirstChild("SkillTitle")
							local text = title and title.Text and string.lower(title.Text) or ""
							for _, key in ipairs(JANITOR_SKILL_NAMES) do
								if text:find(key, 1, true) then
									local n = tonumber(text:match("%d+"))
									if n then found = n return end
								end
							end
						end
					end
				end)
				if found then levelCache.value, levelCache.at = found, os.clock() end
				return found or 1
			end

			local function maxTierForLevel(level)
				local maxTier = 1
				for i, t in ipairs(PUDDLE_TYPES) do
					if level >= t.level then maxTier = i end
				end
				return maxTier
			end

			local function onTpText(text)
				if not autoFarmActive then return end
				if type(text) ~= "string" or text == "" then return end
				local t = string.lower(text)
				local hit = t:find("teleport detect", 1, true)
					or t:find("detect teleport", 1, true)
					or t:find("anti-teleport", 1, true)
					or t:find("anti teleport", 1, true)
					or t:find("noclip", 1, true)
					or t:find("no clip", 1, true)
					or (t:find("teleport", 1, true) and t:find("detect", 1, true))
				if not hit then return end
				local now = os.clock()
				if now - lastTpAt < 1 then return end
				lastTpAt = now
				tpCount += 1
				notify("Janitor", "โดนระบบกันวาร์ป " .. tpCount .. "/" .. TP_LIMIT, "alert-triangle", 1.5)
			end

			local function watchLabel(obj, checkNow)
				if not (obj:IsA("TextLabel") or obj:IsA("TextButton")) then return end
				if checkNow then onTpText(obj.Text) end
				pcall(function()
					obj:GetPropertyChangedSignal("Text"):Connect(function() onTpText(obj.Text) end)
				end)
			end

			pcall(function()
				local pg = LP:WaitForChild("PlayerGui")
				pg.DescendantAdded:Connect(function(o) watchLabel(o, true) end)
				task.spawn(function()
					for _, o in ipairs(pg:GetDescendants()) do watchLabel(o, false) end
				end)
				game:GetService("LogService").MessageOut:Connect(function(msg) onTpText(msg) end)
			end)

			local function sendApply(beacon)
				local ok = pcall(function() LrapX_ActSend("apply_for_job", beacon) end)
				if not ok then
					pcall(function()
						game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Send"):FireServer(15, "apply_for_job", beacon)
					end)
				end
			end

			local TWEEN_SPEED    = 26
			local ARRIVE_DIST    = 6
			local SAFE_HEIGHT_Y  = 100
			local RESPAWN_Y      = 260
			local HRP_GROUND_OFF = 5
			local HOVER          = Vector3.new(0, HRP_GROUND_OFF, 0)

			local CFG = {
				BodySize     = Vector3.new(2.6, 5.0, 2.6),
				StepUp       = 2.2, StepDown = 10, MinFloorNY = 0.55,
				WallPad      = 1.6, WallPenalty = 2.5, AStarWeight = 1.2,
				MaxExpand    = 7000, YieldEvery = 120, AnchorMinGap = 6,
				SampleStep   = 1.5, SmoothWindow = 8, SmoothTol = 1.1,
				StuckTime    = 1.5, StuckMove = 0.3, MaxReplans = 8, MaxRunTime = 45,
			}

			local STRATEGIES = {
				{ inflate =  0.5, cell = 2.5, margin = 50,  usePF = true  },
				{ inflate =  0.0, cell = 2.0, margin = 80,  usePF = true  },
				{ inflate =  0.3, cell = 2.5, margin = 110, usePF = false },
				{ inflate = -0.5, cell = 1.8, margin = 90,  usePF = false, maxExpand = 9000 },
				{ inflate =  0.0, cell = 2.2, margin = 140, usePF = true,  maxExpand = 9000 },
				{ inflate = -0.3, cell = 3.0, margin = 180, usePF = true,  maxExpand = 12000 },
			}

			local lastSafePos = nil
			local showPath = false

			local Heap = {}
			Heap.__index = Heap
			function Heap.new() return setmetatable({ n = 0, k = {}, v = {} }, Heap) end
			function Heap:push(key, val)
				local n = self.n + 1
				self.n = n
				local k, v = self.k, self.v
				k[n], v[n] = key, val
				local i = n
				while i > 1 do
					local p = i // 2
					if k[p] <= k[i] then break end
					k[p], k[i] = k[i], k[p]
					v[p], v[i] = v[i], v[p]
					i = p
				end
			end
			function Heap:pop()
				local n = self.n
				if n == 0 then return nil end
				local k, v = self.k, self.v
				local topK, topV = k[1], v[1]
				k[1], v[1] = k[n], v[n]
				k[n], v[n] = nil, nil
				n -= 1
				self.n = n
				local i = 1
				while true do
					local l, r, s = i * 2, i * 2 + 1, i
					if l <= n and k[l] < k[s] then s = l end
					if r <= n and k[r] < k[s] then s = r end
					if s == i then break end
					k[s], k[i] = k[i], k[s]
					v[s], v[i] = v[i], v[s]
					i = s
				end
				return topK, topV
			end

			local rayParams = RaycastParams.new()
			rayParams.FilterType = Enum.RaycastFilterType.Exclude
			rayParams.IgnoreWater = true
			pcall(function() rayParams.RespectCanCollide = true end)

			local ovParams = OverlapParams.new()
			ovParams.FilterType = Enum.RaycastFilterType.Exclude
			ovParams.MaxParts = 40
			pcall(function() ovParams.RespectCanCollide = true end)

			local lastFilterAt = 0
			local function refreshFilters(force)
				if not force and os.clock() - lastFilterAt < 1.5 then return end
				lastFilterAt = os.clock()
				local list = {}
				for _, pl in ipairs(Players:GetPlayers()) do
					if pl.Character then list[#list + 1] = pl.Character end
				end
				rayParams.FilterDescendantsInstances = list
				ovParams.FilterDescendantsInstances = list
			end

			local function isLivingPart(part)
				local m = part:FindFirstAncestorOfClass("Model")
				return m ~= nil and m:FindFirstChildOfClass("Humanoid") ~= nil
			end

			local function floorAt(x, z, fromY, depth)
				local origin = Vector3.new(x, fromY, z)
				local remain = depth
				for _ = 1, 5 do
					local hit = workspace:Raycast(origin, Vector3.new(0, -remain, 0), rayParams)
					if not hit then return nil end
					if not isLivingPart(hit.Instance) and hit.Normal.Y >= CFG.MinFloorNY then return hit.Position end
					remain -= (origin.Y - hit.Position.Y) + 0.05
					if remain <= 0.1 then return nil end
					origin = Vector3.new(x, hit.Position.Y - 0.05, z)
				end
				return nil
			end

			local function bodyBlocked(floorPos, inflate)
				inflate = inflate or 0
				local size = Vector3.new(math.max(CFG.BodySize.X + inflate, 0.8), CFG.BodySize.Y, math.max(CFG.BodySize.Z + inflate, 0.8))
				local parts = workspace:GetPartBoundsInBox(CFrame.new(floorPos + HOVER), size, ovParams)
				for _, p in ipairs(parts) do
					if p.CanCollide and not isLivingPart(p) then return true, p end
				end
				return false
			end

			local function segmentClear(a, b, inflate, checkGround)
				inflate = inflate or 0
				local d = b - a
				local len = d.Magnitude
				if len < 0.05 then return true end
				local n = math.max(1, math.ceil(len / CFG.SampleStep))
				for k = 1, n do
					local p = a:Lerp(b, k / n)
					if checkGround then
						local fl = floorAt(p.X, p.Z, p.Y + CFG.SmoothTol + 0.8, CFG.SmoothTol * 2 + 1.6)
						if not fl or math.abs(fl.Y - p.Y) > CFG.SmoothTol then return false end
					end
					if bodyBlocked(p, inflate) then return false end
				end
				local flat = Vector3.new(d.X, 0, d.Z)
				if flat.Magnitude > 0.1 then
					local y = math.max(a.Y, b.Y) + HRP_GROUND_OFF
					local size = Vector3.new(math.max(CFG.BodySize.X + inflate - 0.4, 0.6), CFG.BodySize.Y, math.max(CFG.BodySize.Z + inflate - 0.4, 0.6))
					local ok, hit = pcall(function() return workspace:Blockcast(CFrame.new(a.X, y, a.Z), size, flat, rayParams) end)
					if ok and hit and hit.Distance > 0.05 and not isLivingPart(hit.Instance) then return false end
				end
				return true
			end

			local AGENTS = {
				{ AgentRadius = 2.2, AgentHeight = 7, AgentCanJump = true },
				{ AgentRadius = 1.6, AgentHeight = 5, AgentCanJump = true },
				{ AgentRadius = 1.0, AgentHeight = 3, AgentCanJump = true },
			}
			local function pfGuide(fromFloor, toFloor)
				for _, agent in ipairs(AGENTS) do
					local params = table.clone(agent)
					params.WaypointSpacing = 8
					params.Costs = { DoorArea = 1 }
					local ok, path = pcall(function()
						local p = PathfindingService:CreatePath(params)
						p:ComputeAsync(fromFloor + Vector3.new(0, 1, 0), toFloor + Vector3.new(0, 1, 0))
						return p
					end)
					if ok and path and path.Status == Enum.PathStatus.Success then
						local out = {}
						for _, w in ipairs(path:GetWaypoints()) do out[#out + 1] = w.Position end
						if #out >= 2 then return out end
					end
				end
				return nil
			end

			local DIRS = {
				{ 1, 0, 1 }, { -1, 0, 1 }, { 0, 1, 1 }, { 0, -1, 1 },
				{ 1, 1, 1.4142 }, { 1, -1, 1.4142 }, { -1, 1, 1.4142 }, { -1, -1, 1.4142 },
				{ 2, 1, 2.2361 }, { 1, 2, 2.2361 }, { -1, 2, 2.2361 }, { -2, 1, 2.2361 },
				{ 2, -1, 2.2361 }, { 1, -2, 2.2361 }, { -1, -2, 2.2361 }, { -2, -1, 2.2361 },
			}

			local function astar(startFloor, goal, st, alive)
				local C, inflate = st.cell, st.inflate
				local ox, oz = startFloor.X, startFloor.Z
				local minX = math.min(ox, goal.pos.X) - st.margin
				local maxX = math.max(ox, goal.pos.X) + st.margin
				local minZ = math.min(oz, goal.pos.Z) - st.margin
				local maxZ = math.max(oz, goal.pos.Z) + st.margin
				local W = CFG.AStarWeight
				local maxExpand = st.maxExpand or CFG.MaxExpand
				local function bandOf(y) return math.floor(y / 2.5 + 0.5) end
				local function keyOf(ix, iz, band) return ((ix + 4096) * 8192 + (iz + 4096)) * 2048 + (band + 1024) end
				local function heuristic(fp) return ((fp + HOVER) - goal.pos).Magnitude end
				local function reached(fp) return heuristic(fp) <= goal.r end
				if reached(startFloor) then return { startFloor }, "ok" end

				local evalCache = {}
				local function evaluate(ix, iz, parent)
					local ck = keyOf(ix, iz, bandOf(parent.pos.Y))
					local cached = evalCache[ck]
					if cached ~= nil then return cached end
					local x, z = ox + ix * C, oz + iz * C
					local fl = floorAt(x, z, parent.pos.Y + CFG.StepUp + 0.3, CFG.StepUp + CFG.StepDown + 0.3)
					local res = false
					if fl and not bodyBlocked(fl, inflate) then
						res = { pos = fl, key = keyOf(ix, iz, bandOf(fl.Y)), pen = bodyBlocked(fl, inflate + CFG.WallPad) and CFG.WallPenalty or 0 }
					end
					evalCache[ck] = res
					return res
				end

				local startNode = { pos = startFloor, g = 0, ix = 0, iz = 0, key = keyOf(0, 0, bandOf(startFloor.Y)) }
				local nodes = { [startNode.key] = startNode }
				local open = Heap.new()
				open:push(heuristic(startFloor) * W, startNode)
				local best, bestH = startNode, heuristic(startFloor)
				local goalNode
				local expanded = 0
				while open.n > 0 do
					local _, cur = open:pop()
					if not cur.closed then
						cur.closed = true
						expanded += 1
						if reached(cur.pos) then goalNode = cur break end
						local hh = heuristic(cur.pos)
						if hh < bestH then best, bestH = cur, hh end
						if expanded > maxExpand then break end
						if expanded % CFG.YieldEvery == 0 then
							task.wait()
							if not alive() then return nil, "cancel" end
						end
						for _, d in ipairs(DIRS) do
							local nix, niz = cur.ix + d[1], cur.iz + d[2]
							local nx, nz = ox + nix * C, oz + niz * C
							if nx >= minX and nx <= maxX and nz >= minZ and nz <= maxZ then
								local ev = evaluate(nix, niz, cur)
								if ev then
									local dy = ev.pos.Y - cur.pos.Y
									local g2 = cur.g + d[3] * C + math.abs(dy) * 0.6 + ev.pen
									local nb = nodes[ev.key]
									if (not nb or g2 < nb.g) and segmentClear(cur.pos, ev.pos, inflate, false) then
										if not nb then nb = { ix = nix, iz = niz, key = ev.key } nodes[ev.key] = nb end
										nb.pos, nb.g, nb.parent, nb.closed = ev.pos, g2, cur, false
										open:push(g2 + heuristic(ev.pos) * W, nb)
									end
								end
							end
						end
					end
				end
				local endNode = goalNode or best
				if not goalNode and endNode == startNode then return nil, "stuck" end
				local rev = {}
				local n = endNode
				while n do rev[#rev + 1] = n.pos n = n.parent end
				local path = {}
				for i = #rev, 1, -1 do path[#path + 1] = rev[i] end
				return path, goalNode and "ok" or "partial"
			end

			local function planRoute(startPos, targetPos, st, alive)
				refreshFilters(true)
				local startFloor = floorAt(startPos.X, startPos.Z, startPos.Y + 1, 30) or Vector3.new(startPos.X, startPos.Y - HRP_GROUND_OFF, startPos.Z)
				local anchors = {}
				if st.usePF then
					local guide = pfGuide(startFloor, Vector3.new(targetPos.X, targetPos.Y - 3, targetPos.Z))
					if guide then
						local last = startFloor
						for i = 2, #guide - 1 do
							if (guide[i] - last).Magnitude >= CFG.AnchorMinGap then
								anchors[#anchors + 1] = guide[i]
								last = guide[i]
							end
						end
					end
				end
				local route = { startFloor }
				for i = 1, #anchors + 1 do
					if not alive() then return nil, "cancel" end
					local final = (i == #anchors + 1)
					local goal = final and { pos = targetPos, r = ARRIVE_DIST - 0.6 } or { pos = anchors[i] + HOVER, r = 2.6 }
					local seg, status = astar(route[#route], goal, st, alive)
					if not seg then
						if status == "cancel" then return nil, "cancel" end
						if #route > 1 then return route, "partial" end
						return nil, status
					end
					for k = 2, #seg do route[#route + 1] = seg[k] end
					if not final and status == "ok" then
						local a = anchors[i]
						local tail = route[#route]
						if (a - tail).Magnitude > 0.3 and segmentClear(tail, a, st.inflate, true) and not bodyBlocked(a, st.inflate) then
							route[#route + 1] = a
						end
					end
					if status ~= "ok" then return route, "partial" end
				end
				return route, "ok"
			end

			local function smoothRoute(route, inflate, alive)
				if #route <= 2 then return route end
				local out = { route[1] }
				local i, n, calls = 1, #route, 0
				local SMOOTH_MAX_ANGLE = math.rad(35) -- ลดจาก 50° เป็น 35° ป้องกันตัดมุมกำแพง
				while i < n do
					local j = math.min(n, i + CFG.SmoothWindow)
					local picked = i + 1
					while j > i + 1 do
						calls += 1
						if calls % 6 == 0 then
							task.wait()
							if not alive() then return route end
						end
						local dirA = (route[i + 1] - route[i]); local dirB = (route[j] - route[i])
						local flatA = Vector3.new(dirA.X, 0, dirA.Z); local flatB = Vector3.new(dirB.X, 0, dirB.Z)
						local angleOk = true
						if flatA.Magnitude > 0.1 and flatB.Magnitude > 0.1 then
							if flatA.Unit:Dot(flatB.Unit) < math.cos(SMOOTH_MAX_ANGLE) then angleOk = false end
						end
						if angleOk and segmentClear(route[i], route[j], inflate, true) then picked = j break end
						j -= 1
					end
					if picked > i + 2 then
						for k = i + 1, picked - 1 do
							local d1 = route[k] - route[i]; local d2 = route[picked] - route[k]
							local f1 = Vector3.new(d1.X, 0, d1.Z); local f2 = Vector3.new(d2.X, 0, d2.Z)
							if f1.Magnitude > 0.5 and f2.Magnitude > 0.5 then
								if f1.Unit:Dot(f2.Unit) < math.cos(SMOOTH_MAX_ANGLE) then out[#out + 1] = route[k] end
							end
						end
					end
					out[#out + 1] = route[picked]
					i = picked
				end
				return out
			end

			local vizFolder
			local function clearViz() if vizFolder then pcall(function() vizFolder:Destroy() end) vizFolder = nil end end
			local function drawRoute(route)
				clearViz()
				if not showPath then return end
				vizFolder = Instance.new("Folder")
				vizFolder.Name = "NavViz_Janitor"
				for i, p in ipairs(route) do
					local part = Instance.new("Part")
					part.Anchored, part.CanCollide, part.CanQuery, part.CanTouch = true, false, false, false
					part.Shape = Enum.PartType.Ball
					part.Size = Vector3.one * 0.7
					part.Material = Enum.Material.Neon
					part.Color = (i == #route) and Color3.fromRGB(80, 255, 120) or Color3.fromRGB(80, 160, 255)
					part.Position = p + Vector3.new(0, 0.5, 0)
					part.Parent = vizFolder
				end
				vizFolder.Parent = workspace
			end

			local function sendSprint()
				pcall(function()
					if Net and type(Net.send) == "function" then Net.send("set_sprinting_1", true)
					elseif v_u_1 and v_u_1.send then v_u_1.send("set_sprinting_1", true) end
				end)
			end

			local function followRoute(route, tol, alive)
				local idx = 2
				local blockedFrames, aheadFrames, holeFrames = 0, 0, 0
				local lastTick = os.clock()
				local lastSprint = 0
				local progressPos, progressAt = nil, os.clock()
				local startedAt = os.clock()
				-- Goal-progress tracking: detect circling even when character is moving
				local goalDistHistory = {}
				local GOAL_PROGRESS_WINDOW = 2.5 -- ลดจาก 3.0 เพื่อตรวจจับการวนเร็วขึ้น
				local GOAL_PROGRESS_MIN   = 1.5 -- ลดจาก 2.0 เพื่อตรวจจับการวนเร็วขึ้น
						local slideDirHistory = {}
						local SLIDE_OSCILLATE_WINDOW = 2.0
						local SLIDE_OSCILLATE_MAX = 5
				while alive() do
					local now = os.clock()
					if now - startedAt > CFG.MaxRunTime then return "stuck" end
					local _, hrp, hum = getParts()
					if not hrp then return "cancel" end
					local dt = math.min(now - lastTick, 0.1)
					lastTick = now
					refreshFilters(false)
					local pos = hrp.Position
					if pos.Y < SAFE_HEIGHT_Y then
						local back = lastSafePos or Vector3.new(pos.X, RESPAWN_Y, pos.Z)
						pcall(function() hrp:PivotTo(CFrame.new(back)) end)
						return "stuck"
					end
					local wp
					while idx <= #route do
						local cand = route[idx] + HOVER
						if (cand - pos).Magnitude < 0.8 then idx += 1 else wp = cand break end
					end
					if not wp then
						-- ตรวจว่าถึงเป้าหมายจริง: ถ้ายังไกลจากจุดสุดท้าย → stuck
						local finalDist = (pos - (route[#route] + HOVER)).Magnitude
						if finalDist > 2.0 then return "stuck" end
						return "done"
					end
					local delta = wp - pos
					local dist = delta.Magnitude
					local dir = delta / dist
					local step = math.min(TWEEN_SPEED * dt, dist)
					local np = pos + dir * step
						-- Goal-progress check: detect circling
						do
						    local finalGoalPos = route[#route] + HOVER
						    local curGoalDist = (pos - finalGoalPos).Magnitude
						    goalDistHistory[#goalDistHistory + 1] = { dist = curGoalDist, t = now }
						    while #goalDistHistory > 1 and now - goalDistHistory[1].t > GOAL_PROGRESS_WINDOW do
							table.remove(goalDistHistory, 1)
						    end
						    if #goalDistHistory >= 2 then
							local oldest = goalDistHistory[1]
							if now - oldest.t >= GOAL_PROGRESS_WINDOW and oldest.dist - curGoalDist < GOAL_PROGRESS_MIN then
							    return "stuck"
							end
						    end
						end
					if bodyBlocked(np - HOVER, tol) then
						local goalPos = route[#route] + HOVER
						-- Multi-angle wall sliding: try 11 angles around desired direction
						local bestAlt, bestAltScore = nil, -math.huge
						local flatDir = Vector3.new(dir.X, 0, dir.Z)
						if flatDir.Magnitude > 0.01 then
						    local flatUnit = flatDir.Unit
						    for _, angleDeg in ipairs({-75, -60, -45, -30, -15, 15, 30, 45, 60, 75}) do
							local rad = math.rad(angleDeg)
							local cosA, sinA = math.cos(rad), math.sin(rad)
							local rotated = Vector3.new(flatUnit.X * cosA - flatUnit.Z * sinA, 0, flatUnit.X * sinA + flatUnit.Z * cosA)
							local altPos = pos + rotated * step
							if not bodyBlocked(altPos - HOVER, tol) and floorAt(altPos.X, altPos.Z, altPos.Y, 14) then
							    local flatGoalDir = goalPos - pos
							    local flatGoalUnit = Vector3.new(flatGoalDir.X, 0, flatGoalDir.Z)
							    local score = rotated:Dot(flatUnit)
							    if flatGoalUnit.Magnitude > 0.01 then
								score = score + 0.4 * rotated:Dot(flatGoalUnit.Unit)
							    end
							    if score > bestAltScore then
								bestAltScore = score
								bestAlt = altPos
							    end
							end
						    end
						np = bestAlt
						    -- Oscillation detection: track slide direction
						    if bestAlt then
							local slideDelta = bestAlt - pos
							local slideFlat = Vector3.new(slideDelta.X, 0, slideDelta.Z)
							if slideFlat.Magnitude > 0.01 then
							    slideDirHistory[#slideDirHistory + 1] = { dir = slideFlat.Unit, t = now }
							    while #slideDirHistory > 1 and now - slideDirHistory[1].t > SLIDE_OSCILLATE_WINDOW do
								table.remove(slideDirHistory, 1)
							    end
							    if #slideDirHistory >= SLIDE_OSCILLATE_MAX then
								local signFlips = 0
								for k = 2, #slideDirHistory do
								    if slideDirHistory[k].dir:Dot(slideDirHistory[k-1].dir) < 0.3 then
									signFlips += 1
								    end
								end
								if signFlips >= 3 then return "stuck" end
							    end
							end
						    end
					else
						np = nil
					end
					else
						local probe = pos + dir * math.min(2.5, dist)
						if bodyBlocked(probe - HOVER, tol) then
							aheadFrames += 1
							if aheadFrames > 35 then return "stuck" end
						else aheadFrames = 0 end
					end
					if not np then
						blockedFrames += 1
						if blockedFrames > 25 then return "stuck" end
						task.wait()
						continue
					end
					blockedFrames = 0
					if not floorAt(np.X, np.Z, np.Y, 14) then
						holeFrames += 1
						if holeFrames > 8 then return "stuck" end
						task.wait()
						continue
					end
					holeFrames = 0
					local cf = hrp.CFrame
					local newCF = CFrame.new(np) * (cf - cf.Position)
					local flat = Vector3.new(dir.X, 0, dir.Z)
					if flat.Magnitude > 0.05 then newCF = newCF:Lerp(CFrame.lookAt(np, np + flat), 0.15) end
					if hum.Sit then hum.Sit = false end
					pcall(function()
						hrp:PivotTo(newCF)
						hrp.AssemblyLinearVelocity = Vector3.zero
						hrp.AssemblyAngularVelocity = Vector3.zero
					end)
					lastSafePos = np
					if now - lastSprint > 0.35 then lastSprint = now sendSprint() end
					-- ใช้ตำแหน่งจริงของ hrp หลัง PivotTo (ไม่ใช่ np ที่วางแผน)
					local realPos = hrp.Position
					if not progressPos then progressPos, progressAt = realPos, now
					elseif now - progressAt > CFG.StuckTime then
						if (realPos - progressPos).Magnitude < CFG.StuckMove then return "stuck" end
						progressPos, progressAt = realPos, now
					end
					task.wait()
				end
				return "cancel"
			end

			local function walkToTarget(targetPos, targetCF, isActive, arriveDist)
				arriveDist = arriveDist or ARRIVE_DIST
				local char, hrp, hum = getParts()
				if not char then return false end
				local died = false
				local diedConn = hum.Died:Connect(function() died = true end)
				local function alive() return isActive() and not died and LP.Character == char end
				local function dist3()
					local _, h = getParts()
					return h and (h.Position - targetPos).Magnitude or math.huge
				end
				local success = false
				local attempt, loops = 0, 0
				while alive() and loops < 24 do
					loops += 1
					if dist3() <= arriveDist - 0.3 then success = true break end
					attempt += 1
					if attempt > CFG.MaxReplans then
									pcall(function() notify("Pathfinding", "คำนวณเส้นทางใหม่ครบ " .. CFG.MaxReplans .. " ครั้ง ยังไปไม่ถึง", "alert-triangle", 4) end)
									break
								end
					local st = STRATEGIES[math.min(attempt, #STRATEGIES)]
					local _, curHrp = getParts()
					if not curHrp then break end
					local before = (curHrp.Position - targetPos).Magnitude
					local route, status = planRoute(curHrp.Position, targetPos, st, alive)
					if route then
						route = smoothRoute(route, st.inflate, alive)
						drawRoute(route)
						followRoute(route, st.inflate - 0.15, alive)
						if before - dist3() >= 4 then attempt = math.max(attempt - 1, 0) end
					else
						if status == "cancel" then break end
						task.wait(0.15)
					end
				end
				if not success and alive() and dist3() <= arriveDist - 0.3 then success = true end
				if success and alive() then
					local _, h = getParts()
					if h then
						local fl = floorAt(targetPos.X, targetPos.Z, h.Position.Y, 14)
						local cur = floorAt(h.Position.X, h.Position.Z, h.Position.Y, 14)
						if fl and cur and math.abs(fl.Y - cur.Y) < 1.2 and segmentClear(cur, fl, 0, true) and not bodyBlocked(fl, 0) then
							followRoute({ cur, fl }, -0.2, alive)
						end
					end
				end
				-- ตรวจว่าถึงจริงๆ: ถ้า success แต่ยังไกล → false
				if success then
					local _, h = getParts()
					if h and (h.Position - targetPos).Magnitude > (arriveDist or ARRIVE_DIST) + 2 then
						success = false
					end
				end
				pcall(function() diedConn:Disconnect() end)
				clearViz()
				return success
			end

			-- [เดินแบบเดียวกับอาชีพยกกล่อง (Stocker)] คำนวณเส้นทางด้วย Pathfinding แล้วเลื่อนตัวไปตามจุดด้วย PivotTo ที่ความเร็ว WalkSpeed ; ไม่ได้เส้นทางก็เดินตรง
			local function walkTo(destination, isActive, arriveDist)
				local char, hrp, hum = getParts()
				if not char or not hrp then return false end
				if hum and hum.Sit then hum.Sit = false end
				local points = {}
				local path = PathfindingService:CreatePath({
					AgentCanJump = true,
					AgentJumpHeight = 2.5,
					AgentHeight = 8,
					AgentRadius = 2.5,
					AgentMaxSlope = 90,
					Costs = { BlockedNode = 50, DoorArea = 1 },
				})
				local okPath = pcall(function() path:ComputeAsync(hrp.Position, destination) end)
				if okPath and path.Status == Enum.PathStatus.Success then
					for _, wp in ipairs(path:GetWaypoints()) do
						points[#points + 1] = wp.Position + Vector3.new(0, wp.Action == Enum.PathWaypointAction.Jump and 10 or 4, 0)
					end
				end
				points[#points + 1] = destination + Vector3.new(0, 4, 0)
				pcall(function() Net.send("set_sprinting_1", true) end)
				local walkSpeed = tbl4.WalkSpeed or 20
				for _, p in ipairs(points) do
					if not isActive() then return false end
					local _, h0 = getParts()
					if not h0 or LP.Character ~= char then return false end
					local from = h0.Position
					local dist = (p - from).Magnitude
					local t0 = tick()
					while dist > 0.05 do
						task.wait()
						if not isActive() then return false end
						local _, h2, hm2 = getParts()
						if not h2 or LP.Character ~= char then return false end
						if hm2 and hm2.Sit then hm2.Sit = false end
						local travelled = math.min((tick() - t0) * walkSpeed, dist)
						h2:PivotTo(CFrame.new(from + (p - from).Unit * travelled))
						if travelled >= dist then break end
					end
				end
				return isActive()
			end

			local puddleCache = { list = {}, at = 0 }
			local PUDDLE_SCAN_GAP = 1.5
			local function getObjPos(obj)
				if obj:IsA("BasePart") then return obj.Position end
				if obj:IsA("Model") then
					local ok, cf = pcall(function() return obj:GetPivot() end)
					if ok then return cf.Position end
					if obj.PrimaryPart then return obj.PrimaryPart.Position end
				end
				return nil
			end
			local function getPuddleInfo(name)
				local exact = PUDDLE_BY_NAME[name]
				if exact then return exact end
				local base = name:gsub("%s*%(%d+%)$", "")
				return PUDDLE_BY_NAME[base]
			end
			local function isPuddleDirty(obj)
				if not obj or not obj.Parent then return false end
				if obj:IsA("BasePart") and obj.Transparency >= 0.98 then return false end
				for _, d in ipairs(obj:GetDescendants()) do
					if d:IsA("ProximityPrompt") and not d.Enabled then return false end
				end
				return true
			end
			local function scanPuddles(maxTier)
				local now = os.clock()
				if now - puddleCache.at < PUDDLE_SCAN_GAP then return puddleCache.list end
				puddleCache.at = now
				local list = {}
				for _, obj in ipairs(workspace:GetDescendants()) do
					local info = getPuddleInfo(obj.Name)
					if info and info.tier <= maxTier and isPuddleDirty(obj) then
						local pos = getObjPos(obj)
						if pos then list[#list + 1] = { obj = obj, pos = pos, tier = info.tier } end
					end
				end
				puddleCache.list = list
				return list
			end
			local function equipMop()
				local char = LP.Character
				if not char then return nil end
				local tool = char:FindFirstChild("MopTool") or char:FindFirstChild("Mop")
				if tool then return tool end
				local bp = LP:FindFirstChild("Backpack")
				if bp then
					tool = bp:FindFirstChild("MopTool") or bp:FindFirstChild("Mop")
					if tool then
						local hum = char:FindFirstChildOfClass("Humanoid")
						if hum then pcall(function() hum:EquipTool(tool) end) end
						return tool
					end
				end
				return nil
			end
			local function tryCleanPuddle(puddleObj, puddlePos, isActive)
				if not puddleObj or not puddleObj.Parent then return true end
				local _, hrp, hum = getParts()
				if hrp and hum then hum:MoveTo(puddlePos) task.wait(0.5) end
				equipMop()
				for _ = 1, 5 do
					if not isActive() then return false end
					if not puddleObj.Parent then return true end
					local fired = false
					for _, d in ipairs(puddleObj:GetDescendants()) do
						if d:IsA("ProximityPrompt") and d.Enabled then pcall(fireproximityprompt, d) fired = true end
					end
					if not fired then
						local _, _, h = getParts()
						if h and h:FindFirstChildOfClass("Tool") then
							pcall(function() h:FindFirstChildOfClass("Tool"):Activate() end)
						end
					end
					task.wait(0.35)
				end
				return not puddleObj.Parent
			end

			local function resetCharacter()
				notify("Janitor", "โดนระบบกันวาร์ปครบ " .. TP_LIMIT .. " ครั้ง กำลังรีตัว...", "refresh-cw", 4)
				local oldChar = LP.Character
				pcall(function()
					local _, _, hum = getParts()
					if hum and hum.Sit then hum.Sit = false end
				end)
				sendRemote("request_respawn")
				local t0 = os.clock()
				local fallback1, fallback2 = false, false
				while os.clock() - t0 < 20 do
					if LP.Character ~= oldChar and getParts() then break end
					if not fallback1 and os.clock() - t0 > 2 then
						fallback1 = true
						pcall(function()
							local _, _, hum = getParts()
							if hum then hum.Health = 0 end
						end)
					end
					if not fallback2 and os.clock() - t0 > 8 then
						fallback2 = true
						sendRemote("death_screen_request_respawn")
					end
					task.wait(0.3)
				end
				task.wait(2)
				tpCount = 0
				lastTpAt = os.clock()
			end


			local SHOP_CFRAME = CFrame.new(-136.406662, 254.851074, 153.555588, -1, 0, 0, 0, 1, 0, 0, 0, -1)
			local SHOP_POS    = SHOP_CFRAME.Position
			local SHOP_ARRIVE = 6

			local MOP_ATM_POS = Vector3.new(-132.218048, 258.378448, 103.18988)

			local MOP_TIERS = {
				{ name = "Bronze Mop",  level = 10 },
				{ name = "Silver Mop",  level = 25 },
				{ name = "Gold Mop",    level = 40 },
				{ name = "Diamond Mop", level = 55 },
			}

			local function getHandMoneyMop()
				local ok, val = pcall(function()
					local hud = LP.PlayerGui and LP.PlayerGui:FindFirstChild("TopRightHud")
					local holder = hud and hud:FindFirstChild("Holder")
					local frame = holder and holder:FindFirstChild("Frame")
					local label = frame and frame:FindFirstChild("MoneyTextLabel")
					if label then
						local num = label.Text:match("%$([%d,]+)")
						if num then return tonumber((num:gsub(",", ""))) or 0 end
					end
					return 0
				end)
				return ok and val or 0
			end

			local mopBankLabelCache
			local function getBankMoneyMop()
				local ok, val = pcall(function()
					if mopBankLabelCache and mopBankLabelCache:IsDescendantOf(game) then
						local num = mopBankLabelCache.Text:match("%$([%d,]+)")
						if num then return tonumber((num:gsub(",", ""))) or 0 end
					end
					for _, v in ipairs(LP.PlayerGui:GetDescendants()) do
						if v:IsA("TextLabel") and string.find(v.Text, "Bank Balance") then
							mopBankLabelCache = v
							local num = v.Text:match("%$([%d,]+)")
							if num then return tonumber((num:gsub(",", ""))) or 0 end
						end
					end
					return 0
				end)
				return ok and val or 0
			end

			local function callTransferMop(from, to, amount)
				pcall(function()
					if Net and type(Net.get) == "function" then LrapX_ActGet("transfer_funds", from, to, amount)
					elseif v_u_1 and type(v_u_1.get) == "function" then v_u_1.get("transfer_funds", from, to, amount) end
				end)
			end

			local function getNearestATMPositionMop()
				local map = workspace:FindFirstChild("Map")
				local props = map and map:FindFirstChild("Props")
				local atms = props and props:FindFirstChild("ATMs")
				if not atms then return nil end
				local _, hrp = getParts()
				if not hrp then return nil end
				local myPos = hrp.Position
				local bestPos, bestDist = nil, math.huge
				for _, atm in ipairs(atms:GetChildren()) do
					if atm.Name == "ATM" and atm:IsA("Model") then
						local pos = atm.PrimaryPart and atm.PrimaryPart.Position
						if not pos then
							for _, p in ipairs(atm:GetDescendants()) do
								if p:IsA("BasePart") then pos = p.Position break end
							end
						end
						if pos then
							local d = (pos - myPos).Magnitude
							if d < bestDist then bestPos, bestDist = pos, d end
						end
					end
				end
				return bestPos
			end

			local function getCurrentMopName()
				local function scan(c)
					if not c then return nil end
					for _, v in ipairs(c:GetChildren()) do
						if v:IsA("Tool") and string.find(v.Name, "Mop", 1, true) then return v.Name end
					end
					return nil
				end
				return scan(LP.Character) or scan(LP:FindFirstChild("Backpack"))
			end

			local function mopTierIndexFromName(name)
				if not name then return 0 end
				local lower = string.lower(name)
				for i, t in ipairs(MOP_TIERS) do
					local short = string.lower((t.name:gsub(" Mop", "")))
					if string.find(lower, short, 1, true) then return i end
				end
				return 0
			end

			local function hasMopOrBetter(mopName)
				local curIdx = mopTierIndexFromName(getCurrentMopName())
				local tgtIdx = 0
				for i, t in ipairs(MOP_TIERS) do
					if t.name == mopName then tgtIdx = i break end
				end
				return tgtIdx > 0 and curIdx >= tgtIdx
			end

			local function bestMopForLevel(level)
				local best = nil
				for _, t in ipairs(MOP_TIERS) do
					if level >= t.level then best = t end
				end
				return best
			end

			local function buyMopRemote(mopName)
				local shopZone = workspace:FindFirstChild("ShopZone_Hardware")
				if not shopZone then return false end
				pcall(function()
					if Net and type(Net.get) == "function" then LrapX_ActGet("purchase_consumable", shopZone, mopName)
					elseif v_u_1 and type(v_u_1.get) == "function" then v_u_1.get("purchase_consumable", shopZone, mopName) end
				end)
				return true
			end

			local function walkToShop(isActive)
				local _, hrp = getParts()
				if not hrp then return false end
				if (hrp.Position - SHOP_POS).Magnitude <= SHOP_ARRIVE then return true end
				return walkTo(SHOP_POS, isActive, SHOP_ARRIVE)
			end

			local function walkToATM(isActive)
				local _, hrp = getParts()
				if not hrp then return nil end

				if (hrp.Position - MOP_ATM_POS).Magnitude <= 8 then return MOP_ATM_POS end

				notify("Mop", "กำลังเดินไป ATM...", "map-pin", 2)
				local ok = walkTo(MOP_ATM_POS, isActive, 8)
				if ok then return MOP_ATM_POS end

				notify("Mop", "ATM หลักเข้าไม่ได้ กำลังหาตู้ใกล้สุด...", "alert-triangle", 2)
				local nearest = getNearestATMPositionMop()
				if nearest and (hrp.Position - nearest).Magnitude > 8 then
					walkTo(nearest, isActive, 8)
				end
				return nearest
			end

			local function tryWithdraw(bank, isActive)
				local handBefore = getHandMoneyMop()
				callTransferMop("bank", "hand", bank)
				task.wait(0.8)
				return getHandMoneyMop() > handBefore
			end

			local function tryBuyMop(mopName, isActive)
				if hasMopOrBetter(mopName) then return true, "มี " .. mopName .. " อยู่แล้ว" end

				local before = getHandMoneyMop()

				if not walkToShop(isActive) then return false, "เดินไปร้านไม่สำเร็จ" end
				task.wait(0.3)
				buyMopRemote(mopName)
				task.wait(0.8)
				if getHandMoneyMop() < before or hasMopOrBetter(mopName) then
					return true, "ซื้อ " .. mopName .. " สำเร็จ"
				end

				notify("Mop", "เงินไม่พอ กำลังไป ATM...", "map-pin", 2)
				if not walkToATM(isActive) then return false, "เดินไป ATM ไม่สำเร็จ" end
				task.wait(0.3)

				local bank = getBankMoneyMop()
				if bank <= 0 then return false, "ธนาคารว่าง" end

				if not tryWithdraw(bank, isActive) then
					notify("Mop", "ATM ขัดข้อง กำลังหาตู้ใหม่...", "alert-triangle", 2)
					local nearest = getNearestATMPositionMop()
					if not nearest then return false, "ไม่พบ ATM อื่น" end
					local _, hrp2 = getParts()
					if hrp2 and (hrp2.Position - nearest).Magnitude > 8 then
						walkTo(nearest, isActive, 8)
						task.wait(0.3)
					end
					if not tryWithdraw(bank, isActive) then
						return false, "ATM ทั้งหมดขัดข้อง"
					end
				end

				if not walkToShop(isActive) then return false, "เดินกลับร้านไม่สำเร็จ" end
				task.wait(0.3)
				before = getHandMoneyMop()
				buyMopRemote(mopName)
				task.wait(0.8)
				if getHandMoneyMop() < before or hasMopOrBetter(mopName) then
					return true, "ซื้อ " .. mopName .. " สำเร็จ"
				end
				return false, "ซื้อไม่สำเร็จ"
			end

			local autoBuyMopActive = false
			local autoBuyMopRunId = 0
			local autoBuyMopToggle

			local function startAutoBuyMop()
				if autoBuyMopActive then return end
				autoBuyMopActive = true
				autoBuyMopRunId += 1
				local runId = autoBuyMopRunId
				local function isActive() return autoBuyMopActive and autoBuyMopRunId == runId end
				task.spawn(function()
					while isActive() do
						local lv = readJanitorLevel()
						local best = bestMopForLevel(lv)
						if not best then
							notify("Mop", "เลเวลไม่พอ (ต้องการ Lv." .. MOP_TIERS[1].level .. ")", "alert-triangle", 4)
							break
						end
						if hasMopOrBetter(best.name) then
							notify("Mop", "มี " .. best.name .. " อยู่แล้ว ✅", "check", 3)
							break
						end
						local ok, msg = tryBuyMop(best.name, isActive)
						notify("Mop", msg, ok and "check" or "alert-triangle", 4)
						if ok or not isActive() then break end
						task.wait(3)
					end
					autoBuyMopActive = false
					if tbl7 and tbl7.AutoBuyMopToggle then pcall(function() tbl7.AutoBuyMopToggle:Set(false) end) end
				end)
			end

			local function stopAutoBuyMop()
				autoBuyMopActive = false
				autoBuyMopRunId += 1
			end


		-- ===== ขับรถไปจุดเริ่ม แล้วลงรถ (ใช้ระบบขับใต้ดินเดียวกับ Stocker) =====
		local START_POS = Vector3.new(107.144, 255.171, -221.684)
		-- ระดับเดินทางใต้ดินเฉพาะฟาม Janitor : ลึกกว่าระดับปกติ (n7) ลง 20 studs (เดิม 10 เพิ่มอีก 10) ; ฟามอื่นไม่เปลี่ยน
		J.TravelDepth = J.TravelDepth or 20
		J.YawOffset = J.YawOffset or 180 -- มุมหันหน้ารถตอน Janitor ขับ (องศา) ถ้ายังหันผิดลอง 0 / 90 / -90
		local JANITOR_TRAVEL_Y = n7 - LrapX_TravelRaise - J.TravelDepth -- ฟาร์ม Janitor คงระดับเดิม ไม่ได้ยกตาม

		local function zeroVel(model)
			for _, p in ipairs(model:GetDescendants()) do
				if p:IsA("BasePart") then
					p.AssemblyLinearVelocity = Vector3.zero
					p.AssemblyAngularVelocity = Vector3.zero
				end
			end
		end

		local driveUndergroundStraight
		local function driveUnderground(veh, target, alive)
			if not (veh and veh.PrimaryPart) then return false end
			local okDrive = false
			LrapX_StockerDriving = true
			local ok, err = pcall(function()
				tbl13:Drive(veh, Vector3.new(target.X, JANITOR_TRAVEL_Y, target.Z), alive)
			end)
			LrapX_StockerDriving = false
			if ok and veh.PrimaryPart then
				local pp = veh.PrimaryPart.Position
				okDrive = (Vector3.new(pp.X, 0, pp.Z) - Vector3.new(target.X, 0, target.Z)).Magnitude <= 8
			end
			if not ok then LrapX_warn("[LrapX Janitor] Drive error: " .. tostring(err)) end
			if not alive() then return false end
			if okDrive then return true end
			return driveUndergroundStraight(veh, target, alive)
		end
		driveUndergroundStraight = function(veh, target, alive)
			if not (veh and veh.PrimaryPart) then return false end
			tbl13:CreateHiddenPlatform(veh)
			if humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(veh)
				task.wait(0.1)
			end
			local startY = veh.PrimaryPart.Position.Y
			local vertDur = math.max(math.abs(JANITOR_TRAVEL_Y - startY) / 16, 0.8)
			local speed = tbl4.VehicleSpeed or 55
			local t0 = tick()
			local last = t0
			local frameN = 0
			while alive() do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then return false end
				if tick() - t0 > 120 then return false end
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				local a = math.clamp((tick() - t0) / vertDur, 0, 1)
				a = a * a * (3 - 2 * a)
				local y = startY + (JANITOR_TRAVEL_Y - startY) * a
				local pos = veh.PrimaryPart.Position
				local delta = Vector3.new(target.X - pos.X, 0, target.Z - pos.Z)
				if delta.Magnitude <= 4 and a >= 1 then break end
				local now = tick()
				local step = math.min(speed * math.clamp(now - last, 0, 0.1), delta.Magnitude)
				local dir = delta.Magnitude > 0.05 and delta.Unit or Vector3.zero
				veh:PivotTo(LrapX_VehFaceCF(veh, Vector3.new(pos.X + dir.X * step, y, pos.Z + dir.Z * step), dir))
				frameN += 1
				if frameN % 2 == 0 then tbl13:UpdateHiddenPlatform(veh) end
				zeroVel(veh)
				last = now
			end
			return alive()
		end

		-- [กันรถเราเด้ง/ถูกดันลงล่างตอนรถเยอะ] ปิดการชนของรถคันอื่นรอบ ๆ ทันที (ฝั่งเราเท่านั้น) ไม่รอรอบสแกน 0.6 วิของระบบทะลุรถ
		local function passThroughOthers(veh, center, radius)
			local folder = workspace:FindFirstChild("Vehicles")
			if not folder then return end
			for _, m in ipairs(folder:GetChildren()) do
				if m:IsA("Model") and m ~= veh then
					local okPv, pos = pcall(function() return m:GetPivot().Position end)
					if okPv and (pos - center).Magnitude <= radius then
						for _, d in ipairs(m:GetDescendants()) do
							if d:IsA("BasePart") and d.CanCollide then d.CanCollide = false end
						end
					end
				end
			end
		end

		local function liftVehicle(veh, targetY, alive)
			if not (veh and veh.Parent and veh.PrimaryPart) then return false end
			if LrapX_VehRelease then pcall(LrapX_VehRelease) end
			local pv = veh:GetPivot()
			local rot = pv - pv.Position
			local startY = pv.Position.Y
			local dur = math.max(math.abs(targetY - startY) / 16, 0.8)
			-- ตรึงรถเราไว้ระหว่างยกขึ้น (Anchored ฝั่งเรา) ไม่ให้รถคันอื่นดัน/ชนจนรถเด้งหลุดไปอยู่ด้านล่าง แล้วคืนค่าเดิมตอนจบ
			local anch = {}
			for _, d in ipairs(veh:GetDescendants()) do
				if d:IsA("BasePart") then anch[d] = d.Anchored d.Anchored = true end
			end
			local function release()
				for part, was in pairs(anch) do
					if part and part.Parent then
						part.AssemblyLinearVelocity = Vector3.zero
						part.AssemblyAngularVelocity = Vector3.zero
						part.Anchored = was
					end
				end
			end
			local lastPass = 0
			local t0 = tick()
			while alive() do
				task.wait()
				if not (veh.Parent and veh.PrimaryPart) then release() return false end
				if tick() - lastPass > 0.3 then
					lastPass = tick()
					pcall(passThroughOthers, veh, Vector3.new(pv.Position.X, targetY, pv.Position.Z), 120)
				end
				local a = math.clamp((tick() - t0) / dur, 0, 1)
				a = a * a * (3 - 2 * a)
				veh:PivotTo(CFrame.new(pv.Position.X, startY + (targetY - startY) * a, pv.Position.Z) * rot)
				zeroVel(veh)
				tbl13:UpdateHiddenPlatform(veh)
				if humanoid and not humanoid.Sit then tbl13:EnterVehicle(veh) end
				if a >= 1 then break end
			end
			pcall(passThroughOthers, veh, Vector3.new(pv.Position.X, targetY, pv.Position.Z), 120)
			tbl13:UpdateHiddenPlatform(veh)
			release()
			task.wait(0.15)
			return alive()
		end

		local function exitVehicle()
			if humanoid and humanoid.Sit then
				pcall(function() Net.get("exit_seat") end)
				task.wait(0.15)
				if humanoid and humanoid.Sit then humanoid.Sit = false end
				task.wait(0.1)
			end
		end

		local function driveToStart(isActive)
			local veh
			pcall(function() veh = tbl13:EnsureVehicle() end)
			if not veh then
				notify("Janitor", "ไม่พบรถ จะเดินจากตำแหน่งปัจจุบันแทน", "alert-triangle", 3)
				return false
			end
			LrapX_SmartMoving = true
			if LrapX_VehRelease then pcall(LrapX_VehRelease) end
			-- [FIX หันหน้ารถ] ล็อกมุมหันหน้ารถเป็น 180° เฉพาะตอน Janitor ขับ (ไม่งั้นถ้า LrapX_DriveYawOffset ยังไม่ถูกตั้ง รถจะหันข้างไปจุดหมาย) แล้วคืนค่าเดิมหลังขับเสร็จ
			local prevYaw = LrapX_DriveYawOffset
			LrapX_DriveYawOffset = J.YawOffset
			local okAll, okDrive, okLift = pcall(function()
				local d = driveUnderground(veh, START_POS, isActive)
				return d, d and liftVehicle(veh, START_POS.Y, isActive)
			end)
			LrapX_DriveYawOffset = prevYaw
			if not okAll then
				LrapX_warn("[LrapX Janitor] driveToStart error: " .. tostring(okDrive))
				okDrive, okLift = false, false
			end
			LrapX_SmartMoving = false
			if not okLift then return false end
			exitVehicle()
			return isActive()
		end

		-- ===== ลูปหลัก =====
		local function runAutoFarm(runId)
			local function isActive() return autoFarmActive and autoFarmRunId == runId end
			notify("Janitor", "เริ่ม Auto Farm Janitor...", "play", 2)
			setLive("Running")
			local needStart = true
			while isActive() do
				local _, hrp0 = getParts()
				if not hrp0 then
					needStart = true
					setLive("Waiting for respawn")
					task.wait(0.5)
					continue
				end
				while flag3 and isActive() do task.wait(0.2) end
				if not isActive() then break end
				if tpCount >= TP_LIMIT then
					resetCharacter()
					needStart = true
					if not isActive() then break end
					continue
				end
				-- [ฟาร์มผักพร้อมกัน] แวะปลูก/เก็บผักตอนว่าง (ไม่ใช่ตอนกำลังถูพื้น) ; ถ้าไปฟามมาแล้วให้ขับรถไปจุดเริ่มใหม่
				if LrapX_JobFarmTick then
					local okFarm, wentFarm = pcall(LrapX_JobFarmTick)
					if not isActive() then break end
					if okFarm and wentFarm == true then needStart = true end
				end
				if needStart then
					setLive("Driving to start point")
					local okStart = driveToStart(isActive)
					if not isActive() then break end
					needStart = false
					if not okStart then
						notify("Janitor", "ขับรถไปจุดเริ่มไม่สำเร็จ เดินต่อจากตำแหน่งปัจจุบัน", "alert-triangle", 3)
					end
					continue
				end
				if not hasJob() then
					setLive("Applying for job")
					local _, hrp = getParts()
					if not hrp then task.wait(0.5)
					else
						local dist = (hrp.Position - APPLY_CFRAME.Position).Magnitude
						if dist > APPLY_DIST then
							walkTo(APPLY_CFRAME.Position, isActive, APPLY_DIST)
						else
							local beacon = workspace:FindFirstChild("BurgePlaceBeacon") or workspace:WaitForChild("BurgePlaceBeacon", 3)
							if beacon then
								sendApply(beacon)
								task.wait(1)
								if hasJob() then notify("Janitor", "รับงานสำเร็จ ✅ เริ่มถูพื้น", "check", 2) end
							else
								notify("Janitor", "ไม่พบ BurgePlaceBeacon", "alert-triangle", 3)
								task.wait(2)
							end
						end
					end
				else
					local level = readJanitorLevel()
					local maxTier = maxTierForLevel(level)
					local puddles = scanPuddles(maxTier)
					if #puddles == 0 then
						setLive("No puddles, waiting")
						task.wait(2)
					else
						local _, hrp = getParts()
						if hrp then
							setLive("Cleaning (" .. #puddles .. " puddles)")
							local myPos = hrp.Position
							table.sort(puddles, function(a, b)
								if a.tier ~= b.tier then return a.tier > b.tier end
								return (a.pos - myPos).Magnitude < (b.pos - myPos).Magnitude
							end)
							local target = puddles[1]
							local reached = walkTo(target.pos, isActive, 6)
							if reached and isActive() then
								tryCleanPuddle(target.obj, target.pos, isActive)
								puddleCache.at = 0
							end
						else task.wait(0.3) end
					end
				end
				task.wait(0.2)
			end
		end

		local function startAutoFarm()
			if autoFarmActive then return end
			autoFarmActive = true
			J.Running = true
			autoFarmRunId += 1
			tpCount = 0
			local id = autoFarmRunId
			task.spawn(function()
				local function stillMine() return autoFarmActive and autoFarmRunId == id end
				-- รอให้ฟังก์ชันฟาร์มผัก (ประกาศท้ายสคริปต์) พร้อมก่อน แล้วเช่าบ้าน/ปลูกผักให้เสร็จ ค่อยเริ่มถูพื้น (เหมือน Stocker/Swiper)
				local w0 = os.clock()
				while not LrapX_JobFarmEnsure and stillMine() and os.clock() - w0 < 20 do task.wait(0.25) end
				if not stillMine() then return end
				if tbl4.FarmingEnabled == true then LrapX_JobFarmPending = true end
				if LrapX_JobFarmEnsure then pcall(LrapX_JobFarmEnsure, stillMine)
				elseif LrapX_JobFarmNow then pcall(LrapX_JobFarmNow) end
				if not stillMine() then return end
				local ok, err = pcall(runAutoFarm, id)
				LrapX_SmartMoving = false
				LrapX_StockerDriving = false
				if not ok then
					warn("[Janitor] " .. tostring(err))
					LrapX_warn("[LrapX Hub] Auto Janitor error: " .. tostring(err))
				end
				if autoFarmRunId == id and autoFarmActive then
					autoFarmActive = false
					J.Running = false
					setLive("Stopped")
					if tbl7 and tbl7.AutoJanitorToggle then pcall(function() tbl7.AutoJanitorToggle:Set(false) end) end
				end
			end)
		end

		local function stopAutoFarm()
			autoFarmActive = false
			J.Running = false
			autoFarmRunId += 1
			LrapX_SmartMoving = false
			LrapX_StockerDriving = false
			setLive("Stopped")
			local _, hrp, hum = getParts()
			if hrp and hum then pcall(function() hum:MoveTo(hrp.Position) end) end
		end

		J.Toggle = function(enabled)
			if enabled then
				if autoFarmActive then return end
				local function refuse(msg)
					notify("Janitor", msg, "alert-triangle", 3)
					if tbl7 and tbl7.AutoJanitorToggle then pcall(function() tbl7.AutoJanitorToggle:Set(false) end) end
				end
				if tbl4.AutoFarmActive and not LrapX_JobFarming then return refuse("Turn off Auto Farm first") end
				if LrapX_Stocker and LrapX_Stocker.Running then return refuse("Turn off Auto Stocker first") end
				if LrapX_Swiper and LrapX_Swiper.Running then return refuse("Turn off Auto Swiper first") end
				startAutoFarm()
			else
				stopAutoFarm()
			end
		end

		J.CheckJob = function()
			if hasJob() then notify("Janitor", "ถืองาน Janitor อยู่ ✅", "check", 3)
			else notify("Janitor", "ยังไม่ได้ถืองาน (Job: " .. tostring(LP:GetAttribute("Job")) .. ")", "info", 4) end
		end

		J.CheckLevel = function()
			levelCache.value = nil
			local lv = readJanitorLevel()
			local maxTier = maxTierForLevel(lv)
			local p = PUDDLE_TYPES[maxTier]
			notify("Janitor", "Lv." .. lv .. " → " .. p.name, "sparkles", 5)
		end

		J.ScanPuddles = function()
			levelCache.value = nil
			local lv = readJanitorLevel()
			local maxTier = maxTierForLevel(lv)
			puddleCache.at = 0
			local all = scanPuddles(maxTier)
			local counts = {}
			for _, p in ipairs(all) do
				local name = PUDDLE_TYPES[p.tier].name
				counts[name] = (counts[name] or 0) + 1
			end
			local lines = {}
			for i = #PUDDLE_TYPES, 1, -1 do
				if i <= maxTier then
					local t = PUDDLE_TYPES[i]
					lines[#lines + 1] = t.name .. ": " .. (counts[t.name] or 0)
				end
			end
			local msg = #lines > 0 and table.concat(lines, "\n") or "ไม่พบพื้นสกปรก"
			notify("Janitor", "Lv." .. lv .. ":\n" .. msg, "list", 6)
		end

		J.ToggleAutoBuyMop = function(enabled)
			if enabled then startAutoBuyMop() else stopAutoBuyMop() end
		end

		J.BuyMop = function(mopName)
			task.spawn(function()
				local ok, msg = tryBuyMop(mopName, function() return true end)
				notify("Mop", msg, ok and "check" or "alert-triangle", 4)
			end)
		end

		J.CheckMop = function()
			local cur = getCurrentMopName() or "ไม่มี"
			local lv = readJanitorLevel()
			local best = bestMopForLevel(lv)
			notify("Mop", "ถือ: " .. cur .. "\nLv." .. lv .. " → " .. (best and best.name or "ไม่มีสิทธิ์"), "info", 6)
		end
		end -- setupJanitor

		local okSetup, errSetup = pcall(setupJanitor)
		if not okSetup then
			warn("[LrapX Janitor] setup error: " .. tostring(errSetup))
			LrapX_warn("[LrapX Janitor] setup error: " .. tostring(errSetup))
		end
	end


	-- ===== กันตกใต้แมพ (VoidGuard) =====
	-- ระหว่างฟาม (ตกปลา/Janitor/Stocker/Swiper) ถ้าโดนผู้เล่นอื่นชนจนร่วงลงไปใต้แมพ : รอคอมแบตหาย -> รีตัว -> ย้ายเซิร์ฟเวอร์ให้อัตโนมัติ
	-- ปิดได้ด้วย LrapX_VoidGuardEnabled = false ; LrapX_VoidGuardDepth = ต่ำกว่าระดับเดินทางใต้ดิน (n7) กี่ studs ถึงนับว่าตก (ค่าเริ่มต้น 60)
	-- ถ้าเช็กคอมแบตไม่ตรงกับเกม ตั้ง LrapX_CombatCheck = function() return true/false end ทับได้
	do
		LrapX_VoidGuardEnabled = (LrapX_VoidGuardEnabled ~= false)
		LrapX_VoidGuardDepth = LrapX_VoidGuardDepth or 60
		local guardBusy = false
		local function note(msg)
			pcall(function() ShowToast("LrapX Hub", msg) end)
		end
		local function farmingNow()
			if tbl4.AutoFarmActive then return true end
			local ok, r = pcall(function() return LrapX_AnyJobRunning and LrapX_AnyJobRunning() end)
			return ok and r == true
		end
		local function isFallen()
			local hrp = humanoidRootPart
			if not (hrp and hrp.Parent) then return false end
			if humanoid and humanoid.Health <= 0 then return false end
			return hrp.Position.Y < (n7 - (LrapX_VoidGuardDepth or 60))
		end
		-- เช็กว่ากำลังติดคอมแบตอยู่ไหม : Attribute ชื่อมีคำว่า combat ที่ผู้เล่น/ตัวละคร หรือข้อความ "combat" ที่โชว์อยู่บนหน้าจอ
		local function combatActive()
			if type(LrapX_CombatCheck) == "function" then
				local ok, r = pcall(LrapX_CombatCheck)
				return ok and r == true
			end
			local active = false
			pcall(function()
				local lp = Players.LocalPlayer
				local function scanAttrs(inst)
					if not inst then return end
					for name, v in pairs(inst:GetAttributes()) do
						if string.find(string.lower(name), "combat") then
							if v == true then
								active = true
							elseif type(v) == "number" and v > 0 then
								if v > 1e9 then
									if v > workspace:GetServerTimeNow() or v > os.time() then active = true end
								else
									active = true
								end
							end
						end
					end
				end
				scanAttrs(lp)
				scanAttrs(lp.Character)
				if active then return end
				local pg = lp:FindFirstChildOfClass("PlayerGui")
				if not pg then return end
				for _, d in ipairs(pg:GetDescendants()) do
					if d:IsA("TextLabel") and d.Visible and d.Text ~= "" then
						local t = string.lower(d.Text)
						if string.find(t, "combat") and not string.find(t, "not in combat") and not string.find(t, "out of combat") then
							if string.find(t, "%d") or string.find(t, "in combat") then
								active = true
								return
							end
						end
					end
				end
			end)
			return active
		end
		local function handleFall()
			if guardBusy then return end
			guardBusy = true
			task.spawn(function()
				note("ตกใต้แมพ! รอคอมแบตหาย แล้วรีตัวและย้ายเซิร์ฟเวอร์")
				local t0 = tick()
				while tick() - t0 < 180 and combatActive() do task.wait(1) end
				local oldChar = Players.LocalPlayer.Character
				local resetOk = false
				for _ = 1, 20 do
					pcall(function()
						local ch = Players.LocalPlayer.Character or oldChar
						local h = ch and ch:FindFirstChildOfClass("Humanoid")
						if h then h.Health = 0 end
					end)
				-- [Safe Mode] เดิมลูปนี้ยิงรีโมตรีเกิด 2 ตัว x สูงสุด 20 รอบรวด (~40 ครั้งใน ~20 วิ)
				LrapX_RequestRespawn()
				local w = 0
					while w < 4 do
						task.wait(0.5)
						w += 0.5
						local ch = Players.LocalPlayer.Character
						if ch and ch ~= oldChar and ch:FindFirstChild("HumanoidRootPart") then resetOk = true break end
					end
					if resetOk then break end
					-- รีไม่ติด (น่าจะยังติดคอมแบต) : รอให้หายก่อนลองใหม่
					while combatActive() and tick() - t0 < 300 do task.wait(1) end
				end
				if resetOk then task.wait(2) end
				note(resetOk and "รีตัวสำเร็จ กำลังย้ายเซิร์ฟเวอร์..." or "รีตัวไม่สำเร็จ ย้ายเซิร์ฟเวอร์เลย...")
				local okHop = pcall(function() SwitchToSmallestServer() end)
				if not okHop then
					pcall(function() TeleportService:Teleport(game.PlaceId, Players.LocalPlayer) end)
				end
				-- ถ้า 20 วิแล้วยังอยู่เซิร์ฟเวอร์เดิม (ไม่มีเซิร์ฟเวอร์ให้ย้าย/ย้ายไม่ติด) ลองเข้าเกมใหม่ตรง ๆ
				task.wait(20)
				pcall(function() TeleportService:Teleport(game.PlaceId, Players.LocalPlayer) end)
				task.wait(15)
				guardBusy = false
			end)
		end
		task.spawn(function()
			local fallenSince = nil
			while true do
				task.wait(0.5)
				pcall(function()
					if not LrapX_VoidGuardEnabled or guardBusy or flag3 or not farmingNow() then
						fallenSince = nil
						return
					end
					if isFallen() then
						fallenSince = fallenSince or tick()
						if tick() - fallenSince >= 2 then
							fallenSince = nil
							handleFall()
						end
					else
						fallenSince = nil
					end
				end)
			end
		end)
	end

	tbl13.TryAutoRepair = function()
		if not tbl4.AutoRepairVehicle then
			return true
		end
		local vehicleNameFromInventory = nil
		pcall(function()
			vehicleNameFromInventory = tbl13:GetVehicleNameFromInventory()
		end)
		local vehicleHealth, v5, v6, v7, v8, v9 = tbl13:GetVehicleHealth(vehicleNameFromInventory)
		if vehicleHealth == nil then
			vehicleHealth, v5, v6, v7, v8, v9 = tbl13:GetVehicleHealth(nil)
		end
		if not (vehicleHealth and v5 and vehicleHealth > v5) then
			local v10 = vehicleHealth
			vehicleHealth = v5
			v5 = v10
		end
		local v10 = fn3()
		if v5 == nil then
			return true
		end
		if v5 >= v10 and not v8 then
			return true
		end
		if not v6 then
			return false
		end
		local repairCost = tbl13:GetRepairCost(v5, vehicleHealth or 1500, v7 or vehicleNameFromInventory, v9)
		if not repairCost or repairCost <= 0 then
			repairCost = 1000
		end
		local n12 = math.floor(tonumber(repairCost) or 1000)
		local n13 = math.floor(tbl13:GetMoney() or 0)
		math.floor(tbl13:GetBankMoney() or 0)
		local flag8 = v8 == true
		local n14
		if n13 < n12 then
			if flag8 and humanoid then
				humanoid.WalkSpeed = (LrapX_SafeMode and 20) or 32 -- [Safe Mode] คงความเร็วเดินตามค่าปกติของเกม (20)
			end
			tbl13:WithdrawFromBank(math.max(0, n12 - n13) + n13, flag8)
			n14 = math.floor(tbl13:GetMoney() or 0)
		else
			n14 = n13
		end
		if n14 < n12 then
			-- เงินสดและเงินธนาคารยังไม่พอซ่อมรถ ให้ไปทำงานจนมีเงินพอ แล้วค่อยกลับไปลองซ่อมใหม่
			local requiredTotal = n12
			if (tbl13:GetMoney() or 0) + (tbl13:GetBankMoney() or 0) < requiredTotal then
				RunShelfStockingJob(requiredTotal, "ซ่อมรถ")
			end
			return false
		end
		if not getgenv()._NEE_LastRepairAt then
			getgenv()._NEE_LastRepairAt = 0
		end
		if not (tick() - getgenv()._NEE_LastRepairAt < 6) then
			getgenv()._NEE_LastRepairAt = tick()
			pcall(function()
				LrapX_ActGet("repair_vehicle", v6)
			end)
			task.wait(1.2)
		end
		if flag8 then
			pcall(function()
				Net.send("request_respawn")
			end)
			pcall(function()
				Net.send("death_screen_request_respawn")
			end)
			local n15 = 0
			while n15 < 20 do
				task.wait(0.25)
				local character2 = localPlayer.Character
				local humanoid2 = character2 and character2:FindFirstChildOfClass("Humanoid")
				local humanoidRootPart2 = character2 and character2:FindFirstChild("HumanoidRootPart")
				if humanoid2 and humanoidRootPart2 and humanoid2.Health > 0 then
					character = character2
					humanoid = humanoid2
					humanoidRootPart = humanoidRootPart2
					break
				else
					n15 += 1
				end
			end
			while tbl4.AutoFarmActive do
				local attribute = localPlayer:GetAttribute("SpawnVehicleNext")
				local serverTimeNow = workspace:GetServerTimeNow()
				if not (not attribute or attribute - serverTimeNow <= 0) then
					task.wait(0.35)
					continue
				end
				break
			end
			tbl13:ForceRespawnVehicle()
			local ownedVehicle = tbl13:GetOwnedVehicle()
			if ownedVehicle then
				tbl13:FaceVehicleNorth(ownedVehicle)
			end
			if ownedVehicle and humanoid and not humanoid.Sit then
				tbl13:EnterVehicle(ownedVehicle)
			end
			if humanoid and humanoid.Sit then
				tbl13:SmoothVerticalMove(n7, 0.35)
			end
		end
		local vehicleHealth2, v11, v12, v13, v14 = tbl13:GetVehicleHealth(v7 or vehicleNameFromInventory)
		if vehicleHealth2 and vehicleHealth2 > 0 and not v14 then
			return true
		end
		return false
	end
	tbl13.ForceRespawnVehicle = function()
		if humanoid and humanoid.Sit then
			pcall(function()
				Net.get("exit_seat")
			end)
			task.wait(0.12)
		end
		local ownedVehicle = tbl13:GetOwnedVehicle()
		if ownedVehicle and ownedVehicle.PrimaryPart then
			tbl13:EnterVehicle(ownedVehicle)
			pcall(function()
				Net.send("lock_vehicle", ownedVehicle, true)
			end)
			local n12 = 0
			while humanoid and not humanoid.Sit and n12 < 6 and tbl4.AutoFarmActive do
				tbl13:EnterVehicle(ownedVehicle)
				task.wait(0.08)
				n12 += 1
			end
			if humanoid and humanoid.Sit then
				return true
			end
		end
		local v5 = tbl13:RespawnAndMountVehicle()
		if v5 and v5.PrimaryPart and humanoid and humanoid.Sit then
			pcall(function()
				Net.send("lock_vehicle", v5, true)
			end)
			return true
		end
		tbl4.Respawn = true
		pcall(function()
			if tbl7.RespawnToggle then
				tbl7.RespawnToggle:Set(true)
			end
		end)
		pcall(function()
			Net.send("request_respawn")
		end)
		task.wait(0.4)
		pcall(function()
			Net.send("death_screen_request_respawn")
		end)
		task.wait(0.4)
		local n12 = 0
		while n12 < 25 do
			task.wait(0.4)
			local character2 = localPlayer.Character
			if character2 and character2.Parent and character2:FindFirstChild("Humanoid") and character2:FindFirstChild("HumanoidRootPart") then
				local humanoid2 = character2:FindFirstChildOfClass("Humanoid")
				local flag8 = humanoid2 and humanoid2.Health > 0
				if flag8 then
					local dead = Enum.HumanoidStateType.Dead
					flag8 = humanoid2:GetState() ~= dead
				end
				if flag8 then
					break
				else
					n12 += 1
				end
			else
				n12 += 1
			end
		end
		task.wait(0.8)
		character = localPlayer.Character
		if character then
			humanoid = character:FindFirstChildOfClass("Humanoid") or humanoid
			humanoidRootPart = character:FindFirstChild("HumanoidRootPart") or humanoidRootPart
			backpack = localPlayer:FindFirstChild("Backpack") or backpack
		end
		for i = 1, 4 do
			if not tbl4.AutoFarmActive then
				return false
			end
			local ownedVehicle2 = tbl13:GetOwnedVehicle()
			if ownedVehicle2 and ownedVehicle2.PrimaryPart then
				tbl13:EnterVehicle(ownedVehicle2)
				pcall(function()
					Net.send("lock_vehicle", ownedVehicle2, true)
				end)
				local n13 = 0
				while humanoid and not humanoid.Sit and n13 < 8 and tbl4.AutoFarmActive do
					tbl13:EnterVehicle(ownedVehicle2)
					task.wait(0.08)
					n13 += 1
				end
				if humanoid and humanoid.Sit then
					return true
				end
			end
			local v6 = tbl13:RespawnAndMountVehicle()
			if v6 and v6.PrimaryPart and humanoid and humanoid.Sit then
				local function fn30()
					Net.send("lock_vehicle", v6, true)
				end
				pcall(fn30)
				return true
			end
			task.wait(1.2)
		end
		return false
	end
	local tbl14 = {
		"FishingRodUltimate",
		"FishingRodAdvanced",
		"FishingRodPro",
		"FishingRodRegular",
		"Advanced Fishing rod",
		"Advanced Fishing Rod",
		"Ultimate Fishing rod",
		"Pro Fishing rod",
		"Regular Fishing rod",
	}
	local function fn30(arg)
		if not arg or not arg:IsA("Tool") then
			return false
		end
		local v5 = string.lower(tostring(arg.Name))
		if string.find(v5, "rod") or string.find(v5, "سنار") then
			return true
		end
		for _, v6 in ipairs(tbl14) do
			if arg.Name == v6 then
				return true
			end
		end
		return false
	end
	GetRodTool = function()
		local character2 = localPlayer.Character
		local backpack2 = localPlayer:FindFirstChild("Backpack")
		if character2 then
			local tool = character2:FindFirstChildOfClass("Tool")
			if tool and fn30(tool) then
				return tool
			end
			for _, v5 in ipairs(tbl14) do
				local v6 = character2:FindFirstChild(v5)
				if v6 and v6:IsA("Tool") then
					return v6
				end
			end
			for _, child in ipairs(character2:GetChildren()) do
				if fn30(child) then
					return child
				end
			end
		end
		if backpack2 then
			for _, v5 in ipairs(tbl14) do
				local v6 = backpack2:FindFirstChild(v5)
				if v6 and v6:IsA("Tool") then
					return v6
				end
			end
			for _, child in ipairs(backpack2:GetChildren()) do
				if fn30(child) then
					return child
				end
			end
		end
		return nil
	end
	EquipRod = function()
		local character2 = localPlayer.Character
		local humanoid2 = character2 and character2:FindFirstChildOfClass("Humanoid") or humanoid
		local backpack2 = localPlayer:FindFirstChild("Backpack") or backpack
		for _, v5 in ipairs(tbl14) do
			local v6 = character2 and character2:FindFirstChild(v5) or backpack2 and backpack2:FindFirstChild(v5)
			if v6 then
				if humanoid2 and v6.Parent == backpack2 then
					pcall(function()
						humanoid2:EquipTool(v6)
					end)
				end
				return true
			end
		end
		if character2 then
			for _, child in ipairs(character2:GetChildren()) do
				if fn30(child) then
					return true
				end
			end
		end
		if backpack2 then
			for _, child in ipairs(backpack2:GetChildren()) do
				if fn30(child) then
					if humanoid2 then
						pcall(function()
							humanoid2:EquipTool(child)
						end)
					end
					return true
				end
			end
		end
		tbl12.lastUpdate = 0
		local v5, v6, v7 = tbl13:HasAnyRod()
		if v5 and v7 then
			pcall(function()
				Net.get("toggle_equip_item", tostring(v7))
			end)
			task.wait(0.12)
			local v8 = GetRodTool()
			if v8 and humanoid2 and v8.Parent ~= character2 then
				pcall(function()
					humanoid2:EquipTool(v8)
				end)
			end
			return GetRodTool() ~= nil
		end
		return false
	end
	-- ระหว่างเปิดฟาร์ม ให้ถือคันเบ็ดตลอดเวลา รวมถึงช่วงเดินทางไปขาย/ซื้อของและตอนกลับถึงบ่อ
	local LastBaitReloading = false
	local LastBaitNeedsReequip = false
	task.spawn(function()
		while task.wait(0.45) do
			pcall(function()
				local characterNow = localPlayer.Character
				local humanoidNow = characterNow and characterNow:FindFirstChildOfClass("Humanoid")
				if tbl4.AutoFarmActive and not flag3 and not LastBaitReloading and not LrapX_FarmBusy and humanoidNow then
					local rodNow = GetRodTool()
					if rodNow and rodNow.Parent ~= characterNow then
						humanoidNow:EquipTool(rodNow)
					elseif not rodNow then
						EquipRod()
					end
				end
			end)
		end
	end)
	EnsureRodEquipped = function()
		local v5 = GetRodTool()
		if v5 and v5.Parent == localPlayer.Character then
			return true
		end
		return EquipRod()
	end
	-- โหลดเหยื่อเข้าคันเบ็ด: ถ้าเหลือชิ้นเดียว ให้เก็บเบ็ดก่อน ใส่เหยื่อ แล้วถือเบ็ดกลับมาใหม่
	EquipBaitOnRod = function()
		local scanned = fn20(true)
		if not scanned then return false end
		local baitCount = #tbl12.baits
		local rodFound, _, rodUid = tbl13:HasAnyRod()
		if not rodFound or not rodUid or baitCount <= 0 then return false end
		local baitUid = tbl12.baits[1] and tbl12.baits[1].uid
		if not baitUid then return false end

		-- โหลดเหยื่อทั้งที่ถือเบ็ดอยู่ ไม่เก็บเบ็ด/ถือใหม่สลับไปมา
		local sent = false
		for attempt = 1, 3 do
			local ok = pcall(function()
				LrapX_ActGet("equip_ammo_on_item", rodUid, baitUid)
			end)
			if ok then sent = true end
			task.wait(0.35)
			if not tbl4.AutoFarmActive or flag3 then break end
			local refreshed = fn20(true)
			-- ถ้าเหยื่อหายจาก inventory หลังส่งคำสั่ง มีโอกาสว่าเกมย้ายไปติดคันเบ็ดแล้ว
			if refreshed and #tbl12.baits < baitCount then
				sent = true
				break
			end
			if ok then break end
			task.wait(0.2)
		end

		return sent
	end

	local SliderMinigame = nil
	local v5 = nil
	pcall(function()
		SliderMinigame = require(ReplicatedStorage.Modules.Game.Minigames.SliderMinigame)
	end)
	if not SliderMinigame then
		for _, descendant in ipairs(ReplicatedStorage:GetDescendants()) do
			if descendant:IsA("ModuleScript") and descendant.Name == "SliderMinigame" then
				local ok, result = pcall(require, descendant)
				if ok then
					SliderMinigame = result
					break
				end
			end
		end
	end
	pcall(function()
		local Keybinds = require(ReplicatedStorage.Modules.Game.Keybinds)
		local hookAction = Keybinds.hook_action
		Keybinds.hook_action = function(arg, arg2, ...)
			if arg == "minigame_click" then
				v5 = arg2
			end
			local v6 = table.pack(...)
			local v7 = hookAction
			v6.n = 3 + v6.n - 1
			table.move(v6, 1, v6.n, 3, v6)
			v6[1] = arg
			v6[2] = arg2
			return v7(table.unpack(v6, 1, v6.n))
		end
	end)
	local function fn31()
		if SliderMinigame and SliderMinigame.tries and SliderMinigame.tries.set then
			pcall(function()
				SliderMinigame.tries.set(99)
			end)
		end
	end
	fn31()
	local function fn32()
		if SliderMinigame and SliderMinigame.enabled and SliderMinigame.enabled.get then
			return SliderMinigame.enabled.get() == true
		end
		local sliderMinigame = playerGui:FindFirstChild("SliderMinigame")
		if sliderMinigame then
			local frame = sliderMinigame:FindFirstChildOfClass("Frame")
			if frame and frame.Visible then
				return true
			end
		end
		return false
	end
	LrapX_IsMinigameActive = fn32
	local function fn33()
		if not SliderMinigame then
			return false
		end
		local ok, result = pcall(function()
			local v6 = SliderMinigame.needle_pos.get()
			local v7 = SliderMinigame.target_pos.get()
			local n12 = SliderMinigame.target_size.get() / 2
			return v6 >= v7 - n12 and v6 <= v7 + n12
		end)
		return ok and result == true
	end
	local function fn34()
		if v5 then
			pcall(function()
				v5(true)
			end)
		else
			pcall(function()
				local VirtualInputManager = game:GetService("VirtualInputManager")
				local currentCamera = workspace.CurrentCamera
				local viewportSize = currentCamera and currentCamera.ViewportSize or Vector2.new(400, 400)
				local n12 = viewportSize.X * 0.5
				local n13 = viewportSize.Y * 0.5
				VirtualInputManager:SendMouseButtonEvent(n12, n13, 0, true, game, 1)
				VirtualInputManager:SendMouseButtonEvent(n12, n13, 0, false, game, 1)
			end)
		end
	end
	LrapX_MinigameClick = fn34
	local function fn35()
		if not fn32() then
			return false
		end
		fn31()
		local now3 = tick()
		local flag8 = false
		while true do
			if fn32() and tbl4.AutoFarmActive and not flag3 then
				if fn33() then
					fn34()
					flag8 = true
				end
				if not (tick() - now3 > 18) then
					RunService.Heartbeat:Wait()
					continue
				end
			end
			break
		end
		return flag8
	end
	if SliderMinigame and SliderMinigame.enabled and SliderMinigame.enabled.hook then
		pcall(function()
			SliderMinigame.enabled.hook(function(arg)
				if arg then
					fn31()
				end
			end)
		end)
	end
	local flag8 = false
	local function fn36()
		local flag9 = humanoid
		if humanoid then
			flag9 = humanoid.Health <= 0
			if not flag9 then
				local dead = Enum.HumanoidStateType.Dead
				flag9 = humanoid:GetState() == dead
			end
		end
		if flag9 then
			return true
		end
		local deathScreen = playerGui and playerGui:FindFirstChild("DeathScreen")
		if deathScreen then
			local deathScreenHolder = deathScreen:FindFirstChild("DeathScreenHolder")
			if deathScreenHolder and deathScreenHolder.Visible then
				return true
			end
		end
		return false
	end
	task.spawn(function()
		while true do
			task.wait(0.15)
			pcall(function()
				local v6 = fn36()
				if v6 and not flag8 then
					flag8 = true
					tbl4.StopWalking = true
					tbl4.Running = false
					tbl4.Paused = true
					ForceNextCast = false
					flag7 = false
					local ownedVehicle = tbl13:GetOwnedVehicle()
					if ownedVehicle then
						for _, descendant in ipairs(ownedVehicle:GetDescendants()) do
							if descendant:IsA("BasePart") then
								descendant.AssemblyLinearVelocity = Vector3.zero
								descendant.AssemblyAngularVelocity = Vector3.zero
							end
						end
					end
					pcall(function()
						if humanoid and humanoid.Sit then
							Net.get("exit_seat")
						end
					end)
				end
				if v6 then
					local deathScreen = playerGui:FindFirstChild("DeathScreen")
					if deathScreen then
						local deathScreenHolder = deathScreen:FindFirstChild("DeathScreenHolder")
						if deathScreenHolder and deathScreenHolder.Visible then
							local frame = deathScreenHolder:FindFirstChild("Frame")
							frame = frame and frame:FindFirstChild("RespawnButtonFrame")
							frame = frame and frame:FindFirstChild("RespawnButton")
						-- [Safe Mode] เดิมยิง death_screen_request_respawn ทุก 0.15 วิ (~6-7 ครั้ง/วินาที) ตลอดเวลาที่จอตายขึ้น
						if frame and LrapX_RespawnAllowed() then
							pcall(function()
								Net.send("death_screen_request_respawn")
							end)
							if firesignal then
								pcall(function()
									firesignal(frame.MouseButton1Click)
								end)
							end
						end
						end
					end
				end
				if not v6 and flag8 then
					local character2 = localPlayer.Character
					local humanoid2 = character2 and character2:FindFirstChildOfClass("Humanoid")
					if humanoid2 and humanoid2.Health > 0 then
						flag8 = false
						humanoid = humanoid2
						humanoidRootPart = character2:FindFirstChild("HumanoidRootPart")
						character = character2
						backpack = localPlayer:FindFirstChild("Backpack")
						if tbl4.AutoFarmActive then
							task.spawn(function()
								tbl4.Paused = false
								tbl4.StopWalking = false
								tbl4.Running = false
								task.wait(0.25)
								local ownedVehicle = tbl13:GetOwnedVehicle()
								if not ownedVehicle then
									pcall(function()
										local vehicleNameFromInventory = tbl13:GetVehicleNameFromInventory()
										if vehicleNameFromInventory then
											local info = tbl13:GetInfo(vehicleNameFromInventory)
											if info[2] and not info[4] then
												Net.get("toggle_equip_item", tostring(info[3]))
												task.wait(0.4)
											end
										end
									end)
									ownedVehicle = tbl13:GetOwnedVehicle()
								end
								if ownedVehicle then
									tbl13:PullVehicle(ownedVehicle)
									task.wait(0.15)
									tbl13:EnterVehicle(ownedVehicle)
								end
								task.wait(0.15)
								if humanoid and humanoid.Sit and tbl13:GetOwnedVehicle() then
									pcall(function()
										tbl13:SmoothVerticalMove(n7, 0.2, true)
									end)
								end
								ForceNextCast = true
								lastThrowTick = 0
							end)
						else
							tbl4.Paused = false
							tbl4.StopWalking = false
						end
					end
				end
			end)
		end
	end)
	task.spawn(function()
		while task.wait(1) do
			if tbl4.Respawn then
				local deathScreen = playerGui:FindFirstChild("DeathScreen")
				if deathScreen then
					local deathScreenHolder = deathScreen:FindFirstChild("DeathScreenHolder")
					if deathScreenHolder and deathScreenHolder.Visible then
						local textLabel = deathScreenHolder:FindFirstChild("Frame") and deathScreenHolder.Frame:FindFirstChild("RespawnButtonFrame") and deathScreenHolder.Frame.RespawnButtonFrame:FindFirstChild("RespawnButton") and deathScreenHolder.Frame.RespawnButtonFrame.RespawnButton:FindFirstChild("TextLabel")
						if textLabel and textLabel.Text == "Respawn" then
							pcall(function()
								Net.send("death_screen_request_respawn")
							end)
							local n12 = 0
							while n12 < 20 do
								task.wait(0.25)
								n12 += 1
								local character2 = localPlayer.Character
								local humanoid2 = character2 and character2:FindFirstChildOfClass("Humanoid")
								local humanoidRootPart2 = character2 and character2:FindFirstChild("HumanoidRootPart")
								if humanoid2 and humanoidRootPart2 and humanoid2.Health > 0 and not fn21() then
									character = character2
									humanoid = humanoid2
									humanoidRootPart = humanoidRootPart2
									break
								end
							end
							if tbl4.AutoFarmActive then
								task.wait(0.4)
								local ownedVehicle = tbl13:GetOwnedVehicle()
								if ownedVehicle then
									tbl13:EnterVehicle(ownedVehicle)
									if humanoid and humanoid.Sit then
										tbl13:SmoothVerticalMove(n7, 0.35)
									end
								end
							end
						end
					end
				end
			end
		end
	end)
	task.spawn(function()
		while true do
			task.wait(10)
			if not tbl4.AutoFarmActive then
				fn4()
			else
				local n12 = tick() - now2
				local character2 = game.Players.LocalPlayer.Character
				if character2 and character2:FindFirstChild("HumanoidRootPart") then
					if (character2.HumanoidRootPart.Position - vector).Magnitude > 3 then
						fn4()
						continue
					end
					if n12 >= n3 then
						pcall(function()
							Net.send("request_respawn")
						end)
						task.wait(1.5)
						fn4()
					end
				end
			end
		end
	end)
	for _, descendant in pairs(workspace:GetDescendants()) do
		if descendant.Name == "DoorSystem" or descendant.Name == "BasementDoor" then
			for _, descendant2 in ipairs(descendant:GetDescendants()) do
				if descendant2:IsA("BasePart") then
					descendant2.CanCollide = false
					if not descendant2:FindFirstChildOfClass("PathfindingModifier") then
						local pathfindingModifier = Instance.new("PathfindingModifier")
						pathfindingModifier.Label = "DoorArea"
						pathfindingModifier.PassThrough = true
						pathfindingModifier.Parent = descendant2
					end
				end
			end
		end
	end
	local function fn37()
		local flag9 = false
		pcall(function()
			if ItemUtils and Data then
				ItemUtils.iterate_through_items(Data, function(arg)
					if arg and arg.name and tbl2[arg.name] then
						flag9 = true
					end
				end)
			end
		end)
		if flag9 then
			return true
		end
		pcall(function()
			local items = playerGui:FindFirstChild("Items")
			local itemsScrollingFrame = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
			if not itemsScrollingFrame then
				return
			end
			for _, child in pairs(itemsScrollingFrame:GetChildren()) do
				if child.Name ~= "Folder" and child.Name ~= "UIGridLayout" and child.Name ~= "ItemTemplate" then
					local attribute = child:GetAttribute("ItemType")
					if attribute and string.lower(tostring(attribute)) == "fish" then
						flag9 = true
						break
					end
				end
			end
		end)
		return flag9
	end
	local flag9 = false
	StartAutoFarm = function()
		local state = 1
		-- TP ขึ้นหลังคาใหม่ทุกครั้งที่เดินทางออกไปแล้วกลับถึงจุดตกปลา
		local didFishingSpotRoofTeleport = false
		local roofTeleportZone = tbl4.ZoneSelect
		local farmStartDone = false -- ไปเช่าบ้าน/ปลูกผักก่อนเริ่มตกปลาแค่ครั้งเดียวต่อการเปิดฟาร์ม
		local startSellDone = false -- เช็กปลาในกระเป๋าก่อนเริ่มฟาร์มแค่ครั้งเดียวต่อการเปิดฟาร์ม
		-- [ท่าลอยอยู่กับที่ตอนตกปลา เหมือนตอนแฮ็กตู้] ยืนบนหลังคารถที่จุดตกปลาแล้ว บังคับ Humanoid ให้อยู่สถานะ Freefall ทุกเฟรม ตัวจะทำท่าลอยกลางอากาศ
		-- (ตัวยังยืนบนหลังคาตามเดิม ไม่ร่วงจริง) ; ไม่ทำตอนนั่งรถ/ไปเช่าบ้าน-ปลูกผัก/เดินทาง ; ปิดได้ด้วย LrapX_FishAirPose = false
		-- [ตัวทะลุพื้นครึ่งตัว + ท่าลอยตอนขึ้นหลังคา] เปิดท่าลอยเป็นค่าเริ่มต้น ; ปิดได้ด้วย LrapX_FishAirPose = false ; ปรับความลึกที่จมด้วย LrapX_FishSinkDepth ; ปิดการจมด้วย LrapX_FishSink = false
		if LrapX_FishAirPose == nil then LrapX_FishAirPose = true end
		if LrapX_FishAirConn then LrapX_FishAirConn:Disconnect() LrapX_FishAirConn = nil end
		LrapX_FishAirConn = RunService.Heartbeat:Connect(function()
			pcall(function()
				if not tbl4.AutoFarmActive then
					if LrapX_FishAirConn then LrapX_FishAirConn:Disconnect() LrapX_FishAirConn = nil end
					return
				end
				if LrapX_FishAirPose == false then return end
				if didFishingSpotRoofTeleport and not flag3 and not LrapX_FarmBusy and not LrapX_JobFarming
					and humanoid and humanoid.Health > 0 and not humanoid.Sit then
					humanoid:ChangeState(Enum.HumanoidStateType.Freefall)
				end
			end)
		end)
		-- [FIX รถตกแมพตอนตกปลา] ตอนยืนบนหลังคา (ไม่ได้นั่ง) ระบบตรึงรถเดิมทำงานเฉพาะตอนนั่งรถ รถเลยไม่ถูกตรึง แท่นใต้รถเป็นของฝั่งเราคนเดียว (เซิร์ฟเวอร์ไม่เห็น) รถหล่นทะลุลงใต้แมพ
		-- ตอนนี้ยืนตกปลาบนหลังคาอยู่ = ตรึงรถ (Anchored ฝั่งเรา) + ดึงรถ/แท่นกลับจุดเดิมทุกเฟรม ; ปลดอัตโนมัติเมื่อนั่งรถ/เดินทาง/ไปเช่าบ้านปลูกผัก/ปิดฟาร์ม ; ปิดได้ด้วย LrapX_FishCarKeep = false
		do
			if LrapX_FishCarRelease then pcall(LrapX_FishCarRelease) end
			if LrapX_FishCarConn then LrapX_FishCarConn:Disconnect() LrapX_FishCarConn = nil end
			local carAnch, keepVeh, keepCF = {}, nil, nil
			local function carRelease()
				for part, was in pairs(carAnch) do
					pcall(function()
						if part and part.Parent then
							part.AssemblyLinearVelocity = Vector3.zero
							part.AssemblyAngularVelocity = Vector3.zero
							part.Anchored = was
						end
					end)
					carAnch[part] = nil
				end
				keepVeh, keepCF = nil, nil
			end
			LrapX_FishCarRelease = carRelease
			LrapX_FishCarRelease = function() carRelease() if LrapX_FishPinRelease then pcall(LrapX_FishPinRelease) end end
			-- ระบบอื่นกำลังจะขยับ/ดึงรถ (ขึ้นรถ ซื้อของ ขายปลา) : ปลดล็อกแล้วพักไม่ล็อกซ้ำช่วงสั้น ๆ
			LrapX_FishCarPauseNow = function(sec)
				LrapX_FishCarPause = tick() + (sec or 8)
				carRelease()
				if LrapX_FishPinRelease then pcall(LrapX_FishPinRelease) end
			end
			local function anchorAll(veh)
				for _, d in ipairs(veh:GetDescendants()) do
					if d:IsA("BasePart") then
						if carAnch[d] == nil then carAnch[d] = d.Anchored end
						d.AssemblyLinearVelocity = Vector3.zero
						d.AssemblyAngularVelocity = Vector3.zero
						d.Anchored = true
					end
				end
			end
			-- [FIX รถตกใต้แมพ บ่อ40+] รับช่วงตรึงรถจากระบบตรึงตอนนั่ง (เก็บค่า Anchored เดิมไว้คืนตอนปลดล็อก) ใช้ท่ารถปัจจุบันเป็นท่าอ้างอิง
			LrapX_FishCarAdopt = function(veh, map, cf)
				carRelease()
				keepVeh = veh
				keepCF = cf or veh:GetPivot()
				for part, was in pairs(map or {}) do carAnch[part] = was end
				anchorAll(veh)
				LrapX_FishCarPause = 0
			end
			LrapX_FishCarConn = RunService.Heartbeat:Connect(function()
				pcall(function()
					if not tbl4.AutoFarmActive then
						carRelease()
						if LrapX_FishCarConn then LrapX_FishCarConn:Disconnect() LrapX_FishCarConn = nil end
						return
					end
					local standing = LrapX_FishCarKeep ~= false and didFishingSpotRoofTeleport and not flag3 and not LrapX_SmartMoving
						and not LrapX_FarmBusy and not LrapX_JobFarming and tick() >= (LrapX_FishCarPause or 0)
						and humanoid and humanoid.Health > 0 and not humanoid.Sit
					if not standing then
						if keepVeh then carRelease() end
						return
					end
					local veh = tbl13:GetOwnedVehicle()
					if not (veh and veh.Parent and veh.PrimaryPart) then
						if keepVeh then carRelease() end
						return
					end
					if keepVeh ~= veh then
						carRelease()
						keepVeh = veh
						keepCF = veh:GetPivot()
						anchorAll(veh)
					end
					local loose = false
					for _, d in ipairs(veh:GetDescendants()) do
						if d:IsA("BasePart") and not d.Anchored then loose = true break end
					end
					if loose then anchorAll(veh) end
					if (veh:GetPivot().Position - keepCF.Position).Magnitude > 0.5 then veh:PivotTo(keepCF) end
					tbl13:CreateHiddenPlatform(veh)
				end)
			end)
		end
		-- [FIX ตัวลอยสูงจนหัวทะลุพื้นตอนตกปลา] ท่าลอยบังคับ Freefall ทุกเฟรม ตัวไม่ถูก Humanoid ดึงให้อยู่ระดับยืนปกติ ถ้าตัวลอยสูงเหนือผิวหลังคารถผิดปกติ (เกินความสูงยืนปกติ + 1.3 studs)
		-- จะกดลงมาให้อยู่ระดับยืนปกติบนหลังคา (X/Z และทิศหันคงเดิม) ; ปิดได้ด้วย LrapX_FishHeightClamp = false
		if LrapX_FishHeightConn then LrapX_FishHeightConn:Disconnect() LrapX_FishHeightConn = nil end
		if LrapX_FishNoclipConn then LrapX_FishNoclipConn:Disconnect() LrapX_FishNoclipConn = nil end
		-- [FIX ตัวสั่นตอนยืนบนหลังคา (เห็นชัดที่บ่อเลเวล 1)] เดิมจมตัวลงหลังคาแล้วสู้กับฟิสิกส์ทุกเฟรม (Freefall ดึงลง + หลังคาดันขึ้น + เรา CFrame ทับ) ตัวเลยสั่น
		-- ตอนนี้: ปิดการชนของตัว (noclip) + ล็อกความสูง/ล้างความเร็วก่อนฟิสิกส์ทุกเฟรม (ไม่ใช้ Anchored เพราะเซิร์ฟเวอร์จะดึงตัวกลับจุดเดิม) ; ปลดอัตโนมัติเมื่อนั่งรถ/เดินทาง/หยุดฟาร์ม
		-- ปิดการตรึงได้ด้วย LrapX_FishPin = false (จะกลับไปใช้แบบเดิม)
		do
			local pinned = false
			local pinSaved = {}
			local pinTargetY = nil
			local pinXZ = nil -- จุด X/Z ที่ยืนตกปลา ใช้ล็อกไม่ให้ตัวไหลไปข้างหลังทีละนิด
			local lastGood = nil -- ตำแหน่งล่าสุดที่ยืนบนหลังคาอย่างปกติ ใช้ดึงกลับถ้าตัวหล่นทะลุ
			local function pinRelease()
				if not pinned then return end
				-- [FIX ตัวเด้งสูงตอนจะไปขายปลา] ตัวจมหลังคาอยู่ตอน noclip ถ้าคืนการชนทันทีฟิสิกส์จะดีดตัวขึ้นแรงๆ -> ยกตัวขึ้นมาอยู่บนผิวหลังคาก่อนค่อยคืนการชน
				pcall(function()
					if pinTargetY and humanoidRootPart and humanoidRootPart.Parent and not humanoidRootPart.Anchored and not (humanoid and humanoid.Sit) then
						local cp = humanoidRootPart.Position
						local upY = pinTargetY + (LrapX_FishSinkDepth or 0.6) + 0.2
						if math.abs(cp.Y - pinTargetY) < 3 and cp.Y < upY then
							humanoidRootPart.CFrame = CFrame.new(cp.X, upY, cp.Z) * humanoidRootPart.CFrame.Rotation
						end
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
					end
				end)
				pinned = false
				pinTargetY = nil
				pinXZ = nil
				lastGood = nil
				pcall(function() if humanoidRootPart and LrapX_FishAnchor == true then humanoidRootPart.Anchored = false end end)
				for p in pairs(pinSaved) do
					pcall(function() if p and p.Parent then p.CanCollide = true end end)
					pinSaved[p] = nil
				end
				pcall(function()
					local ch = humanoidRootPart and humanoidRootPart.Parent
					if not ch then return end
					for _, nm in ipairs({ "HumanoidRootPart", "Head", "Torso", "UpperTorso", "LowerTorso" }) do
						local part = ch:FindFirstChild(nm)
						if part and part:IsA("BasePart") then part.CanCollide = true end
					end
				end)
			end
			LrapX_FishPinRelease = pinRelease
			-- ปิดการชนของตัวก่อนฟิสิกส์ทำงานทุกเฟรม (Stepped) ไม่ให้หลังคาดันตัวขึ้น
			LrapX_FishNoclipConn = RunService.Stepped:Connect(function()
				if not pinned then return end
				pcall(function()
					local ch = humanoidRootPart and humanoidRootPart.Parent
					if not ch then return end
					for _, p in ipairs(ch:GetDescendants()) do
						if p:IsA("BasePart") and p.CanCollide then
							pinSaved[p] = true
							p.CanCollide = false
						end
					end
					-- ล็อกความสูง + ล้างความเร็วก่อนฟิสิกส์ทำงาน (แรงโน้มถ่วงจะไม่ได้ดึงตัวลงแม้แต่เฟรมเดียว)
					if pinTargetY and humanoidRootPart and not humanoidRootPart.Anchored and not (humanoid and humanoid.Sit) then
						local cp = humanoidRootPart.Position
						local tx, tz = cp.X, cp.Z
						-- [FIX ตัวไหลไปข้างหลังทีละนิด] ล็อก X/Z ไว้ที่จุดยืนตกปลา ถ้าขยับออกไปไม่เกิน 2 studs ดึงกลับ (เกิน 2 = ระบบอื่นวาปตัวเอง ถือเป็นจุดใหม่)
						if pinXZ and LrapX_FishHoldXZ ~= false then
							if Vector3.new(cp.X - pinXZ.X, 0, cp.Z - pinXZ.Z).Magnitude < 2 then
								tx, tz = pinXZ.X, pinXZ.Z
							else
								pinXZ = Vector3.new(cp.X, 0, cp.Z)
							end
						end
						if math.abs(cp.Y - pinTargetY) < 3 and (math.abs(cp.Y - pinTargetY) > 0.02 or tx ~= cp.X or tz ~= cp.Z) then
							humanoidRootPart.CFrame = CFrame.new(tx, pinTargetY, tz) * humanoidRootPart.CFrame.Rotation
						end
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
					end
				end)
			end)
			LrapX_FishHeightConn = RunService.Heartbeat:Connect(function()
				pcall(function()
					if not tbl4.AutoFarmActive then
						pinRelease()
						if LrapX_FishHeightConn then LrapX_FishHeightConn:Disconnect() LrapX_FishHeightConn = nil end
						if LrapX_FishNoclipConn then LrapX_FishNoclipConn:Disconnect() LrapX_FishNoclipConn = nil end
						return
					end
					if LrapX_FishHeightClamp == false or not didFishingSpotRoofTeleport or flag3 or LrapX_SmartMoving
						or LrapX_FarmBusy or LrapX_JobFarming or tick() < (LrapX_FishCarPause or 0) then
						pinRelease()
						return
					end
					if not (humanoid and humanoid.Health > 0 and not humanoid.Sit and humanoidRootPart and humanoidRootPart.Parent) then
						pinRelease()
						return
					end
					local veh = tbl13:GetOwnedVehicle()
					if not (veh and veh.Parent) then pinRelease() return end
					local stand = (humanoid.RigType == Enum.HumanoidRigType.R6) and 3 or (humanoid.HipHeight + humanoidRootPart.Size.Y / 2)
					local rp = RaycastParams.new()
					rp.FilterType = Enum.RaycastFilterType.Include
					rp.FilterDescendantsInstances = { veh }
					rp.RespectCanCollide = true
					local pos = humanoidRootPart.Position
					-- ยิงจากเหนือตัวลงมา (ตัวจมครึ่งหนึ่งแล้ว จุดกลางตัวอาจต่ำกว่าผิวหลังคา เรย์จากกลางตัวจะไม่เจอหลังคา)
					-- [FIX ตัวหล่นทะลุแมพแล้วเกิดใหม่ที่จุดเริ่ม] ตอน noclip ถ้าตัวหล่นต่ำกว่าตำแหน่งยืนล่าสุดเกิน 5 studs (หลังคาหาย/รถโดนเซิร์ฟเวอร์ลบ ฯลฯ) ดึงกลับขึ้นไปทันที
					-- ก่อนจะหล่นลึกจนโดนเกมฆ่าแล้วเกิดใหม่ ; ปิดได้ด้วย LrapX_FishFallGuard = false
					if pinned and LrapX_FishFallGuard ~= false and lastGood and pos.Y < lastGood.Y - 5
						and Vector3.new(pos.X - lastGood.X, 0, pos.Z - lastGood.Z).Magnitude < 40 then
						local rotG = humanoidRootPart.CFrame.Rotation
						humanoidRootPart.CFrame = CFrame.new(lastGood) * rotG
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						LrapX_print("[LrapX] FishFallGuard: ตัวหล่น ดึงกลับขึ้นหลังคา")
						return
					end
					local hit = workspace:Raycast(pos + Vector3.new(0, 6, 0), Vector3.new(0, -26, 0), rp)
					if not hit then return end
					if LrapX_FishSink == false then
						pinRelease()
						-- แบบเดิม: กดตัวลงมาเฉพาะตอนลอยสูงเกินไป
						if pos.Y - hit.Position.Y > stand + 1.3 then
							local rot = humanoidRootPart.CFrame.Rotation
							humanoidRootPart.CFrame = CFrame.new(pos.X, hit.Position.Y + stand + 0.4, pos.Z) * rot
							humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						end
					elseif LrapX_FishPin == false then
						pinRelease()
						-- แบบเดิมก่อนแก้ (จมแล้วสู้ฟิสิกส์ อาจสั่น)
						local targetY = hit.Position.Y + stand - (LrapX_FishSinkDepth or 0.6)
						local v = humanoidRootPart.AssemblyLinearVelocity
						if math.abs(pos.Y - targetY) > 0.2 then
							local rot = humanoidRootPart.CFrame.Rotation
							humanoidRootPart.CFrame = CFrame.new(pos.X, targetY, pos.Z) * rot
						end
						humanoidRootPart.AssemblyLinearVelocity = Vector3.new(v.X, 0, v.Z)
					else
						-- [ตัวทะลุพื้นครึ่งตัว + ท่าลอย] จมลงหลังคา LrapX_FishSinkDepth studs (ค่าเริ่มต้น 2.5 = ประมาณครึ่งตัว) แล้วตรึงตัวไว้กับที่
						local targetY = hit.Position.Y + stand - (LrapX_FishSinkDepth or 0.6)
						if not pinned then
							pinned = true
							-- ปิดการชนทันทีในเฟรมนี้ ไม่ต้องรอ Stepped รอบหน้า
							local ch = humanoidRootPart.Parent
							for _, p in ipairs(ch:GetDescendants()) do
								if p:IsA("BasePart") and p.CanCollide then
									pinSaved[p] = true
									p.CanCollide = false
								end
							end
						end
						local hx, hz = pos.X, pos.Z
						if LrapX_FishHoldXZ ~= false then
							if not pinXZ or Vector3.new(pos.X - pinXZ.X, 0, pos.Z - pinXZ.Z).Magnitude >= 2 then
								pinXZ = Vector3.new(pos.X, 0, pos.Z)
							else
								hx, hz = pinXZ.X, pinXZ.Z
							end
						end
						if math.abs(pos.Y - targetY) > 0.05 or hx ~= pos.X or hz ~= pos.Z then
							local rot = humanoidRootPart.CFrame.Rotation
							humanoidRootPart.CFrame = CFrame.new(hx, targetY, hz) * rot
						end
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
						pinTargetY = targetY
						if math.abs(pos.Y - targetY) < 1.5 then lastGood = Vector3.new(pos.X, targetY, pos.Z) end
						-- ตรึง Anchored เฉพาะเมื่อเปิดเอง (LrapX_FishAnchor = true) ; ค่าเริ่มต้นไม่ตรึง เพราะฝั่งเซิร์ฟเวอร์จะไม่เห็นตำแหน่งใหม่ แล้วดึงตัวกลับจุดเดิม
						if LrapX_FishAnchor == true and not humanoidRootPart.Anchored then humanoidRootPart.Anchored = true end
					end
				end)
			end)
		end
		local ownedVehicle, vehicleHealth, destroyed, vehicleDataFromData, flag10, sit, value, flag11, v6, flag12, flag13, sit2, ownedVehicle2, flag14, flag15, flag16, n12, character2, humanoid2, humanoidRootPart2, humanoid3, flag17, humanoid4, humanoidRootPart3, flag18, flag19, flag20, ownedVehicle3, sit3, value2, value3, flag21, v7, totalFish, v8, v9, v10, flag22, flag23, flag24, flag25, v11, flag26, flag27, flag28, flag29, v12, flag30, autoFarmActive, value4, flag31, autoFarmActive2, vehicleHealth2, v13, v14, flag32, autoFarmActive3, sit4, ownedVehicle4, flag33, flag34, sit5, pos, position, ownedVehicle5, flag35, ownedVehicle6, v15, v16, flag36, flag37, v17, v18, now3, v19, n13, n14, autoFarmActive4, flag38, flag39, flag40, v20, flag41, flag42, flag43, now4, autoFarmActive5, v21, n15, flag44, flag45, flag46, autoFarmActive6, value5, flag47, autoFarmActive7, now5, flag48, autoFarmActive8, v22, autoFarmActive9
		while true do
			if state == 1 then
				if flag9 then
					state = 419
				else
					state = 2
				end
			elseif state == 2 then
				flag9 = true
				n = 0
				-- Smart Select: ตรวจเลเวลตกปลาแล้วเลือกบ่อก่อนเริ่มฟาร์มทุกครั้ง
				pcall(LrapX_ApplySmartZone)
				roofTeleportZone = tbl4.ZoneSelect
				task.spawn(function()
					while tbl4.AutoFarmActive do
						pcall(function()
							local humanoid5 = (localPlayer.Character or localPlayer.CharacterAdded:Wait()):FindFirstChildOfClass("Humanoid")
							local v23 = GetRodTool()
							if v23 and humanoid5 and v23.Parent == localPlayer.Backpack and not LrapX_FarmBusy then
								humanoid5:EquipTool(v23)
							end
						end)
						task.wait(1)
					end
				end)
				-- เปิด Auto Farming ไว้: ไปเช่าบ้าน ซื้อดิน/เมล็ด แล้วปลูกให้เสร็จก่อน ค่อยไปตกปลา
				LrapX_FarmStartDone = false
				-- (ขั้นไปเช่าบ้าน/ปลูกผักย้ายไปทำที่ state 77 หลังรถเสกและขึ้นนั่งเรียบร้อยแล้ว เพื่อไม่ให้ยืนนิ่งรอเสกรถ)
				if tbl4.UseVehicle then
					state = 3
				else
					state = 34
				end
			elseif state == 3 then
				ownedVehicle = tbl13:GetOwnedVehicle()
				local v23, v24, v25
				vehicleHealth, v23, v24, v25, destroyed = tbl13:GetVehicleHealth(nil)
				if not vehicleHealth then
					state = 4
				else
					state = 6
				end
			elseif state == 4 then
				vehicleDataFromData = tbl13:GetVehicleDataFromData(nil)
				if vehicleDataFromData then
					state = 5
				else
					state = 6
				end
			elseif state == 5 then
				vehicleHealth = vehicleDataFromData.health
				destroyed = vehicleDataFromData.destroyed
				state = 6
			elseif state == 6 then
				flag10 = destroyed == true
				if flag10 then
					state = 9
				else
					state = 7
				end
			elseif state == 7 then
				flag10 = type(vehicleHealth) == "number"
				if flag10 then
					state = 8
				else
					state = 9
				end
			elseif state == 8 then
				flag10 = vehicleHealth <= 0
				state = 9
			elseif state == 9 then
				if flag10 then
					state = 10
				else
					state = 22
				end
			elseif state == 10 then
				if ownedVehicle then
					state = 11
				else
					state = 15
				end
			elseif state == 11 then
				sit = humanoid
				if humanoid then
					state = 12
				else
					state = 13
				end
			elseif state == 12 then
				sit = humanoid.Sit
				state = 13
			elseif state == 13 then
				if sit then
					state = 14
				else
					state = 15
				end
			elseif state == 14 then
				pcall(function()
					Net.get("exit_seat")
				end)
				task.wait(0.3)
				state = 15
			elseif state == 15 then
				tbl13:TryAutoRepair()
				if not tbl4.AutoFarmActive then
					state = 418
				else
					state = 16
				end
			elseif state == 16 then
				task.wait(0.5)
				value = select(1, tbl13:GetVehicleHealth(nil))
				flag11 = not value
				if flag11 then
					state = 18
				else
					state = 17
				end
			elseif state == 17 then
				flag11 = value <= 0
				state = 18
			elseif state == 18 then
				if flag11 then
					state = 19
				else
					state = 22
				end
			elseif state == 19 then
				v6 = tbl13:RespawnAndMountVehicle()
				if not v6 then
					state = 20
				else
					state = 21
				end
			elseif state == 20 then
				pcall(function()
					Net.send("request_respawn")
				end)
				task.wait(0.5)
				pcall(function()
					Net.send("death_screen_request_respawn")
				end)
				task.wait(1)
				v6 = tbl13:RespawnAndMountVehicle()
				state = 21
			elseif state == 21 then
				if not v6 then
					state = 417
				else
					state = 22
				end
			elseif state == 22 then
				if vehicleHealth then
					state = 24
				else
					state = 23
				end
			elseif state == 23 then
				flag12 = vehicleHealth
				state = 25
			elseif state == 24 then
				flag12 = type(vehicleHealth) == "number"
				state = 25
			elseif state == 25 then
				if flag12 then
					state = 26
				else
					state = 27
				end
			elseif state == 26 then
				flag12 = vehicleHealth > 0
				state = 27
			elseif state == 27 then
				if flag12 then
					state = 29
				else
					state = 28
				end
			elseif state == 28 then
				flag13 = flag12
				state = 30
			elseif state == 29 then
				flag13 = vehicleHealth < fn3()
				state = 30
			elseif state == 30 then
				if flag13 then
					state = 31
				else
					state = 32
				end
			elseif state == 31 then
				flag13 = not destroyed
				state = 32
			elseif state == 32 then
				if flag13 then
					state = 33
				else
					state = 34
				end
			elseif state == 33 then
				tbl13:TryAutoRepair()
				if not tbl4.AutoFarmActive then
					state = 416
				else
					state = 34
				end
			elseif state == 34 then
				if tbl4.UseVehicle then
					state = 35
				else
					state = 77
				end
			elseif state == 35 then
				sit2 = humanoid
				if humanoid then
					state = 36
				else
					state = 37
				end
			elseif state == 36 then
				sit2 = humanoid.Sit
				state = 37
			elseif state == 37 then
				if sit2 then
					state = 38
				else
					state = 39
				end
			elseif state == 38 then
				pcall(function()
					Net.get("exit_seat")
				end)
				task.wait(0.08)
				state = 39
			elseif state == 39 then
				ownedVehicle2 = tbl13:GetOwnedVehicle()
				flag14 = not ownedVehicle2
				if flag14 then
					state = 41
				else
					state = 40
				end
			elseif state == 40 then
				flag15 = not ownedVehicle2.PrimaryPart
				state = 42
			elseif state == 41 then
				flag15 = flag14
				state = 42
			elseif state == 42 then
				if flag15 then
					state = 43
				else
					state = 44
				end
			elseif state == 43 then
				ownedVehicle2 = tbl13:RespawnAndMountVehicle()
				state = 44
			elseif state == 44 then
				flag16 = not ownedVehicle2
				if flag16 then
					state = 46
				else
					state = 45
				end
			elseif state == 45 then
				flag16 = not ownedVehicle2.PrimaryPart
				state = 46
			elseif state == 46 then
				if flag16 then
					state = 47
				else
					state = 66
				end
			elseif state == 47 then
				pcall(function()
					Net.send("request_respawn")
				end)
				task.wait(0.3)
				pcall(function()
					Net.send("death_screen_request_respawn")
				end)
				task.wait(0.5)
				n12 = 0
				state = 48
			elseif state == 48 then
				if n12 < 15 then
					state = 49
				else
					state = 61
				end
			elseif state == 49 then
				task.wait(0.2)
				character2 = localPlayer.Character
				if character2 then
					state = 51
				else
					state = 50
				end
			elseif state == 50 then
				humanoid2 = character2
				state = 52
			elseif state == 51 then
				humanoid2 = character2:FindFirstChild("Humanoid")
				state = 52
			elseif state == 52 then
				if humanoid2 then
					state = 54
				else
					state = 53
				end
			elseif state == 53 then
				humanoidRootPart2 = humanoid2
				state = 55
			elseif state == 54 then
				humanoidRootPart2 = character2:FindFirstChild("HumanoidRootPart")
				state = 55
			elseif state == 55 then
				if humanoidRootPart2 then
					state = 56
				else
					state = 60
				end
			elseif state == 56 then
				humanoid3 = character2:FindFirstChildOfClass("Humanoid")
				if humanoid3 then
					state = 58
				else
					state = 57
				end
			elseif state == 57 then
				flag17 = humanoid3
				state = 59
			elseif state == 58 then
				flag17 = humanoid3.Health > 0
				state = 59
			elseif state == 59 then
				if flag17 then
					state = 61
				else
					state = 60
				end
			elseif state == 60 then
				n12 += 1
				state = 48
			elseif state == 61 then
				character = localPlayer.Character
				humanoid4 = character
				if character then
					state = 62
				else
					state = 63
				end
			elseif state == 62 then
				humanoid4 = character:FindFirstChildOfClass("Humanoid")
				state = 63
			elseif state == 63 then
				humanoid = humanoid4
				humanoidRootPart3 = character
				if character then
					state = 64
				else
					state = 65
				end
			elseif state == 64 then
				humanoidRootPart3 = character:FindFirstChild("HumanoidRootPart")
				state = 65
			elseif state == 65 then
				humanoidRootPart = humanoidRootPart3
				ownedVehicle2 = tbl13:RespawnAndMountVehicle()
				state = 66
			elseif state == 66 then
				flag18 = not ownedVehicle2
				if flag18 then
					state = 68
				else
					state = 67
				end
			elseif state == 67 then
				flag18 = not ownedVehicle2.PrimaryPart
				state = 68
			elseif state == 68 then
				if flag18 then
					state = 415
				else
					state = 69
				end
			elseif state == 69 then
				flag19 = humanoid
				if humanoid then
					state = 70
				else
					state = 71
				end
			elseif state == 70 then
				flag19 = not humanoid.Sit
				state = 71
			elseif state == 71 then
				if flag19 then
					state = 72
				else
					state = 73
				end
			elseif state == 72 then
				tbl13:EnterVehicle(ownedVehicle2)
				state = 73
			elseif state == 73 then
				pcall(function()
					Net.send("lock_vehicle", ownedVehicle2, true)
				end)
				flag20 = not humanoid
				if flag20 then
					state = 75
				else
					state = 74
				end
			elseif state == 74 then
				flag20 = not humanoid.Sit
				state = 75
			elseif state == 75 then
				if flag20 then
					state = 414
				else
					state = 76
				end
			elseif state == 76 then
				state = 77
			elseif state == 77 then
				-- [FIX ไปเช่าบ้านก่อนไปตกปลา] ทำหลังเตรียมรถเสร็จ (รถเสก+ขึ้นนั่งแล้ว) ; รอฟังก์ชันฟาร์มผักประกาศเสร็จ (สูงสุด 20 วิ) ; ได้บ้านแล้วค่อยไปตกปลา ไม่ได้ลองซ้ำสูงสุด 3 ครั้ง
				LrapX_FarmStartDone = true
				if not farmStartDone then
					if tbl4.FarmingEnabled ~= true then
						-- ยังไม่ได้ติ๊ก Auto Farming (แท็บ Farm): ไม่ล็อก farmStartDone ไว้ ถ้าติ๊กทีหลังให้ไปเช่าบ้านทันทีในรอบเช็กฟาร์มถัดไป
						pcall(function() ShowToast("LrapX Hub", "ยังไม่ได้เปิด Auto Farming (แท็บ Farm) จึงยังไม่ไปเช่าบ้าน") end)
					elseif tbl4.AutoFarmActive then
						farmStartDone = true
						local waitFarmFn = os.clock()
						while not LrapX_FarmNow and tbl4.AutoFarmActive and os.clock() - waitFarmFn < 20 do task.wait(0.25) end
						if not LrapX_FarmNow then
							pcall(function() ShowToast("LrapX Hub", "ระบบฟาร์มผักยังไม่พร้อม ข้ามการเช่าบ้านรอบนี้") end)
						elseif tbl4.AutoFarmActive then
							pcall(function() ShowToast("LrapX Hub", "ไปเช่าบ้านและปลูกผักก่อนไปตกปลา") end)
							for farmAttempt = 1, 3 do
								if not tbl4.AutoFarmActive or tbl4.FarmingEnabled ~= true then break end
								local waitBusy = os.clock()
								while (LrapX_FarmBusy or LrapX_JobFarming) and tbl4.AutoFarmActive and os.clock() - waitBusy < 20 do task.wait(0.5) end
								pcall(LrapX_FarmNow)
								if not LrapX_FarmHouseReady or LrapX_FarmHouseReady() then break end
								LrapX_warn("[LrapX] Farm: ยังไม่ได้บ้านก่อนไปตกปลา ลองใหม่ครั้งที่ " .. farmAttempt)
								task.wait(2)
							end
							if LrapX_FarmHouseReady and not LrapX_FarmHouseReady() then
								pcall(function() ShowToast("LrapX Hub", "เช่าบ้านยังไม่สำเร็จ จะลองใหม่ระหว่างตกปลา") end)
							end
						end
					end
				end
				EquipRod()
				if not tbl4.AutoFarmActive then
					state = 413
				else
					state = 78
				end
			elseif state == 78 then
				if tbl4.UseVehicle then
					state = 79
				else
					state = 81
				end
			elseif state == 79 then
				ownedVehicle3 = tbl13:GetOwnedVehicle()
				if ownedVehicle3 then
					state = 80
				else
					state = 81
				end
			elseif state == 80 then
				tbl13:CreateHiddenPlatform(ownedVehicle3)
				state = 81
			elseif state == 81 then
				sit3 = humanoid
				if humanoid then
					state = 82
				else
					state = 83
				end
			elseif state == 82 then
				sit3 = humanoid.Sit
				state = 83
			elseif state == 83 then
				if sit3 then
					state = 84
				else
					state = 85
				end
			elseif state == 84 then
				sit3 = tbl13:GetOwnedVehicle()
				state = 85
			elseif state == 85 then
				if sit3 then
					state = 86
				else
					state = 87
				end
			elseif state == 86 then
				tbl13:SmoothVerticalMove(n7, 0.35)
				state = 87
			elseif state == 87 then
				-- เปิดฟาร์มแล้ว ถ้ามีปลาอยู่ในกระเป๋า ให้ไปขายก่อนเริ่มตกปลา
				if not startSellDone then
					startSellDone = true
					if tbl4.AutoFarmActive and not flag3 and fn37() then
						pcall(function()
							tbl13:SellFishWithPath(false, true)
						end)
						if not tbl4.AutoFarmActive then
							state = 409
						end
					end
				end
				if state == 409 then
					-- ผู้ใช้ปิดฟาร์มระหว่างไปขาย
				elseif tbl4.AutoBuyEnabled then
					state = 88
				else
					state = 92
				end
			elseif state == 88 then
				value2 = select(1, tbl13:HasAnyRod())
				value3 = select(1, tbl13:HasAnyBait())
				if value2 then
					state = 90
				else
					state = 89
				end
			elseif state == 89 then
				value3 = value2
				state = 90
			elseif state == 90 then
				if not value3 then
					state = 91
				else
					state = 92
				end
			elseif state == 91 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 412
				else
					state = 92
				end
			elseif state == 92 then
				if tbl4.AutoFarmActive then
					pcall(LrapX_FarmTick) -- Auto Farming: เช็คฟาร์มผักทุกรอบที่ลูปตกปลากลับมาจุดนี้
					state = 93
				else
					state = 409
				end
			elseif state == 93 then
				flag21 = not localPlayer.Character
				if flag21 then
					state = 95
				else
					state = 94
				end
			elseif state == 94 then
				flag21 = not localPlayer.Character.Parent
				state = 95
			elseif state == 95 then
				if flag21 then
					state = 411
				else
					state = 96
				end
			elseif state == 96 then
				character = localPlayer.Character
				humanoid = character:FindFirstChildOfClass("Humanoid")
				humanoidRootPart = character:FindFirstChild("HumanoidRootPart")
				if flag3 then
					state = 405
				else
					state = 97
				end
			elseif state == 97 then
				if fn36() then
					state = 404
				else
					state = 98
				end
			elseif state == 98 then
				if ForceNextCast then
					state = 99
				else
					state = 100
				end
			elseif state == 99 then
				ForceNextCast = false
				flag7 = false
				pcall(function()
					local v23 = GetRodTool()
					if v23 and humanoid and v23.Parent == backpack then
						humanoid:EquipTool(v23)
						v23 = GetRodTool()
					end
					if not v23 then
						EquipRod()
						v23 = GetRodTool()
					end
					if v23 and Vector3.new(82.11319, 245.16185, 922.22076) then
						LrapX_ActGet("throw_rod", v23, (tbl9[tbl4.ZoneSelect] and tbl9[tbl4.ZoneSelect].CastPositions[1]) or Vector3.new(82.11319, 245.16185, 922.22076))
						lastThrowTick = tick()
					end
				end)
				state = 100
			elseif state == 100 then
				EnsureRodEquipped()
				v7 = tbl9[tbl4.ZoneSelect]
				if not v7 then
					state = 403
				else
					state = 101
				end
			elseif state == 101 then
				totalFish = tbl3.totalFish
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				v10 = fn37()
				flag22 = false
				if flag4 then
					state = 102
				else
					state = 103
				end
			elseif state == 102 then
				flag4 = false
				flag22 = true
				state = 103
			elseif state == 103 then
				if not flag22 then
					state = 122
				else
					state = 104
				end
			elseif state == 104 then
				if flag22 then
					state = 105
				else
					state = 218
				end
			elseif state == 105 then
				if fn37() then
					state = 107
				else
					state = 106
				end
			elseif state == 106 then
				n = 0
				state = 116
			elseif state == 107 then
				flag23 = n > 0
				if flag23 then
					state = 109
				else
					state = 108
				end
			elseif state == 108 then
				flag23 = totalFish > 0
				state = 109
			elseif state == 109 then
				if flag23 then
					state = 111
				else
					state = 110
				end
			elseif state == 110 then
				flag23 = flag4
				state = 111
			elseif state == 111 then
				if flag23 then
					state = 112
				else
					state = 113
				end
			elseif state == 112 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 113
			elseif state == 113 then
				n = 0
				if not (tbl13:GetMoney() > 0) then
					state = 116
				else
					state = 114
				end
			elseif state == 114 then
				if not tbl13:HasAnyBait() then
					state = 115
				else
					state = 116
				end
			elseif state == 115 then
				DepositAllMoney()
				task.wait(0.15)
				state = 116
			elseif state == 116 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 117
				end
			elseif state == 117 then
				if not tbl13:HasAnyBait() then
					-- เหยื่อหมด: ไม่ต้องรอให้ครบจำนวนปลา ให้ไปขายปลาที่มีอยู่ก่อนแล้วค่อยซื้อเหยื่อ
					if tbl4.AutoFarmActive and not flag3 then
						tbl13:SellFishWithPath(true)
					end
					state = 118
				else
					state = 121
				end
			elseif state == 118 then
				if tbl4.AutoBuyEnabled then
					state = 119
				else
					state = 121
				end
			elseif state == 119 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 120
				end
			elseif state == 120 then
				task.wait(0.15)
				state = 121
			elseif state == 121 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 122 then
				if v10 then
					state = 143
				else
					state = 123
				end
			elseif state == 123 then
				if flag22 then
					state = 124
				else
					state = 218
				end
			elseif state == 124 then
				if fn37() then
					state = 126
				else
					state = 125
				end
			elseif state == 125 then
				n = 0
				state = 137
			elseif state == 126 then
				flag24 = n > 0
				if flag24 then
					state = 128
				else
					state = 127
				end
			elseif state == 127 then
				flag25 = totalFish > 0
				state = 129
			elseif state == 128 then
				flag25 = flag24
				state = 129
			elseif state == 129 then
				if flag25 then
					state = 131
				else
					state = 130
				end
			elseif state == 130 then
				v11 = flag4
				state = 132
			elseif state == 131 then
				v11 = flag25
				state = 132
			elseif state == 132 then
				if v11 then
					state = 133
				else
					state = 134
				end
			elseif state == 133 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 134
			elseif state == 134 then
				n = 0
				if not (tbl13:GetMoney() > 0) then
					state = 137
				else
					state = 135
				end
			elseif state == 135 then
				if not tbl13:HasAnyBait() then
					state = 136
				else
					state = 137
				end
			elseif state == 136 then
				DepositAllMoney()
				task.wait(0.15)
				state = 137
			elseif state == 137 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 138
				end
			elseif state == 138 then
				if not tbl13:HasAnyBait() then
					state = 139
				else
					state = 142
				end
			elseif state == 139 then
				if tbl4.AutoBuyEnabled then
					state = 140
				else
					state = 142
				end
			elseif state == 140 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 141
				end
			elseif state == 141 then
				EquipRod()
				task.wait(0.15)
				state = 142
			elseif state == 142 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 143 then
				flag26 = (tbl4.SellMode == "ขายเมื่อกระเป๋าเต็ม") or tbl4.SellAfterFishCount > 0
				if flag26 then
					state = 144
				else
					state = 145
				end
			elseif state == 144 then
				flag26 = tbl13:ShouldSellByMode(n)
				state = 145
			elseif state == 145 then
				if flag26 then
					state = 201
				else
					state = 146
				end
			elseif state == 146 then
				if v8 then
					state = 183
				else
					state = 147
				end
			elseif state == 147 then
				if not v9 then
					state = 166
				else
					state = 148
				end
			elseif state == 148 then
				if flag22 then
					state = 149
				else
					state = 218
				end
			elseif state == 149 then
				if fn37() then
					state = 151
				else
					state = 150
				end
			elseif state == 150 then
				n = 0
				state = 160
			elseif state == 151 then
				flag27 = n > 0
				if flag27 then
					state = 153
				else
					state = 152
				end
			elseif state == 152 then
				flag27 = totalFish > 0
				state = 153
			elseif state == 153 then
				if flag27 then
					state = 155
				else
					state = 154
				end
			elseif state == 154 then
				flag27 = flag4
				state = 155
			elseif state == 155 then
				if flag27 then
					state = 156
				else
					state = 157
				end
			elseif state == 156 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 157
			elseif state == 157 then
				n = 0
				if not (tbl13:GetMoney() > 0) then
					state = 160
				else
					state = 158
				end
			elseif state == 158 then
				if not tbl13:HasAnyBait() then
					state = 159
				else
					state = 160
				end
			elseif state == 159 then
				DepositAllMoney()
				task.wait(0.15)
				state = 160
			elseif state == 160 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 161
				end
			elseif state == 161 then
				if not tbl13:HasAnyBait() then
					state = 162
				else
					state = 165
				end
			elseif state == 162 then
				if tbl4.AutoBuyEnabled then
					state = 163
				else
					state = 165
				end
			elseif state == 163 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 164
				end
			elseif state == 164 then
				EquipRod()
				task.wait(0.15)
				state = 165
			elseif state == 165 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 166 then
				if fn37() then
					state = 168
				else
					state = 167
				end
			elseif state == 167 then
				n = 0
				state = 177
			elseif state == 168 then
				flag28 = n > 0
				if flag28 then
					state = 170
				else
					state = 169
				end
			elseif state == 169 then
				flag28 = totalFish > 0
				state = 170
			elseif state == 170 then
				if flag28 then
					state = 172
				else
					state = 171
				end
			elseif state == 171 then
				flag28 = flag4
				state = 172
			elseif state == 172 then
				if flag28 then
					state = 173
				else
					state = 174
				end
			elseif state == 173 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 174
			elseif state == 174 then
				n = 0
				if not (tbl13:GetMoney() > 0) then
					state = 177
				else
					state = 175
				end
			elseif state == 175 then
				if not tbl13:HasAnyBait() then
					state = 176
				else
					state = 177
				end
			elseif state == 176 then
				DepositAllMoney()
				task.wait(0.15)
				state = 177
			elseif state == 177 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 178
				end
			elseif state == 178 then
				if not tbl13:HasAnyBait() then
					state = 179
				else
					state = 182
				end
			elseif state == 179 then
				if tbl4.AutoBuyEnabled then
					state = 180
				else
					state = 182
				end
			elseif state == 180 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 181
				end
			elseif state == 181 then
				EquipRod()
				task.wait(0.15)
				state = 182
			elseif state == 182 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 183 then
				if fn37() then
					state = 185
				else
					state = 184
				end
			elseif state == 184 then
				n = 0
				state = 195
			elseif state == 185 then
				flag29 = n > 0
				if flag29 then
					state = 187
				else
					state = 186
				end
			elseif state == 186 then
				flag29 = totalFish > 0
				state = 187
			elseif state == 187 then
				if flag29 then
					state = 189
				else
					state = 188
				end
			elseif state == 188 then
				v12 = flag4
				state = 190
			elseif state == 189 then
				v12 = flag29
				state = 190
			elseif state == 190 then
				if v12 then
					state = 191
				else
					state = 192
				end
			elseif state == 191 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 192
			elseif state == 192 then
				n = 0
				if tbl13:GetMoney() > 0 then
					state = 193
				else
					state = 195
				end
			elseif state == 193 then
				if not tbl13:HasAnyBait() then
					state = 194
				else
					state = 195
				end
			elseif state == 194 then
				DepositAllMoney()
				task.wait(0.15)
				state = 195
			elseif state == 195 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 196
				end
			elseif state == 196 then
				if not tbl13:HasAnyBait() then
					state = 197
				else
					state = 200
				end
			elseif state == 197 then
				if tbl4.AutoBuyEnabled then
					state = 198
				else
					state = 200
				end
			elseif state == 198 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 199
				end
			elseif state == 199 then
				EquipRod()
				task.wait(0.15)
				state = 200
			elseif state == 200 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 201 then
				if fn37() then
					state = 203
				else
					state = 202
				end
			elseif state == 202 then
				n = 0
				state = 212
			elseif state == 203 then
				flag30 = n > 0
				if flag30 then
					state = 205
				else
					state = 204
				end
			elseif state == 204 then
				flag30 = totalFish > 0
				state = 205
			elseif state == 205 then
				if flag30 then
					state = 207
				else
					state = 206
				end
			elseif state == 206 then
				flag30 = flag4
				state = 207
			elseif state == 207 then
				if flag30 then
					state = 208
				else
					state = 209
				end
			elseif state == 208 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				state = 209
			elseif state == 209 then
				n = 0
				if not (tbl13:GetMoney() > 0) then
					state = 212
				else
					state = 210
				end
			elseif state == 210 then
				if not tbl13:HasAnyBait() then
					state = 211
				else
					state = 212
				end
			elseif state == 211 then
				DepositAllMoney()
				task.wait(0.15)
				state = 212
			elseif state == 212 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 213
				end
			elseif state == 213 then
				if not tbl13:HasAnyBait() then
					-- เหยื่อหมด: ขายปลาที่อยู่ใน Inventory ก่อน แล้วค่อยไปซื้อเหยื่อใหม่
					if tbl4.AutoFarmActive and not flag3 then
						tbl13:SellFishWithPath(true)
						task.wait(0.2)
					end
					state = 214
				else
					state = 217
				end
			elseif state == 214 then
				if tbl4.AutoBuyEnabled then
					state = 215
				else
					state = 217
				end
			elseif state == 215 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 216
				end
			elseif state == 216 then
				EquipRod()
				task.wait(0.15)
				state = 217
			elseif state == 217 then
				v8 = tbl13:IsInventoryFull()
				v9 = tbl13:HasAnyBait()
				state = 218
			elseif state == 218 then
				-- ขายเมื่อ IsInventoryFull เป็น true เท่านั้น ไม่ใช้ตัวนับจำนวนปลาที่จับได้
				local scanOk = fn20(true)
				local inventoryFull = select(1, tbl13:IsInventoryFull())
				if tbl4.AutoFarmActive and not flag3 and tbl4.SellMode == "ขายเมื่อกระเป๋าเต็ม"
					and scanOk and inventoryFull then
					tbl13:SellFishWithPath(false)
					task.wait(0.2)
					state = 217
				else
					autoFarmActive = tbl4.AutoFarmActive
					if autoFarmActive then
						state = 219
					else
						state = 220
					end
				end
			elseif state == 219 then
				autoFarmActive = tbl4.AutoBuyEnabled
				state = 220
			elseif state == 220 then
				if autoFarmActive then
					state = 221
				else
					state = 226
				end
			elseif state == 221 then
				value4 = select(1, tbl13:HasAnyRod())
				v9 = tbl13:HasAnyBait()
				flag31 = not v9
				if flag31 then
					state = 223
				else
					state = 222
				end
			elseif state == 222 then
				flag31 = not value4
				state = 223
			elseif state == 223 then
				if flag31 then
					state = 224
				else
					state = 226
				end
			elseif state == 224 then
				BuyEquipment()
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 225
				end
			elseif state == 225 then
				EquipRod()
				EquipBaitOnRod()
				task.wait(0.15)
				v9 = tbl13:HasAnyBait()
				v8 = tbl13:IsInventoryFull()
				state = 226
			elseif state == 226 then
				autoFarmActive2 = tbl4.AutoFarmActive
				if autoFarmActive2 then
					state = 227
				else
					state = 228
				end
			elseif state == 227 then
				autoFarmActive2 = not v8
				state = 228
			elseif state == 228 then
				if autoFarmActive2 then
					state = 230
				else
					state = 229
				end
			elseif state == 229 then
				v9 = autoFarmActive2
				state = 230
			elseif state == 230 then
				if v9 then
					state = 231
				else
					state = 399
				end
			elseif state == 231 then
				if tbl4.AutoRepairVehicle then
					state = 232
				else
					state = 260
				end
			elseif state == 232 then
				local v23, v24, v25
				vehicleHealth2, v23, v24, v25, v13 = tbl13:GetVehicleHealth(nil)
				v14 = fn3()
				flag32 = v13 == true
				if flag32 then
					state = 238
				else
					state = 233
				end
			elseif state == 233 then
				if vehicleHealth2 then
					state = 235
				else
					state = 234
				end
			elseif state == 234 then
				flag32 = vehicleHealth2
				state = 236
			elseif state == 235 then
				flag32 = type(vehicleHealth2) == "number"
				state = 236
			elseif state == 236 then
				if flag32 then
					state = 237
				else
					state = 238
				end
			elseif state == 237 then
				flag32 = vehicleHealth2 < v14
				state = 238
			elseif state == 238 then
				if flag32 then
					state = 239
				else
					state = 260
				end
			elseif state == 239 then
				if tick() - n6 > 8 then
					state = 240
				else
					state = 260
				end
			elseif state == 240 then
				n6 = tick()
				autoFarmActive3 = tbl4.AutoFarmActive
				if v13 ~= true then
					state = 245
				else
					state = 241
				end
			elseif state == 241 then
				sit4 = humanoid
				if humanoid then
					state = 242
				else
					state = 243
				end
			elseif state == 242 then
				sit4 = humanoid.Sit
				state = 243
			elseif state == 243 then
				if sit4 then
					state = 244
				else
					state = 245
				end
			elseif state == 244 then
				tbl13:ExitVehicle()
				task.wait(0.2)
				state = 245
			elseif state == 245 then
				tbl13:TryAutoRepair()
				if autoFarmActive3 then
					state = 246
				else
					state = 259
				end
			elseif state == 246 then
				ownedVehicle4 = tbl13:GetOwnedVehicle()
				flag33 = not ownedVehicle4
				if flag33 then
					state = 248
				else
					state = 247
				end
			elseif state == 247 then
				flag33 = not ownedVehicle4.PrimaryPart
				state = 248
			elseif state == 248 then
				if flag33 then
					state = 254
				else
					state = 249
				end
			elseif state == 249 then
				flag34 = humanoid
				if humanoid then
					state = 250
				else
					state = 251
				end
			elseif state == 250 then
				flag34 = not humanoid.Sit
				state = 251
			elseif state == 251 then
				if flag34 then
					state = 252
				else
					state = 253
				end
			elseif state == 252 then
				-- ระหว่างตกปลา/หลังจบมินิเกม ห้ามขึ้นรถซ้ำเมื่ออยู่ใกล้จุดฟาร์ม
				local currentFishingZone = tbl9 and tbl9[tbl4.ZoneSelect]
				local atFishingSpot = false
				if currentFishingZone and currentFishingZone.Pos and humanoidRootPart then
					local playerPos = humanoidRootPart.Position
					atFishingSpot = (Vector3.new(playerPos.X, 0, playerPos.Z) - Vector3.new(currentFishingZone.Pos.X, 0, currentFishingZone.Pos.Z)).Magnitude <= 18
				end
				if not atFishingSpot then
					tbl13:EnterVehicle(ownedVehicle4)
					task.wait(0.2)
				end
				state = 253
			elseif state == 253 then
				pcall(function()
					Net.send("lock_vehicle", ownedVehicle4, true)
				end)
				state = 255
			elseif state == 254 then
				tbl13:ForceRespawnVehicle()
				state = 255
			elseif state == 255 then
				sit5 = humanoid
				if humanoid then
					state = 256
				else
					state = 257
				end
			elseif state == 256 then
				sit5 = humanoid.Sit
				state = 257
			elseif state == 257 then
				if sit5 then
					state = 258
				else
					state = 259
				end
			elseif state == 258 then
				tbl13:SmoothVerticalMove(n7, 0.3)
				state = 259
			elseif state == 259 then
				task.wait(0.2)
				state = 260
			elseif state == 260 then
				pos = v7.Pos
				position = humanoidRootPart
				if humanoidRootPart then
					state = 261
				else
					state = 262
				end
			elseif state == 261 then
				position = humanoidRootPart.Position
				state = 262
			elseif state == 262 then
				if position then
					state = 264
				else
					state = 263
				end
			elseif state == 263 then
				position = pos
				state = 264
			elseif state == 264 then
				if (Vector3.new(position.X, 0, position.Z) - Vector3.new(pos.X, 0, pos.Z)).Magnitude > 55 then
					state = 265
				else
					state = 266
				end
			elseif state == 265 then
				tbl13:SmartMoveTo(v7.Pos)
				task.wait(0.05)
				state = 266
			elseif state == 266 then
				if tbl4.UseVehicle then
					state = 267
				else
					state = 282
				end
			elseif state == 267 then
				ownedVehicle5 = tbl13:GetOwnedVehicle()
				state = 268
			elseif state == 268 then
				-- Full Underground: สั่งขึ้นหลังคาแม้ Humanoid.Sit จะเป็น false หลังอัปเดตแผนที่
				local needsRoof = (LrapX_Style(tbl4.ZoneSelect) == "under")
				if needsRoof and humanoid then
					-- [FIX7] เพิ่งกลับจากที่อื่น (ขายปลา/ซื้อเหยื่อ ฯลฯ): ล้างธงเดิมแล้วบังคับ ลงรถ -> วาปขึ้นหลังคา ใหม่ทุกครั้ง
					local returnedFromTravel = (LrapX_RoofStale == true)
					if returnedFromTravel then
						didFishingSpotRoofTeleport = false
					end
					if humanoid.Sit then
						-- [FIX รถตกใต้แมพ บ่อ40+] จำท่ารถที่จุดฟาร์ม + ตรึงรถไว้ก่อนลงรถ และกันไม่ให้ระบบตรึงเดิมปลดล็อกตอนลงรถ (ปลดเองอัตโนมัติใน 6 วิ)
						pcall(function()
							local rv = tbl13:GetOwnedVehicle()
							if rv and rv.Parent and rv.PrimaryPart then
								LrapX_RoofCarCF = rv:GetPivot()
								LrapX_RoofCarCFTime = tick()
								LrapX_RoofHoldUntil = tick() + 6
								if LrapX_VehLock then LrapX_VehLock(rv) end
							end
						end)
						task.wait(LrapX_RoofExitDelay or 0.3)
						pcall(function() tbl13:ExitVehicle() end)
						task.wait(0.15)
					end
					-- [FIX จบมินิเกมไม่วาปซ้ำ] ถ้าตอนนี้ยืนอยู่บนหลังคารถอยู่แล้ว (เคยวาปแล้ว ไม่ได้นั่งรถ และอยู่ใกล้รถ) ไม่ต้องบังคับวาปขึ้นหลังคาอีก
					local alreadyOnRoof = false
					pcall(function()
						if not returnedFromTravel and didFishingSpotRoofTeleport and humanoid and not humanoid.Sit and humanoidRootPart and ownedVehicle5 then
							local vr0 = ownedVehicle5.PrimaryPart or ownedVehicle5:FindFirstChildWhichIsA("BasePart", true)
							if vr0 and (humanoidRootPart.Position - vr0.Position).Magnitude <= 20 then
								alreadyOnRoof = true
							end
						end
					end)
					if not alreadyOnRoof then
						-- บังคับให้ state 269 ลอง TP ขึ้นหลังคา ไม่พึ่งการตรวจ Sit อย่างเดียว
						didFishingSpotRoofTeleport = false
						LrapX_ForceRoofTP = true
					end
				end
				state = 269
			elseif state == 269 then
				-- ระบบขึ้นหลังคาเปิดใช้เฉพาะบ่อ 70+; เมื่อออกห่างแล้วกลับมา จะ TP ใหม่อีกครั้ง
				local currentFishingZone = tbl9 and tbl9[tbl4.ZoneSelect]
				if roofTeleportZone ~= tbl4.ZoneSelect then
					roofTeleportZone = tbl4.ZoneSelect
					didFishingSpotRoofTeleport = false
				end
				local targetIsFishingSpot = false
				if currentFishingZone and currentFishingZone.Pos and humanoidRootPart then
					local playerPos = humanoidRootPart.Position
					targetIsFishingSpot = (Vector3.new(playerPos.X, 0, playerPos.Z) - Vector3.new(currentFishingZone.Pos.X, 0, currentFishingZone.Pos.Z)).Magnitude <= 18
				end
				-- ออกจากบริเวณจุดตกปลาแล้วรีเซ็ต เพื่อให้การกลับมาถึงครั้งถัดไป TP ใหม่
				if not targetIsFishingSpot then
					didFishingSpotRoofTeleport = false
				end
				-- [FIX] เคยวาปแล้วแต่ตอนนี้ตัวละครไม่ได้อยู่บนรถ (ห่างจากรถเกิน 20 studs เช่น ตกลงมา) -> วาปใหม่
				if didFishingSpotRoofTeleport and targetIsFishingSpot and ownedVehicle5 and humanoidRootPart then
					local vr = ownedVehicle5.PrimaryPart or ownedVehicle5:FindFirstChildWhichIsA("BasePart", true)
					if vr and (humanoidRootPart.Position - vr.Position).Magnitude > 20 then
						didFishingSpotRoofTeleport = false
					end
				end
				-- [FIX4] ดึงรถที่ครอบครองล่าสุดก่อน TP ทุกครั้ง ป้องกันใช้โมเดลรถเก่า
				pcall(function()
					local latestVehicle = tbl13:GetOwnedVehicle()
					if latestVehicle and latestVehicle.Parent then ownedVehicle5 = latestVehicle end
				end)
				local shouldTeleportRoof = (targetIsFishingSpot and not didFishingSpotRoofTeleport) or LrapX_ForceRoofTP == true
				if (LrapX_Style(tbl4.ZoneSelect) == "under") and tbl4.AutoFarmActive and not flag3 and shouldTeleportRoof then
				-- [FIX หันหน้ารถไปทางจุดฟาร์ม] ถึงจุดฟาร์มแล้วรถหันข้าง (หันตามทิศที่ขับมา) -> หมุนรถ (เฉพาะแกนนอน ไม่ขยับตำแหน่ง) ให้ "หน้ารถ" ชี้ไปทางจุดเบ็ดตก ก่อนวาปขึ้นหลังคา
				-- ใช้สูตรมุมเดียวกับตอนขับ (ทิศ + LrapX_VehYawOffset) ; ถ้ายังหันผิดด้าน ตั้ง LrapX_DriveYawOffset = 0 / 90 / -90 / 180 ; ปิดด้วย LrapX_FaceVehicleToCast = false
				if targetIsFishingSpot and LrapX_FaceVehicleToCast ~= false and ownedVehicle5 and ownedVehicle5.Parent and ownedVehicle5.PrimaryPart then
					pcall(function()
						local zoneF = tbl9 and tbl9[tbl4.ZoneSelect]
						local castF = zoneF and zoneF.CastPositions and zoneF.CastPositions[1]
						if not castF then return end
						local pvF = ownedVehicle5:GetPivot()
						local dF = Vector3.new(castF.X - pvF.Position.X, 0, castF.Z - pvF.Position.Z)
						if dF.Magnitude < 1 then return end
						if LrapX_VehRelease then pcall(LrapX_VehRelease) end
						ownedVehicle5:PivotTo(LrapX_VehFaceCF(ownedVehicle5, pvF.Position, dF))
						if LrapX_VehForget then pcall(LrapX_VehForget) end -- [FIX] จำท่าใหม่ ไม่ให้ระบบล็อกรถหมุนกลับ
						if LrapX_VehLock then pcall(LrapX_VehLock, ownedVehicle5) end -- [FIX รถตกใต้แมพ บ่อ40+] หมุนรถเสร็จตรึงกลับทันที (VehRelease ด้านบนปลดล็อกไปแล้ว)
						for _, dsc in ipairs(ownedVehicle5:GetDescendants()) do
							if dsc:IsA("BasePart") then
								dsc.AssemblyLinearVelocity = Vector3.zero
								dsc.AssemblyAngularVelocity = Vector3.zero
							end
						end
						tbl13:UpdateHiddenPlatform(ownedVehicle5)
					end)
				end
				-- [FIX รถตกใต้แมพ บ่อ40+] ถ้ารถหลุดต่ำกว่าท่าเดิมที่จุดฟาร์มเกิน 3 studs (ตกทะลุแท่น) ดึงกลับก่อนวาปขึ้นหลังคา ไม่งั้นจะวาปไปอยู่ใต้แมพตามรถ
				pcall(function()
					local cf0 = LrapX_RoofCarCF
					local rv = ownedVehicle5
					if cf0 and rv and rv.Parent and tick() - (LrapX_RoofCarCFTime or 0) < 30 then
						local cur = rv:GetPivot()
						local dxz = Vector3.new(cur.Position.X - cf0.Position.X, 0, cur.Position.Z - cf0.Position.Z).Magnitude
						if cur.Position.Y < cf0.Position.Y - 3 and dxz < 80 then
							rv:PivotTo(CFrame.new(cf0.Position) * cur.Rotation)
							for _, dsc in ipairs(rv:GetDescendants()) do
								if dsc:IsA("BasePart") then
									dsc.AssemblyLinearVelocity = Vector3.zero
									dsc.AssemblyAngularVelocity = Vector3.zero
								end
							end
							tbl13:UpdateHiddenPlatform(rv)
						end
					end
				end)
				local okRoof, errRoof = pcall(function()
					local vehiclesFolder = workspace:FindFirstChild("Vehicles")
					local roofCollider = nil
					local vehicleRoot = ownedVehicle5 and (ownedVehicle5.PrimaryPart or ownedVehicle5:FindFirstChildWhichIsA("BasePart", true))
					-- [FIX5] เลือกชิ้นหลังคาของรถที่ผู้เล่นใช้อยู่เท่านั้น
					-- LrapX_RoofIndex = ตัวเลข -> บังคับใช้ Colliders:GetChildren()[เลขนั้น] ; nil (ค่าเริ่มต้น) = หาหลังคาอัตโนมัติ (แต่ละคันเลขไม่เหมือนกัน)
					local roofIndex = LrapX_RoofIndex
					local collidersFolder = ownedVehicle5 and ownedVehicle5:FindFirstChild("Colliders", true)
					if not collidersFolder and vehiclesFolder and ownedVehicle5 then
						local sameVehicle = vehiclesFolder:FindFirstChild(ownedVehicle5.Name)
						collidersFolder = sameVehicle and sameVehicle:FindFirstChild("Colliders", true)
					end
					local colliderChildren = collidersFolder and collidersFolder:GetChildren()
					local roofPick = nil
					if colliderChildren then
						if type(roofIndex) == "number" then
							roofPick = colliderChildren[roofIndex]
						else
							-- หาอัตโนมัติ: เอาชิ้นที่ผิวบนสูงสุด (หลังคาสูงกว่ากระโปรงหน้า/ท้าย) ถ้ามีหลายชิ้นสูงใกล้กัน เลือกชิ้นที่อยู่ใกล้กลางรถที่สุด
							local cx, cz
							pcall(function()
								local bcf = ownedVehicle5:GetBoundingBox()
								cx, cz = bcf.Position.X, bcf.Position.Z
							end)
							if not cx and vehicleRoot then cx, cz = vehicleRoot.Position.X, vehicleRoot.Position.Z end
							local cands, maxTop = {}, -math.huge
							for i, part in ipairs(colliderChildren) do
								if part:IsA("BasePart") then
									local pcf, psz = part.CFrame, part.Size
									local r, u, l = pcf.RightVector, pcf.UpVector, pcf.LookVector
									local halfY = (math.abs(r.Y) * psz.X + math.abs(u.Y) * psz.Y + math.abs(l.Y) * psz.Z) / 2
									local extX = math.abs(r.X) * psz.X + math.abs(u.X) * psz.Y + math.abs(l.X) * psz.Z
									local extZ = math.abs(r.Z) * psz.X + math.abs(u.Z) * psz.Y + math.abs(l.Z) * psz.Z
									if extX * extZ >= 4 then -- ข้ามชิ้นเล็ก ๆ (เสาอากาศ ฯลฯ)
										local top = part.Position.Y + halfY
										cands[#cands + 1] = { i = i, part = part, top = top }
										if top > maxTop then maxTop = top end
									end
								end
							end
							local bestDist = math.huge
							for _, c in ipairs(cands) do
								if c.top >= maxTop - 0.75 then
									local dx = cx and (c.part.Position.X - cx) or 0
									local dz = cz and (c.part.Position.Z - cz) or 0
									local d = math.sqrt(dx * dx + dz * dz)
									if d < bestDist then
										bestDist = d
										roofPick = c.part
										roofIndex = c.i
									end
								end
							end
						end
					end
					if roofPick and roofPick:IsA("BasePart") then
						roofCollider = roofPick
					end
					pcall(function()
						LrapX_print("[LrapX] Roof TP: รถ=" .. tostring(ownedVehicle5 and ownedVehicle5.Name) .. " ใช้ " .. tostring(roofCollider and roofCollider:GetFullName()) .. " (Colliders:GetChildren()[" .. tostring(roofIndex) .. "], จำนวน Collider " .. tostring(colliderChildren and #colliderChildren) .. ")")
					end)
					if roofCollider and humanoidRootPart then
						-- [FIX3] วางตัวละครเหนือผิวบนสุดของ Collider ในแนวดิ่งโลก (ไม่ใช้ Y ท้องถิ่นของชิ้นส่วน เพราะถ้าชิ้นเอียงจะไปโผล่ข้างรถ)
						local rcf, rsz = roofCollider.CFrame, roofCollider.Size
						local hy = (math.abs(rcf.RightVector.Y) * rsz.X + math.abs(rcf.UpVector.Y) * rsz.Y + math.abs(rcf.LookVector.Y) * rsz.Z) / 2
						local rp = roofCollider.Position
						local keepLook = humanoidRootPart.CFrame.LookVector
						-- [FIX6] กันวาปจมเข้าไปในรถ: ยิง Raycast จากบนลงล่าง (เฉพาะชิ้นส่วนของรถคันนี้) หาผิวบนจริง แล้วลอยเหนือขึ้นไป LrapX_RoofExtra studs
						local topY = rp.Y + hy
						pcall(function()
							local rayParams = RaycastParams.new()
							rayParams.FilterType = Enum.RaycastFilterType.Include
							rayParams.FilterDescendantsInstances = { ownedVehicle5 }
							local hit = workspace:Raycast(Vector3.new(rp.X, topY + 40, rp.Z), Vector3.new(0, -120, 0), rayParams)
							if hit and hit.Position.Y > topY then topY = hit.Position.Y end
						end)
						local standY = topY + (LrapX_RoofExtra or 4)
						-- บ่อ 40+ Full Underground: ลดความสูงตอนยืนบนหลังคาลง 0.5 studs (เดิม 0.3 หัวยังโผล่พื้นดิน ~0.2) ปรับได้ที่ LrapX_Zone40RoofLower
						if LrapX_IsZone40Under and LrapX_IsZone40Under() then standY = standY - (LrapX_Zone40RoofLower or 0.5) end
						humanoidRootPart.CFrame = CFrame.lookAt(Vector3.new(rp.X, standY, rp.Z), Vector3.new(rp.X + keepLook.X, standY, rp.Z + keepLook.Z))
						humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
						humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
						LrapX_RoofTPDone = true
					else
						-- [FIX2] ไม่พบ Collider หลังคา: ตกไปวาปไปที่ตัวรถตรง ๆ แทนการไม่ทำอะไร
						if vehicleRoot and humanoidRootPart then
							humanoidRootPart.CFrame = vehicleRoot.CFrame * CFrame.new(0, 6, 0)
							humanoidRootPart.AssemblyLinearVelocity = Vector3.zero
							humanoidRootPart.AssemblyAngularVelocity = Vector3.zero
							LrapX_RoofTPDone = true
						end
						LrapX_warn("[LrapX] Roof TP: ไม่พบ Collider หลังคา (รถ: " .. tostring(ownedVehicle5 and ownedVehicle5.Name) .. ")")
					end
				end)
				LrapX_ForceRoofTP = false
				if not okRoof then LrapX_warn("[LrapX] Roof TP error: " .. tostring(errRoof)) end
					LrapX_RoofStale = false -- [FIX7] วาปขึ้นหลังคาแล้ว (ถ้าเดินทางอีกครั้งธงจะถูกตั้งใหม่)
					if targetIsFishingSpot then
						didFishingSpotRoofTeleport = true
					end
					-- [FIX รถตกใต้แมพ บ่อ40+] ส่งต่อการตรึงรถให้ระบบตรึงตอนยืนบนหลังคาทันที (ไม่ให้ค้างพักตรึง 3 วิจาก VehRelease)
					pcall(function()
						local hmap, hveh
						if LrapX_VehHandoff then hmap, hveh = LrapX_VehHandoff() end
						LrapX_RoofHoldUntil = 0
						if hveh and hveh.Parent then
							if targetIsFishingSpot and LrapX_FishCarAdopt then
								LrapX_FishCarAdopt(hveh, hmap, hveh:GetPivot())
							else
								for part, was in pairs(hmap or {}) do
									if part and part.Parent then part.Anchored = was end
								end
							end
						end
					end)
					-- Full Underground: ลงรถ -> ขึ้นหลังคาแล้ว หันหน้าไปทางจุดที่เบ็ดตกทุกครั้งที่ถึงจุดฟาร์ม
					pcall(LrapX_FaceCastPoint)
				end
				-- บ่อ 40+ Full Underground: ไม่รอ เหวี่ยงเบ็ดทันทีหลังขึ้นหลังรถ
				if LrapX_IsZone40Under() then
					task.wait(0.03)
				else
					task.wait(0.15)
				end
				-- หันซ้ำอีกครั้งหลังรอ เผื่อรถ/ฟิสิกส์หมุนตัวละครหลังวาป (เฉพาะ Full Underground)
				if LrapX_Style(tbl4.ZoneSelect) == "under" and humanoid and not humanoid.Sit then
					pcall(LrapX_FaceCastPoint)
				end
				state = 282
			elseif state == 282 then
				if flag3 then
					state = 92
				else
					state = 283
				end
			elseif state == 283 then
				if not tbl13:HasAnyBait() then
					state = 92
				else
					state = 284
				end
			elseif state == 284 then
				EnsureRodEquipped()
				EquipBaitOnRod()
				pcall(LrapX_FaceCastPoint) -- บ่อ 40+ Full Underground: หันหน้าไปทางจุดเบ็ดตกก่อนเหวี่ยง
				-- ใช้พิกัดโยนเบ็ดเดียวกับครั้งแรกของโซนที่เลือก เพื่อไม่ให้ครั้งถัดไปเปลี่ยนจุด
				v15 = (tbl9[tbl4.ZoneSelect] and tbl9[tbl4.ZoneSelect].CastPositions and tbl9[tbl4.ZoneSelect].CastPositions[1]) or vector2
				v16 = GetRodTool()
				if v16 then
					state = 286
				else
					state = 285
				end
			elseif state == 285 then
				flag36 = v16
				state = 287
			elseif state == 286 then
				flag36 = humanoid
				state = 287
			elseif state == 287 then
				if flag36 then
					state = 288
				else
					state = 289
				end
			elseif state == 288 then
				flag36 = v16.Parent == backpack
				state = 289
			elseif state == 289 then
				if flag36 then
					state = 290
				else
					state = 291
				end
			elseif state == 290 then
				pcall(function()
					humanoid:EquipTool(v16)
				end)
				v16 = GetRodTool()
				state = 291
			elseif state == 291 then
				flag37, v17, v18 = tbl13:IsInventoryFull()
				if flag37 then
					state = 297
				else
					state = 292
				end
			elseif state == 292 then
				if v17 then
					state = 294
				else
					state = 293
				end
			elseif state == 293 then
				flag37 = v17
				state = 295
			elseif state == 294 then
				flag37 = v18
				state = 295
			elseif state == 295 then
				if flag37 then
					state = 296
				else
					state = 297
				end
			elseif state == 296 then
				flag37 = v17 >= v18
				state = 297
			elseif state == 297 then
				if flag37 then
					state = 305
				else
					state = 298
				end
			elseif state == 298 then
				if v16 then
					state = 304
				else
					state = 299
				end
			elseif state == 299 then
				now3 = tick()
				v19 = lastThrowTick
				if v19 then
					state = 301
				else
					state = 300
				end
			elseif state == 300 then
				n13 = 0
				state = 302
			elseif state == 301 then
				n13 = v19
				state = 302
			elseif state == 302 then
				if not (now3 - n13 > 0.5) then
					state = 305
				else
					state = 303
				end
			elseif state == 303 then
				pcall(function()
					EnsureRodEquipped()
					local v23 = GetRodTool()
					if v23 then
						LrapX_ActGet("throw_rod", v23, v15)
					end
				end)
				lastThrowTick = tick()
				state = 305
			elseif state == 304 then
				-- เพิ่งเหวี่ยงทางลัดหลังมินิเกมจบไปแล้ว ไม่เหวี่ยงซ้ำ
				if tick() - (LrapX_FastThrowAt or 0) > 1.0 then
					pcall(function()
						LrapX_ActGet("throw_rod", v16, v15)
					end)
					lastThrowTick = tick()
				end
				ForceNextCast = false
				state = 305
			elseif state == 305 then
				fn4()
				n14 = tick() + (LrapX_CastWait or 12)
				state = 306
			elseif state == 306 then
				autoFarmActive4 = tbl4.AutoFarmActive
				if autoFarmActive4 then
					state = 308
				else
					state = 307
				end
			elseif state == 307 then
				flag38 = autoFarmActive4
				state = 309
			elseif state == 308 then
				flag38 = tick() < n14
				state = 309
			elseif state == 309 then
				if flag38 then
					state = 311
				else
					state = 310
				end
			elseif state == 310 then
				flag39 = flag38
				state = 312
			elseif state == 311 then
				flag39 = not flag3
				state = 312
			elseif state == 312 then
				flag40 = false
				if flag39 then
					state = 313
				else
					state = 319
				end
			elseif state == 313 then
				if fn36() then
					state = 319
				else
					state = 314
				end
			elseif state == 314 then
				if select(1, tbl13:IsInventoryFull()) then
					state = 318
				else
					state = 315
				end
			elseif state == 315 then
				if fn32() then
					state = 317
				else
					state = 316
				end
			elseif state == 316 then
				task.wait(0.03)
				state = 306
			elseif state == 317 then
				fn4()
				flag40 = true
				state = 319
			elseif state == 318 then
				flag4 = true
				state = 319
			elseif state == 319 then
				if flag3 then
					state = 402
				else
					state = 320
				end
			elseif state == 320 then
				if fn36() then
					state = 401
				else
					state = 321
				end
			elseif state == 321 then
				if flag40 then
					state = 335
				else
					state = 322
				end
			elseif state == 322 then
				v20 = fn27()
				flag41 = fn28(v20)
				if flag41 then
					state = 323
				else
					state = 324
				end
			elseif state == 323 then
				flag41 = not flag7
				state = 324
			elseif state == 324 then
				if flag41 then
					state = 334
				else
					state = 325
				end
			elseif state == 325 then
				flag42 = false
				if v16 then
					state = 326
				else
					state = 360
				end
			elseif state == 326 then
				pcall(function()
					LrapX_ActSend("reel_ended", v16, false)
				end)
				if v20 then
					state = 327
				else
					state = 328
				end
			elseif state == 327 then
				fn2(v20)
				state = 328
			elseif state == 328 then
				flag43 = flag6
				if flag6 then
					state = 329
				else
					state = 330
				end
			elseif state == 329 then
				flag43 = v20
				state = 330
			elseif state == 330 then
				if flag43 then
					state = 331
				else
					state = 332
				end
			elseif state == 331 then
				flag43 = not fn28(v20)
				state = 332
			elseif state == 332 then
				if flag43 then
					state = 333
				else
					state = 360
				end
			elseif state == 333 then
				flag4 = true
				state = 360
			elseif state == 334 then
				fn29(v20, false)
				flag4 = false
				flag42 = false
				state = 360
			elseif state == 335 then
				now4 = tick()
				state = 336
			elseif state == 336 then
				autoFarmActive5 = tbl4.AutoFarmActive
				if autoFarmActive5 then
					state = 337
				else
					state = 338
				end
			elseif state == 337 then
				autoFarmActive5 = fn32()
				state = 338
			elseif state == 338 then
				if autoFarmActive5 then
					state = 339
				else
					state = 340
				end
			elseif state == 339 then
				autoFarmActive5 = not flag3
				state = 340
			elseif state == 340 then
				flag42 = false
				if autoFarmActive5 then
					state = 341
				else
					state = 359
				end
			elseif state == 341 then
				if fn36() then
					state = 359
				else
					state = 342
				end
			elseif state == 342 then
				v21 = fn27()
				n15 = tick() - now4
				if fn28(v21) then
					state = 354
				else
					state = 343
				end
			elseif state == 343 then
				-- เมื่อคลิกมินิเกมสำเร็จและหน้ามินิเกมปิดแล้ว ให้สั่งโยนเบ็ดรอบถัดไปทันที
				local minigameClicked = fn35()
				if minigameClicked and tbl4.AutoFarmActive and not flag3 then
					ForceNextCast = true
					lastThrowTick = 0
				end
				if v16 then
					state = 344
				else
					state = 345
				end
			elseif state == 344 then
				pcall(function()
					LrapX_ActSend("reel_ended", v16, true)
				end)
				-- จบมินิเกมแล้วเหวี่ยงเบ็ดทันที (ทุกบ่อ) ไม่รอผ่านขั้นตอนตรวจกระเป๋า/ซื้อเหยื่อ/รอ 0.15 วิ ก่อน
				-- ถ้ากระเป๋าเต็ม/ไม่มีเหยื่อ/เปิดข้ามปลาอยู่ จะไม่ทำทางลัดนี้ แล้วใช้ระบบเดิม (ไปขาย/ซื้อก่อน)
				if LrapX_InstantRecast and v16 and tbl4.AutoFarmActive and not flag3 and not flag6 then
					pcall(function()
						fn20()
						local baitUid = tbl12.baits[1] and tbl12.baits[1].uid
						if not baitUid or select(1, tbl13:IsInventoryFull()) then return end
						local rod = GetRodTool()
						if rod and humanoid and rod.Parent == backpack then
							humanoid:EquipTool(rod)
							rod = GetRodTool()
						end
						if not rod then return end
						local _, _, rodUid = tbl13:HasAnyRod()
						if rodUid then
							pcall(function() LrapX_ActGet("equip_ammo_on_item", rodUid, baitUid) end)
						end
						local zone = tbl9[tbl4.ZoneSelect]
						local castPos = (zone and zone.CastPositions and zone.CastPositions[1]) or vector2
						LrapX_ActGet("throw_rod", rod, castPos)
						lastThrowTick = tick()
						LrapX_FastThrowAt = tick()
						ForceNextCast = false
					end)
				end
				state = 345
			elseif state == 345 then
				n += 1
				if v21 then
					state = 347
				else
					state = 346
				end
			elseif state == 346 then
				lastWatchedCatchTime = tick()
				local v23 = lastWatchedCatchTime
				getgenv().NEE_HopWatchTick = v23
				state = 348
			elseif state == 347 then
				fn2(v21)
				state = 348
			elseif state == 348 then
				flag44 = flag6
				if flag6 then
					state = 349
				else
					state = 352
				end
			elseif state == 349 then
				flag45 = not v21
				if flag45 then
					state = 351
				else
					state = 350
				end
			elseif state == 350 then
				flag44 = not fn28(v21)
				state = 352
			elseif state == 351 then
				flag44 = flag45
				state = 352
			elseif state == 352 then
				flag42 = true
				if flag44 then
					state = 353
				else
					state = 359
				end
			elseif state == 353 then
				flag4 = true
				state = 359
			elseif state == 354 then
				flag46 = n15 >= n10
				if flag46 then
					state = 355
				else
					state = 356
				end
			elseif state == 355 then
				flag46 = not flag7
				state = 356
			elseif state == 356 then
				if flag46 then
					state = 358
				else
					state = 357
				end
			elseif state == 357 then
				task.wait(0.04)
				state = 336
			elseif state == 358 then
				fn29(v21, true)
				flag4 = false
				state = 359
			elseif state == 359 then
				fn4()
				state = 360
			elseif state == 360 then
				if flag42 then
					state = 362
				else
					state = 361
				end
			elseif state == 361 then
				autoFarmActive6 = flag42
				state = 363
			elseif state == 362 then
				autoFarmActive6 = tbl4.AutoFarmActive
				state = 363
			elseif state == 363 then
				if autoFarmActive6 then
					state = 364
				else
					state = 365
				end
			elseif state == 364 then
				autoFarmActive6 = flag4
				state = 365
			elseif state == 365 then
				if autoFarmActive6 then
					state = 385
				else
					state = 366
				end
			elseif state == 366 then
				if flag42 then
					state = 367
				else
					state = 368
				end
			elseif state == 367 then
				flag42 = tbl4.AutoFarmActive
				state = 368
			elseif state == 368 then
				if flag42 then
					state = 369
				else
					state = 370
				end
			elseif state == 369 then
				flag42 = not flag4
				state = 370
			elseif state == 370 then
				if flag42 then
					state = 371
				else
					state = 398
				end
			elseif state == 371 then
				value5 = select(1, tbl13:IsInventoryFull())
				if value5 then
					state = 374
				else
					state = 372
				end
			elseif state == 372 then
				value5 = (tbl4.SellMode == "ขายเมื่อกระเป๋าเต็ม") or tbl4.SellAfterFishCount > 0
				if value5 then
					state = 373
				else
					state = 374
				end
			elseif state == 373 then
				value5 = tbl13:ShouldSellByMode(n)
				state = 374
			elseif state == 374 then
				if value5 then
					state = 376
				else
					state = 375
				end
			elseif state == 375 then
				flag47 = value5
				state = 377
			elseif state == 376 then
				flag47 = n > 0
				state = 377
			elseif state == 377 then
				if flag47 then
					state = 378
				else
					state = 379
				end
			elseif state == 378 then
				flag47 = fn37()
				state = 379
			elseif state == 379 then
				if flag47 then
					state = 381
				else
					state = 380
				end
			elseif state == 380 then
				-- ลดเวลารอหลังจบมินิเกมก่อนโยนเบ็ดรอบถัดไป
				if tick() - (LrapX_FastThrowAt or 0) > 2 then
					task.wait(0.15)
					ForceNextCast = true
				end
				state = 398
			elseif state == 381 then
				task.wait(0.15)
				tbl13:SellFishWithPath()
				task.wait(0.2)
				n = 0
				autoFarmActive7 = tbl4.AutoFarmActive
				if autoFarmActive7 then
					state = 382
				else
					state = 383
				end
			elseif state == 382 then
				autoFarmActive7 = tbl9[tbl4.ZoneSelect]
				state = 383
			elseif state == 383 then
				if autoFarmActive7 then
					state = 384
				else
					state = 398
				end
			elseif state == 384 then
				tbl13:SmartMoveTo(tbl9[tbl4.ZoneSelect].Pos)
				if not LrapX_GroundActivity and LrapX_Style(tbl4.ZoneSelect) == "under" then
					-- [Ground Activity] คงรถไว้บนพื้นก่อนตกปลา
					tbl13:SmoothVerticalMove(n7, 0.3)
				end
				state = 398
			elseif state == 385 then
				now5 = tick()
				state = 386
			elseif state == 386 then
				-- รอให้ปลาเข้ากระเป๋าก่อนเช็คขาย: ลดจาก 1.4 วิ เหลือ 0.4 วิ เพื่อให้เหวี่ยงเบ็ดรอบถัดไปเร็วขึ้น
				flag48 = tick() - now5 < 0.4
				if flag48 then
					state = 387
				else
					state = 388
				end
			elseif state == 387 then
				flag48 = not fn37()
				state = 388
			elseif state == 388 then
				if flag48 then
					state = 389
				else
					state = 390
				end
			elseif state == 389 then
				flag48 = tbl4.AutoFarmActive
				state = 390
			elseif state == 390 then
				if flag48 then
					state = 400
				else
					state = 391
				end
			elseif state == 391 then
				if fn37() then
					state = 392
				else
					state = 393
				end
			elseif state == 392 then
				tbl13:SellFishWithPath()
				task.wait(0.15)
				n = 0
				state = 393
			elseif state == 393 then
				flag4 = false
				ForceNextCast = false
				autoFarmActive8 = tbl4.AutoFarmActive
				if autoFarmActive8 then
					state = 395
				else
					state = 394
				end
			elseif state == 394 then
				v22 = autoFarmActive8
				state = 396
			elseif state == 395 then
				v22 = tbl9[tbl4.ZoneSelect]
				state = 396
			elseif state == 396 then
				if v22 then
					state = 397
				else
					state = 398
				end
			elseif state == 397 then
				tbl13:SmartMoveTo(tbl9[tbl4.ZoneSelect].Pos)
				if not LrapX_GroundActivity and LrapX_Style(tbl4.ZoneSelect) == "under" then
					-- [Ground Activity] คงรถไว้บนพื้นก่อนตกปลา
					tbl13:SmoothVerticalMove(n7, 0.3)
				end
				state = 398
			elseif state == 398 then
				state = 399
			elseif state == 399 then
				task.wait(0.02)
				state = 92
			elseif state == 400 then
				task.wait(0.03)
				state = 386
			elseif state == 401 then
				state = 92
			elseif state == 402 then
				state = 92
			elseif state == 403 then
				task.wait(0.5)
				state = 92
			elseif state == 404 then
				task.wait(0.5)
				state = 92
			elseif state == 405 then
				autoFarmActive9 = flag3
				if flag3 then
					state = 406
				else
					state = 407
				end
			elseif state == 406 then
				autoFarmActive9 = tbl4.AutoFarmActive
				state = 407
			elseif state == 407 then
				if autoFarmActive9 then
					state = 410
				else
					state = 408
				end
			elseif state == 408 then
				if not tbl4.AutoFarmActive then
					state = 409
				else
					state = 92
				end
			elseif state == 409 then
				flag9 = false
				return
			elseif state == 410 then
				task.wait(0.2)
				state = 405
			elseif state == 411 then
				task.wait(0.5)
				state = 92
			elseif state == 412 then
				flag9 = false
				return
			elseif state == 413 then
				flag9 = false
				return
			elseif state == 414 then
				ShowToast("LrapX Hub", "ปิดระบบฟาร์มแล้ว")
				tbl4.AutoFarmActive = false
				pcall(function()
					tbl7.AutoFarmToggle:Set(false)
				end)
				flag9 = false
				return
			elseif state == 415 then
				ShowToast("LrapX Hub", "ปิดระบบฟาร์มแล้ว")
				tbl4.AutoFarmActive = false
				pcall(function()
					tbl7.AutoFarmToggle:Set(false)
				end)
				flag9 = false
				return
			elseif state == 416 then
				flag9 = false
				return
			elseif state == 417 then
				ShowToast("LrapX Hub", "ซื้อรถไม่สำเร็จ — โปรดตรวจสอบเงิน")
				tbl4.AutoFarmActive = false
				pcall(function()
					tbl7.AutoFarmToggle:Set(false)
				end)
				flag9 = false
				return
			elseif state == 418 then
				flag9 = false
				return
			elseif state == 419 then
				return
			end
		end
	end
	local n12 = 0
	local n13 = 5
	BuyEquipment = function()
		if tick() - n12 < n13 then
			return false
		end
		n12 = tick()
		local items = playerGui:FindFirstChild("Items")
		local itemsScrollingFrame = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
		if itemsScrollingFrame then
			for _, child in pairs(itemsScrollingFrame:GetChildren()) do
				if child.Name ~= "Folder" and child.Name ~= "UIGridLayout" and child.Name ~= "ItemTemplate" then
					local itemName = child:FindFirstChild("ItemName")
					local attribute = child:GetAttribute("ItemType")
					local text = itemName and itemName.Text and string.lower(itemName.Text) or ""
					local str = attribute and string.lower(tostring(attribute)) or ""
					local flag10 = str == "fish"
					local flag11 = string.find(text, "rod") ~= nil
					local flag12 = string.find(text, "wormtec") ~= nil or string.find(text, "prawntec") ~= nil or string.find(text, "squidtec") ~= nil
					or string.find(text, "seed") ~= nil or string.find(text, "soil") ~= nil or string.find(text, "sunflower") ~= nil
					if not flag10 and not flag11 and not flag12 and not (str == "car" or str == "bike") then
						pcall(function()
							LrapX_ActGet("drop_item", child.Name, 1)
						end)
						task.wait(0.04)
					end
				end
			end
		end
		local rodSelect = tbl4.RodSelect
		local baitSelect = tbl4.BaitSelect
		local baitAmount = tbl4.BaitAmount
		local skill = tbl13:GetSkill("Fishing")
		local name = rodSelect
		if name == "Smart Select" then
			for _, v6 in ipairs(tbl10) do
				if v6.Level <= skill then
					name = v6.Name
					break
				end
			end
		end
		if baitSelect == "Smart Select" then
			for _, v6 in ipairs(tbl11) do
				if v6.Level <= skill then
					baitSelect = v6.Name
					break
				end
			end
		end
		tbl12.lastUpdate = 0
		fn20()
		local flag10 = select(1, tbl13:HasAnyRod()) or GetRodTool() ~= nil or fn26() ~= nil
		local value = select(1, tbl13:HasAnyBait())
		local n14 = 0
		local flag11 = not flag10
		if flag11 then
			for _, v6 in ipairs(tbl10) do
				if v6.Name == name then
					n14 += v6.Price
					break
				end
			end
		end
		if not value then
			for _, v6 in ipairs(tbl11) do
				if v6.Name == baitSelect then
					n14 += v6.Price * baitAmount
					break
				end
			end
		end
		if n14 <= 0 then
			return true
		end
		if tbl13:GetMoney() < n14 then
			pcall(function()
				tbl13:WithdrawFromBank(n14)
			end)
			task.wait(0.35)
		end
		local money = tbl13:GetMoney() or 0
		local bankMoney = tbl13:GetBankMoney() or 0
		if money + bankMoney < n14 then
			-- เงินรวมไม่พอซื้อคันเบ็ด/เหยื่อ: ทำงานจัดเรียงของแทนการปิดฟาร์มทันที
			RunShelfStockingJob(n14, flag11 and "ซื้อคันเบ็ด" or "ซื้อเหยื่อ")
			return false
		end
		tbl13:SmartMoveTo(Vector3.new(-135.802, 251.81, 153.361))
		task.wait(0.2)
		local shopZoneHardware = workspace:FindFirstChild("ShopZone_Hardware")
		if not shopZoneHardware then
			return false
		end
		tbl13:QuickAction(function()
			if not flag10 then
				pcall(function()
					LrapX_ActGet("purchase_consumable", shopZoneHardware, name)
				end)
				task.wait(0.3)
			end
			if not value then
				for i = 1, baitAmount do
					if tbl4.AutoFarmActive then
						pcall(function()
							LrapX_ActGet("purchase_consumable", shopZoneHardware, baitSelect)
						end)
						task.wait(0.05)
						continue
					end
					break
				end
			end
		end, 0.4)
		task.wait(0.15)
		tbl12.lastUpdate = 0
		fn20()
		tbl13:SmoothVerticalMove(n7, 0.3)
		fn4()
		pcall(function() tbl13:L10LiftAfterShop() end)
		return true
	end
	-- ===================== Auto Farming (ปลูกผัก) =====================
	-- วนลูป: เช่าบ้านที่ว่าง -> เก็บผักที่โตแล้ว -> ซื้อเมล็ด/ดินที่ร้านเดียวกับเบ็ด -> ปลูกลงกระถาง -> กลับไปตกปลาระหว่างรอ
	-- ทำงานผ่านฟังก์ชันซื้ออุปกรณ์ของลูปตกปลา (BuyEquipment) จึงรันพร้อมฟาร์มตกปลาได้
	;(function()
		local FARM_SEEDS = { SunflowerSeeds = { price = 190, level = 1, grow = 601 } } -- 10 นาที + 1 วินาที
		local FARM_SOILS = { RegularSoil = { price = 350, level = 1 } }
		-- เวลฟาร์มมิ่ง -> จำนวนกระถางที่ใช้ได้ (ตรวจจากมากไปน้อย)
		local POT_LEVELS = { { 55, 6 }, { 45, 5 }, { 35, 4 }, { 22, 3 }, { 15, 2 }, { 1, 1 } }
		local CHECK_INTERVAL = 5
		-- เก็บเวลาปลูกด้วย "ตำแหน่งกระถาง" แทนตัว Instance: ถ้ากระถางถูกเกมโหลดออก/สร้างใหม่ (เช่นตอนไปตกปลาไกลบ้าน)
		-- ตัว Instance เดิมจะ Parent=nil ทำให้เวลาผักหายและไม่ไปเก็บ ; ตำแหน่งเดิมยังเท่าเดิมจึงกู้เวลากลับมาได้
		local plantedT = {}     -- [ตำแหน่งกระถาง] = เวลา (os.clock) ที่ปลูก
		local keyOf = setmetatable({}, { __mode = "k" })
		local lastPlantAt = nil -- ตัวสำรอง: เวลาที่ปลูกล่าสุด (ใช้ตัดสินว่าผักครบเวลา แม้หาเวลาของกระถางไม่เจอ)
		local function potKey(pot)
			if typeof(pot) ~= "Instance" then return nil end
			local k = keyOf[pot]
			if k then return k end
			local okp, pos = pcall(function() return pot:GetPivot().Position end)
			if not okp or not pos then return nil end
			k = string.format("%.1f,%.1f,%.1f", pos.X, pos.Y, pos.Z)
			keyOf[pot] = k
			return k
		end
		local function newPlanted()
			plantedT = {}
			return setmetatable({}, {
				__index = function(_, pot) local k = potKey(pot) return k and plantedT[k] or nil end,
				__newindex = function(_, pot, v) local k = potKey(pot) if k then plantedT[k] = v end end,
			})
		end
		local planted = newPlanted() -- [pot] = เวลา (os.clock) ที่ปลูก
		local plantFail = 0
		local blocked = {}      -- [pot] = เวลาที่จะลองใหม่ (ปลูกไม่สำเร็จ/ไม่รู้สถานะ)
		local farmHouse = nil
		local cycleGo = false -- true เฉพาะรอบที่ครบเวลาเก็บ/รอบเริ่มฟาร์ม : อนุญาตให้เดินกลับไปที่บ้านได้
		local farmHousePos = nil -- ตำแหน่งบ้านที่เช่า (จำไว้ ถ้าบ้าน/กระถางถูกเกมโหลดออกตอนอยู่ไกล จะเดินกลับไปที่นี่)
		local busy = false
		local lastCheck = 0
		-- ฟาร์มผักทำงานเมื่อเปิด Auto Farming + เปิดฟาร์มอัตโนมัติ (ตกปลา) เพราะระบบเดินทาง/เสกรถของสคริปต์ทำงานเฉพาะตอนฟาร์มตกปลาเปิดอยู่
		local function farmOn() return tbl4.FarmingEnabled == true and tbl4.AutoFarmActive == true end
		-- เสกรถก่อนเดินทางทุกครั้ง: รอให้รถเกิดจริง (รอคูลดาวน์ SpawnVehicleNext) จะได้ไม่ตกไปเดินเท้า
		local function ensureRide()
			if not tbl4.UseVehicle then return end
			local t0 = os.clock()
			while farmOn() and os.clock() - t0 < 30 do
				local v = nil
				pcall(function() v = tbl13:GetOwnedVehicle() end)
				if v then return v end
				local nxt = localPlayer:GetAttribute("SpawnVehicleNext")
				local nowSrv = nil
				pcall(function() nowSrv = workspace:GetServerTimeNow() end)
				if nxt and nowSrv and nxt - nowSrv > 0 then
					task.wait(0.15) -- ยังติดคูลดาวน์ รอให้เสกรถได้ก่อน (เช็กถี่ขึ้น)
				else
					pcall(function() v = tbl13:EnsureVehicle() end)
					if v then return v end
					task.wait(0.25)
				end
			end
			LrapX_warn("[LrapX] Farm: เสกรถไม่สำเร็จภายใน 30 วินาที จะเดินแทน")
		end
		local farmIncome = 0       -- เงินที่ได้จากการเก็บผัก (รวมตั้งแต่เปิดสคริปต์)
		local farmHarvested = 0    -- จำนวนกระถางที่เก็บแล้ว
		local livePots = {}        -- กระถางล่าสุดที่ลูปฟาร์มหาเจอ (ใช้อ่านค่า real-time)

		local function norm(s)
			return (string.lower(tostring(s or "")):gsub("[%s_%-]", ""))
		end
		local function toast(msg)
			pcall(function() ShowToast("LrapX Hub", msg) end)
		end
		-- [FIX อ่านเวล Farming พลาด -> ถือเป็นเวล 1 -> ไม่ซื้อกระถางเลย]
		-- ลำดับการอ่าน: 1) ตั้งเลขเองที่ LrapX_FarmLevelOverride (nil = อ่านเอง)  2) หน้า Skills ของเกม  3) ข้อมูล XP ของผู้เล่น (Data.xp)
		LrapX_FarmLevelOverride = LrapX_FarmLevelOverride or nil
		local farmSkillDiagAt = 0
		local farmSkillSrcLogged = nil
		local function farmSkill()
			local lv, src = 0, nil
			local ov = tonumber(LrapX_FarmLevelOverride)
			if ov and ov >= 1 then
				lv, src = math.floor(ov), "LrapX_FarmLevelOverride"
			end
			if lv <= 0 then
				pcall(function() lv = tonumber(tbl13:GetSkill("Farming")) or 0 end)
				if lv > 0 then src = "หน้า Skills" end
			end
			if lv <= 0 then
				pcall(function()
					if Data and type(Data.xp) == "table" and XPFormula and type(XPFormula.xp_to_level) == "function" then
						for k, v in pairs(Data.xp) do
							if type(v) == "number" and string.find(string.lower(tostring(k)), "farm", 1, true) then
								local l = tonumber(XPFormula.xp_to_level(v))
								if l and l > lv then lv, src = math.floor(l), "Data.xp." .. tostring(k) end
							end
						end
					end
				end)
			end
			if src and src ~= farmSkillSrcLogged then
				farmSkillSrcLogged = src
				pcall(function() LrapX_warn("[LrapX] Farm: เวล Farming = " .. lv .. " (อ่านจาก " .. src .. ")") end)
			end
			if lv <= 0 and os.clock() - farmSkillDiagAt > 120 then
				farmSkillDiagAt = os.clock()
				pcall(function()
					local keys = {}
					if Data and type(Data.xp) == "table" then
						for k, v in pairs(Data.xp) do keys[#keys + 1] = tostring(k) .. "=" .. tostring(v) end
					end
					LrapX_warn("[LrapX] Farm: อ่านเวล Farming ไม่ได้ ถือเป็นเวล 1 (เลยไม่ซื้อกระถางเพิ่ม) | Data.xp: " .. table.concat(keys, ", ") .. " | แก้เร็ว: ตั้ง LrapX_FarmLevelOverride = เวลจริง")
				end)
			end
			return math.max(1, lv) -- อ่านไม่ได้/ยังไม่มีแถว = ถือว่าเวล 1
		end
		local function potsAllowed(lv)
			for _, p in ipairs(POT_LEVELS) do
				if lv >= p[1] then return p[2] end
			end
			return 1
		end
		local function charParts()
			local ch = localPlayer.Character
			local hum = ch and ch:FindFirstChildOfClass("Humanoid")
			local root = ch and ch:FindFirstChild("HumanoidRootPart")
			return ch, hum, root
		end

		-- นับ/หาไอเท็มในกระเป๋า ด้วยชื่อ (ไม่สนช่องว่าง/ตัวพิมพ์/พหูพจน์)
		-- [FIX ซื้อดิน/เมล็ดซ้ำทั้งที่มีในตัวอยู่แล้ว] เดิมนับตามชื่อเป๊ะ ๆ และนับ 1 ต่อ 1 รายการ เลยนับขาดถ้าชื่อใน Data เป็นเอกพจน์/ต่างนิดหน่อย หรือของซ้อนกันเป็นกอง
		local function keyVariants(key)
			local v = { key }
			if #key > 3 and string.sub(key, -1) == "s" then table.insert(v, string.sub(key, 1, -2)) end
			return v
		end
		local function nameMatches(name, variants)
			local nn = norm(name)
			for _, k in ipairs(variants) do
				if string.find(nn, k, 1, true) then return true end
			end
			return false
		end
		local lastDump = 0
		local function dumpBag(key)
			if os.clock() - lastDump < 30 then return end
			lastDump = os.clock()
			local names = {}
			pcall(function()
				ItemUtils.iterate_through_items(Data, function(item)
					if item and item.name and #names < 40 then
						table.insert(names, tostring(item.name) .. "@" .. tostring(item.location))
					end
				end)
			end)
			LrapX_warn("[LrapX] Farm: นับ '" .. tostring(key) .. "' ในกระเป๋าได้ 0 | ของในตัว (ชื่อ@ที่อยู่): " .. table.concat(names, ", "))
		end
		local function countItem(key)
			local n, ok = 0, false
			local variants = keyVariants(key)
			if ItemUtils and Data and type(ItemUtils.iterate_through_items) == "function" then
				ok = pcall(function()
					ItemUtils.iterate_through_items(Data, function(item)
						if item and item.name and not (item.location and item.location ~= "hand")
							and nameMatches(item.name, variants) then
							-- ของซ้อนเป็นกอง: อ่านจำนวนจากฟิลด์ที่เกมน่าจะใช้ (ไม่มี = 1 ชิ้น)
							local q = tonumber(item.amount) or tonumber(item.quantity) or tonumber(item.qty) or tonumber(item.stack)
							n += (q and q >= 1) and math.floor(q) or 1
						end
					end)
				end)
			end
			if not ok then return nil end
			if n == 0 then
				-- สำรอง: ไอเท็มที่ถืออยู่เป็น Tool ในตัวละคร/กระเป๋า (ชื่อตรงกัน) ก็นับ
				for _, holder in ipairs({ localPlayer.Character, localPlayer:FindFirstChild("Backpack") }) do
					if holder then
						for _, t in ipairs(holder:GetChildren()) do
							if t:IsA("Tool") and nameMatches(t.Name, variants) then n += 1 end
						end
					end
				end
			end
			if n == 0 then dumpBag(key) end
			return n
		end
		local function findItemGuid(key)
			local guid = nil
			pcall(function()
				ItemUtils.iterate_through_items(Data, function(item)
					if not guid and item and item.name and not (item.location and item.location ~= "hand")
						and nameMatches(item.name, keyVariants(key)) then
						guid = item.guid or item.name
					end
				end)
			end)
			return guid
		end
		local function findTool(key)
			local ch = localPlayer.Character
			local bp = localPlayer:FindFirstChild("Backpack")
			for _, holder in ipairs({ ch, bp }) do
				if holder then
					for _, t in ipairs(holder:GetChildren()) do
						if t:IsA("Tool") and nameMatches(t.Name, keyVariants(key)) then return t end
					end
				end
			end
		end
		-- ถ้าหลุดจากรถ (เช่นเกมดีดออกตอนถือของ) ให้ขึ้นรถกลับทันที
		local function stayInCar()
			if not tbl4.UseVehicle then return end
			pcall(function()
				local _, hum = charParts()
				if hum and not hum.Sit then
					local v = tbl13:GetOwnedVehicle()
					if v and v.PrimaryPart then tbl13:EnterVehicle(v) end
				end
			end)
		end
		local function equipItem(key)
			local _, hum = charParts()
			if not hum then return nil end
			local tool = findTool(key)
			if not tool then
				local guid = findItemGuid(key)
				if guid then
					pcall(function() Net.get("toggle_equip_item", tostring(guid)) end)
					task.wait(0.2)
					tool = findTool(key)
				end
			end
			if tool and tool.Parent ~= localPlayer.Character then
				pcall(function() hum:EquipTool(tool) end)
				task.wait(0.15)
			end
			stayInCar()
			return tool
		end

		local function exitSeat()
			local _, hum = charParts()
			if hum and hum.Sit then
				pcall(function() Net.get("exit_seat") end)
				task.wait(0.3)
			end
		end

		-- ===== บ้าน =====
		local function allHouses()
			-- บ้านที่เช่าได้จริง = ลูกของ PrestigeDealerAndHousing.House (เช่น TrapHouseA) ใส่ก่อน
			-- ตัวที่ชื่อ "House" ซึ่งมี FarmingPots อยู่ข้างใน เป็นแค่ตัวเก็บ ไม่ใช่บ้านที่เช่าได้ (rent_home คืน nil) ใส่ท้ายสุด
			local list, extra = {}, {}
			local map = workspace:FindFirstChild("Map")
			local tiles = map and map:FindFirstChild("Tiles")
			if not tiles then return list end
			local pd = tiles:FindFirstChild("PrestigeDealerAndHousing")
			local hs = pd and pd:FindFirstChild("House")
			if hs then
				for _, h in ipairs(hs:GetChildren()) do
					if (h:IsA("Model") or h:IsA("Folder")) and h.Name ~= "FarmingPots" then table.insert(list, h) end
				end
			end
			for _, d in ipairs(tiles:GetDescendants()) do
				if d.Name == "FarmingPots" and d.Parent and not table.find(list, d.Parent) then table.insert(extra, d.Parent) end
			end
			for _, h in ipairs(extra) do table.insert(list, h) end
			return list
		end
		-- [FIX เช่าทับบ้านที่มีคนเช่า] ข้อมูลเจ้าของบ้านที่เกมใช้จริงคือ attribute OwnerUserId บนกระถางของบ้านนั้น
		-- คืน (เจอกระถางของเรา, เจอกระถางของผู้เล่นคนอื่นที่ยังอยู่ในเซิร์ฟ, เห็นกระถางของบ้านนี้แล้ว(โหลดแล้ว))
		local function potOwnerScan(house)
			local myId = localPlayer.UserId
			local mineF, otherF, saw = false, false, false
			pcall(function()
				local map = workspace:FindFirstChild("Map")
				local tiles = map and map:FindFirstChild("Tiles")
				if not tiles then return end
				local houses = allHouses()
				local primaries = {}
				for _, h2 in ipairs(houses) do
					if h2.Parent and h2.Parent.Name == "House" and h2.Parent.Parent and h2.Parent.Parent.Name == "PrestigeDealerAndHousing" then
						table.insert(primaries, h2)
					end
				end
				local houseIsPrimary = table.find(primaries, house) ~= nil
				local hpos = house:GetPivot().Position
				local function readPot(pot)
					local v = pot:GetAttribute("OwnerUserId")
					if v == nil then v = pot:GetAttribute("Owner") end
					if v == nil then return end
					saw = true
					local n = tonumber(v)
					if not n or n <= 0 then return end
					if n == myId then
						mineF = true
					elseif game:GetService("Players"):GetPlayerByUserId(n) then
						otherF = true -- เจ้าของยังอยู่ในเซิร์ฟ = มีคนเช่าอยู่จริง
					end
				end
				for _, fp in ipairs(tiles:GetDescendants()) do
					if fp.Name == "FarmingPots" then
						local par = fp.Parent
						if par == house then
							-- โฟลเดอร์กระถางของบ้านนี้เอง: ทุกใบเป็นของบ้านนี้
							for _, pot in ipairs(fp:GetChildren()) do readPot(pot) end
						elseif houseIsPrimary and par and not table.find(primaries, par) then
							-- โฟลเดอร์รวมของแมพ: กระถางใบไหนใกล้บ้านนี้ที่สุด (เทียบกับบ้านที่เช่าได้ทุกหลัง) ถึงนับเป็นของบ้านนี้
							for _, pot in ipairs(fp:GetChildren()) do
								if pot:IsA("PVInstance") then
									local pp = pot:GetPivot().Position
									local best, bestD = nil, math.huge
									for _, h2 in ipairs(primaries) do
										local p2 = h2:GetPivot().Position
										local d = math.sqrt((p2.X - pp.X) ^ 2 + (p2.Z - pp.Z) ^ 2) + 0.3 * math.abs(p2.Y - pp.Y)
										if d < bestD then best, bestD = h2, d end
									end
									if best == house and bestD < 150 then readPot(pot) end
								end
							end
						end
					end
				end
			end)
			return mineF, otherF, saw
		end
		local OWNER_KEYS = { "owner", "renter", "tenant", "rented", "occupant", "occupied", "player" }
		local function ownerInfo(house)
			-- คืน (isMine, isTaken) ; nil = อ่านไม่ได้
			local me = { tostring(localPlayer.UserId), localPlayer.Name, localPlayer.DisplayName }
			local sawKey, mine, taken = false, false, false
			local function check(name, value)
				local lname = string.lower(tostring(name))
				for _, k in ipairs(OWNER_KEYS) do
					if string.find(lname, k, 1, true) then
						sawKey = true
						local v = tostring(value)
						if v ~= "" and v ~= "nil" and v ~= "0" and v ~= "false" then
							taken = true
							for _, m in ipairs(me) do if v == m then mine = true end end
						end
						return
					end
				end
			end
			for k, v in pairs(house:GetAttributes()) do check(k, v) end
			for _, c in ipairs(house:GetChildren()) do
				if c:IsA("ValueBase") then pcall(function() check(c.Name, c.Value) end) end
			end
			-- ป้าย/ข้อความในตัวบ้านที่มีชื่อเรา = บ้านเรา
			for _, d in ipairs(house:GetDescendants()) do
				if d:IsA("TextLabel") or d:IsA("TextButton") then
					local t = d.Text
					if t and t ~= "" and (string.find(t, localPlayer.Name, 1, true) or string.find(t, localPlayer.DisplayName, 1, true)) then
						return true, true
					end
				end
			end
			-- [FIX เช่าทับบ้านที่มีคนเช่า] เช็กเจ้าของจาก OwnerUserId ของกระถางในบ้านนี้ (ข้อมูลจริงจากเกม)
			do
				local pMine, pOther = potOwnerScan(house)
				if pMine then return true, true end
				if pOther then return false, true end
			end
			-- [FIX เช่าบ้านที่มีคนเช่าแล้ว] ยังไม่เจอชื่อเราในบ้าน: ถ้าป้าย/ค่าในบ้านมีชื่อ/ไอดีของผู้เล่นคนอื่นที่อยู่ในเซิร์ฟเวอร์ = มีคนเช่าแล้ว (ไม่ใช่ของเรา) -> ไม่ไปเช่าหลังนี้
			if not mine then
				local others = {}
				for _, pl in ipairs(game:GetService("Players"):GetPlayers()) do
					if pl ~= localPlayer then
						for _, s in ipairs({ pl.Name, pl.DisplayName, tostring(pl.UserId) }) do
							if #s >= 3 then others[#others + 1] = s end
						end
					end
				end
				if #others > 0 then
					-- [FIX เข้มขึ้น] ต้องตรงทั้งข้อความ หรือเป็นรูป "Owner: ชื่อ" / "@ชื่อ" เท่านั้น (เดิมหาชื่อเป็นส่วนหนึ่งของข้อความ ทำให้บ้านว่างโดนนับว่ามีคนเช่า -> ไม่เหลือบ้านให้เช่า)
					local function hitOther(v)
						v = string.lower(tostring(v)):gsub("^%s+", ""):gsub("%s+$", "")
						local tail = string.match(v, "[:@]%s*(.-)%s*$")
						for _, s in ipairs(others) do
							local ls = string.lower(s)
							if v == ls or (tail and tail == ls) then return true end
						end
						return false
					end
					local foundOther = false
					for _, v in pairs(house:GetAttributes()) do
						if type(v) == "string" or type(v) == "number" then if hitOther(v) then foundOther = true break end end
					end
					if not foundOther then
						for _, d in ipairs(house:GetDescendants()) do
							if d:IsA("TextLabel") or d:IsA("TextButton") then
								if d.Text ~= "" and hitOther(d.Text) then foundOther = true break end
							elseif d:IsA("StringValue") or d:IsA("IntValue") or d:IsA("NumberValue") then
								if pcall(function() return d.Value end) and hitOther(d.Value) then foundOther = true break end
							end
						end
					end
					if foundOther then return false, true end
				end
			end
			if not sawKey then return nil, nil end
			return mine, taken
		end
		local function isPrimary(h)
			return h.Parent and h.Parent.Name == "House" and h.Parent.Parent and h.Parent.Parent.Name == "PrestigeDealerAndHousing"
		end
		local function dumpHouse(h)
			local at = ""
			pcall(function() at = game:GetService("HttpService"):JSONEncode(h:GetAttributes()) end)
			local vals = {}
			for _, c in ipairs(h:GetChildren()) do
				if c:IsA("ValueBase") then pcall(function() table.insert(vals, c.Name .. "=" .. tostring(c.Value)) end) end
			end
			LrapX_warn("[LrapX] Farm HOUSE: " .. h:GetFullName() .. " attrs=" .. at .. " values=" .. table.concat(vals, ","))
		end
		-- ===== บ้านที่ถูกคนอื่นเช่า / เปลี่ยนเซิร์ฟเวอร์ =====
		local lostHouses = {}        -- [house] = true : บ้านที่เสียไปแล้วในเซิร์ฟเวอร์นี้ (ไม่ลองซ้ำ)
		local lostJob = game.JobId
		local farmSpecialPot = nil -- กระถางใบแรกของเรา (GetChildren()[4]) ไม่ให้ถูกตัดทิ้งง่าย ๆ
		local deadUntil, deadCount, goodPots = {}, {}, {} -- กระถางที่ใช้ไม่ได้ (ยังไม่มีในบ้านเรา) / ใบที่ใช้ได้จริง
		local houseConfirmed = false  -- เคยเก็บ/ปลูกในบ้านนี้สำเร็จแล้ว = ยังเป็นบ้านเรา
		local lastHousePos = nil     -- ตำแหน่งบ้านล่าสุดที่เช่า/เสียไป ใช้เรียงหาบ้านใกล้เคียง
		local function syncServer()
			-- ย้ายเซิร์ฟเวอร์แล้ว: ล้างบ้านที่เคยเสีย/บ้านที่จำไว้ (การเช่าผูกกับเซิร์ฟเวอร์ ไม่ติดตามมา)
			if lostJob ~= game.JobId then
				lostJob = game.JobId
				lostHouses = {}
				houseConfirmed = false
				deadUntil, deadCount, goodPots = {}, {}, {}
				farmHouse = nil
				planted = newPlanted()
				lastPlantAt = nil
				blocked = {}
				plantFail = 0
			end
		end
		local function markLost(h, why)
			if not h then return end
			lostHouses[h] = true
			pcall(function() lastHousePos = h:GetPivot().Position end)
			if farmHouse == h then farmHouse = nil end
			houseConfirmed = false
			deadUntil, deadCount, goodPots = {}, {}, {}
			tbl4.FarmHouseJob = nil
			planted = newPlanted()
			lastPlantAt = nil
			blocked = {}
			plantFail = 0
			LrapX_warn("[LrapX] Farm: เสียบ้าน " .. tostring(h.Name) .. " (" .. tostring(why) .. ") -> หาบ้านใกล้เคียงที่ยังว่าง")
		end
		-- [FIX11] ฟังก์ชันเช็ก "ในบ้านมีผักของคนอื่นปลูกอยู่ไหม" (ประกาศไว้ก่อน เพราะ tryRent อยู่เหนือฟังก์ชันกระถาง ; กำหนดค่าจริงหลัง potState)
		local houseHasForeignPlants = nil
		local BAD_RENT_WORDS = { "already", "taken", "occupied", "rented by", "unavailable", "cannot", "can't", "not enough", "fail", "error", "invalid" }
		local function rentOk(okNet, res)
			if not okNet or not res or res == false then return false end
			if type(res) == "string" then
				local l = string.lower(res)
				for _, w in ipairs(BAD_RENT_WORDS) do
					if string.find(l, w, 1, true) then return false end
				end
			elseif type(res) == "table" then
				if res.success == false or res.Success == false or res.error or res.Error then return false end
			end
			return true
		end
		-- เดินไปบ้าน ยกขึ้นความสูงเดียวกับตอนซื้อเหยื่อ แล้วเรียก rent_home ; คืน true ถ้าตอนนี้เป็นบ้านเราแล้ว
		local function tryRent(h)
			-- ไม่ลงจากรถ: ใช้รถไปบ้าน/กระถางต่อได้เลย
			local hp = h:GetPivot().Position
			ensureRide()
			pcall(function() tbl13:SmartMoveTo(Vector3.new(hp.X, 251.81, hp.Z)) end)
			task.wait(0.2)
			-- รอให้กระถางของบ้านโหลด (ไกล ๆ เกมอาจยังไม่โหลดข้อมูลเจ้าของ) สูงสุด ~1.5 วิ ก่อนตัดสินว่าว่างหรือไม่
			for _ = 1, 5 do
				local _m, _o, sawP = potOwnerScan(h)
				if sawP then break end
				task.wait(0.3)
			end
			-- [FIX เช่าทับบ้านที่มีคนเช่าแล้ว] ถึงหน้าบ้านแล้ว เช็กก่อนกด rent_home (เดิมกดก่อนแล้วค่อยเช็ก): มีชื่อ/ค่าของผู้เล่นคนอื่น หรือมีผักของคนอื่นอยู่ในกระถาง = มีคนเช่าแล้ว ไม่เช่า จำไว้แล้วไปหลังอื่น
			do
				local rememberedMine0 = (h.Name == tbl4.FarmHouseName and tbl4.FarmHouseJob == game.JobId and not lostHouses[h])
				if not rememberedMine0 then
					local mine0, taken0 = ownerInfo(h)
					local other0 = (taken0 == true and mine0 ~= true)
					if not other0 and houseHasForeignPlants then
						task.wait(0.4) -- รอให้กระถางโหลดก่อนอ่าน
						local okF0, foreign0 = pcall(houseHasForeignPlants, h)
						other0 = (okF0 and foreign0 == true)
					end
					if other0 then
						lostHouses[h] = true
						pcall(function() lastHousePos = h:GetPivot().Position end)
						LrapX_warn("[LrapX] Farm: บ้าน " .. h.Name .. " มีคนเช่าแล้ว -> ไม่กดเช่า ไปหลังอื่น")
						return false
					end
				end
			end
			local okNet, res = false, nil
			tbl13:QuickAction(function()
				okNet, res = pcall(function() return LrapX_ActGet("rent_home", h) end)
				if not okNet then
					okNet, res = pcall(function()
						return game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("Get"):InvokeServer(33, "rent_home", h)
					end)
				end
			end, 0.4)
			task.wait(0.3)
			LrapX_warn("[LrapX] Farm: rent_home " .. h.Name .. " -> " .. tostring(okNet) .. " / " .. tostring(res))
			local mine, taken = ownerInfo(h)
			if mine == true then return true end
			-- มีหลักฐานชัดว่าเป็นของคนอื่น: ต่อให้ rent_home ตอบอะไรมาก็ไม่ใช่บ้านเรา
			if taken == true and mine == false then lostHouses[h] = true return false end -- [FIX] จำไว้ว่าบ้านนี้มีคนเช่าแล้ว รอบหน้าไม่ลองซ้ำ
			-- [FIX11] rent_home ตอบสำเร็จแต่บ้านอาจยังเป็นของคนอื่น: วิธีสังเกตคือในกระถางมีผักของคนอื่นปลูกอยู่ -> ไม่ใช่บ้านเรา ข้ามไปหาบ้านใกล้เคียง
			-- (ข้ามการเช็กถ้าเป็นบ้านที่จำไว้ว่าเราเช่าเองในเซิร์ฟเวอร์นี้ เผื่อรันสคริปต์ใหม่แล้วในกระถางมีผักของเราเอง)
			local rememberedMine = (h.Name == tbl4.FarmHouseName and tbl4.FarmHouseJob == game.JobId and not lostHouses[h])
			if not rememberedMine and houseHasForeignPlants then
				task.wait(0.4) -- รอให้กระถางโหลดก่อนอ่าน
				local okF, foreign, cnt = pcall(houseHasForeignPlants, h)
				if okF and foreign then
					lostHouses[h] = true
					pcall(function() lastHousePos = h:GetPivot().Position end)
					LrapX_warn("[LrapX] Farm: บ้าน " .. h.Name .. " มีผักของคนอื่นปลูกอยู่ " .. tostring(cnt) .. " กระถาง = ไม่ใช่บ้านเรา (ถึง rent_home จะตอบสำเร็จ) -> หาบ้านใกล้เคียงต่อ")
					return false
				end
			end
			if rentOk(okNet, res) then return true end
			-- ตอบว่าเช่าไม่ได้: ถ้าเป็นบ้านที่เราจำไว้ในเซิร์ฟเวอร์เดิมและไม่มีหลักฐานว่าเป็นของคนอื่น ถือว่าเป็นบ้านเราอยู่แล้ว
			if mine == nil and h.Name == tbl4.FarmHouseName and tbl4.FarmHouseJob == game.JobId and not lostHouses[h] then return true end
			return false
		end
		local function resolveHouse()
			syncServer()
			if farmHouse and farmHouse.Parent and not lostHouses[farmHouse] then
				local mine, taken = ownerInfo(farmHouse)
				if mine ~= false and not (taken == true and mine ~= true) then return farmHouse end
				markLost(farmHouse, "มีคนอื่นเช่า")
			end
			farmHouse = nil
			local houses = allHouses()
			for _, h in ipairs(houses) do
				if not lostHouses[h] and ownerInfo(h) == true then
					farmHouse = h
					tbl4.FarmHouseName = h.Name
					tbl4.FarmHouseJob = game.JobId
					return h
				end
			end
			-- จุดอ้างอิงหาบ้านใกล้เคียง: บ้านที่เพิ่งเสีย > บ้านที่เคยเช่าไว้ (ตำแหน่งเหมือนกันทุกเซิร์ฟเวอร์) > ตัวเรา
			local ref = lastHousePos
			if not ref then
				for _, h in ipairs(houses) do
					if h.Name == tbl4.FarmHouseName then ref = h:GetPivot().Position break end
				end
			end
			if not ref then
				local _, _, root = charParts()
				ref = root and root.Position or Vector3.zero
			end
			local cands = {}
			for _, h in ipairs(houses) do
				if not lostHouses[h] then
					local mine, taken = ownerInfo(h)
					if not (taken == true and mine ~= true) then
						-- [FIX บ้านมีคนเช่าแล้ว] เช็กก่อนเดินไป: ถ้าบ้านโหลดอยู่และในกระถางมีผักของคนอื่น = มีคนเช่าแล้ว ข้ามไปหาหลังใกล้เคียงที่ว่าง (ไม่เสียเวลาไปลอง rent_home)
						local rememberedMineC = (h.Name == tbl4.FarmHouseName and tbl4.FarmHouseJob == game.JobId)
						local foreignC = false
						if not rememberedMineC and houseHasForeignPlants then
							local okC, fC = pcall(houseHasForeignPlants, h)
							foreignC = okC and fC == true
						end
						if foreignC then
							lostHouses[h] = true
						else
							table.insert(cands, h)
						end
					end
				end
			end
			-- [FIX หาบ้านใกล้สุดที่ยังไม่มีคนเช่า เหมือนหาตู้ใกล้สุดที่ยังไม่มีคนแฮ็ก] เลือกจาก "ตำแหน่งตอนนี้" (รถ/ตัวเรา) ทุกครั้งที่จะลองหลังใหม่
			-- ข้ามบ้านที่รู้ว่ามีคนเช่า (ชื่อ/ผักคนอื่น) ; บ้านที่มีผู้เล่นอื่นยืนอยู่ใกล้ ๆ ไว้ท้ายสุด ; บ้านที่เราเช่าไว้ในเซิร์ฟเวอร์นี้ก่อน
			-- รัศมีเช็กผู้เล่นอื่นแก้ได้ที่ LrapX_HouseOtherRadius (ค่าเริ่มต้น 12)
			local function curPos()
				local pos
				pcall(function()
					local v = tbl4.UseVehicle and tbl13:GetOwnedVehicle() or nil
					if v and v.PrimaryPart then
						pos = v.PrimaryPart.Position
					else
						local _, _, root = charParts()
						pos = root and root.Position
					end
				end)
				return pos or ref
			end
			local function houseBusy(h)
				local hp = h:GetPivot().Position
				local rad = LrapX_HouseOtherRadius or 12
				for _, pl in ipairs(game:GetService("Players"):GetPlayers()) do
					if pl ~= localPlayer then
						local hrp = pl.Character and pl.Character:FindFirstChild("HumanoidRootPart")
						if hrp then
							local d = hrp.Position - hp
							if math.sqrt(d.X * d.X + d.Z * d.Z) <= rad and math.abs(d.Y) <= 15 then return true end
						end
					end
				end
				return false
			end
			pcall(function()
				local freeN, takenN2 = 0, 0
				for _, h in ipairs(houses) do
					local m, t = ownerInfo(h)
					if t == true and m ~= true then takenN2 += 1 else freeN += 1 end
				end
				LrapX_warn("[LrapX] Farm: บ้านในเซิร์ฟ " .. #houses .. " หลัง | มีคนเช่าแล้ว " .. takenN2 .. " | ว่าง/ไม่ทราบ " .. freeN)
			end)
			LrapX_warn("[LrapX] Farm: ลองเช่าบ้านจากทั้งหมด " .. #cands .. " หลัง (ข้ามบ้านที่เสียไปแล้ว " .. (function() local c = 0 for _ in pairs(lostHouses) do c += 1 end return c end)() .. " หลัง)")
			local remaining = {}
			for _, h in ipairs(cands) do remaining[#remaining + 1] = h end
			local tries = 0
			local lastTriedPos = nil -- [FIX บ้านมีคนเช่า -> เช่าหลังใกล้เคียง] หลังไหนเช่าไม่ได้/มีคนเช่าแล้ว หลังถัดไปเลือกจากหลังที่ใกล้บ้านหลังนั้นที่สุด (ไม่ใช่จากตำแหน่งรถที่อาจยังไม่ถึง)
			while #remaining > 0 and tries < 25 and farmOn() do
				local here = lastTriedPos or curPos()
				local bi, bs = nil, math.huge
				for i, h in ipairs(remaining) do
					local hp = h:GetPivot().Position
					local score = math.sqrt((hp.X - here.X) ^ 2 + (hp.Z - here.Z) ^ 2) + 0.3 * math.abs(hp.Y - here.Y)
					if not isPrimary(h) then score += 1e6 end
					if houseBusy(h) then score += 5000 end
					if h.Name == tbl4.FarmHouseName and tbl4.FarmHouseJob == game.JobId then score -= 1e7 end
					if score < bs then bi, bs = i, score end
				end
				local h = table.remove(remaining, bi)
				pcall(function() lastTriedPos = h:GetPivot().Position end)
				-- เช็กซ้ำก่อนไป: ระหว่างนี้อาจมีคนเช่าไปแล้ว
				local mineN, takenN = ownerInfo(h)
				if takenN == true and mineN ~= true then
					lostHouses[h] = true
				else
					tries += 1
					if tryRent(h) then
						farmHouse = h
						tbl4.FarmHouseName = h.Name
						tbl4.FarmHouseJob = game.JobId
						pcall(function() lastHousePos = h:GetPivot().Position end)
						dumpHouse(h)
						toast("เช่าบ้านสำเร็จ: " .. h.Name)
						return h
					end
					pcall(function() tbl13:SmoothVerticalMove(n7, 0.3) end) -- เช่าไม่สำเร็จ: ลดความสูงก่อนลองหลังถัดไป
				end
			end
			pcall(function()
				local lostN = 0
				for _ in pairs(lostHouses) do lostN += 1 end
				LrapX_warn("[LrapX] Farm: เช่าบ้านไม่ได้ | บ้านทั้งหมด " .. #houses .. " หลัง | ถูกข้าม/จำว่ามีคนเช่า " .. lostN .. " หลัง | ลองเช่าแล้ว " .. tries .. " หลัง")
			end)
			return nil
		end
		

		-- ===== กระถาง =====
		local function promptOf(pot)
			return pot and pot:FindFirstChildWhichIsA("ProximityPrompt", true)
		end
		local function findPotsFolder(house)
			local fp = house and house:FindFirstChild("FarmingPots")
			if fp then return fp end
			fp = house and house:FindFirstChild("FarmingPots", true)
			if fp then return fp end
			local cur = house and house.Parent
			while cur and cur ~= workspace do
				fp = cur:FindFirstChild("FarmingPots")
				if fp then return fp end
				cur = cur.Parent
			end
		end
		local function potTied(pot, house)
			-- กระถางที่ผูกกับบ้านเรา: ชื่อมีชื่อบ้าน หรือ attribute/ค่าเป็นชื่อ/ไอดีเรา
			if string.find(string.lower(pot.Name), string.lower(house.Name), 1, true) then return true end
			local me = { tostring(localPlayer.UserId), localPlayer.Name, localPlayer.DisplayName, house.Name }
			local function has(inst)
				for _, v in pairs(inst:GetAttributes()) do
					for _, m in ipairs(me) do if tostring(v) == m then return true end end
				end
				if inst:IsA("ValueBase") then
					for _, m in ipairs(me) do if tostring(inst.Value) == m then return true end end
				end
				return false
			end
			if has(pot) then return true end
			for _, d in ipairs(pot:GetDescendants()) do if has(d) then return true end end
			return false
		end
		-- [FIX นับกระถางเกิน -> ไม่ซื้อกระถาง] จากคอนโซลจริง: กระถางที่เรามีจริง (ใส่ RegularPot แล้ว) จะมี attribute ที่ค่าเป็นชื่อกระถาง เช่น "RegularPot"
		-- ส่วนช่องที่ยังไม่มีกระถาง ค่าเป็นสตริงว่างทั้งหมด (แต่ยังมีปุ่ม Interact/Pot และ OwnerUserId เป็นเรา เลยเคยถูกนับเป็นกระถางที่มี -> นับได้ 5 ทั้งที่มีจริง 2)
		local function potTyped(pot)
			local ok, res = pcall(function()
				for _, v in pairs(pot:GetAttributes()) do
					if type(v) == "string" and v ~= "" and string.find(string.lower(v), "pot", 1, true) then return true end
				end
				return false
			end)
			return ok and res == true
		end
		local dumped = 0
		local function dumpPots(fp, house)
			if dumped >= 2 then return end
			dumped += 1
			LrapX_warn("[LrapX] Farm DUMP: บ้าน=" .. house:GetFullName() .. " | โฟลเดอร์กระถาง=" .. (fp and fp:GetFullName() or "ไม่พบ"))
			if not fp then return end
			for i, pot in ipairs(fp:GetChildren()) do
				if i > 12 then break end
				local at = ""
				pcall(function() at = game:GetService("HttpService"):JSONEncode(pot:GetAttributes()) end)
				local pr = pot:FindFirstChildWhichIsA("ProximityPrompt", true)
				local dist = -1
				pcall(function() dist = math.floor((pot:GetPivot().Position - house:GetPivot().Position).Magnitude) end)
				LrapX_warn(("[LrapX] Farm DUMP: #%d %s (%s) ห่างบ้าน=%d attrs=%s prompt=%s"):format(i, pot.Name, pot.ClassName, dist, at, pr and (pr:GetFullName() .. " | " .. tostring(pr.ActionText) .. " | " .. tostring(pr.Enabled)) or "ไม่มี"))
			end
		end
		local loggedGroup = {} -- [house] = true : log รายละเอียดกระถางของบ้านแล้ว
		-- [FIX กระถางโปร่งสีเขียว] ช่องที่ยังไม่ได้ซื้อ/วางกระถางเป็นโมเดลโปร่งใสสีเขียว (โฮโลแกรมตัวอย่าง) ไม่ใช่กระถางที่ใช้ปลูกได้
		-- กระถางจริงสีน้ำตาลทึบ ; ถ้าทุกชิ้นที่มองเห็นโปร่ง/ForceField หรือเป็นสีเขียวสดทั้งหมด (หรือชื่อบอกว่า ghost/preview) = ช่องว่างรอวางกระถาง
		local function isGhostPot(pot)
			if typeof(pot) ~= "Instance" then return false end
			local nm = string.lower(pot.Name)
			if string.find(nm, "ghost", 1, true) or string.find(nm, "preview", 1, true) or string.find(nm, "hologram", 1, true)
				or string.find(nm, "placeholder", 1, true) or string.find(nm, "locked", 1, true) then return true end
			local visible, allSeeThrough, allGreen = 0, true, true
			local list = pot:GetDescendants()
			list[#list + 1] = pot
			for _, d in ipairs(list) do
				if d:IsA("BasePart") and d.Transparency < 0.97 and d.Size.Magnitude > 0.5 then
					visible += 1
					if not (d.Transparency >= 0.1 or d.Material == Enum.Material.ForceField) then allSeeThrough = false end
					-- สีเขียวสด (ตามรูปช่องที่ให้ซื้อกระถาง) ; กระถางจริงสีน้ำตาลทึบ และมีส่วนที่ไม่ใช่เขียวเสมอ
					local c = d.Color
					if not (c.G >= 0.5 and c.R <= 0.45 and c.B <= 0.45 and c.G > c.R + 0.25) then allGreen = false end
				end
			end
			return visible > 0 and (allSeeThrough or allGreen)
		end
		local function looksLocked(pot)
			if isGhostPot(pot) then return true end
			local p = promptOf(pot)
			if not p then return true end
			local txt = string.lower((p.ActionText or "") .. " " .. (p.ObjectText or ""))
			return string.find(txt, "lock", 1, true) ~= nil or string.find(txt, "ล็อก", 1, true) ~= nil
		end
		local function potList(house)
			local fp = findPotsFolder(house)
			local res = {}
			if not fp then dumpPots(nil, house) return res end
			local tableLimit = potsAllowed(farmSkill())
			-- [FIX ใส่ผักแค่กระถางเดียว] เดิมจำกัดจำนวนกระถางตามตารางเวล (เวลต่ำ/อ่านเวลพลาด = ใช้ใบเดียว) ทั้งที่มีหลายใบแล้ว
			-- ตอนนี้ใช้ทุกกระถางของบ้านที่ใช้ได้จริง (ช่องโปร่ง/ล็อก/ใบที่ใส่ดินไม่ติดถูกตัดออกอยู่แล้ว) สูงสุด 6 ใบ
			local limit = 6
			-- เวล Farming 1 มีกระถางเดียว = กระถางที่ 4 ของบ้านนั้น (ลำดับที่ 4 ในโฟลเดอร์ FarmingPots)
			if tableLimit == 1 then
				-- เวล 1: ใช้เฉพาะ "กระถางที่ 4 ของบ้านที่เช่าอยู่" ใบเดียว ห้ามหลุดไปใบอื่น
				-- 1) บ้านมีโฟลเดอร์ FarmingPots ของตัวเอง -> ใบที่ 4 ในโฟลเดอร์นั้น
				-- 2) ใช้โฟลเดอร์รวมของแมพ (มีกระถางของหลายบ้าน) -> เอา 6 ใบที่ใกล้ตัวบ้านที่สุด เรียงลำดับ แล้วเอาใบที่ 4
				local ownFp = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
				local group = {}
				local function isPot(c) return c:IsA("PVInstance") end
				if ownFp then
					for _, c in ipairs(ownFp:GetChildren()) do if isPot(c) then table.insert(group, c) end end
				else
					local hpos = house:GetPivot().Position
					local ord = {}
					local cand = {}
					for i, c in ipairs(fp:GetChildren()) do
						if isPot(c) then ord[c] = i table.insert(cand, c) end
					end
					local function dist(c) return (c:GetPivot().Position - hpos).Magnitude end
					table.sort(cand, function(x, y) return dist(x) < dist(y) end)
					for i = 1, math.min(6, #cand) do table.insert(group, cand[i]) end
					-- เรียงใน 6 ใบนี้ตามเลขท้ายชื่อ (ถ้ามี) แล้วตามลำดับในโฟลเดอร์
					table.sort(group, function(x, y)
						local nx, ny
						for d in string.gmatch(x.Name, "%d+") do nx = tonumber(d) end
						for d in string.gmatch(y.Name, "%d+") do ny = tonumber(d) end
						if nx and ny and nx ~= ny then return nx < ny end
						return (ord[x] or 0) < (ord[y] or 0)
					end)
				end
				-- ดูสถานะปุ่มกดจริงของแต่ละใบในบ้านนี้ (ใบที่ล็อกจะไม่มีปุ่มกด/ปิดอยู่/ข้อความมีคำว่า lock)
				local unlocked = {}
				for i, c in ipairs(group) do
					local pr = promptOf(c)
					local usable = pr ~= nil and pr.Enabled ~= false and not looksLocked(c) and not isGhostPot(c)
					if usable then table.insert(unlocked, c) end
					if not loggedGroup[house] then
						pcall(function() LrapX_warn(("[LrapX] Farm: บ้าน %s ใบที่ %d = %s | ปุ่ม=%s | ใช้ได้=%s"):format(house.Name, i, c.Name, pr and (tostring(pr.ActionText) .. " / " .. tostring(pr.ObjectText) .. " / enabled=" .. tostring(pr.Enabled)) or "ไม่มี", tostring(usable))) end)
					end
				end
				loggedGroup[house] = true
				if #unlocked <= 1 then
				local p4 = group[4]
				-- ใบที่ 4 ใช้ได้ -> ใช้ใบที่ 4 ; ใบที่ 4 ใช้ไม่ได้แต่บ้านนี้มีใบที่ใช้ได้ใบเดียว -> ใช้ใบนั้น (เกมบอกเองว่าใบไหนเป็นของเรา)
				if not (p4 and table.find(unlocked, p4)) and #unlocked == 1 then p4 = unlocked[1] end
				if p4 and promptOf(p4) and not isGhostPot(p4) then
					farmSpecialPot = p4
					if not planted[p4] then
						pcall(function() LrapX_warn("[LrapX] Farm: เวล 1 ใช้กระถาง " .. p4.Name .. " ของบ้าน " .. house.Name .. " = " .. p4:GetFullName() .. " (กลุ่ม " .. #group .. " ใบ, ใช้ได้ " .. #unlocked .. " ใบ)") end)
					end
					table.insert(res, p4)
					return res, { p4 }
				end
				dumpPots(ownFp or fp, house)
				return res, {}
				end
				pcall(function() LrapX_warn("[LrapX] Farm: บ้าน " .. house.Name .. " มีกระถางที่ใช้ได้ " .. #unlocked .. " ใบ -> ใช้ทุกใบ (ไม่จำกัดใบเดียว)") end)
			end
			local all, tied = {}, {}
			-- เรียงกระถางตามเลขท้ายชื่อ (Pot1, Pot2, ...) แล้วค่อยตามลำดับในโฟลเดอร์ เพื่อให้ "ใบแรก" คือใบที่ 1 เสมอ
			local order = {}
			for i, c in ipairs(fp:GetChildren()) do order[c] = i end
			local function potIndex(pot)
				local n = nil
				for d in string.gmatch(pot.Name, "%d+") do n = tonumber(d) end
				return n
			end
			local function potLess(a, b)
				local x, y = potIndex(a), potIndex(b)
				if x and y and x ~= y then return x < y end
				if (x ~= nil) ~= (y ~= nil) then return x ~= nil end
				return (order[a] or 0) < (order[b] or 0)
			end
			for _, pot in ipairs(fp:GetChildren()) do
				if promptOf(pot) then
					table.insert(all, pot)
					if potTied(pot, house) then table.insert(tied, pot) end
				end
			end
			local src = tied
			local ownFpG = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
			if ownFpG and fp == ownFpG then
				-- [FIX ใส่ผักแค่ใบเดียว] โฟลเดอร์กระถางของบ้านเราเอง: ทุกใบในนั้นเป็นของบ้านเรา ไม่ต้องเลือกเฉพาะใบที่มีชื่อ/attribute เจ้าของ
				src = all
			elseif #src > 0 then
				-- โฟลเดอร์รวม: รวมใบที่อยู่ใกล้บ้านเข้ามาด้วย (ใบที่เพิ่งวางอาจยังไม่มี attribute เจ้าของ)
				local inSrc = {}
				for _, pt in ipairs(src) do inSrc[pt] = true end
				local hpN = house:GetPivot().Position
				for _, pt in ipairs(all) do
					if not inSrc[pt] then
						local okd, dd = pcall(function() return (pt:GetPivot().Position - hpN).Magnitude end)
						if okd and dd < 60 then table.insert(src, pt) end
					end
				end
			end
			if #src == 0 then
				-- แยกเจ้าของไม่ได้: กระถางของบ้านเราคือกระถางที่อยู่ใกล้ตัวบ้านที่สุด
				local hpos = house:GetPivot().Position
				local function d(pot)
					local pr = promptOf(pot)
					local part = pr and pr.Parent
					local pos = (part and part:IsA("BasePart") and part.Position) or pot:GetPivot().Position
					return (pos - hpos).Magnitude
				end
				table.sort(all, function(x, y) return d(x) < d(y) end)
				while #all > 6 do table.remove(all) end -- บ้านหนึ่งมีกระถางสูงสุด 6 ใบ: เอาที่ใกล้บ้านที่สุด 6 ใบ
				src = all
			end
			table.sort(src, potLess)
			-- กระถางรวมของแมพ (PrestigeDealerAndHousing.House.FarmingPots): กระถางใบแรกของเราคือ GetChildren()[4]
			local special = nil
			local fpName = ""
			pcall(function() fpName = fp:GetFullName() end)
			if string.find(fpName, "PrestigeDealerAndHousing.House.FarmingPots", 1, true) then
				local kids = fp:GetChildren()
				-- กระถางที่เรามีจริงชื่อ "PotFull" (ตามที่ผู้ใช้จับ remote ได้): ถ้าใบที่ 4 ชื่อนี้ใช้ใบที่ 4, ไม่ใช่ก็หาใบชื่อ PotFull, ไม่เจอค่อยใช้ใบที่ 4
				if kids[4] and kids[4].Name == "PotFull" then special = kids[4]
				else special = fp:FindFirstChild("PotFull") or kids[4] end
				farmSpecialPot = special
				src = {}
				local hposK = house:GetPivot().Position
				for _, pot in ipairs(kids) do
					if promptOf(pot) then
						local okd, dd = pcall(function() return (pot:GetPivot().Position - hposK).Magnitude end)
						local nearSp = false
						if special and special ~= pot then
							local oks, ds = pcall(function() return (pot:GetPivot().Position - special:GetPivot().Position).Magnitude end)
							nearSp = oks and ds < 40
						end
						if pot == special or (okd and dd < 60) or nearSp then table.insert(src, pot) end
					end
				end
				table.sort(src, function(a, b)
					if a == special then return b ~= special end
					if b == special then return false end
					return (order[a] or 0) < (order[b] or 0)
				end)
			end
			-- ในเวิลด์มีกระถางครบ 6 ใบ แต่ในเกมเรามีแค่ตามเวลฟาร์ม: ตัดใบที่ล็อก/ใบที่เพิ่งลองแล้วใช้ไม่ได้ออก
			local usable = {}
			-- ถ้ามีอย่างน้อย 1 ใบที่มี attribute ชื่อกระถาง = รู้แล้วว่าเกมบอกความเป็นเจ้าของกระถางยังไง -> ตัดช่องที่ยังไม่มีกระถางจริงออก
			local typedAny, typedN, untypedN = false, 0, 0
			for _, pot in ipairs(src) do
				if potTyped(pot) then typedAny = true typedN += 1 else untypedN += 1 end
			end
			for _, pot in ipairs(src) do
				-- [FIX เก็บผักไม่ครบ] กระถางที่ปุ่มกดบอกให้ "เก็บ" อยู่ = เป็นกระถางจริงที่มีผักสุกแน่นอน ห้ามถูกตัดทิ้งด้วยตัวกรองล็อก/ผี/พักไว้/ไม่มี attribute
				local ripeNow = false
				pcall(function()
					local pr = promptOf(pot)
					if pr and pr.Enabled ~= false then
						local tx = string.lower((pr.ActionText or "") .. " " .. (pr.ObjectText or ""))
						if string.find(tx, "harvest", 1, true) or string.find(tx, "collect", 1, true) or string.find(tx, "เก็บ", 1, true) then ripeNow = true end
					end
				end)
				local dead = deadUntil[pot] and deadUntil[pot] > os.clock() and not ripeNow
				local okPot = (pot == special and not isGhostPot(pot)) or not looksLocked(pot)
				if okPot and typedAny and not potTyped(pot) then okPot = false end
				if ripeNow then okPot = true end
				if not dead and okPot then table.insert(usable, pot) end
			end
			if typedAny and untypedN > 0 and os.clock() - (S_typedLogAt or 0) > 60 then
				S_typedLogAt = os.clock()
				pcall(function() LrapX_warn(("[LrapX] Farm: กระถางที่มีจริง (มีกระถางวางอยู่) %d ใบ | ช่องที่ยังไม่มีกระถาง %d ช่อง (ไม่นับเป็นกระถางที่มี)"):format(typedN, untypedN)) end)
			end
			-- ใบที่เคยเก็บ/ปลูกสำเร็จแล้ว (ใบที่มีอยู่จริง) ขึ้นก่อนเสมอ
			table.sort(usable, function(a, b)
				local ga, gb = goodPots[a] and 0 or 1, goodPots[b] and 0 or 1
				if ga ~= gb then return ga < gb end
				if special then
					if a == special then return b ~= special end
					if b == special then return false end
					return (order[a] or 0) < (order[b] or 0)
				end
				return potLess(a, b)
			end)
			for _, pot in ipairs(usable) do
				if #res >= limit then break end
				table.insert(res, pot)
			end
			if #res == 0 or #all ~= #tied then dumpPots(fp, house) end
			for i, pot in ipairs(res) do
				if i <= 6 and not planted[pot] then
					pcall(function() LrapX_warn("[LrapX] Farm: ใช้กระถาง index=" .. tostring(order[pot]) .. " (limit=" .. tostring(limit) .. ") " .. pot:GetFullName()) end)
				end
			end
			return res, usable
		end
		local READY_WORDS = { "harvest", "collect", "pick", "ripe", "เก็บ", "take", "gather", "reap" }
		local GROW_WORDS = { "grow", "water", "wait", "not ready", "โต", "รอ" }
		local function hasWord(txt, words)
			for _, w in ipairs(words) do
				if string.find(txt, w, 1, true) then return true end
			end
			return false
		end
		local function serverNow()
			local t = nil
			pcall(function() t = workspace:GetServerTimeNow() end)
			return t or os.time()
		end
		-- แปลงข้อความเวลา เช่น "09:41", "1:02:03", "5m 30s", "45 sec" เป็นวินาที ; คืน nil ถ้าไม่ใช่ข้อความเวลา
		local function parseTimeText(raw)
			local t = string.lower(tostring(raw or ""))
			local h, m, sc = string.match(t, "(%d+):(%d+):(%d+)")
			if h then return tonumber(h) * 3600 + tonumber(m) * 60 + tonumber(sc) end
			m, sc = string.match(t, "(%d+):(%d+)")
			if m then return tonumber(m) * 60 + tonumber(sc) end
			local total, found = 0, false
			for n in string.gmatch(t, "(%d+)%s*h%f[%A]") do total += tonumber(n) * 3600 found = true end
			for n in string.gmatch(t, "(%d+)%s*min") do total += tonumber(n) * 60 found = true end
			for n in string.gmatch(t, "(%d+)%s*m%f[%A]") do total += tonumber(n) * 60 found = true end
			for n in string.gmatch(t, "(%d+)%s*sec") do total += tonumber(n) found = true end
			for n in string.gmatch(t, "(%d+)%s*s%f[%A]") do total += tonumber(n) found = true end
			if found then return total end
			return nil
		end
		local diagDone = {}
		-- อ่านสถานะกระถางจากตัวเกม: มีพืช/ดินอยู่แล้วไหม เหลือเวลาเท่าไหร่ พร้อมเก็บหรือยัง
		local function readPotInfo(pot)
			local info = { remaining = nil, ready = false, hasPlant = false }
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			local labels = {}
			-- [FIX10] เวลาเหลือของผักมากสุดได้ไม่เกินเวลาโต (seed.grow) ; เลขที่เกินนั้น (เช่น 11 ชม.) เป็นเวลาอื่น เช่นเวลาเช่าบ้าน -> ไม่เอามาเป็นเวลาผัก
			local function setRemaining(v)
				if type(v) == "number" and v <= seed.grow + 60 then info.remaining = v end
			end
			local function nowS(v) if v > 1e12 then v = v / 1000 end return v end
			local function checkValue(name, v)
				local lk = string.lower(tostring(name))
				local function has(...) for _, w in ipairs({ ... }) do if string.find(lk, w, 1, true) then return true end end return false end
				if type(v) == "number" then
					if has("remain", "left", "countdown") then
						setRemaining(v)
					elseif v > 1e9 and has("ready", "end", "harvest", "finish", "done", "complete", "grown") then
						setRemaining(nowS(v) - serverNow())
					elseif v > 1e9 and has("plant", "start", "begin") then
						setRemaining(nowS(v) + seed.grow - serverNow())
					end
				elseif type(v) == "boolean" then
					if v and has("ready", "harvest", "grown") then info.ready = true end
				elseif type(v) == "string" then
					local lv = string.lower(v)
					if has("state", "status", "stage") and hasWord(lv, READY_WORDS) then info.ready = true end
				end
			end
			local function scan(inst)
				for k, v in pairs(inst:GetAttributes()) do checkValue(k, v) end
				if inst:IsA("ValueBase") then pcall(function() checkValue(inst.Name, inst.Value) end) end
				if inst:IsA("TextLabel") and inst.Text and inst.Text ~= "" and inst.Visible ~= false then
					local hidden = false
					local anc = inst.Parent
					while anc and anc ~= pot.Parent do
						if (anc:IsA("BillboardGui") or anc:IsA("SurfaceGui") or anc:IsA("ScreenGui")) and anc.Enabled == false then hidden = true break end
						if anc:IsA("GuiObject") and anc.Visible == false then hidden = true break end
						anc = anc.Parent
					end
					if not hidden then
						table.insert(labels, inst.Text)
						local lt = string.lower(inst.Text)
						local secs = parseTimeText(inst.Text)
						local readyWord = (hasWord(lt, READY_WORDS) or string.find(lt, "พร้อม", 1, true) or string.find(lt, "ready", 1, true))
							and not string.find(lt, "not ready", 1, true) and not string.find(lt, "ยังไม่พร้อม", 1, true)
						if secs and secs > 0 then
							setRemaining(secs) -- ยังมีเวลาเหลือ (รวมข้อความแบบ "Ready in 05:00")
						elseif readyWord then
							info.ready = true
						elseif secs == 0 then
							info.zero = true -- เวลาเหลือ 0 = ผักโตครบแล้ว
						end
					end
				end
				local ln = string.lower(inst.Name)
				if inst ~= pot and (string.find(ln, "sunflower", 1, true) or string.find(ln, "crop", 1, true) or string.find(ln, "sprout", 1, true) or string.find(ln, "plant", 1, true)) then
					local bad = string.find(ln, "prompt", 1, true) or string.find(ln, "spot", 1, true) or string.find(ln, "slot", 1, true)
						or string.find(ln, "point", 1, true) or string.find(ln, "seed", 1, true) or string.find(ln, "soil", 1, true)
					local visible = false
					if not bad then
						if inst:IsA("BasePart") then
							visible = inst.Transparency < 0.95 and inst.Size.Magnitude > 0.2
						elseif inst:IsA("Model") then
							for _, bp in ipairs(inst:GetDescendants()) do
								if bp:IsA("BasePart") and bp.Transparency < 0.95 and bp.Size.Magnitude > 0.2 then visible = true break end
							end
						end
					end
					if visible then info.hasPlant = true end
				end
			end
			scan(pot)
			for _, d in ipairs(pot:GetDescendants()) do scan(d) end
			if not diagDone[pot] then
				diagDone[pot] = true
				local at = ""
				pcall(function() at = game:GetService("HttpService"):JSONEncode(pot:GetAttributes()) end)
				LrapX_warn(("[LrapX] Farm POT: %s attrs=%s labels=[%s] remaining=%s ready=%s hasPlant=%s"):format(
					pot:GetFullName(), at, table.concat(labels, " | "), tostring(info.remaining), tostring(info.ready), tostring(info.hasPlant)))
			end
			return info
		end
		local unknownTry = {} -- [ตำแหน่งกระถาง] = true : เคยลองเก็บกระถางที่อ่านเวลาไม่ได้แล้ว
		local function potState(pot)
			local p = promptOf(pot)
			if not p then return "none" end
			local txt = string.lower((p.ActionText or "") .. " " .. (p.ObjectText or ""))
			-- 1) ในกระถางมีผักที่เก็บได้อยู่แล้ว (รวมของที่ปลูกไว้ก่อนหน้า/ก่อนย้ายเซิร์ฟ) -> เก็บก่อนเสมอ
			if p.Enabled ~= false and hasWord(txt, READY_WORDS) then return "ready" end
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			-- 1.4) กระถางที่เราปลูกเองและจับเวลาไว้แล้ว: ใช้เวลานับถอยหลังเป็นหลักเสมอ (ครบ 10 นาที = พร้อมเก็บ)
			if planted[pot] then
				if os.clock() - planted[pot] >= seed.grow then
					-- [FIX9] ตัวจับเวลาของสคริปต์บอกว่าครบ แต่กระถางในเกมยังนับถอยหลังอยู่ (ป้ายไม่ได้ขอให้เก็บ) -> เชื่อเวลาของเกม ตั้งเวลาใหม่ ไม่ไปเก็บ/ปลูกทับก่อนเวลา
					local okI, inf = pcall(readPotInfo, pot)
					if okI and type(inf) == "table" and not inf.ready and not inf.zero and inf.remaining
						and inf.remaining > 2 and inf.remaining <= seed.grow * 2 then
						planted[pot] = os.clock() + inf.remaining - seed.grow
						LrapX_warn(("[LrapX] Farm: กระถาง %s เกมบอกยังเหลือเวลา %d วินาที (ตัวจับเวลาเดิมบอกครบแล้ว) -> ตั้งเวลาใหม่ตามเกม"):format(tostring(pot.Name), math.floor(inf.remaining)))
						return "growing"
					end
					return "ready"
				end
				-- [FIX เก็บไม่ครบ] เกมบอกพร้อมเก็บแล้ว แต่ตัวจับเวลาของสคริปต์ยังไม่ครบ (เช่นผักโตเร็วกว่าที่นับ) -> เชื่อเกม ไม่ข้ามกระถางนี้
				if os.clock() - planted[pot] >= 30 then
					local okR, infR = pcall(readPotInfo, pot)
					if okR and type(infR) == "table" and infR.ready and infR.remaining == nil then return "ready" end
				end
				return "growing"
			end
			-- 1.5) ป้ายกดของกระถางบอกให้ใส่ดิน/เมล็ด = กระถางว่างแน่นอน (ใช้กับกระถางที่ยังไม่มีเวลาจับไว้เท่านั้น)
			if p.Enabled ~= false and hasWord(txt, { "soil", "dirt", "seed", "plant", "add ", "ใส่", "ปลูก", "ดิน", "เมล็ด" })
				and not hasWord(txt, { "water", "รด", "harvest", "collect", "เก็บ" }) then
				return "empty"
			end
			-- 2) ยังไม่รู้ว่าปลูกไว้เมื่อไหร่ (เช่นเพิ่งรันสคริปต์ / ปลูกไว้ก่อนหน้า): อ่านเวลาที่เหลือจากตัวเกม
			if not planted[pot] and not (blocked[pot] and os.clock() < blocked[pot]) then
				local info = readPotInfo(pot)
				if info.ready then return "ready" end
				if info.remaining then
					planted[pot] = os.clock() + info.remaining - seed.grow -- ครบเวลา = os.clock() ถึง now + remaining
					LrapX_warn(("[LrapX] Farm: กระถาง %s มีพืชอยู่แล้ว เหลือเวลา %d วินาที"):format(tostring(pot.Name), math.floor(info.remaining)))
				elseif info.zero then
					LrapX_warn("[LrapX] Farm: กระถาง " .. tostring(pot.Name) .. " เวลาเหลือ 0 = พร้อมเก็บ")
					return "ready"
				elseif info.hasPlant then
					local uk = potKey(pot) or tostring(pot)
					if not unknownTry[uk] then
						-- มีพืชแต่อ่านเวลาไม่ได้: ลองไปเก็บก่อน (ไม่เริ่มนับ 10 นาทีใหม่ทันที)
						unknownTry[uk] = true
						LrapX_warn("[LrapX] Farm: กระถาง " .. tostring(pot.Name) .. " มีพืชแต่อ่านเวลาไม่ได้ ลองเก็บก่อน")
						return "ready"
					end
					planted[pot] = os.clock()
					LrapX_warn("[LrapX] Farm: กระถาง " .. tostring(pot.Name) .. " เก็บไม่ได้และอ่านเวลาไม่ได้ นับเวลาใหม่")
				end
			end
			local t0 = planted[pot]
			if t0 then
				if os.clock() - t0 >= seed.grow then return "ready" end
				return "growing"
			end
			if blocked[pot] and os.clock() < blocked[pot] then return "growing" end
			if hasWord(txt, GROW_WORDS) then return "growing" end
			return "empty"
		end
		-- [FIX11] บ้านนี้มีผักของคนอื่นปลูกอยู่ไหม (ใช้ตอนเพิ่งเช่า: บ้านที่เพิ่งเช่าได้จริงกระถางต้องว่าง/ขอดิน-เมล็ด)
		-- นับกระถางที่ "มีพืช" และเราไม่ได้จับเวลาไว้เอง ; ไม่แก้ค่าอะไรทั้งนั้น (ไม่เรียก potState เพราะมันตั้งเวลาให้กระถางด้วย)
		houseHasForeignPlants = function(house)
			local okP, plist = pcall(potList, house)
			if not okP or type(plist) ~= "table" or #plist == 0 then return false, 0 end
			local n = 0
			for _, pot in ipairs(plist) do
				if not planted[pot] then
					local pr = promptOf(pot)
					local tx = pr and string.lower((pr.ActionText or "") .. " " .. (pr.ObjectText or "")) or ""
					local asksInput = hasWord(tx, { "soil", "dirt", "seed", "plant", "add ", "ใส่", "ปลูก", "ดิน", "เมล็ด" })
						and not hasWord(tx, { "water", "รด", "harvest", "collect", "เก็บ" })
					if not asksInput then
						local has = hasWord(tx, READY_WORDS) or hasWord(tx, GROW_WORDS)
						if not has then
							local okI, inf = pcall(readPotInfo, pot)
							has = okI and type(inf) == "table" and (inf.hasPlant or inf.ready or inf.zero or inf.remaining ~= nil) or false
						end
						if has then n += 1 end
					end
				end
			end
			return n > 0, n
		end
		

		-- [FIX ช้าหลังใส่ดิน] จำกระถางที่เพิ่งใช้ไป: ถ้ายังอยู่ที่กระถางเดิม ไม่ต้องเรียก ensureRide/SmartMoveTo/รอ settle ซ้ำตอนใส่เมล็ด (ตั้ง LrapX_FastPlant = false เพื่อกลับไปแบบเดิม)
		LrapX_FastPlant = LrapX_FastPlant ~= false
		-- ปรับความเร็วตอนขึ้นไปใส่ดิน/เมล็ด (เฉพาะเมื่อ LrapX_FastPlant เปิดอยู่): รอก่อนกดกี่วินาที / ใช้เวลายกขึ้นกี่วินาที
		LrapX_PlantSettle = LrapX_PlantSettle or 0.15
		LrapX_PlantLift = LrapX_PlantLift or 0.25
		local lastPotUsed, lastPotUsedAt = nil, 0
		local function usePrompt(pot, settle, lifted, kind, toolKey)
			local p = promptOf(pot)
			if not p and not kind then return false end -- ไม่มีปุ่มและไม่ได้สั่งผ่าน remote = ทำอะไรไม่ได้
			local part = p and p.Parent
			local pos = part and part:IsA("BasePart") and part.Position or pot:GetPivot().Position
			-- ไม่ลงจากรถ: ใช้รถไปบ้าน/กระถางต่อได้เลย
			-- เดินไปพิกัดกระถาง (Y 251.81 เหมือนตอนเดินไปซื้อเหยื่อ)
			local alreadyThere = false
			if LrapX_FastPlant and lastPotUsed == pot and os.clock() - lastPotUsedAt < 20 then
				pcall(function()
					local _, _, rootNow = charParts()
					local v = tbl4.UseVehicle and tbl13:GetOwnedVehicle() or nil
					local here = (v and v.PrimaryPart and v.PrimaryPart.Position) or (rootNow and rootNow.Position)
					if here and Vector3.new(here.X - pos.X, 0, here.Z - pos.Z).Magnitude <= 8 then alreadyThere = true end
				end)
			end
			if alreadyThere then
				task.wait(0.1)
			else
				ensureRide()
				pcall(function() tbl13:SmartMoveTo(Vector3.new(pos.X, 251.81, pos.Z)) end)
				-- ถึงพิกัดแล้วรอก่อนกด (เดิมตอนปลูกรอ 1 วินาที) -> โหมดเร็ว: ขึ้นไปใส่เลย รอแค่นิดเดียว
				task.wait(LrapX_FastPlant and math.min(settle or 0.25, LrapX_PlantSettle) or (settle or 0.25))
				-- [FIX กระถางแรกไม่เก็บ] SmartMoveTo อาจคืนค่าก่อนถึงกระถางจริง (โดยเฉพาะกระถางแรกที่เดินมาไกลจากบ้านเช่า/ร้าน) -> กดตอนยังไกลเกินระยะปุ่มแล้วไม่ติด
				-- เช็กระยะจริง ถ้ายังไกลเกิน 8 สตั๊ดให้เดินซ้ำ (สูงสุด 3 รอบ) แล้วรอให้นิ่งก่อนกด
				for _ = 1, 3 do
					local far = false
					pcall(function()
						local _, _, rootNow = charParts()
						local v = tbl4.UseVehicle and tbl13:GetOwnedVehicle() or nil
						local here = (v and v.PrimaryPart and v.PrimaryPart.Position) or (rootNow and rootNow.Position)
						if here and Vector3.new(here.X - pos.X, 0, here.Z - pos.Z).Magnitude > 8 then far = true end
					end)
					if not far then break end
					ensureRide()
					pcall(function() tbl13:SmartMoveTo(Vector3.new(pos.X, 251.81, pos.Z)) end)
					task.wait(0.3)
				end
				if not kind then task.wait(0.35) end -- เก็บผัก: รอให้ตัวละครนิ่งและปุ่มโหลดก่อนกด
			end
			lastPotUsed, lastPotUsedAt = pot, os.clock()
			if p then pcall(function() p.HoldDuration = 0 p.RequiresLineOfSight = false end) end
			stayInCar()
			local function fire()
				if kind then
					-- ใส่ดิน/เมล็ดด้วย remote add_to_pot (ผ่าน Net.send ของเกม เพื่อไม่ให้ลำดับแพ็กเก็ตเพี้ยน)
					local tool = toolKey and findTool(toolKey) or nil
					local okSend = pcall(function() LrapX_ActSend("add_to_pot", kind, pot, tool or Instance.new("Tool")) end)
					if okSend then return end
					LrapX_warn("[LrapX] Farm: Net.send add_to_pot ไม่สำเร็จ ใช้ปุ่มกดแทน")
				end
				if not p then return end
				pcall(function()
					if typeof(fireproximityprompt) == "function" then fireproximityprompt(p)
					else p:InputHoldBegin() task.wait(0.2) p:InputHoldEnd() end
				end)
			end
			if lifted then
				-- ใส่ดิน/เมล็ด: กดผ่าน QuickAction ให้ตัวละครอยู่ความสูงเดียวกับตอนซื้อเหยื่อ (ซื้อเหยื่อก็กดผ่าน QuickAction หลังเดินไป Y 251.81)
				tbl13:QuickAction(fire, LrapX_FastPlant and LrapX_PlantLift or 0.4)
			else
				fire()
			end
			-- ใส่ดิน/เมล็ดเสร็จแล้วไม่ต้องรอนาน (ตัวเช็กผลรอเองอยู่แล้ว) จะได้ไปฟาร์มตกปลาต่อทันที
			task.wait((LrapX_FastPlant and kind) and 0.2 or 0.45)
			stayInCar()
			return true
		end

		-- ===== ซื้อเมล็ด/ดิน (ร้านเดียวกับเบ็ด) =====
		local function buySupplies(needSeed, needSoil, seedName, soilName)
			local seed, soil = FARM_SEEDS[seedName], FARM_SOILS[soilName]
			local cost = needSeed * seed.price + needSoil * soil.price
			if cost <= 0 then return true end
			if tbl13:GetMoney() < cost then
				pcall(function() tbl13:WithdrawFromBank(cost) end)
				task.wait(0.35)
			end
			if (tbl13:GetMoney() or 0) + (tbl13:GetBankMoney() or 0) < cost then
				LrapX_warn("[LrapX] Farm: เงินไม่พอซื้อเมล็ด/ดิน ต้องใช้ $" .. cost .. " มีเงินสด $" .. tostring(tbl13:GetMoney() or 0) .. " + ธนาคาร $" .. tostring(tbl13:GetBankMoney() or 0) .. " -> ไปทำงานหาเงินก่อน")
				pcall(function() RunShelfStockingJob(cost, "ซื้อเมล็ดพืช/ดิน") end)
				return false
			end
			if (tbl13:GetMoney() or 0) < cost then return false end
			-- ไม่ลงจากรถ: ใช้รถไปร้านเลย
			ensureRide()
			tbl13:SmartMoveTo(Vector3.new(-135.802, 251.81, 153.361))
			task.wait(0.2)
			local shop = workspace:FindFirstChild("ShopZone_Hardware")
			if not shop then return false end
			tbl13:QuickAction(function()
				for _ = 1, needSoil do
					pcall(function() LrapX_ActGet("purchase_consumable", shop, soilName) end)
					task.wait(0.1)
				end
				for _ = 1, needSeed do
					pcall(function() LrapX_ActGet("purchase_consumable", shop, seedName) end)
					task.wait(0.1)
				end
			end, 0.4)
			task.wait(0.2)
			pcall(function() tbl13:L10LiftAfterShop() end)
			return true
		end

		-- ===== Auto Upgrade: เวลถึงเกณฑ์แต่กระถางยังไม่ครบ -> ซื้อ RegularPot ที่ร้านขายเหยื่อ แล้วเอามาวางที่ช่องกระถางที่ยังล็อก =====
		local POT_ITEM = "RegularPot"
		local upgradeRetryAt = 0
		local upgradeProbed = false -- เคยไปเช็กช่องกระถางโปร่งใสที่บ้านแล้วหรือยัง (ผักกำลังโตอยู่ก็ต้องไปเช็กรอบแรกด้วย)
		local upgradeCheckAt = 0 -- เวลาถัดไปที่จะไปเช็ก "จำนวนกระถางเทียบเวล" ที่บ้านอีกครั้ง (ตอนผักยังโตอยู่)
		local function lockedSlots(house, usedPots, quiet)
			local res = {}
			local fp = findPotsFolder(house)
			if not fp then return res end
			local used = {}
			for _, u in ipairs(usedPots or {}) do used[u] = true end
			local own = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
			local hpos = house:GetPivot().Position
			local seenKinds = 0
			local typedAnyL = false
			for _, c in ipairs(fp:GetChildren()) do
				if c:IsA("PVInstance") and potTyped(c) then typedAnyL = true break end
			end
			for _, c in ipairs(fp:GetChildren()) do
				if c:IsA("PVInstance") and not used[c] then
					-- [FIX ไม่เห็นช่องที่ล็อก] ช่องที่ล็อกอาจไม่มีปุ่มกดเลย (เดิมต้องมีปุ่มถึงจะนับ เลยหาไม่เจอแล้วไม่ไปซื้อกระถาง)
					local pr = promptOf(c)
					-- ช่องที่ยังไม่มีกระถางจริง (ไม่มี attribute ชื่อกระถาง) ถือเป็นช่องที่วางกระถางได้
					local untyped = typedAnyL and not potTyped(c)
					local locked = (pr == nil) or looksLocked(c) or untyped or (deadUntil[c] ~= nil and deadUntil[c] > os.clock())
					local d = (c:GetPivot().Position - hpos).Magnitude
					-- [FIX ไม่เจอช่องเขียว] ช่องกระถางของบ้านอยู่ห่างจุดกลางบ้าน 75-90 เกินเกณฑ์ 60 เลยถูกตัดทิ้งหมด -> ใช้ OwnerUserId (เป็นของเรา) ตัดสินแทนระยะ
					local ownerAttr = c:GetAttribute("OwnerUserId")
					local mineByOwner = ownerAttr ~= nil and tonumber(ownerAttr) == localPlayer.UserId
					if not quiet and seenKinds < 8 then
						seenKinds += 1
						pcall(function() LrapX_warn(("[LrapX] AutoUpgrade: ช่อง %s ห่างบ้าน=%d ปุ่ม=%s ล็อก=%s โปร่งเขียว=%s"):format(c.Name, math.floor(d), pr and (tostring(pr.ActionText) .. " / " .. tostring(pr.ObjectText) .. " / enabled=" .. tostring(pr.Enabled)) or "ไม่มี", tostring(locked), tostring(isGhostPot(c)))) end)
					end
					-- โฟลเดอร์รวมของแมพ: เอาเฉพาะช่องที่อยู่ใกล้บ้านเรา (ไม่ใช่ของบ้านอื่น)
					if locked and (own or d < 60 or mineByOwner) then table.insert(res, { pot = c, d = d }) end
				end
			end
			table.sort(res, function(a, b)
				local na, nb = tonumber(a.pot:GetAttribute("PotIndex")), tonumber(b.pot:GetAttribute("PotIndex")) -- ช่องที่ PotIndex ต่ำสุดก่อน (ช่องถัดไปที่เกมให้วาง)
				if not na then for n in string.gmatch(a.pot.Name, "%d+") do na = tonumber(n) end end
				if not nb then for n in string.gmatch(b.pot.Name, "%d+") do nb = tonumber(n) end end
				if na and nb and na ~= nb then return na < nb end
				return a.d < b.d
			end)
			local out = {}
			for _, r in ipairs(res) do table.insert(out, r.pot) end
			return out
		end
		-- จำนวนกระถางจริงของบ้านเรา (ไม่รวมช่องโปร่ง/ช่องล็อก และไม่สนว่ากระถางนั้นเพิ่งปลูกไม่ติดจนถูกพักไว้)
		local function ownedPotCount(house)
			local fp = findPotsFolder(house)
			if not fp then return 0 end
			local own = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
			local hpos = house:GetPivot().Position
			local n = 0
			for _, c in ipairs(fp:GetChildren()) do
				if c:IsA("PVInstance") and promptOf(c) and not looksLocked(c) then
					local d = (c:GetPivot().Position - hpos).Magnitude
					if own or d < 60 then n += 1 end
				end
			end
			return n
		end
		-- [หลักฐานจากตัวเกม] ช่องกระถางโปร่งสีเขียว (โฮโลแกรมที่เกมวางไว้ให้เอากระถางมาวาง) ที่บ้านเรา กี่ช่อง
		-- ใช้เป็นตัวบอกว่าต้องซื้อกระถาง โดยไม่ต้องพึ่งการอ่านเวล Farming (ถ้าอ่านเวลพลาดก็ยังรู้) ; ไม่ log เพื่อไม่ให้รก
		local function ghostSlotCount(house, pots)
			local n = 0
			pcall(function()
				if not house or not house.Parent then return end
				for _, sl in ipairs(lockedSlots(house, pots, true)) do
					if isGhostPot(sl) then n += 1 end
				end
			end)
			return n
		end
		-- [FIX ซื้อกระถางไม่ติดเพราะชื่อไอเท็มผิด] ชื่อ "RegularPot" เป็นแค่ค่าเดา ถ้าซื้อไม่ติด สคริปจะหาชื่อไอเท็มกระถางจริงจากตัวเกม
		-- (ชื่อในโฟลเดอร์ ReplicatedStorage / ร้าน ShopZone_Hardware ที่มีคำว่า pot) แล้วลองซื้อทีละชื่อ ชื่อไหนทำให้กระถางในกระเป๋าเพิ่มจะจำไว้ใช้ต่อ
		LrapX_PotItemResolved = LrapX_PotItemResolved or false
		local function potItemCandidates()
			local list, seen = {}, {}
			local function add(nm)
				nm = tostring(nm or "")
				if nm == "" or #nm > 40 then return end
				local k = norm(nm)
				if seen[k] then return end
				seen[k] = true
				list[#list + 1] = nm
			end
			local badWords = { "potion", "potato", "spot", "point", "export", "import", "depot", "robot", "footprint", "snapshot", "potential", "teapot", "hotpot", "jackpot", "pottery" }
			local function consider(nm)
				local lk = string.lower(tostring(nm))
				if not string.find(lk, "pot", 1, true) then return end
				for _, b in ipairs(badWords) do
					if string.find(lk, b, 1, true) then return end
				end
				add(nm)
			end
			add(POT_ITEM)
			add("Pot")
			add("FarmingPot")
			pcall(function()
				for _, d in ipairs(game:GetService("ReplicatedStorage"):GetDescendants()) do
					if #list >= 14 then break end
					consider(d.Name)
				end
			end)
			pcall(function()
				local shop = workspace:FindFirstChild("ShopZone_Hardware")
				if shop then
					for _, d in ipairs(shop:GetDescendants()) do
						if #list >= 14 then break end
						consider(d.Name)
					end
				end
			end)
			return list
		end
		local function buyPots(n)
			if n <= 0 then return true end
			-- ราคากระถางต่อใบ (ประมาณ ไม่ทราบราคาจริง ; ของอื่นในเกมราคา 100-2,300) ปรับได้ที่ LrapX_PotPrice
			local needCash = (tonumber(LrapX_PotPrice) or 1000) * n
			if (tbl13:GetMoney() or 0) < needCash then
				pcall(function() tbl13:WithdrawFromBank(needCash) end)
				task.wait(0.35)
			end
			local key = norm(POT_ITEM)
			local function goShop()
				ensureRide()
				tbl13:SmartMoveTo(Vector3.new(-135.802, 251.81, 153.361))
				task.wait(0.2)
				return workspace:FindFirstChild("ShopZone_Hardware")
			end
			local function attempt(count)
				local shop = goShop()
				if not shop then
					LrapX_warn("[LrapX] AutoUpgrade: ไม่เจอร้าน ShopZone_Hardware ซื้อกระถางไม่ได้")
					return false
				end
				tbl13:QuickAction(function()
					for _ = 1, count do
						pcall(function() LrapX_ActGet("purchase_consumable", shop, POT_ITEM) end)
						task.wait(0.15)
					end
				end, 0.4)
				task.wait(0.6)
				pcall(function() tbl13:L10LiftAfterShop() end)
				return true
			end
			local before = countItem(key)
			if not attempt(n) then return false end
			local after = countItem(key)
			if before ~= nil and after ~= nil and after <= before then
				-- ซื้อไม่ติด: ส่วนใหญ่เพราะเงินสดไม่พอ (ราคากระถางอาจแพงกว่าที่ประมาณไว้) -> ถอนเงินจากธนาคารเพิ่มแล้วลองอีกรอบ
				LrapX_warn(("[LrapX] AutoUpgrade: ซื้อกระถางครั้งแรกไม่ติด (เงินสด $%s ธนาคาร $%s) -> ถอนเพิ่มแล้วลองใหม่"):format(tostring(tbl13:GetMoney() or 0), tostring(tbl13:GetBankMoney() or 0)))
				pcall(function() tbl13:WithdrawFromBank((tbl13:GetMoney() or 0) + (tbl13:GetBankMoney() or 0)) end)
				task.wait(0.4)
				if not attempt(n) then return false end
				after = countItem(key)
			end
			-- ซื้อด้วยชื่อ RegularPot ไม่ติด: ลองชื่อไอเท็มอื่นที่หาเจอในเกม (ทำครั้งเดียว ชื่อไหนติดจะจำไว้)
			if before ~= nil and after ~= nil and after <= before and not LrapX_PotItemResolved then
				local cands = potItemCandidates()
				LrapX_warn("[LrapX] AutoUpgrade: ซื้อ " .. POT_ITEM .. " ไม่ติด -> ลองชื่อไอเท็มอื่น: " .. table.concat(cands, ", "))
				for _, nm in ipairs(cands) do
					if nm ~= POT_ITEM then
						local k = norm(nm)
						local b = countItem(k)
						local shop = goShop()
						if not shop then return false end
						tbl13:QuickAction(function()
							pcall(function() LrapX_ActGet("purchase_consumable", shop, nm) end)
						end, 0.4)
						task.wait(0.6)
						local a = countItem(k)
						if b ~= nil and a ~= nil and a > b then
							POT_ITEM = nm
							LrapX_PotItemResolved = true
							LrapX_warn("[LrapX] AutoUpgrade: เจอชื่อไอเท็มกระถางที่ซื้อได้จริง = " .. nm .. " (จำไว้ใช้ต่อ)")
							before = (before or 0)
							after = a - b + before -- นับกระถางที่เพิ่งซื้อ 1 ใบ
							if n > 1 then
								local shop2 = goShop()
								if shop2 then
									tbl13:QuickAction(function()
										for _ = 1, n - 1 do
											pcall(function() LrapX_ActGet("purchase_consumable", shop2, nm) end)
											task.wait(0.15)
										end
									end, 0.4)
									task.wait(0.6)
								end
							end
							after = countItem(norm(nm)) or after
							break
						end
					end
				end
				if not LrapX_PotItemResolved then
					-- ยังซื้อไม่ได้เลย: ปริ้นของในกระเป๋าที่มีคำว่า pot ไว้ให้ดูชื่อจริง
					pcall(function()
						local names = {}
						ItemUtils.iterate_through_items(Data, function(item)
							if item and item.name and string.find(string.lower(tostring(item.name)), "pot", 1, true) then names[#names + 1] = tostring(item.name) .. "@" .. tostring(item.location) end
						end)
						LrapX_warn("[LrapX] AutoUpgrade: ซื้อกระถางไม่ติดทุกชื่อ | ของในตัวที่มีคำว่า pot: " .. (#names > 0 and table.concat(names, ", ") or "ไม่มี") .. " | เงินสด $" .. tostring(tbl13:GetMoney() or 0) .. " ธนาคาร $" .. tostring(tbl13:GetBankMoney() or 0))
					end)
				end
			end
			LrapX_warn(("[LrapX] AutoUpgrade: ซื้อ %s ต้องการ %d ใบ ในกระเป๋า %s -> %s"):format(POT_ITEM, n, tostring(before), tostring(after)))
			-- ลองซื้อจริงแล้ว (ทุกชื่อ) ยังไม่ได้ และเงินรวมน้อยกว่าราคาประมาณ = น่าจะเงินไม่พอ: ไปทำงานจัดของหาเงินก่อน แล้วรอบหน้าค่อยซื้อ
			if before ~= nil and after ~= nil and after <= before and (tbl13:GetMoney() or 0) + (tbl13:GetBankMoney() or 0) < needCash then
				LrapX_warn(("[LrapX] AutoUpgrade: ซื้อไม่ติดและเงินน่าจะไม่พอ (ต้องใช้ ~$%d มีเงินสด $%s + ธนาคาร $%s) -> ไปทำงานหาเงินก่อน"):format(needCash, tostring(tbl13:GetMoney() or 0), tostring(tbl13:GetBankMoney() or 0)))
				pcall(function() RunShelfStockingJob(needCash, "ซื้อกระถาง") end)
				return false
			end
			-- อ่านกระเป๋าไม่ได้ = ตรวจผลไม่ได้ ลองวางต่อเลย (ถ้าไม่มีกระถางจริงตอนวางจะล้มเหลวเอง)
			if before == nil or after == nil then return true end
			return after > before or after >= n
		end
		-- คืนค่า true ถ้าวางกระถางเพิ่มได้อย่างน้อย 1 ใบ
		local function tryAutoUpgrade(house, pots, lv)
			if tbl4.FarmAutoUpgrade ~= true or not farmOn() then return false end
			if os.clock() < upgradeRetryAt then return false end
			upgradeProbed = true
			local allowed = potsAllowed(lv)
			-- เช็กที่บ้านเราว่ามีกระถางจริงกี่ใบ เทียบกับที่เวลนี้ควรมี (ช่องโปร่งสีเขียวที่เกมทำไว้ไม่นับเป็นกระถางที่มี)
			-- [FIX ไม่ไปซื้อกระถาง] เดิมใช้ max(#pots, ownedPotCount) ซึ่งนับช่องที่ยังล็อก (แต่หน้าตา/ปุ่มเหมือนกระถางจริง) เป็นกระถางที่มีแล้ว -> missing=0 -> ไม่ซื้อ
			-- ตอนนี้ใช้เฉพาะใบที่ใช้ได้จริง (ใบที่ใส่ดินไม่ติดจะถูกตัดออกจาก potList ด้วย deadUntil)
			local owned = #pots
			local missing = allowed - owned
			if os.clock() - (S_upgLogAt or 0) > 60 then
				S_upgLogAt = os.clock()
				LrapX_warn(("[LrapX] AutoUpgrade: เวล Farming %d -> เวลนี้ควรมี %d ใบ | ในบ้านมีจริง %d ใบ | ขาด %d ใบ"):format(lv, allowed, owned, math.max(0, missing)))
			end
			local slots = lockedSlots(house, pots)
			-- [FIX ผักอยู่ในกระถางแล้วแต่ไม่ไปซื้อกระถางเพิ่ม] ช่องโปร่งใสที่เกมทำไว้ให้ซื้อกระถางมาวาง = หลักฐานจริงว่ามีช่องว่าง ไม่ต้องพึ่งตารางเวลล้วน ๆ
			local ghostSlots, otherSlots = {}, {}
			for _, sl in ipairs(slots) do
				if isGhostPot(sl) or promptOf(sl) == nil then table.insert(ghostSlots, sl) else table.insert(otherSlots, sl) end
			end
			slots = {}
			for _, sl in ipairs(ghostSlots) do table.insert(slots, sl) end
			for _, sl in ipairs(otherSlots) do table.insert(slots, sl) end
			if missing <= 0 then
				if #ghostSlots == 0 then return false end
				missing = 1 -- เห็นช่องโปร่งใสแต่ตารางเวลบอกว่าครบ: ลองซื้อ/วางทีละใบ
				LrapX_warn("[LrapX] AutoUpgrade: เห็นช่องกระถางโปร่งใส " .. #ghostSlots .. " ช่องที่บ้าน -> ไปซื้อกระถางมาวาง (ทีละใบ)")
			end
			if #slots == 0 then
				LrapX_warn("[LrapX] AutoUpgrade: เวล " .. lv .. " ควรมี " .. allowed .. " ใบ แต่ไม่เจอช่องกระถางที่ล็อก/ช่องโปร่งอยู่ (มี " .. #pots .. " ใบ) พัก 10 นาทีค่อยเช็กใหม่")
				upgradeRetryAt = os.clock() + 600
				return false
			end
			missing = math.min(missing, #slots)
			LrapX_warn(("[LrapX] AutoUpgrade: เวล %d ควรมี %d ใบ มีแล้ว %d ใบ -> ซื้อ %s เพิ่ม %d ใบ"):format(lv, allowed, owned, POT_ITEM, missing))
			toast("Auto Upgrade: ซื้อกระถางเพิ่ม")
			local key = norm(POT_ITEM)
			local have = countItem(key) or 0
			if have < missing then
				if not buyPots(missing - have) then
					upgradeRetryAt = os.clock() + 60
					if tbl4.AutoFarmActive then
						pcall(function() tbl13:SmoothVerticalMove(n7, 0.3) end)
						pcall(fn4)
					end
					return false
				end
				key = norm(POT_ITEM) -- buyPots อาจเจอชื่อไอเท็มจริงแล้วเปลี่ยน POT_ITEM
			end
			local placedAny = false
			local function slotPlaced(potsBefore, itemBefore)
				task.wait(0.3)
				local now = countItem(key)
				if itemBefore ~= nil and now ~= nil and now < itemBefore then return true end
				return #potList(house) > potsBefore
			end
			for i = 1, missing do
				if not farmOn() then break end
				local slot = slots[i]
				local before = #potList(house)
				local itemBefore = countItem(key)
				-- วิธีที่ 1: ถือ RegularPot แล้วกดปุ่มที่ช่องกระถาง
				local tool = equipItem(key)
				local slotPr = promptOf(slot)
				LrapX_warn("[LrapX] AutoUpgrade: วางที่ช่อง " .. slot.Name .. " | ปุ่ม=" .. (slotPr and (tostring(slotPr.ActionText or "") .. " / " .. tostring(slotPr.ObjectText or "")) or "ไม่มี (ใช้ remote)"))
				if slotPr then usePrompt(slot, 1, true, nil, nil) end
				task.wait(0.5)
				local placedNow = slotPlaced(before, itemBefore)
				if not placedNow then
					-- วิธีที่ 2: ส่ง remote add_to_pot แบบวางกระถาง
					usePrompt(slot, 0.5, true, "pot", key)
					task.wait(0.5)
					placedNow = slotPlaced(before, itemBefore)
				end
				if placedNow then
					deadUntil[slot] = nil
					deadCount[slot] = nil
					placedAny = true
					LrapX_warn("[LrapX] AutoUpgrade: วางกระถางที่ " .. slot.Name .. " สำเร็จ")
				else
					LrapX_warn("[LrapX] AutoUpgrade: วางที่ " .. slot.Name .. " ไม่สำเร็จ (ลองใหม่อีก 2 นาที) ส่งบรรทัด [LrapX] AutoUpgrade มาให้ดูได้")
					upgradeRetryAt = os.clock() + 120
					break
				end
			end
			return placedAny
		end

		local function backToFishing()
			if not tbl4.AutoFarmActive then return end -- ไม่ได้ฟาร์มตกปลาอยู่ ไม่ต้องกลับไปจุดตกปลา
			pcall(function() tbl13:SmoothVerticalMove(n7, 0.3) end)
			pcall(fn4)
		end


		-- ===== อ่านค่า real-time จากกระถาง: เปอร์เซ็นต์น้ำ + มูลค่าผักที่เกมแสดง =====
		local waterWarned = {}
		local waterSrcLogged = {} -- [pot] = true : log แล้วว่าอ่านค่าน้ำมาจาก GUI ตัวไหน
		-- GUI ลอยเหนือกระถาง (Billboard/Surface) ที่อยู่ใน PlayerGui แล้วชี้มาที่กระถางด้วย Adornee ; แคช 3 วิ กันกินเครื่อง
		local adorneeCache, adorneeAt = {}, 0
		local function adorneeGuis(pot)
			if os.clock() - adorneeAt > 3 then
				adorneeAt = os.clock()
				adorneeCache = {}
				local pg = localPlayer:FindFirstChildOfClass("PlayerGui")
				if pg then
					for _, g in ipairs(pg:GetDescendants()) do
						if (g:IsA("BillboardGui") or g:IsA("SurfaceGui")) and g.Adornee then table.insert(adorneeCache, g) end
					end
				end
			end
			local res = {}
			for _, g in ipairs(adorneeCache) do
				local ad = g.Adornee
				if ad and (ad == pot or ad:IsDescendantOf(pot)) then table.insert(res, g) end
			end
			return res
		end
		local function readPotLiveRaw(pot)
			local waterVal, waterMax, waterPct, cropValue = nil, nil, nil, nil
			local pctCands = {} -- ข้อความ "xx%" ทุกอันที่เจอบนกระถาง (ใช้เป็นตัวสำรองถ้าเจออันเดียว)
			local waterSrc = nil -- GUI ที่อ่านเปอร์เซ็นต์น้ำได้ (ไว้ log)
			-- ป้าย "Water"/"น้ำ" ที่อยู่คู่กัน (พี่น้องใน Parent เดียวกัน) กับตัวเลข % : GUI แบบ [Water] [73%]
			local function siblingHint(inst)
				local par = inst.Parent
				if not par then return false end
				for _, sib in ipairs(par:GetChildren()) do
					if sib ~= inst and (sib:IsA("TextLabel") or sib:IsA("TextButton")) and sib.Text and sib.Text ~= "" then
						local st = string.lower(sib.Text)
						if string.find(st, "water", 1, true) or string.find(st, "moist", 1, true) or string.find(sib.Text, "น้ำ", 1, true) then return true end
					end
				end
				return false
			end
			local function hintWater(inst)
				local cur = inst
				for _ = 1, 3 do
					if not cur then break end
					local ln = string.lower(cur.Name)
					if string.find(ln, "water", 1, true) or string.find(ln, "moist", 1, true) or string.find(ln, "hydrat", 1, true) or string.find(ln, "น้ำ", 1, true) then return true end
					if cur == pot then break end
					cur = cur.Parent
				end
				return false
			end
			local function checkNum(name, v)
				local lk = string.lower(tostring(name))
				if string.find(lk, "water", 1, true) or string.find(lk, "moist", 1, true) or string.find(lk, "hydrat", 1, true) then
					if string.find(lk, "max", 1, true) or string.find(lk, "capacity", 1, true) then waterMax = v
					elseif string.find(lk, "percent", 1, true) or string.find(lk, "pct", 1, true) then waterPct = (v <= 1 and v * 100 or v)
					else waterVal = v end
				elseif v > 0 and (string.find(lk, "cropvalue", 1, true) or string.find(lk, "sellvalue", 1, true) or string.find(lk, "worth", 1, true) or string.find(lk, "reward", 1, true) or string.find(lk, "payout", 1, true)) then
					cropValue = cropValue or v
				end
			end
			local function scan(inst)
				for k, v in pairs(inst:GetAttributes()) do
					if type(v) == "number" then checkNum(k, v) end
				end
				if inst:IsA("NumberValue") or inst:IsA("IntValue") then
					pcall(function() checkNum(inst.Name, inst.Value) end)
				end
				if inst:IsA("TextLabel") and inst.Text and inst.Text ~= "" and inst.Visible ~= false then
					local pct = string.match(inst.Text, "(%d+%.?%d*)%s*%%")
					if pct and (hintWater(inst) or siblingHint(inst) or string.find(string.lower(inst.Text), "water", 1, true) or string.find(inst.Text, "น้ำ", 1, true)) then
						waterPct = tonumber(pct)
						waterSrc = inst:GetFullName() .. " text=" .. tostring(inst.Text)
					end
					if pct then table.insert(pctCands, tonumber(pct)) end
					-- รูปแบบ "45/100" ที่มีคำว่า water/น้ำ
					local fa, fb = string.match(inst.Text, "(%d+%.?%d*)%s*/%s*(%d+%.?%d*)")
					if fa and fb and tonumber(fb) and tonumber(fb) > 0 and (hintWater(inst) or string.find(string.lower(inst.Text), "water", 1, true) or string.find(inst.Text, "น้ำ", 1, true)) then
						waterPct = tonumber(fa) / tonumber(fb) * 100
					end
					local money = string.match(inst.Text, "%$%s*([%d,%.]+)")
					if money and not cropValue then
						local n = tonumber((string.gsub(money, ",", "")))
						if n and n > 0 then cropValue = n end
					end
				end
				if (inst:IsA("Frame") or inst:IsA("ImageLabel")) and (hintWater(inst)) and inst.Parent and inst.Parent:IsA("GuiObject") and inst.Parent.AbsoluteSize.X > 0 then
					-- แถบน้ำแบบ Frame/รูป ในแถบ (Size.X.Scale = สัดส่วนน้ำ)
					local sx = inst.Size.X.Scale
					local ln = string.lower(inst.Name)
					if sx and sx >= 0 and sx <= 1 and not waterPct and (string.find(ln, "fill", 1, true) or string.find(ln, "bar", 1, true) or string.find(ln, "progress", 1, true) or string.find(ln, "level", 1, true) or string.find(ln, "amount", 1, true)) then waterPct = sx * 100 end
				end
			end
			scan(pot)
			for _, d in ipairs(pot:GetDescendants()) do
				scan(d)
				-- ข้อความบนปุ่มกด (ProximityPrompt) เช่น "Water 45%"
				if d:IsA("ProximityPrompt") then
					for _, t in ipairs({ d.ActionText or "", d.ObjectText or "" }) do
						local pp = string.match(t, "(%d+%.?%d*)%s*%%")
						if pp then
							table.insert(pctCands, tonumber(pp))
							if string.find(string.lower(t), "water", 1, true) or string.find(t, "น้ำ", 1, true) then waterPct = tonumber(pp) end
						end
					end
				end
			end
			-- GUI ลอยเหนือกระถางที่อยู่ใน PlayerGui
			for _, g in ipairs(adorneeGuis(pot)) do
				scan(g)
				for _, d in ipairs(g:GetDescendants()) do scan(d) end
			end
			-- ไม่มีป้ายบอกว่าเป็นน้ำ แต่เจอเปอร์เซ็นต์อันเดียวบนกระถาง -> ใช้ค่านั้น
			if not waterPct and not waterVal and #pctCands == 1 then waterPct = pctCands[1] end
			local pct = waterPct
			if not pct and waterVal then
				if waterMax and waterMax > 0 then pct = waterVal / waterMax * 100
				elseif waterVal <= 1 then pct = waterVal * 100
				else pct = waterVal end
			end
			if pct then pct = math.max(0, math.min(100, pct)) end
			return pct, cropValue
		end
		-- อ่านซ้ำถี่ ๆ ได้ (UI อ่านทุก 1 วิ): แคชผลต่อกระถาง 1.5 วิ
		local liveCache = setmetatable({}, { __mode = "k" })
		local function readPotLive(pot)
			local c = liveCache[pot]
			if c and os.clock() - c.t < 0.4 then return c.pct, c.val end
			local pct, val = readPotLiveRaw(pot)
			liveCache[pot] = { t = os.clock(), pct = pct, val = val }
			return pct, val
		end

		-- ===== snapshot กลางของฟาร์มผัก =====
		-- ป้ายใน UI (updateFarmLive) กับบรรทัดในคอนโซล (printFarmStatus) เรียกฟังก์ชันนี้ตัวเดียวกัน ค่าน้ำจึงตรงกันเสมอ
		-- ถ้าอ่านพลาดชั่วคราว (เช่นกระถางอยู่นอกระยะโหลด) จะคงค่าล่าสุดไว้ 20 วินาที ไม่ให้ UI เด้งเป็น "--"
		local lastGood = {} -- [ตำแหน่งกระถาง] = { pct, pctAt, val, valAt }
		local HOLD_LAST = 1e9 -- จำค่าล่าสุดไว้จนกว่าจะเก็บผัก (ตอนไปตกปลาไกลบ้าน กระถางถูกโหลดออกจนอ่านไม่ได้)
		local function farmSnapshot()
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			local now = os.clock()
			local list = {}
			for _, pot in ipairs(livePots) do
				if typeof(pot) == "Instance" and pot.Parent and planted[pot] then table.insert(list, pot) end
			end
			if #list == 0 then -- ไม่มีกระถางที่จับเวลาไว้: ใช้กระถางที่ลูปหาเจอล่าสุด
				for _, pot in ipairs(livePots) do
					if typeof(pot) == "Instance" and pot.Parent then table.insert(list, pot) end
				end
			end
			local rows = {}
			for _, pot in ipairs(list) do
				local pct, val = nil, nil
				pcall(function() pct, val = readPotLive(pot) end)
				local k = potKey(pot) or tostring(pot)
				local lg = lastGood[k]
				if not lg then lg = {} lastGood[k] = lg end
				if pct then lg.pct = pct lg.pctAt = now
				elseif lg.pct and lg.pctAt and now - lg.pctAt <= HOLD_LAST then pct = lg.pct end
				if val then lg.val = val lg.valAt = now
				elseif lg.val and lg.valAt and now - lg.valAt <= HOLD_LAST then val = lg.val end
				local t0 = planted[pot]
				table.insert(rows, { pot = pot, pct = pct, val = val, rem = t0 and (t0 + seed.grow - now) or nil })
			end
			return rows
		end

		local function fmtTime(sec)
			sec = math.max(0, math.floor(sec))
			local h, m, s = math.floor(sec / 3600), math.floor(sec % 3600 / 60), sec % 60
			if h > 0 then return string.format("%d:%02d:%02d", h, m, s) end
			return string.format("%02d:%02d", m, s)
		end
		local function fmtMoney(n)
			n = math.floor((tonumber(n) or 0) + 0.5)
			local s = tostring(math.abs(n))
			local k
			repeat s, k = string.gsub(s, "^(-?%d+)(%d%d%d)", "%1,%2") until k == 0
			return (n < 0 and "-$" or "$") .. s
		end

		-- อัปเดตป้ายสถานะฟาร์มผัก (เรียกทุก ~1 วินาที)
		local function updateFarmLive()
			local ui = LrapX_FarmLive
			if not ui then return end
			local th = LrapX_Lang == "TH"
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			local now = os.clock()
			local growing, readyN, nearest = 0, 0, nil
			local waterPots = {}
			for _, t0 in pairs(plantedT) do
				local rem = t0 + seed.grow - now
				if rem > 0 then
					growing += 1
					if not nearest or rem < nearest then nearest = rem end
				else
					readyN += 1
				end
			end
			for _, pot in ipairs(livePots) do
				if typeof(pot) == "Instance" and pot.Parent and planted[pot] then table.insert(waterPots, pot) end
			end
			-- เวลาที่เหลือ
			if ui.Time then
				local txt
				if growing > 0 then
					txt = fmtTime(nearest) .. " (" .. growing .. (readyN > 0 and ("+" .. readyN) or "") .. ")"
				elseif readyN > 0 then
					txt = (th and "พร้อมเก็บ" or "Ready") .. " (" .. readyN .. ")"
				else
					txt = th and "ยังไม่ได้ปลูก" or "Not planted"
				end
				ui.Time.Text = txt
			end
			-- เงินที่ได้จากผัก
			if ui.Money then
				ui.Money.Text = fmtMoney(farmIncome) .. (farmHarvested > 0 and (" (" .. farmHarvested .. "x)") or "")
			end
		end

		-- อัปเดตป้าย "น้ำของผัก" / "มูลค่าผัก" แบบ Real-time (แยกจากเวลา/เงิน เพื่อไม่ให้ error ฝั่งนั้นบล็อกค่าน้ำ)
		local function updateFarmWater()
			local ui = LrapX_FarmLive
			if not ui then return end
			local th = LrapX_Lang == "TH"
			-- เปอร์เซ็นต์น้ำ + มูลค่าผัก (ใช้กระถางที่ปลูกอยู่ ถ้าไม่มีใช้กระถางที่ลูปหาเจอล่าสุด)
			if ui.Water or ui.Value then
				local sum, cnt, lowest = 0, 0, nil
				local valSum, valCnt = 0, 0
				local okSnap, rows = pcall(farmSnapshot) -- ตัวเดียวกับที่คอนโซลใช้
				for _, row in ipairs(okSnap and rows or {}) do
					local pct, val = row.pct, row.val
					if pct then
						sum += pct cnt += 1
						if not lowest or pct < lowest then lowest = pct end
					end
					if val then valSum += val valCnt += 1 end
				end
				-- กระถางถูกโหลดออก (อยู่ไกลบ้าน) -> ใช้ค่าล่าสุดที่เคยอ่านได้ของกระถางที่ยังปลูกอยู่
				if cnt == 0 then
					for k in pairs(plantedT) do
						local lg = lastGood[k]
						if lg and lg.pct then
							sum += lg.pct cnt += 1
							if not lowest or lg.pct < lowest then lowest = lg.pct end
						end
						if lg and lg.val and valCnt == 0 then valSum += lg.val valCnt += 1 end
					end
				end
				if ui.Water then
					if cnt == 0 then
						ui.Water.Text = "--"
					elseif cnt == 1 then
						ui.Water.Text = string.format("%d%%", math.floor(sum + 0.5))
					else
						ui.Water.Text = string.format("%d%% (%s %d%%)", math.floor(sum / cnt + 0.5), th and "ต่ำสุด" or "min", math.floor(lowest + 0.5))
					end
				end
				if ui.Value then
					ui.Value.Text = valCnt > 0 and fmtMoney(valSum) or "--"
				end
			end
		end

		-- เก็บผัก 1 กระถาง พร้อมจับเงินที่ได้ (ดูเงินสดเพิ่มหลังกด ถ้าเกมไม่จ่ายเป็นเงินสดใช้มูลค่าที่แสดงบนกระถางแทน)
		local function harvestPot(pot)
			local _, estValue = nil, nil
			pcall(function() _, estValue = readPotLive(pot) end)
			local m0 = tonumber(tbl13:GetMoney())
			-- เก็บผัก: ต้องยกขึ้นที่ความสูงเดียวกับตอนใส่ดิน/เมล็ด (lifted=true -> QuickAction)
			-- ถ้าไม่ยก SmartMoveTo จะพาไปถึงแค่ระดับใต้ดิน (Y 227.038) แล้วกดปุ่มจากข้างล่าง ทำให้ไปถึงจุดแต่เก็บไม่ติด
			usePrompt(pot, 1, true)
			local gained = 0
			if m0 then
				for _ = 1, 5 do
					local m1 = tonumber(tbl13:GetMoney())
					if m1 and m1 > m0 then gained = m1 - m0 break end
					task.wait(0.2)
				end
			end
			if gained <= 0 and estValue and estValue > 0 then gained = estValue end
			farmIncome += gained
			farmHarvested += 1
		end

		-- ปุ่มกดของกระถางยังบอกว่า "เก็บ" อยู่ไหม (= ยังมีผักสุกค้างในกระถาง)
		local function potStillRipe(pot)
			local p = promptOf(pot)
			if not p then return false end
			local txt = string.lower((p.ActionText or "") .. " " .. (p.ObjectText or ""))
			return p.Enabled ~= false and hasWord(txt, READY_WORDS)
		end
		-- เก็บผักแล้วเช็คว่ากระถางว่างจริง (ปุ่มไม่บอกให้เก็บแล้ว) ถ้ายังไม่ว่างลองกดเก็บซ้ำได้ 2 ครั้ง ; คืน true เมื่อกระถางพร้อมใส่ดิน/เมล็ด
		local function harvestVerified(pot)
			for attempt = 1, 3 do
				local _, hum = charParts()
				if hum then pcall(function() hum:UnequipTools() end) end
				if attempt > 1 then lastPotUsed = nil end if attempt == 1 then harvestPot(pot) else usePrompt(pot, 1, true) end
				planted[pot] = nil
				lastPlantAt = nil
				houseConfirmed = true
				pcall(function() lastGood[potKey(pot)] = nil end)
				local t0 = os.clock()
				while os.clock() - t0 < 2 do
					if not potStillRipe(pot) then return true end
					task.wait(0.25)
				end
				LrapX_warn("[LrapX] Farm: กดเก็บผักที่ " .. tostring(pot.Name) .. " แล้วแต่กระถางยังมีผักอยู่ (ครั้งที่ " .. attempt .. ")")
			end
			return false
		end

		-- สถานะรายกระถาง: ใบที่ใช้อยู่ = เวลา | น้ำ | มูลค่า ; ใบอื่นในบ้าน = เหตุผลที่ไม่ถูกใช้
		local function updateFarmPots()
			local ui = LrapX_FarmLive
			if not ui or not ui.Pots then return end
			local th = LrapX_Lang == "TH"
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			local now = os.clock()
			local rows, used = {}, {}
			for _, pot in ipairs(livePots) do
				if typeof(pot) == "Instance" and pot.Parent then
					used[pot] = true
					local t0 = planted[pot]
					local parts = {}
					if t0 then
						local rem = t0 + seed.grow - now
						table.insert(parts, rem > 0 and fmtTime(rem) or (th and "พร้อมเก็บ" or "Ready"))
						local pct, val
						pcall(function() pct, val = readPotLive(pot) end)
						local lg = lastGood[potKey(pot) or ""]
						if not pct and lg then pct = lg.pct end
						if not val and lg then val = lg.val end
						if pct then table.insert(parts, string.format("%d%%", math.floor(pct + 0.5))) end
						if val then table.insert(parts, fmtMoney(val)) end
					else
						table.insert(parts, th and "ว่าง / รอปลูก" or "Empty / waiting")
					end
					table.insert(rows, table.concat(parts, " | "))
				end
			end
			local house = farmHouse
			if house and house.Parent then
				local fp = findPotsFolder(house)
				if fp then
					local hpos = house:GetPivot().Position
					local own = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
					local list = {}
					for _, c in ipairs(fp:GetChildren()) do
						if c:IsA("PVInstance") and not used[c] then
							local okd, d = pcall(function() return (c:GetPivot().Position - hpos).Magnitude end)
							if okd and (own or d < 60) then table.insert(list, { c = c, d = d }) end
						end
					end
					table.sort(list, function(a, b) return a.d < b.d end)
					for _, e in ipairs(list) do
						local c = e.c
						local why
						if deadUntil[c] and deadUntil[c] > now then why = th and "พักไว้ (ใส่ดินไม่ติด)" or "Paused (soil rejected)"
						elseif promptOf(c) == nil or isGhostPot(c) then why = th and "ช่องยังไม่ได้ซื้อกระถาง" or "Empty slot (no pot)"
						elseif looksLocked(c) then why = th and "ล็อก" or "Locked"
						else why = th and "ไม่ได้ถูกเลือกใช้" or "Not used" end
						table.insert(rows, "x " .. why)
					end
				end
			end
			for i, lb in ipairs(ui.Pots) do
				lb.Text = rows[i] or "--"
			end
		end

		task.spawn(function()
			while task.wait(0.5) do
				pcall(updateFarmWater) -- น้ำ/มูลค่าผัก อัปเดตทุก 0.5 วิ
				pcall(updateFarmLive)  -- เวลาที่เหลือ/เงิน
				S_potTick = (S_potTick or 0) + 1
				if S_potTick % 2 == 0 then pcall(updateFarmPots) end -- รายกระถาง อัปเดตทุก 1 วิ
			end
		end)

		-- ===== DIAG: สรุปสถานะฟาร์มผัก (กระถางทุกช่องของบ้าน + ของในตัว) พิมพ์ในคอนโซล และคัดลอกลง clipboard ให้อัตโนมัติ =====
		local lastDiagAt = -math.huge
		local function farmDiag(house, lv, pots)
			if os.clock() - lastDiagAt < 120 then return end
			lastDiagAt = os.clock()
			local L = {}
			local function add(t) L[#L + 1] = t end
			pcall(function()
				add("[LrapX DIAG] ===== Farm =====")
				add(("เวล Farming=%s ควรมี=%s ใบ | potList เลือกใช้=%d ใบ | นับกระถางจริง=%s ใบ"):format(tostring(lv), tostring(potsAllowed(lv)), #pots, tostring(ownedPotCount(house))))
				add(("ในตัว: เมล็ด=%s ดิน=%s กระถาง=%s | FarmAutoUpgrade=%s"):format(tostring(countItem(norm(tbl4.FarmSeed or "SunflowerSeeds"))), tostring(countItem(norm(tbl4.FarmSoil or "RegularSoil"))), tostring(countItem(norm(POT_ITEM))), tostring(tbl4.FarmAutoUpgrade)))
				local chosen = {}
				for _, pt in ipairs(pots) do chosen[pt] = true end
				local fp = findPotsFolder(house)
				add("บ้าน=" .. house:GetFullName() .. " | โฟลเดอร์กระถาง=" .. (fp and fp:GetFullName() or "ไม่พบ"))
				if fp then
					local hpos = house:GetPivot().Position
					for i, c in ipairs(fp:GetChildren()) do
						if i > 16 then add("... (ตัดเหลือ 16 ช่องแรก)") break end
						local pr = promptOf(c)
						local d = -1
						pcall(function() d = math.floor((c:GetPivot().Position - hpos).Magnitude) end)
						local vis, minT, firstMat, firstCol = 0, 9, "-", "-"
						local kids = {}
						for _, ch in ipairs(c:GetChildren()) do if #kids < 8 then kids[#kids + 1] = ch.Name .. ":" .. ch.ClassName end end
						local list = c:GetDescendants()
						list[#list + 1] = c
						for _, dd in ipairs(list) do
							if dd:IsA("BasePart") and dd.Transparency < 0.97 and dd.Size.Magnitude > 0.5 then
								vis += 1
								if dd.Transparency < minT then minT = dd.Transparency end
								if firstMat == "-" then
									firstMat = tostring(dd.Material)
									firstCol = ("%.2f,%.2f,%.2f"):format(dd.Color.R, dd.Color.G, dd.Color.B)
								end
							end
						end
						add(("#%d %s (%s) ห่างบ้าน=%d | ปุ่ม=%s | โปร่งเขียว=%s ล็อก=%s | ถูกเลือกใช้=%s | ชิ้นที่เห็น=%d โปร่งน้อยสุด=%s วัสดุ=%s สี=%s | ลูก=[%s]"):format(
							i, c.Name, c.ClassName, d,
							pr and (tostring(pr.ActionText) .. " / " .. tostring(pr.ObjectText) .. " / enabled=" .. tostring(pr.Enabled)) or "ไม่มี",
							tostring(isGhostPot(c)), tostring(looksLocked(c)), tostring(chosen[c] == true),
							vis, vis > 0 and ("%.2f"):format(minT) or "-", firstMat, firstCol, table.concat(kids, ", ")))
					end
				end
			end)
			for _, line in ipairs(L) do LrapX_warn(line) end
			pcall(function()
				if typeof(setclipboard) == "function" then
					setclipboard("LrapX on top")
					toast("คัดลอก LrapX on top ไว้ใน clipboard แล้ว")
				end
			end)
		end

		local function runFarmCycle()
			LrapX_warn("[LrapX] Farm: เริ่มรอบเช็คฟาร์มผัก (ฟาร์มตกปลา=" .. tostring(tbl4.AutoFarmActive) .. ")")
			local seedName = tbl4.FarmSeed or "SunflowerSeeds"
			local soilName = tbl4.FarmSoil or "RegularSoil"
			local seed, soil = FARM_SEEDS[seedName], FARM_SOILS[soilName]
			if not (seed and soil) then return end
			local lv = farmSkill()
			if lv < seed.level or lv < soil.level then
				toast("เวล Farming ยังไม่พอซื้อเมล็ด/ดินที่เลือก")
				lastCheck = os.clock() + 55
				return
			end
			-- ตำแหน่งกระถางที่ปลูกไว้ (กุญแจของ plantedT คือพิกัดกระถาง): เลือกใบที่ครบเวลาก่อน แล้วเอาใบที่ใกล้ตัวที่สุด
			local function duePotPos()
				local _, _, root = charParts()
				local me = root and root.Position
				local best, bestScore = nil, nil
				for k, t0 in pairs(plantedT) do
					local x, y, z = string.match(tostring(k), "^(-?[%d%.]+),(-?[%d%.]+),(-?[%d%.]+)$")
					if x then
						local v = Vector3.new(tonumber(x), tonumber(y), tonumber(z))
						local due = (os.clock() - t0 >= seed.grow) and 0 or 1
						local score = due * 1e6 + (me and (v - me).Magnitude or 0)
						if not bestScore or score < bestScore then best, bestScore = v, score end
					end
				end
				return best
			end
			-- เดินกลับไปที่กระถาง/บ้านเดิม: ตอนอยู่ไกล บ้าน/กระถางอาจถูกเกมโหลดออกจนหาไม่เจอ ต้องเข้าใกล้ก่อนมันถึงจะโผล่กลับมา
			local function goNearHouse(why)
				local target = duePotPos() or farmHousePos
				if not cycleGo or not target or not farmOn() then return false end
				LrapX_warn("[LrapX] Farm: " .. why .. " -> เดินไปที่กระถางเดิมก่อนแล้วลองใหม่")
				ensureRide()
				pcall(function() tbl13:SmartMoveTo(Vector3.new(target.X, 251.81, target.Z)) end)
				task.wait(1.5)
				return true
			end
			-- ไปเก็บผัก (ผักครบเวลา): พุ่งไปที่กระถางเลย ไม่แวะที่บ้านก่อน
			if cycleGo and farmOn() then
				local pp = duePotPos()
				if pp then
					LrapX_warn("[LrapX] Farm: ไปที่กระถางโดยตรง")
					ensureRide()
					pcall(function() tbl13:SmartMoveTo(Vector3.new(pp.X, 251.81, pp.Z)) end)
				end
			end
			local house = resolveHouse()
			if not house and goNearHouse("ไม่เจอบ้านในแมพ") then house = resolveHouse() end
			if not house then
				LrapX_warn("[LrapX] Farm: ไม่พบบ้านที่เช่าอยู่/บ้านว่างให้เช่า (รอบนี้ไม่ได้ไปเก็บผัก)")
				toast("ไม่พบบ้านว่างให้เช่า")
				lastCheck = os.clock() + 15
				return
			end
			pcall(function() farmHousePos = house:GetPivot().Position end)
			if not house:FindFirstChild("FarmingPots") then pcall(function() house:WaitForChild("FarmingPots", 4) end) end
			local pots, usable = potList(house)
			livePots = pots
			local waited = 0
			while #pots == 0 and waited < 4 and farmOn() do
				task.wait(0.3) waited += 0.3
				pots, usable = potList(house)
				livePots = pots
			end
			if #pots == 0 and goNearHouse("ไม่เจอกระถางของบ้าน") then
				house = resolveHouse() or house
				pots, usable = potList(house)
				livePots = pots
			end
			-- [FIX ทุกกระถางมีพืชแล้ว -> ไม่ต้องอยู่รอ] ถ้าทุกกระถางมีผักที่ยังโตอยู่ (ยังไม่ครบเวลา/ไม่ขอดิน-เมล็ด/ไม่มีใบไหนพร้อมเก็บ) ออกไปฟาร์มตกปลาหรืองานอื่นต่อทันที ไม่ต้องเช็ก/อัปเกรด/สแกนต่อ (ปิดได้ด้วย LrapX_QuickLeave = false)
			if LrapX_QuickLeave ~= false then
				local function allGrowing()
					if #pots == 0 then return false end
					if tbl4.FarmAutoUpgrade == true and potsAllowed(lv) > #pots then return false end -- ยังมีช่องให้ซื้อกระถางเพิ่ม ต้องผ่านขั้นอัปเกรดก่อน
					if tbl4.FarmAutoUpgrade == true and os.clock() >= upgradeRetryAt and ghostSlotCount(house, pots) > 0 then return false end -- เห็นช่องโปร่งสีเขียวที่เกมให้วางกระถาง ต้องผ่านขั้นอัปเกรดก่อน
					for _, pot in ipairs(pots) do
						local t0 = planted[pot]
						if not t0 or os.clock() - t0 >= seed.grow then return false end
						if potStillRipe(pot) then return false end
						local pr = promptOf(pot)
						if not pr then return false end
						local tx = string.lower((pr.ActionText or "") .. " " .. (pr.ObjectText or ""))
						if hasWord(tx, { "soil", "dirt", "seed", "plant", "add ", "ใส่", "ปลูก", "ดิน", "เมล็ด" })
							and not hasWord(tx, { "water", "รด", "harvest", "collect", "เก็บ" }) then return false end
					end
					return true
				end
				local okAG, resAG = pcall(allGrowing)
				if okAG and resAG then
					LrapX_warn("[LrapX] Farm: ทุกกระถางมีพืชและยังโตอยู่ -> ไปฟาร์มตกปลา/ทำอย่างอื่นต่อเลย")
					local _, humQ = charParts()
					if humQ then pcall(function() humQ:UnequipTools() end) end
					if cycleGo then backToFishing() end
					return
				end
			end
			pcall(farmDiag, house, lv, pots)
			if tryAutoUpgrade(house, pots, lv) then
				pots, usable = potList(house)
				livePots = pots
			end
			LrapX_warn("[LrapX] Farm: กระถางที่ใช้ได้ " .. #pots .. " ใบ (เวล Farming " .. lv .. ")")
			if #pots == 0 then lastCheck = os.clock() + 10 return end
			-- กระถางที่มีดินอยู่แล้วแต่ยังไม่มีเมล็ด: ป้ายจะขอแค่เมล็ด/ปลูก ไม่ขอดิน -> ข้ามขั้นใส่ดิน
			local function soilAlready(pot)
				local pp = promptOf(pot)
				if not pp then return false end
				local tx = string.lower((pp.ActionText or "") .. " " .. (pp.ObjectText or ""))
				return hasWord(tx, { "seed", "เมล็ด", "plant", "ปลูก" }) and not hasWord(tx, { "soil", "dirt", "ดิน" })
			end
			local ready, empty = {}, {}
			local emptyExplicit = {} -- [pot] = true : ป้ายกระถางขอ ดิน/เมล็ด ชัดเจน (ว่างจริง) ; ถ้าแค่เดาว่าว่าง (อ่านป้ายไม่ได้) จะไม่ไปซื้อของเพิ่ม
			local function promptAsksForInput(pot)
				local pp = promptOf(pot)
				if not pp or pp.Enabled == false then return false end
				local tx = string.lower((pp.ActionText or "") .. " " .. (pp.ObjectText or ""))
				return hasWord(tx, { "soil", "dirt", "seed", "plant", "add ", "ใส่", "ปลูก", "ดิน", "เมล็ด" })
					and not hasWord(tx, { "water", "รด", "harvest", "collect", "เก็บ" })
			end
			for _, pot in ipairs(pots) do
				local st = potState(pot)
				local pr = promptOf(pot)
				if st == "empty" and pr and (pr.ActionText or "") == "" and (pr.ObjectText or "") == "" then
					task.wait(0.3) -- ป้ายยังไม่โหลด: เช็กซ้ำอีกรอบก่อนสรุปว่ากระถางว่าง
					st = potState(pot)
					pr = promptOf(pot)
				end
				LrapX_warn("[LrapX] Farm: " .. tostring(pot.Name) .. " = " .. st .. " | prompt=[" .. tostring(pr and (pr.ActionText .. " / " .. pr.ObjectText) or "none") .. "]")
				if st == "ready" then table.insert(ready, pot)
				elseif st == "empty" then
					table.insert(empty, pot)
					emptyExplicit[pot] = promptAsksForInput(pot) or nil
				elseif st == "growing" and planted[pot] == nil and not (blocked[pot] and os.clock() < blocked[pot]) then
					-- [FIX ไม่เช็กเวลากระถางที่มีผัก] กระถางมีผักแต่อ่านเวลาไม่ได้/ไม่ได้ปลูกเอง -> เริ่มจับเวลาเลย ไม่งั้นระบบจะรอแต่เวลาของอีกใบ
					planted[pot] = os.clock()
					if not lastPlantAt then lastPlantAt = os.clock() end
					LrapX_warn("[LrapX] Farm: " .. tostring(pot.Name) .. " มีผักอยู่แล้วแต่ยังไม่มีเวลาจับไว้ -> เริ่มจับเวลา " .. seed.grow .. " วินาทีจากตอนนี้")
				end
			end
			-- [FIX9] ล้างเวลาจับ "ผี": เวลาที่เกินกำหนดแต่ไม่ตรงกับกระถางใบไหนในบ้านที่เห็นอยู่ตอนนี้ (เช่นตำแหน่งกระถางขยับ/โหลดใหม่)
			-- ไม่งั้น anyPotDue() จะเป็น true ตลอดและออกไปที่กระถางซ้ำ ๆ ทั้งที่ผักจริงยังไม่ครบเวลา
			do
				local nowF = os.clock()
				for kk, t0 in pairs(plantedT) do
					if t0 > nowF + 5 then -- [FIX10] เวลาปลูกอยู่ในอนาคต = อ่านเวลาเหลือผิด (เช่น 11 ชม.) -> ล้างให้ไปอ่าน/เก็บใหม่
						plantedT[kk] = nil
						LrapX_warn("[LrapX] Farm: ล้างเวลาที่อ่านผิด (เวลาเหลือเกินเวลาโตของผัก) " .. tostring(kk))
					end
				end
			end
			if #pots > 0 then
				local liveKeys = {}
				for _, pt in ipairs(pots) do
					local kk = potKey(pt)
					if kk then liveKeys[kk] = true end
				end
				local nowC = os.clock()
				for kk, t0 in pairs(plantedT) do
					if not liveKeys[kk] and nowC - t0 >= seed.grow then
						plantedT[kk] = nil
						LrapX_warn("[LrapX] Farm: ล้างเวลาจับค้างของกระถางที่ไม่อยู่ในรายการแล้ว (" .. tostring(kk) .. ")")
					end
				end
			end
			LrapX_warn("[LrapX] Farm: พร้อมเก็บ " .. #ready .. " | ว่าง " .. #empty)
			if #ready == 0 and #empty == 0 then
				LrapX_warn("[LrapX] Farm: ทุกกระถางมีพืชและยังเหลือเวลา -> ไม่ซื้อ/ไม่ปลูกซ้ำ ไปฟาร์มตกปลาก่อน แล้วรอเวลาหมดค่อยกลับมาเก็บ")
				if cycleGo then
					local _, humG = charParts()
					if humG then pcall(function() humG:UnequipTools() end) end
					backToFishing()
				end
				return
			end

			local seedKey, soilKey = norm(seedName), norm(soilName)
			local moved = false
			-- 1) เก็บผักที่โตแล้ว
			local failedHarvest = {}
			for _, pot in ipairs(ready) do
				if not farmOn() then return end
				moved = true
				if harvestVerified(pot) then
					goodPots[pot] = true
					table.insert(empty, pot)
				else
					blocked[pot] = os.clock() + 15 -- เก็บไม่ได้: ไม่ใส่ดินทับ ลองใหม่รอบหน้า
					table.insert(failedHarvest, pot)
				end
			end
			-- [FIX] กระถางที่เก็บไม่ติดรอบแรก: ลองอีกรอบหลังเก็บใบอื่นครบแล้ว (ไม่รอรอบถัดไป)
			for _, pot in ipairs(failedHarvest) do
				if not farmOn() then return end
				if potStillRipe(pot) then
					lastPotUsed = nil
					if harvestVerified(pot) then
						blocked[pot] = nil
						goodPots[pot] = true
						table.insert(empty, pot)
						table.insert(ready, pot)
					end
				end
			end
			-- 1b) [FIX เก็บไม่ครบก่อนไปซื้อดิน/เมล็ด] สแกนซ้ำกระถางที่ยังไม่ได้เก็บ: ใบที่สุกระหว่างที่กำลังเก็บใบอื่น หรือกำลังจะสุกภายใน LrapX_HarvestGrace วินาที (ค่าเริ่มต้น 25) จะรอแล้วเก็บให้หมดก่อน
			do
				local grace = tonumber(LrapX_HarvestGrace) or 25
				-- พร้อมเก็บ = ป้ายกดบอกให้เก็บ หรือ ป้าย/ค่าในกระถางที่เกมแสดงว่า Ready (ไม่ขึ้นกับตัวจับเวลาของสคริปต์)
				local function gameReady(pot)
					if potStillRipe(pot) then return true end
					local okI, inf = pcall(readPotInfo, pot)
					return okI and type(inf) == "table" and inf.ready == true and inf.remaining == nil
				end
				local inList = {}
				for _, p0 in ipairs(ready) do inList[p0] = true end
				for _, p0 in ipairs(empty) do inList[p0] = true end
				for _, pot in ipairs(pots) do
					if not farmOn() then return end
					if not inList[pot] and typeof(pot) == "Instance" and pot.Parent and not promptAsksForInput(pot) then
						local isRipe = gameReady(pot)
						if isRipe then LrapX_warn("[LrapX] Farm: สแกนซ้ำเจอกระถาง " .. tostring(pot.Name) .. " พร้อมเก็บ -> เก็บเพิ่ม") end
						if not isRipe and planted[pot] then
							local left = planted[pot] + seed.grow - os.clock()
							if left > 0 and left <= grace then
								LrapX_warn(("[LrapX] Farm: กระถาง %s จะสุกในอีก %d วินาที -> รอเก็บให้หมดก่อนไปซื้อ"):format(tostring(pot.Name), math.ceil(left)))
								local tw = os.clock()
								while farmOn() and os.clock() - tw < left + 4 do
									if gameReady(pot) then isRipe = true break end
									task.wait(0.5)
								end
							end
						end
						if isRipe then
							moved = true
							if harvestVerified(pot) then
								goodPots[pot] = true
								table.insert(ready, pot)
								table.insert(empty, pot)
							else
								blocked[pot] = os.clock() + 15
							end
						end
					end
				end
			end
			-- 1c) [FIX เก็บผักไม่ครบ] กวาดซ้ำทุกกระถางในโฟลเดอร์ของบ้าน: ใบไหนที่ปุ่มยังบอกให้เก็บและเป็นของเรา (แต่ไม่อยู่ในรายการ/เก็บพลาดมาก่อน) เก็บให้หมดก่อนไปซื้อเมล็ด/ดิน
			do
				local fpS = findPotsFolder(house)
				if fpS then
					local ownFpS = house:FindFirstChild("FarmingPots") or house:FindFirstChild("FarmingPots", true)
					local failedSet = {}
					for _, fp0 in ipairs(failedHarvest) do failedSet[fp0] = true end
					local function ownedRipe(pot)
						if typeof(pot) ~= "Instance" or not pot.Parent or not promptOf(pot) then return false end
						if not potStillRipe(pot) then return false end
						if ownFpS and pot.Parent == ownFpS then return true end
						local ow = pot:GetAttribute("OwnerUserId")
						if ow ~= nil then return tostring(ow) == tostring(userId) end
						if potTied(pot, house) then return true end
						local okd, dd = pcall(function() return (pot:GetPivot().Position - house:GetPivot().Position).Magnitude end)
						return okd and dd < 60
					end
					local inPotsS = {}
					for _, p0 in ipairs(pots) do inPotsS[p0] = true end
					for _, pot in ipairs(fpS:GetChildren()) do
						if not farmOn() then return end
						if not failedSet[pot] and ownedRipe(pot) then
							LrapX_warn("[LrapX] Farm: กวาดซ้ำเจอกระถาง " .. tostring(pot.Name) .. " ยังมีผักสุกค้าง -> เก็บเพิ่ม")
							moved = true
							blocked[pot] = nil
							lastPotUsed = nil
							if harvestVerified(pot) then
								goodPots[pot] = true
								table.insert(ready, pot)
								table.insert(empty, pot)
								if not inPotsS[pot] then table.insert(pots, pot) inPotsS[pot] = true end
							else
								blocked[pot] = os.clock() + 15
							end
						end
					end
				end
			end
			-- 2) ซื้อเมล็ด+ดินให้ครบจำนวนกระถางที่ว่าง
			local haveSeed = countItem(seedKey) or 0
			local haveSoil = countItem(soilKey) or 0
			-- [FIX ซื้อซ้ำทั้งที่มีของ/กระถางมีพืชแล้ว] นับเฉพาะกระถางที่ว่างจริง (ป้ายขอดิน/เมล็ด หรือเพิ่งเก็บผักเสร็จ) ไม่นับกระถางที่แค่ "เดาว่าว่าง"
			local justHarvested = {}
			for _, pot in ipairs(ready) do justHarvested[pot] = true end
			-- [FIX เดาใส่ผัก] ปลูกเฉพาะกระถางที่ยืนยันว่าว่างจริง: ป้ายขอดิน/เมล็ด, เพิ่งเก็บผักเสร็จ, หรือป้ายโหลดแล้วและไม่มีพืช/เวลาเหลือ/คำว่าน้ำ-เก็บ
			local function confirmedEmpty(pot)
				if justHarvested[pot] or emptyExplicit[pot] then return true end
				local pr0 = promptOf(pot)
				if not pr0 then return false, "ไม่มีปุ่มกด" end
				if pr0.Enabled == false then return false, "ปุ่มกดปิดอยู่" end
				local tx0 = string.lower((pr0.ActionText or "") .. " " .. (pr0.ObjectText or ""))
				-- [FIX ไม่ไปซื้อ/ปลูกใบที่ว่าง] ป้ายว่างเปล่าไม่ถือว่าเป็นหลักฐานว่ามีผัก (บางเกมไม่เขียนข้อความบนปุ่ม) ใช้หลักฐานจากต้นพืช/เวลาในกระถางแทน
				if hasWord(tx0, GROW_WORDS) or hasWord(tx0, READY_WORDS) or string.find(tx0, "%", 1, true) then return false, "ป้ายบอกว่ากำลังโต/เก็บ: [" .. tx0 .. "]" end
				local inf = readPotInfo(pot)
				if inf.hasPlant or inf.remaining or inf.ready or inf.zero then return false, "เจอต้นพืช/เวลาเหลืออยู่ในกระถาง" end
				return true
			end
			local buyEmpty = 0
			local emptyNeedSoil = 0
			for _, pot in ipairs(empty) do
				if confirmedEmpty(pot) then
					buyEmpty += 1
					if not soilAlready(pot) then emptyNeedSoil += 1 end
				end
			end
			local needSeed = math.max(0, buyEmpty - haveSeed)
			local needSoil = math.max(0, emptyNeedSoil - haveSoil)
			LrapX_warn(("[LrapX] Farm: ในตัวมี เมล็ด %d | ดิน %d | กระถางว่างจริง %d (เดา %d) -> ต้องซื้อ เมล็ด %d ดิน %d"):format(haveSeed, haveSoil, buyEmpty, #empty - buyEmpty, needSeed, needSoil))
			if needSeed > 0 or needSoil > 0 then
				moved = true
				local bought = buySupplies(needSeed, needSoil, seedName, soilName)
				haveSeed = countItem(seedKey) or 0
				haveSoil = countItem(soilKey) or 0
				if not bought then
					lastCheck = os.clock() + 25
					-- ซื้อไม่ครบ: ถ้าในกระเป๋ามีเมล็ด+ดินอยู่บ้างก็ปลูกเท่าที่มีก่อน
					if haveSeed <= 0 or haveSoil <= 0 then
						backToFishing()
						return
					end
				end
			end
			-- 3) ปลูก: ลองทุกกระถางตามลำดับ จนกว่าจะใส่ดิน+เมล็ดได้ครบ (ใบไหนใส่ไม่ได้ก็ข้ามไปลองใบถัดไป ไม่ตัดใบไหนทิ้ง)
			local want = #empty
			local placed = 0
			local candidates, seen = {}, {}
			local function stillGrowing(pot)
				return planted[pot] ~= nil and os.clock() - planted[pot] < seed.grow
			end
			local function addCand(pot)
				if pot and not seen[pot] and promptOf(pot) and not stillGrowing(pot) then
					seen[pot] = true
					table.insert(candidates, pot)
				end
			end
			for _, pot in ipairs(empty) do
				local okE, whyE = confirmedEmpty(pot)
				if okE then addCand(pot)
				else LrapX_warn("[LrapX] Farm: " .. tostring(pot.Name) .. " ยืนยันไม่ได้ว่าว่างจริง (" .. tostring(whyE) .. ") -> ไม่ใส่ดิน/เมล็ด (ไม่เดา)") end
			end
			want = #candidates
			do
				local fpAll = nil -- ไม่ลองเดาใส่กระถางอื่นนอกเหนือจากที่เลือกไว้ (ใช้เฉพาะกระถางที่ potList เลือกแล้ว)
				if fpAll then
					local rest = {}
					for _, pot in ipairs(fpAll:GetChildren()) do
						if not seen[pot] then table.insert(rest, pot) end
					end
					table.sort(rest, function(x, y) return x.Name < y.Name end)
					for _, pot in ipairs(rest) do
						if #candidates < 12 then addCand(pot) end
					end
				end
			end
			local function have(key)
				local n = countItem(key)
				if n == nil then return 1 end -- อ่านจำนวนไม่ได้: ถือว่ายังมี
				-- [FIX ไม่ใส่ดิน/เมล็ดทั้งที่มีของ] นับได้ 0 แต่หาไอเท็มเจอจริง (ถืออยู่/มี guid) = ถือว่ามี ไม่หยุดปลูก
				if n == 0 and (findTool(key) or findItemGuid(key)) then return 1 end
				return n
			end
			-- ข้อความบนปุ่มกระถางตอนนี้ (ว่าง = ยังไม่โหลด)
			local function promptTextNow(pot)
				local pp = promptOf(pot)
				return pp and string.lower((pp.ActionText or "") .. " " .. (pp.ObjectText or "")) or ""
			end
			if potsAllowed(lv) == 1 and #pots <= 1 then
				-- เวล Farming 1: ใช้ได้แค่กระถางที่ 4 ของบ้านนี้ ไม่ลองใบอื่น
				local only = pots[1]
				candidates = {}
				if only and promptOf(only) and not stillGrowing(only) and confirmedEmpty(only) then candidates = { only } end
				want = math.min(want, 1)
			end
			-- เลขกระถาง = ลำดับของกระถางในโฟลเดอร์ FarmingPots (นับจาก 1) ; ถ้าชื่อมีเลขท้าย (Pot3) จะแสดงเลขนั้นให้ด้วย
			local function potNo(pot)
				local idx = nil
				local fpN = findPotsFolder(house)
				if fpN then
					for i, c in ipairs(fpN:GetChildren()) do
						if c == pot then idx = i break end
					end
				end
				local nameNum = nil
				for d in string.gmatch(pot.Name, "%d+") do nameNum = d end
				return "ที่ " .. tostring(idx or "?") .. " (ชื่อ " .. pot.Name .. (nameNum and (", เลขในชื่อ " .. nameNum) or "") .. ")"
			end
			for _, pot in ipairs(candidates) do
				if placed >= want then break end
				if not farmOn() then break end
				if (have(soilKey) <= 0 and not soilAlready(pot)) or have(seedKey) <= 0 then
					LrapX_warn("[LrapX] Farm: หยุดปลูกที่กระถาง" .. tostring(pot.Name) .. " เพราะของไม่พอ (เมล็ด " .. tostring(have(seedKey)) .. " | ดิน " .. tostring(have(soilKey)) .. ")")
					break
				end
				moved = true
				-- ก่อนใส่ดิน: ผักหมดเวลา/พร้อมเก็บ -> เก็บให้เสร็จก่อนค่อยใส่ดินกับเมล็ด ; ผักยังโตอยู่ -> ห้ามใส่ทับ
				local st0 = potState(pot)
				local skipPot = false
				if st0 == "ready" or potStillRipe(pot) then
					if not harvestVerified(pot) then skipPot = true end
				elseif st0 == "growing" then
					skipPot = true
				end
				if skipPot then
					LrapX_warn("[LrapX] Farm: ข้ามการใส่ดินที่กระถาง" .. potNo(pot) .. " (ผักยังโต/เก็บยังไม่สำเร็จ)")
					continue
				end
				-- ใส่ดิน
				local soilOk = false
				local soilCountSame = false
				local presoiled = soilAlready(pot)
				local s0 = countItem(soilKey)
				local soilTool = (not presoiled) and equipItem(soilKey) or nil
				if presoiled then soilOk = true LrapX_warn("[LrapX] Farm: กระถาง" .. potNo(pot) .. " มีดินอยู่แล้ว ข้ามไปใส่เมล็ดเลย") end
				if not soilTool and not presoiled then LrapX_warn("[LrapX] Farm: หา/ถือดิน (" .. soilKey .. ") ในกระเป๋าไม่เจอ จำนวนที่นับได้=" .. tostring(s0)) end
				if soilTool then
					usePrompt(pot, 1, true, "soil", soilKey)
					local s1 = countItem(soilKey)
					if s0 ~= nil and s1 ~= nil and s1 >= s0 then -- ของในกระเป๋าอัปเดตช้า: เช็กซ้ำถี่ ๆ แล้วหยุดทันทีที่เห็นว่าติดแล้ว (เดิมรอ 0.8 วิเต็มทุกครั้ง)
						local tw = os.clock()
						while os.clock() - tw < 0.8 do
							task.wait(0.1)
							s1 = countItem(soilKey)
							if s1 == nil or s1 < s0 or soilAlready(pot) then break end
						end
					end
					soilOk = (s0 == nil or s1 == nil) or s1 < s0
					soilCountSame = (s0 ~= nil and s1 ~= nil and s1 >= s0)
					-- นับของไม่ลด (ของกอง/อัปเดตช้า) แต่ป้ายกระถางเปลี่ยนเป็นขอเมล็ดแทนดินแล้ว = ใส่ดินติดแล้ว
					if not soilOk then
						local tw = os.clock()
						while os.clock() - tw < 0.4 and not soilOk do
							task.wait(0.1)
							soilOk = soilAlready(pot)
						end
					end
				end
				if soilOk then
					LrapX_warn("[LrapX] Farm: ใส่ดินสำเร็จที่กระถาง" .. potNo(pot))
					-- ใส่เมล็ด (ลองซ้ำได้ 2 ครั้งในกระถางเดิมที่ดินติดแล้ว)
					local seedOk = false
					local d0 = countItem(seedKey)
					for _ = 1, 2 do
						if equipItem(seedKey) then
							usePrompt(pot, 1, true, "seed", seedKey)
							local d1 = countItem(seedKey)
							if d0 ~= nil and d1 ~= nil and d1 >= d0 then
								local tw = os.clock()
								while os.clock() - tw < 0.8 do
									task.wait(0.1)
									d1 = countItem(seedKey)
									if d1 == nil or d1 < d0 or (promptTextNow(pot) ~= "" and not promptAsksForInput(pot))
										or (os.clock() - tw >= 0.3 and promptOf(pot) ~= nil and not promptAsksForInput(pot)) then break end
								end
							end
							seedOk = (d0 == nil or d1 == nil) or d1 < d0
							-- นับของไม่ลดแต่ป้ายกระถางเลิกขอ ดิน/เมล็ด (และโหลดข้อความแล้ว) = ปลูกติดแล้ว
							if not seedOk then
								local tw = os.clock()
								while os.clock() - tw < 0.4 and not seedOk do
									task.wait(0.1)
									local tx = promptTextNow(pot)
									seedOk = (tx ~= "" and tx ~= " " and not promptAsksForInput(pot)) or (promptOf(pot) ~= nil and not promptAsksForInput(pot))
								end
							end
							if seedOk then break end
						end
					end
					if seedOk then
						planted[pot] = os.clock()
						lastPlantAt = os.clock()
						houseConfirmed = true
						goodPots[pot] = true
						blocked[pot] = nil
						deadUntil[pot] = nil
						plantFail = 0
						placed += 1
						LrapX_warn("[LrapX] Farm: ใส่ดิน+เมล็ดสำเร็จที่กระถาง" .. potNo(pot) .. " [" .. placed .. "/" .. want .. "]")
					else
						blocked[pot] = os.clock() + 20
						LrapX_warn("[LrapX] Farm: ใส่ดินแล้วแต่ใส่เมล็ดที่กระถาง" .. potNo(pot) .. " ไม่ได้ ลองกระถางถัดไป")
					end
				else
					LrapX_warn("[LrapX] Farm: ใส่ดินที่กระถาง" .. potNo(pot) .. " ไม่ได้ ลองกระถางถัดไป")
					-- [FIX ไม่ไปซื้อกระถาง] ถือดินอยู่และกดแล้วแต่ดินไม่ลด = ช่องนี้ยังไม่ใช่กระถางของเรา (ช่องที่ยังไม่ได้ซื้อ)
					-- ถ้าป้ายกระถางเองยังขอดิน/เมล็ดอยู่ = เป็นกระถางที่ใช้ได้ (แค่ของในกระเป๋าอัปเดตช้า) ไม่ตัดทิ้ง
					if soilTool and not goodPots[pot] and pot ~= farmSpecialPot and not promptAsksForInput(pot) then
						deadCount[pot] = (deadCount[pot] or 0) + 1
						if soilCountSame or deadCount[pot] >= 2 then
							deadUntil[pot] = os.clock() + 300
							upgradeCheckAt = 0
							upgradeRetryAt = 0
							pcall(function() livePots = (potList(house)) end)
							LrapX_warn("[LrapX] AutoUpgrade: กระถาง" .. potNo(pot) .. " ใส่ดินไม่ติด = ยังไม่ใช่กระถางของเรา -> จะไปซื้อกระถางมาวาง")
						end
					end
				end
			end
			if placed == 0 and want > 0 and farmOn() then
				if not houseConfirmed then
					-- ลองครบทุกกระถางแล้วไม่ติดสักใบ: น่าจะถูกคนอื่นเช่าบ้านนี้ไปแล้ว -> หาบ้านใกล้เคียงที่ว่าง
					markLost(house, "ลองทุกกระถางแล้วใส่ไม่ได้")
					toast("บ้านถูกเช่าไปแล้ว กำลังหาบ้านใกล้เคียง")
					local _, humLost = charParts()
					if humLost then pcall(function() humLost:UnequipTools() end) end
					backToFishing()
					lastCheck = os.clock() - CHECK_INTERVAL + 1
					return
				else
					lastCheck = os.clock() + 20 -- ลองครบแล้วไม่ติด พักก่อนค่อยลองใหม่
				end
			end
			local _, hum = charParts()
			if hum then pcall(function() hum:UnequipTools() end) end
			if moved then backToFishing() end
		end

		-- มีกระถางที่ปลูกไว้แล้วครบเวลาโตหรือยัง
		local function anyPotDue()
			local seed = FARM_SEEDS[tbl4.FarmSeed or "SunflowerSeeds"] or FARM_SEEDS.SunflowerSeeds
			for _, t0 in pairs(plantedT) do
				if os.clock() - t0 >= seed.grow then return true end
			end
			-- ตัวสำรอง: ปลูกไปแล้วเกินเวลาโตแต่ไม่มีเวลาของกระถางเหลืออยู่ -> ถือว่าครบเวลา (ลองใหม่ทุก ~20 วิ ถ้ายังเก็บไม่ได้)
			-- [FIX9] ใช้ตัวสำรองนี้เฉพาะตอนไม่มีเวลาจับกระถางเหลืออยู่เลย (เดิมทำงานทั้งที่กระถางอื่นมีเวลาจับสดอยู่ -> ถือว่าครบเวลาผิดแล้วออกไปก่อนเวลา)
			if next(plantedT) == nil and lastPlantAt and os.clock() - lastPlantAt >= seed.grow then
				lastPlantAt = os.clock() - seed.grow + 20
				return true
			end
			return false
		end
		local function minigameBusy()
			if not LrapX_IsMinigameActive then return false end
			local ok, res = pcall(LrapX_IsMinigameActive)
			return ok and res == true
		end
		local lastDueRun = 0
		local lastWhyLog = 0
		local function whyNot(msg)
			if os.clock() - lastWhyLog >= 20 then
				lastWhyLog = os.clock()
				LrapX_warn("[LrapX] Farm: ผักครบเวลาแล้วแต่ยังไม่ไปเก็บ เพราะ " .. msg)
			end
		end
		-- [FIX8] ผักยังโตอยู่และยังไม่ครบเวลา: ห้ามออกไปที่บ้านก่อนเวลา (เดิมมี 2 ทางที่ทำให้ไปทั้งที่เวลายังไม่หมด: ไปเช็ก/ซื้อกระถางเพิ่ม ทุก ~90 วิ
		-- และไปปลูก/จับเวลากระถางที่ยังไม่มีเวลา ทุก ~60 วิ) ; ถ้าอยากให้กลับมาไปแบบเดิม ตั้ง LrapX_FarmEarlyTrips = true
		LrapX_FarmEarlyTrips = LrapX_FarmEarlyTrips or false
		function LrapX_FarmTick()
			-- สถานะ Auto Upgrade ทุก ~45 วิ (โชว์บนหน้าจอด้วย) บอกว่าสคริปเห็นอะไร ทำไมถึงไป/ไม่ไปซื้อกระถาง
			if tbl4.FarmAutoUpgrade == true and os.clock() - (S_upgStatusAt or 0) > 45 then
				S_upgStatusAt = os.clock()
				pcall(function()
					local lvS = farmSkill()
					LrapX_warn(("[LrapX] AutoUpgrade สถานะ: เวล %d ควรมี %d ใบ | เห็น %d ใบ | ช่องเขียว %d | พักอีก %d วิ | บ้าน=%s | ฟาร์มทำงาน=%s"):format(lvS, potsAllowed(lvS), #livePots, ghostSlotCount(farmHouse, livePots), math.max(0, math.floor(upgradeRetryAt - os.clock())), farmHouse and farmHouse.Name or "ยังไม่รู้", tostring(farmOn())))
				end)
			end
			if busy or not farmOn() or flag3 then
				if farmOn() and (busy or flag3) and anyPotDue() then
					whyNot(busy and "รอบฟาร์มผักก่อนหน้ายังทำงานค้างอยู่ (busy)" or "ระบบฟาร์มตกปลากำลังพัก/ทำงานอื่นอยู่ (flag3)")
				end
				return false
			end
			local due = anyPotDue()
			local needUpgradeCheck = false
			local untrackedGo = false
			-- [FIX ไม่ซื้อกระถางตอนเวลถึง] เดิมต้องเปิด LrapX_FarmEarlyTrips ถึงจะออกไปบ้านตอนผักยังโตอยู่ เลยรอจนผักครบเวลา (นานสุด ~10 นาที) ถึงจะไปซื้อกระถาง
			-- ตอนนี้: ถ้าเปิด Auto Upgrade และเวลนี้ควรมีกระถางมากกว่าที่มีอยู่ จะไปซื้อ/วางทันที (ไม่รอผักครบเวลา) ; ไม่มีกระถางเพิ่มให้ซื้อก็ไม่ออกไปก่อนเวลา
			if not due and tbl4.FarmAutoUpgrade == true and os.clock() >= upgradeCheckAt and os.clock() >= upgradeRetryAt then
				-- ผักยังโตอยู่ แต่เวลนี้อาจควรมีกระถางมากกว่าที่มี (เช่นเวลเพิ่งขึ้น): ไปเช็กที่บ้าน ถ้ามีช่องโปร่งก็ซื้อกระถางมาวาง
				local okL, allowedNow = pcall(function() return potsAllowed(farmSkill()) end)
				-- เห็นช่องโปร่งสีเขียวที่บ้านเรา = เกมบอกว่ามีช่องให้วางกระถางแล้ว (ไม่ต้องพึ่งเวลที่อ่านมา)
				local ghostN = ghostSlotCount(farmHouse, livePots)
				if ((okL and allowedNow and #livePots > 0 and (allowedNow > #livePots or (LrapX_FarmEarlyTrips == true and not upgradeProbed))) or ghostN > 0) and not minigameBusy() then
					needUpgradeCheck = true
					upgradeCheckAt = os.clock() + 90
					LrapX_warn(("[LrapX] Farm: เวลนี้ควรมีกระถาง %s ใบ เห็นแค่ %d ใบ เห็นช่องโปร่งเขียว %d ช่อง -> ไปเช็กบ้าน/ซื้อกระถางเพิ่ม"):format(tostring(allowedNow), #livePots, ghostN))
				end
			end
			if needUpgradeCheck then
				-- ไปรอบเช็กกระถางทันที (ไม่ต้องรอผักครบเวลา)
			elseif due then
				-- ผักครบเวลาแล้ว: ไปเก็บทันที แต่ถ้ากำลังเล่นมินิเกมอยู่ให้รอจบก่อน (รอบหน้าที่ลูปตกปลาเรียกมาค่อยเช็กใหม่)
				if minigameBusy() then whyNot("กำลังเล่นมินิเกมตกปลาอยู่") return false end
				if os.clock() - lastDueRun < 3 then return false end
				lastDueRun = os.clock()
				LrapX_warn("[LrapX] Farm: ผักครบเวลาแล้ว กำลังไปเก็บ")
			elseif next(plantedT) ~= nil or lastPlantAt then
				-- มีผักที่ปลูกไว้และยังไม่ครบเวลา: ไม่ต้องไปที่บ้าน/เช็คกระถาง ปล่อยให้ตกปลาต่อ จนกว่าจะครบเวลา
				-- ยกเว้น: มีกระถางที่ยังไม่มีเวลาจับไว้ (ว่าง/เพิ่งวางกระถางใหม่) -> กลับไปปลูก/จับเวลา (ลองทุก 60 วิ)
				local trackedN = 0
				for _ in pairs(plantedT) do trackedN += 1 end
				if not (LrapX_FarmEarlyTrips == true and trackedN < #livePots and os.clock() - (S_untrackedAt or 0) >= 60) then return false end
				S_untrackedAt = os.clock()
				untrackedGo = true
				LrapX_warn("[LrapX] Farm: มีกระถาง " .. #livePots .. " ใบแต่จับเวลาไว้ " .. trackedN .. " ใบ -> กลับไปปลูก/จับเวลาใบที่เหลือ")
			elseif os.clock() - lastCheck < CHECK_INTERVAL then
				return false
			end
			lastCheck = os.clock()
			busy = true
			LrapX_FarmBusy = true
			-- [FIX] ยังไม่มีบ้านที่เช่า (เช่น ติ๊ก Auto Farming ทีหลังเปิดฟาร์มตกปลา / รอบแรกเช่าไม่สำเร็จ): อนุญาตให้ออกไปเช่าบ้านได้เลย ไม่ต้องรอผักครบเวลา
			local noHouseYet = (LrapX_FarmStartDone == true) and not minigameBusy() and (farmHouse == nil or farmHouse.Parent == nil or lostHouses[farmHouse] == true)
			cycleGo = due or needUpgradeCheck or untrackedGo or noHouseYet
			local ok, err = pcall(runFarmCycle)
			cycleGo = false
			LrapX_FarmBusy = false
			busy = false
			if not ok then LrapX_warn("[LrapX] Auto Farming error: " .. tostring(err)) end
			return ok
		end

		-- รันรอบฟาร์มผักทันที (ไม่รอ CHECK_INTERVAL) ใช้ตอนเริ่มฟาร์มเพื่อปลูกก่อนไปตกปลา
		-- วนซ้ำจนปลูกครบ/ไม่มีอะไรให้ทำ สูงสุด 3 รอบ
		function LrapX_FarmNow()
			local prevGrowing = 0
			for _ in pairs(plantedT) do prevGrowing += 1 end
			for _ = 1, 3 do
				if busy or not farmOn() then return false end
				lastCheck = 0
				busy = true
				LrapX_FarmBusy = true
				cycleGo = true
				local ok, err = pcall(runFarmCycle)
				cycleGo = false
				LrapX_FarmBusy = false
				busy = false
				if not ok then LrapX_warn("[LrapX] Auto Farming error: " .. tostring(err)) return false end
				-- ถ้ายังมีกระถางว่างเหลืออยู่ (ปลูกไม่ครบ) ให้ลองใหม่ ถ้าทุกใบกำลังโตแล้วก็เสร็จ
				if #livePots == 0 then break end -- ไม่เจอกระถาง: ไม่ยืนรอ ไปตกปลาก่อนแล้วรอบถัดไปค่อยลองใหม่
				local growingCount, anyPot = 0, false
				for _ in pairs(plantedT) do anyPot = true growingCount += 1 end
				if anyPot and growingCount >= #livePots then return true end
				-- [FIX รอหลังปลูกเสร็จ] รอบนี้ไม่ได้ปลูกเพิ่ม = ไม่วนซ้ำ/ไม่ยืนรอ ไปฟาร์มตกปลาต่อทันที (ตั้ง LrapX_FarmNowFast = false เพื่อกลับไปวนซ้ำแบบเดิม)
				if LrapX_FarmNowFast ~= false then
					if growingCount <= prevGrowing then break end
					prevGrowing = growingCount
					task.wait(0.2)
				else
					task.wait(1)
				end
			end
			lastCheck = os.clock()
			return true
		end

		-- ===== ฟาร์มผักพร้อมทุกอาชีพ (Auto Stocker / Auto Swiper / อาชีพที่เพิ่มใน LrapX_ExtraJobs) : เช่าบ้านก่อน -> ค่อยไปทำอาชีพ =====
		-- เดิมฟาร์มผักทำงานได้เฉพาะตอนเปิด "ฟาร์มอัตโนมัติ" (ตกปลา) เพราะระบบเดินทางเช็ก tbl4.AutoFarmActive
		-- ตอนนี้ Stocker/Swiper เรียกฟังก์ชันนี้จากลูปของตัวเอง: ถึงเวลาปลูก/เก็บผักก็เปิดสถานะฟาร์มชั่วคราว รันรอบฟาร์มผัก แล้วคืนค่า
		-- (ทำงานในเธรดเดียวกับอาชีพ จึงไม่ชนกัน : อาชีพพักรอจนฟาร์มผักรอบนั้นเสร็จ) ต้องเปิด Auto Farming ในแท็บ Farm ด้วย
		LrapX_JobFarmEnabled = (LrapX_JobFarmEnabled ~= false)
		local jobFarmLast = 0
		function LrapX_JobFarmTick()
			if LrapX_JobFarmEnabled == false then return false end
			if tbl4.FarmingEnabled ~= true or tbl4.AutoFarmActive == true or LrapX_FarmBusy or LrapX_JobFarming then return false end
			local jobRunning = LrapX_AnyJobRunning and LrapX_AnyJobRunning()
			if not jobRunning or not LrapX_FarmTick then return false end
			-- [FIX] ยังไม่ได้เช่าบ้าน (เช่น ติ๊ก Auto Farming ทีหลังเปิดอาชีพ): ข้ามคิว 30 วิ แล้วไปเช่าบ้าน/ปลูกทันที
			local pending = (LrapX_JobFarmPending == true)
			if not pending and os.clock() - jobFarmLast < 30 then return false end
			-- [FIX] ยังเช่าบ้านไม่สำเร็จ: ลองใหม่ได้ทุก ~10 วิ (เดิมลองทุกรอบลูปจนอาชีพไม่ได้ทำงาน)
			if pending and os.clock() - jobFarmLast < 10 then return false end
			if humanoidRootPart and humanoidRootPart.Anchored then return false end
			jobFarmLast = os.clock()
			local prevStop = tbl4.StopWalking
			LrapX_JobFarming = true
			tbl4.AutoFarmActive = true
			tbl4.StopWalking = false
			local ok, res
			if pending and LrapX_FarmNow then
				pcall(function() ShowToast("LrapX Hub", "ไปเช่าบ้านและปลูกผักก่อนไปทำอาชีพ") end)
				ok, res = pcall(LrapX_FarmNow)
				if farmHouse and farmHouse.Parent and not lostHouses[farmHouse] then LrapX_JobFarmPending = false end
			else
				ok, res = pcall(LrapX_FarmTick)
			end
			tbl4.AutoFarmActive = false
			tbl4.StopWalking = prevStop
			LrapX_JobFarming = false
			LrapX_SmartMoving = false
			jobFarmLast = os.clock()
			return ok and res
		end

		-- ตอนเริ่มอาชีพ (Stocker/Swiper) ที่เปิด Auto Farming ไว้: ไปเช่าบ้าน ซื้อดิน/เมล็ด ปลูกผักให้เสร็จก่อน ค่อยไปทำอาชีพ (เหมือนตอนเปิดฟาร์มตกปลา)
		function LrapX_JobFarmNow()
			if LrapX_JobFarmEnabled == false then return false end
			if tbl4.FarmingEnabled ~= true or tbl4.AutoFarmActive == true or LrapX_FarmBusy or LrapX_JobFarming then return false end
			if not LrapX_FarmNow then return false end
			local prevStop = tbl4.StopWalking
			LrapX_JobFarming = true
			tbl4.AutoFarmActive = true
			tbl4.StopWalking = false
			pcall(function() ShowToast("LrapX Hub", "ไปเช่าบ้านและปลูกผักก่อนไปทำอาชีพ") end)
			local ok, res = pcall(LrapX_FarmNow)
			tbl4.AutoFarmActive = false
			tbl4.StopWalking = prevStop
			LrapX_JobFarming = false
			LrapX_SmartMoving = false
			jobFarmLast = os.clock()
			return ok and res
		end

		-- [FIX เช่าบ้านก่อนฟาร์ม Swiper/Stocker] เดิม JobFarmNow รันครั้งเดียวตอนกดเปิดอาชีพ และเด้งออกเงียบ ๆ ถ้า Auto Farming ยังไม่ติ๊ก/ฟาร์มกำลังยุ่ง
		-- แล้วอาชีพก็วิ่งต่อเลยโดยไม่ได้เช่าบ้าน ; ตอนนี้: รอให้ฟาร์มว่าง แล้วลองซ้ำจนกว่าจะได้บ้าน (สูงสุด 4 ครั้ง) ถ้าไม่ได้ให้ลูปอาชีพเรียกใหม่ทันทีรอบแรก
		local function houseReady()
			return farmHouse ~= nil and farmHouse.Parent ~= nil and not lostHouses[farmHouse]
		end
		LrapX_FarmHouseReady = houseReady -- ให้ลูปตกปลาเช็กได้ว่าเช่าบ้านได้แล้วหรือยัง
		function LrapX_JobFarmEnsure(isAlive)
			isAlive = isAlive or function() return true end
			if LrapX_JobFarmEnabled == false then return false end
			-- ถ้ากดเปิดอาชีพก่อนติ๊ก Auto Farming: รอสั้น ๆ ให้ติ๊กทัน ; ไม่ติ๊กก็ไม่บังคับ แต่ถ้าติ๊กทีหลังให้ลูปอาชีพไปเช่าบ้านเองตอนว่าง
			local t0 = os.clock()
			while isAlive() and tbl4.FarmingEnabled ~= true and os.clock() - t0 < 2 do task.wait(0.25) end
			if tbl4.FarmingEnabled ~= true then LrapX_JobFarmPending = true return false end
			for attempt = 1, 4 do
				if not isAlive() or tbl4.FarmingEnabled ~= true then break end
				local w = os.clock()
				while isAlive() and (LrapX_FarmBusy or LrapX_JobFarming or tbl4.AutoFarmActive == true) and os.clock() - w < 20 do task.wait(0.5) end
				if not isAlive() then break end
				pcall(LrapX_JobFarmNow)
				if houseReady() then LrapX_JobFarmPending = false return true end
				LrapX_warn("[LrapX] JobFarm: ยังไม่ได้บ้าน ลองใหม่ครั้งที่ " .. attempt)
				task.wait(2)
			end
			LrapX_JobFarmPending = not houseReady()
			return houseReady()
		end

		-- ครอบ BuyEquipment: ให้ลูปตกปลาเรียกเช็คฟาร์มผักทุกรอบที่มันเรียกซื้ออุปกรณ์
		local RawBuyEquipment = BuyEquipment
		local sellingForBait = false
		local function hasFishInBag()
			local found = false
			pcall(function()
				if ItemUtils and Data then
					ItemUtils.iterate_through_items(Data, function(it)
						if it and it.name and tbl2[it.name] then found = true end
					end)
				end
			end)
			if found then return true end
			pcall(function()
				local items = playerGui:FindFirstChild("Items")
				local sf = items and items:FindFirstChild("ItemsHolder") and items.ItemsHolder:FindFirstChild("ItemsScrollingFrame")
				if not sf then return end
				for _, child in pairs(sf:GetChildren()) do
					if child.Name ~= "Folder" and child.Name ~= "UIGridLayout" and child.Name ~= "ItemTemplate" then
						local at = child:GetAttribute("ItemType")
						if at and string.lower(tostring(at)) == "fish" then found = true break end
					end
				end
			end)
			return found
		end
		BuyEquipment = function(...)
			pcall(LrapX_FarmTick)
			-- เหยื่อหมดและมีปลาในกระเป๋า: ไปขายปลาก่อนซื้อเหยื่อเสมอ (ไม่ว่าจะถูกเรียกมาจากจุดไหนของลูป)
			if not sellingForBait and tbl4.AutoFarmActive and not flag3 then
				local okB, hasBait = pcall(function() return (select(1, tbl13:HasAnyBait())) end)
				if okB and hasBait == false and hasFishInBag() then
					sellingForBait = true
					pcall(function() tbl13:SellFishWithPath(true, true) end)
					sellingForBait = false
				end
			end
			return RawBuyEquipment(...)
		end
	end)()
end
task.spawn(function()
	while task.wait(60) do
		pcall(SaveConfig)
	end
end)
pcall(function()
	-- [Safe Mode] VirtualUser:CaptureFocus/ClickButton2 = automation ที่เกม/แอนตี้ชีทตรวจจับได้
	-- ค่าที่เซฟไว้ (AntiKick) ยังโหลดมาได้ แต่จะไม่เปิดใช้จนกว่า LrapX_SafeMode = false
	if flag and not LrapX_SafeMode then
		EnableAntiKick(true)
	end
end)
