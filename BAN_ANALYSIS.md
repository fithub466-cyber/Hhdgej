# วิเคราะห์สาเหตุที่โดนแบน + สิ่งที่แก้ (LrapX / Block Spin Farm)

> วิเคราะห์จากโค้ดใน `Block spin farm` (และ `BlockSpinFarm.lua` ซึ่งเป็นก๊อปปี้ที่โหลดสตริงใช้)
> วันที่: 2026-12-16 · branch `arena/37d48c1f-hhdgej`

---

## 1. สรุปก่อนเลย (ปรับปรุงหลังได้ภาพจริง)

**ไม่ใช่บั๊กของโหลดสตริง / ลิงก์ GitHub** — ลิงก์โหลดได้ปกติ (repo เป็น Public ตรวจแล้ว)

### ข้อความในภาพ (Screenshot_20261216-124046.jpg)
```
Disconnected
You have been kicked by this experience or its moderators.
Moderation message:
Exploiting: Further violations will result in a non-appealable permanent ban
(Error Code: 267)
```

แปลผล:
- **Error 267 = เกมเป็นคนเตะออก** (`Player:Kick()` ฝั่งเซิร์ฟเวอร์) **ยังไม่ใช่แบนถาวร** และไม่ใช่ moderation ระดับบัญชี Roblox
- ข้อความ `Further violations will result in a non-appealable permanent ban` = **ระบบเตือน/strike**: ครั้งต่อไปคือแบนถาวรที่อุทธรณ์ไม่ได้
- ผู้ใช้แจ้งเพิ่มว่า **"แค่กดเปิดฟาร์มก็ขึ้นเลย"** → แปลว่าเป็น **การตรวจจับแบบ real-time ตอนเริ่มฟาร์ม** ไม่ใช่ flag สะสมยาว ๆ แล้วค่อย apply ตอน join อย่างที่เดาไว้ตอนแรก

### ผลต่อการวิเคราะห์
จังหวะที่โดน (กดปุ่ม → โดนทันที) ชี้ไปที่ชุดคำสั่งที่ `StartAutoFarm` ทำงานใน 1–2 วินาทีแรก:
`EnsureVehicle` (เสกรถ/ล็อกรถ) → `SmartMoveTo` → `Drive` ด้วย `PivotTo` ทุกเฟรมลงใต้แมพ (Y≈229) →
สร้างแท่นล่องหน + `Anchored` รถ → `Humanoid:ChangeState(Freefall)` ทุก Heartbeat และ `humanoidRootPart.CFrame = ...` ทุกเฟรม (บล็อก ~13490 / ~13700)
นี่คือพฤติกรรม 🔴 P0 ในหัวข้อ 2 ซึ่ง **Safe Mode ไม่ได้แตะ** เพราะเป็นแกนการทำงานของสคริปต์ — จึงยังโดนอยู่

สคริปต์นี้เป็น auto-farm แบบ decompile ที่คุมทั้งรถ ตัวละคร รีโมต และมินิเกม
มี **สัญญาณผิดปกติหลายชั้นซ้อนกัน** — แก้จุดเดียวคงไม่พอ และ **ไม่มีทางทำให้ "กันแบนได้ 100%"** ด้วยโค้ดฝั่ง client
ทางเดียวที่แน่นอนคือหยุดรันสคริปต์กับบัญชีที่ต้องการเก็บรักษา

---

## 2. สาเหตุเรียงตามความเสี่ยง (มีเลขบรรทัดอ้างอิง)

### 🔴 P0 — เคลื่อนที่แบบเป็นไปไม่ได้ (เชื่อว่าเป็นตัวหลัก)

| จุด | โค้ด |
|---|---|
| `tbl13.Drive` (~6886+) | `arg2:PivotTo(...)` **ทุกเฟรม** ขับรถทะลุพื้น/กำแพง ที่ระดับใต้ดิน `n7 = 227.038 + LrapX_TravelRaise` (= 229.038) ด้วยความเร็ว `VehicleSpeed = 55` |
| `SmoothVerticalMove` (~6620+) | ยกรถ 50–60 studs ขึ้นฟ้าด้วย `PivotTo` ทุก 0.012 วิ |
| `SmoothPullVehicleTo` (~6690+, เพิ่มรอบก่อน) | ดึงรถ 3 มิติไปพิกัด Sky |
| `HiddenFlightPlatform` (~6565+) | สร้าง Part ล่องหน 28×2×28 ฝั่ง client แล้ว `Anchored` ชิ้นส่วนรถทั้งคัน (`LrapX_VehLock`) |
| `WalkTo` / `WalkToSurface` (~7440+) | `humanoidRootPart:PivotTo(...)` ทุกเฟรม + `Net.send("set_sprinting_1", true)` |

เซิร์ฟเวอร์เห็นรถ/ตัวละครอยู่ใต้แมพ แล้วโผล่บนฟ้า Y≈292 โดยไม่มีฟิสิกส์รองรับ
นี่คือสิ่งที่ sanity check ด้านตำแหน่ง/ความเร็วตรวจเจอง่ายที่สุด

### 🔴 P0 — ลูปตกปลาที่ "เร็วเกินมนุษย์"

| จุด | โค้ด |
|---|---|
| ~8405 / 14318 / 15595 / 15604 / 15839 | `Net.get("throw_rod", rod, castPos)` โดย `castPos` เป็น **Vector3 คงที่ทุกครั้ง** (ไม่มีการสุ่ม/คลาดเคลื่อนแบบคนเหวี่ยง) |
| ~15718 / 15818 | `Net.send("reel_ended", v16, false/true)` ส่งจบมินิเกมทันที |
| ~5185 (เดิม) | `LrapX_InstantRecast = true` → state 344 ส่ง `reel_ended` แล้ว **ในเฟรมเดียวกัน** ส่ง `equip_ammo_on_item` + `throw_rod` ใหม่ (ไม่มี cooldown) |
| ~13165 `fn35` | วน `RunService.Heartbeat` กดมินิเกมผ่าน `VirtualInputManager:SendMouseButtonEvent` |

ผลลัพธ์: `throw_rod → reel_ended → throw_rod` ภายในเสี้ยววินาที ซ้ำ thousands of times ด้วยพิกัดตัวเดิมเป๊ะ ๆ

### 🟠 P1 — สแปมรีโมตรีเกิด

- ~13220: ลูป `task.wait(0.15)` ยิง `death_screen_request_respawn` **~6.7 ครั้ง/วินาที** ตลอดเวลาที่จอตายขึ้น (พร้อม `firesignal` ปุ่ม Respawn)
- ~12640 `handleFall`: `for _ = 1, 20` ยิง `Health = 0` + `request_respawn` + `death_screen_request_respawn` → **สูงสุด 40 รีโมตใน ~20 วิ**
- อีก ~8 จุด (8501, 11923, 12761, 12845, 13328, 13375, 13846, 13985) ยิงคู่รีโมตเดียวกันจากหลาย state machine ที่ทำงานพร้อมกัน

### 🟠 P1 — รันซ้ำได้ 2 instance (จุดที่น่าสงสัยกับอาการ "รันปุ๊บ")

บรรทัดต้น ๆ เดิมเป็น:
```lua
local fishFarmLoaded = getgenv().FishFarmLoaded
getgenv().FishFarmLoaded = true
```
ตัวแปร `fishFarmLoaded` **ไม่เคยถูกอ่าน/เช็กเลย** → กด Execute ซ้ำ (หรือ executor auto-exec + โหลดสตริง) จะได้สคริปต์ 2 ชุดทำงานพร้อมกัน:
UI ซ้อน, `Drive` 2 เส้น, `throw_rod` 2 เท่า, `SaveConfig` 2 ตัว → ปริมาณรีโมตพุ่งเป็น 2 เท่าทันที
และ `getgenv()` **อยู่ข้ามการย้ายเซิร์ฟเวอร์** จึงต้องเช็ก `game.JobId` ด้วย ไม่งั้นจะกลายเป็น "โหลดไม่ขึ้นเลยหลังเข้าใหม่"

### 🟠 P1 — แต่ง environment ทันทีที่โหลด

```lua
getgenv().identifyexecutor = nil
getfenv().identifyexecutor = nil
```
เป็นรอยที่เกม/แอนตี้ชีทตรวจได้ (ฟังก์ชันที่ควรมีกลายเป็น nil → บางระบบตีความว่า "พยายามซ่อน executor" และ flag ทันที)
ทำงานก่อนโค้ดอื่นทั้งหมด จึงตรงกับอาการ "รันปุ๊บแล้วโดน"

### 🟡 P2 — อื่น ๆ ที่สะสมความผิดปกติ

- `VirtualUser:CaptureFocus()` / `ClickButton2()` ใน `EnableAntiKick` (~247) = automation ที่ Roblox/เกมตรวจได้
- `humanoid.WalkSpeed = 32` 3 จุด (ค่าปกติ 20)
- `firesignal` / `getconnections` กด `PlayButton`, `AvatarMenuSkipButton`, ปุ่มเปิดกล่อง, ปุ่ม Respawn อัตโนมัติ (~28–88, 3192)
- `game:HttpGet("https://games.roblox.com/v1/games/.../servers/Public")` + `TeleportToPlaceInstance` (~5675) = server hop ที่อาจโดน rate limit/flag
- ค่าที่เซฟไว้ใน `NEE_Fishing_Configs` (`AntiKick`, `ServerSwitch`, `HopNoFishEnabled`, `ZoneSelect`, `FarmMode`) **โหลดกลับมาทุกครั้งที่เข้าใหม่** → พฤติกรรมเสี่ยงกลับมาโดยอัตโนมัติ

### 🟡 P2 — เกี่ยวกับพิกัด Sky ที่เพิ่งเปลี่ยน (รอบก่อน)

| | จุดยืน | จุดเหวี่ยงเบ็ด | ระยะ 3D |
|---|---|---|---|
| เดิม | `(221.534, 292.382, -780.938)` | `(220.249, 249.844, -785.510)` | ~42.8 studs |
| ใหม่ | `(200.04, 292.08, -828.53)` | `(220.249, 249.844, -785.510)` | **~63.6 studs** |

ถ้าเซิร์ฟเวอร์ตรวจระยะเหวี่ยงเบ็ดเทียบตำแหน่งผู้เล่น การขยับจุดยืนออกไปอีก ~21 studs อาจทำให้ `throw_rod` ถูกปฏิเสธ/flag
ปรับได้ด้วย `LrapX_Z1SkyCast` (ดูใน `loadstring.lua`)

---

## 3. สิ่งที่แก้ในโค้ดแล้ว (Safe Mode — เปิดโดยค่าเริ่มต้น)

| # | แก้ | ตำแหน่ง |
|---|---|---|
| 1 | เพิ่ม **guard กันรันซ้ำ** โดยเช็ก `getgenv().FishFarmLoadedJobId == game.JobId` (ใช้ JobId เพื่อให้โหลดได้ใหม่หลังเข้าเซิร์ฟเวอร์ใหม่) และล้างค่าตอนกดปิด UI | ต้นไฟล์, ~4724 |
| 2 | `identifyexecutor = nil` เปลี่ยนเป็น **opt-in** (`LrapX_HideExecutor = true` ถึงจะทำ) | ต้นไฟล์ |
| 3 | เพิ่ม `LrapX_RespawnAllowed()` / `LrapX_RequestRespawn()` จำกัดรีโมตรีเกิดไม่ให้ถี่กว่า 2.5 วิ → ใช้กับลูปจอตาย (0.15 วิ) และ `handleFall` (20 รอบ) | ~278, ~12684, ~13290 |
| 4 | `LrapX_InstantRecast` **ปิดเป็นค่าเริ่มต้น** (เลิกส่ง `reel_ended` + `throw_rod` ในเฟรมเดียว) | ~5185 |
| 5 | `SwitchToSmallestServer` มี cooldown 60 วิ (`LrapX_HopCooldown`) | ~5710 |
| 6 | ไม่เปิด `EnableAntiKick` (VirtualUser) แม้ config เซฟไว้ | ท้ายไฟล์ |
| 7 | `WalkSpeed` คง 20 แทน 32 | 3 จุด |

ปิด Safe Mode ได้ด้วยการใส่ก่อนบรรทัด loadstring:
```lua
LrapX_SafeMode = false
```

ตัวแปรที่ปรับได้: `LrapX_SafeMode`, `LrapX_HideExecutor`, `LrapX_RespawnCooldown`, `LrapX_HopCooldown`, `LrapX_Z1SkyCast`

> ⚠️ **ข้อจำกัดสำคัญ**: ข้อ 1–7 ลด "ปริมาณรีโมต/รอยที่ชัดเกินไป" และแก้บั๊กจริง แต่ **ไม่ได้แตะ P0** (การเทเลพอร์ตรถ/ตัวละครผ่าน `PivotTo` ทุกเฟรม + แท่นล่องหน + ตกปลาอัตโนมัติ) เพราะนั่นคือแกนการทำงานของสคริปต์ — ถ้าเอาออก สคริปต์จะฟาร์มไม่ได้อีก
> ดังนั้น **ยังมีโอกาสโดนแบนอยู่เสมอ** และไม่มีโค้ดฝั่ง client ใดรับประกันได้

---

## 4. สถานะหลังได้ภาพจริง

| คำถามเดิม | คำตอบจากภาพ |
|---|---|
| เป็นแบนถาวรไหม | **ยังไม่** — เป็น kick (Error 267) + ข้อความเตือน strike |
| ใครเป็นคนเตะ | ตัวเกม (`Player:Kick`) ไม่ใช่ Roblox moderation |
| โดนตอนไหน | **ทันทีที่กดเปิดฟาร์ม** (ไม่ใช่สะสมแล้วค่อยเจอตอนเข้าใหม่) |
| ข้อความแบน | `Exploiting: Further violations will result in a non-appealable permanent ban` |

→ แปลว่ามี **strike แล้ว 1 ครั้ง** การรันซ้ำเพื่อ "ทดสอบว่ายังโดนไหม" มีความเสี่ยงโดยตรงต่อแบนถาวร
จึง **ไม่แนะนำให้ลองรันซ้ำอีก** และไม่มีการปรับจูนโค้ดเพิ่มเพื่อหลบการตรวจจับนี้

---

## 5. คำแนะนำตรง ๆ

สคริปต์นี้ละเมิดกฎของเกม การโดนเตะคือผลจากการบังคับใช้กฎนั้น
ภาพที่ส่งมาบอกชัดเจนว่าครั้งต่อไปคือ **แบนถาวรอุทธรณ์ไม่ได้**
ถ้าบัญชีสำคัญ → **หยุดรัน / ปิด auto-exec / ลบโหลดสตริงออกจาก executor** คือวิธีเดียวที่เชื่อได้

การเปลี่ยนพิกัด/เพิ่ม cooldown ช่วยลดสัญญาณรบกวน แต่ไม่ได้ทำให้ "ปลอดภัย" และการพยายามเลี่ยงตรวจจับต่อไปอาจถูกมองว่าเป็นการละเมิดซ้ำ
โค้ดใน repo ยังเก็บไว้เป็นหลักฐาน/ไว้ศึกษาได้ แต่ไม่ควร execute กับบัญชีที่ต้องการรักษา

สิ่งที่ช่วยแทนได้ (ไม่เกี่ยวกับการหลบแอนตี้ชีท):
- ลบ/ปิดใช้งานโหลดสตริง หรือทำไฟล์ให้เป็น read-only reference
- revert การเปลี่ยนแปลงทั้งหมดกลับไปที่ commit ต้นทาง
- ถ้าเป็นฝั่งพัฒนาเกมแล้วต้องการทดสอบระบบตรวจจับ จึงค่อยเขียนชุดทดสอบฝั่งเซิร์ฟเวอร์แยกต่างหาก
