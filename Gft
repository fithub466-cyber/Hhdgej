--[[ LrapX | Farm-premium v0.1  (UI ใหม่) ]]
print("[LrapX] 0/5 script compiled, starting")
local function LrapX_Report(msg)
    warn("[LrapX] ERROR: " .. tostring(msg))
    pcall(function()
        local g = Instance.new("ScreenGui")
        g.Name = "LrapX_Error"
        g.ResetOnSpawn = false
        g.DisplayOrder = 1000
        local t = Instance.new("TextLabel")
        t.Size = UDim2.new(1, -20, 0, 220)
        t.Position = UDim2.fromOffset(10, 10)
        t.BackgroundColor3 = Color3.fromRGB(25, 0, 0)
        t.TextColor3 = Color3.fromRGB(255, 130, 130)
        t.TextWrapped = true
        t.TextXAlignment = Enum.TextXAlignment.Left
        t.TextYAlignment = Enum.TextYAlignment.Top
        t.TextSize = 13
        t.Font = Enum.Font.Code
        t.Text = "LrapX error:\n" .. tostring(msg):sub(1, 900)
        t.Parent = g
        g.Parent = (gethui and gethui()) or game:GetService("CoreGui")
    end)
end
local LrapX_ok, LrapX_err = xpcall(function()
local env = (getgenv and getgenv()) or _G
if env.LrapX_Cleanup then pcall(env.LrapX_Cleanup) end

local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local HttpService = game:GetService("HttpService")
local UIS = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")
local VirtualUser = game:GetService("VirtualUser")
local CoreGui = game:GetService("CoreGui")
local Workspace = game:GetService("Workspace")
local LP = Players.LocalPlayer

local Running = true
local Conns = {}
local function Track(c) table.insert(Conns, c) return c end

----------------------------------------------------------------
-- CONFIG
----------------------------------------------------------------
local CONFIG_FILE = "LrapX_Config.json"
local StatNames = {"Melee", "Defense", "Sword", "Gun", "Blox Fruit"}
local function DefaultConfig()
    return {
        Ver = 2, AutoFarm = false, AutoBoss = true, QuestIdx = 0, Weapon = "Melee",
        HoverHeight = 10, AttackDelay = 0.1,
        AutoRedeem = true,
        FruitESP = true, AutoFruit = false, AutoRoll = false, RollInterval = 30,
        Redeemed = {}, CustomCodes = {},
        AutoStats = {Melee = false, Defense = false, Sword = false, Gun = false, ["Blox Fruit"] = false},
    }
end

local function LoadConfig()
    local cfg = DefaultConfig()
    local loadedVer = 0
    local okFile = pcall(function() return isfile and isfile(CONFIG_FILE) end) and isfile and isfile(CONFIG_FILE)
    if okFile and readfile then
        local ok, data = pcall(function() return HttpService:JSONDecode(readfile(CONFIG_FILE)) end)
        if ok and type(data) == "table" then
            loadedVer = type(data.Ver) == "number" and data.Ver or 0
            for k, v in pairs(data) do
                if k == "Redeemed" and type(v) == "table" then
                    for code, b in pairs(v) do
                        if type(code) == "string" and b == true then cfg.Redeemed[code] = true end
                    end
                elseif k == "CustomCodes" and type(v) == "table" then
                    for _, code in ipairs(v) do
                        if type(code) == "string" and #code > 0 and #code < 60 then table.insert(cfg.CustomCodes, code) end
                    end
                elseif type(v) == "table" and type(cfg[k]) == "table" then
                    for s, b in pairs(v) do
                        if cfg[k][s] ~= nil and type(cfg[k][s]) == type(b) then cfg[k][s] = b end
                    end
                elseif k ~= "Ver" and cfg[k] ~= nil and type(cfg[k]) == type(v) then
                    cfg[k] = v
                end
            end
        end
    end
    if loadedVer < 2 then cfg.HoverHeight = 10 end
    cfg.Ver = 2
    cfg.AutoFarm = false
    cfg.HoverHeight = math.clamp(cfg.HoverHeight, 3, 20)
    cfg.AttackDelay = math.clamp(cfg.AttackDelay, 0.05, 0.5)
    cfg.RollInterval = math.clamp(cfg.RollInterval, 5, 300)
    return cfg
end

local Config = LoadConfig()
print("[LrapX] 1/5 config loaded")
local saveToken = 0
local function Save()
    if not writefile then return end
    saveToken += 1
    local t = saveToken
    task.delay(0.4, function()
        if t ~= saveToken then return end
        pcall(function() writefile(CONFIG_FILE, HttpService:JSONEncode(Config)) end)
    end)
end
Save()

----------------------------------------------------------------
-- DATA
----------------------------------------------------------------
local V = Vector3.new
local Quests = {
    {Min=1,   Max=9,   Mob="Bandit",              Table="BanditQuest1",  Number=1, NPC=V(1059.37,16.5,1549.25)},
    {Min=10,  Max=14,  Mob="Monkey",              Table="JungleQuest",   Number=1, NPC=V(-1598.08,36.85,153.38)},
    {Min=15,  Max=29,  Mob="Gorilla",             Table="JungleQuest",   Number=2, NPC=V(-1598.08,36.85,153.38)},
    {Min=30,  Max=39,  Mob="Pirate",              Table="BuggyQuest1",   Number=1, NPC=V(-1140.16,4.75,3826.12)},
    {Min=40,  Max=59,  Mob="Brute",               Table="BuggyQuest1",   Number=2, NPC=V(-1140.16,4.75,3826.12)},
    {Min=60,  Max=74,  Mob="Desert Bandit",       Table="DesertQuest",   Number=1, NPC=V(896.53,6.43,4390.13)},
    {Min=75,  Max=89,  Mob="Desert Officer",      Table="DesertQuest",   Number=2, NPC=V(896.53,6.43,4390.13)},
    {Min=90,  Max=99,  Mob="Snow Bandit",         Table="SnowQuest",     Number=1, NPC=V(1385.84,87.27,-1297.02)},
    {Min=100, Max=119, Mob="Snowman",             Table="SnowQuest",     Number=2, NPC=V(1385.84,87.27,-1297.02)},
    {Min=120, Max=149, Mob="Chief Petty Officer", Table="MarineQuest2",  Number=1, NPC=V(-5035.39,28.65,4324.78)},
    {Min=150, Max=174, Mob="Sky Bandit",          Table="SkyQuest",      Number=1, NPC=V(-4842.12,717.67,-2623.01)},
    {Min=175, Max=189, Mob="Dark Master",         Table="SkyQuest",      Number=2, NPC=V(-4842.12,717.67,-2623.01)},
    {Min=190, Max=249, Mob="Prisoner",            Table="PrisonerQuest", Number=1, NPC=V(4854.21,5.65,743.82)},
    {Min=250, Max=299, Mob="Toga Warrior",        Table="ColosseumQuest",Number=1, NPC=V(-1575.43,7.38,-2983.15)},
    {Min=300, Max=374, Mob="Military Soldier",    Table="MagmaQuest",    Number=1, NPC=V(-5314.28,8.58,8515.24)},
    {Min=375, Max=449, Mob="Fishman Warrior",     Table="FishmanQuest",  Number=1, NPC=V(61163.85,11.08,1819.78)},
    {Min=450, Max=624, Mob="God's Guard",         Table="SkyExp1Quest",  Number=1, NPC=V(-7903.48,5545.49,-640.85)},
    {Min=625, Max=700, Mob="Galley Pirate",       Table="FountainQuest", Number=1, NPC=V(5127.12,59.5,4105.45)},
}

-- ค่าบอสทั้งหมดเขียนจากความจำ ยังไม่ยืนยันด้วย Cobalt
local Bosses = {
    {Name="Gorilla King",  Island="JungleQuest",   Min=20,  Table="JungleQuest",   Number=3, NPC=V(-1598.08,36.85,153.38)},
    {Name="Bobby",         Island="BuggyQuest1",   Min=55,  Table="BuggyQuest1",   Number=3, NPC=V(-1140.16,4.75,3826.12)},
    {Name="Yeti",          Island="SnowQuest",     Min=105, Table="SnowQuest",     Number=3, NPC=V(1385.84,87.27,-1297.02)},
    {Name="Vice Admiral",  Island="MarineQuest2",  Min=130, Table="MarineQuest2",  Number=2, NPC=V(-5035.39,28.65,4324.78)},
    {Name="Warden",        Island="PrisonerQuest", Min=220, Table="ImpelQuest",    Number=1, NPC=V(5191.86,2.84,686.44)},
    {Name="Chief Warden",  Island="PrisonerQuest", Min=230, Table="ImpelQuest",    Number=2, NPC=V(5191.86,2.84,686.44)},
    {Name="Swan",          Island="PrisonerQuest", Min=240, Table="ImpelQuest",    Number=3, NPC=V(5191.86,2.84,686.44)},
    {Name="Magma Admiral", Island="MagmaQuest",    Min=350, Table="MagmaQuest",    Number=2, NPC=V(-5314.28,8.58,8515.24)},
    {Name="Fishman Lord",  Island="FishmanQuest",  Min=425, Table="FishmanQuest",  Number=3, NPC=V(61163.85,11.08,1819.78)},
    {Name="Wysper",        Island="SkyExp1Quest",  Min=500, Table="SkyExp1Quest",  Number=3, NPC=V(-7903.48,5545.49,-640.85)},
}

local function BossKey(s)
    local k = s:lower()
    k = k:gsub("^the%s+", "")
    k = k:gsub("[^%a]", "")
    return k
end
local function Norm(s) return (s:lower():gsub("[^%a]", "")) end
for _, b in ipairs(Bosses) do b.Key = BossKey(b.Name) end

----------------------------------------------------------------
-- REMOTES / STATE
----------------------------------------------------------------
print("[LrapX] 2/5 waiting for Remotes (max 10s)...")
local Remotes = RS:WaitForChild("Remotes", 10)
print("[LrapX] 3/5 remotes done, Remotes=" .. tostring(Remotes))
local QuestRemote = Remotes and Remotes:WaitForChild("QuestRequest", 5)
local StatRemote = Remotes and Remotes:WaitForChild("RequestAddStat", 5)

local State = {Mob=nil, Lift=0, HoldPos=nil, Status="ปิดอยู่", QuestText=nil, BossText="-", Hovering=false, Collecting=false}
local ActiveQuestKey = nil
local BossCooldown = {}
local StartClock = os.clock()
local function SetStatus(s) State.Status = s end

----------------------------------------------------------------
-- HELPERS
----------------------------------------------------------------
local function HRP() local c = LP.Character return c and c:FindFirstChild("HumanoidRootPart") end
local function Hum() local c = LP.Character return c and c:FindFirstChildOfClass("Humanoid") end
local function Alive() local h = Hum() return h ~= nil and h.Health > 0 end

local function GetPlayerLevel()
    local v = LP:FindFirstChild("Level")
    if v and tonumber(v.Value) then return tonumber(v.Value) end
    local d = LP:FindFirstChild("Data")
    local l = d and d:FindFirstChild("Level")
    if l and tonumber(l.Value) then return tonumber(l.Value) end
    local ls = LP:FindFirstChild("leaderstats")
    l = ls and ls:FindFirstChild("Level")
    if l and tonumber(l.Value) then return tonumber(l.Value) end
    local ok, txt = pcall(function()
        return LP.PlayerGui.Main.DataRestore2.Container.List.Level.Text
    end)
    if ok and txt then
        local n = tonumber(tostring(txt):match("%d+"))
        if n then return n end
    end
    return 1
end

local function GetAutoQuestIdx(lv)
    for i, q in ipairs(Quests) do
        if lv >= q.Min and lv <= q.Max then return i end
    end
    return lv > Quests[#Quests].Max and #Quests or 1
end

local function GetTargetQuest()
    if Config.QuestIdx > 0 and Quests[Config.QuestIdx] then return Quests[Config.QuestIdx] end
    return Quests[GetAutoQuestIdx(GetPlayerLevel())]
end

local function IsAliveMob(m)
    if not m or not m.Parent then return false end
    local h = m:FindFirstChildOfClass("Humanoid")
    local r = m:FindFirstChild("HumanoidRootPart")
    return h ~= nil and r ~= nil and h.Health > 0
end

local function FindMob(name)
    local folder = Workspace:FindFirstChild("Enemies")
    local hrp = HRP()
    if not folder or not hrp then return nil end
    local best, bd
    for _, m in ipairs(folder:GetChildren()) do
        if m.Name == name and IsAliveMob(m) then
            local d = (m.HumanoidRootPart.Position - hrp.Position).Magnitude
            if not bd or d < bd then best, bd = m, d end
        end
    end
    if best then return best end
    local lname = name:lower()
    for _, m in ipairs(folder:GetChildren()) do
        if m.Name:lower():find(lname, 1, true) and IsAliveMob(m) then
            local d = (m.HumanoidRootPart.Position - hrp.Position).Magnitude
            if not bd or d < bd then best, bd = m, d end
        end
    end
    return best
end

local function FindSpawn(mobName)
    local wo = Workspace:FindFirstChild("_WorldOrigin")
    local es = wo and wo:FindFirstChild("EnemySpawns")
    local hrp = HRP()
    if not es or not hrp then return nil end
    local best, bd
    local lname = mobName:lower()
    for _, s in ipairs(es:GetChildren()) do
        if s.Name:lower():find(lname, 1, true) then
            local ok, pos = pcall(function() return s:GetPivot().Position end)
            if ok then
                local d = (pos - hrp.Position).Magnitude
                if not bd or d < bd then best, bd = pos, d end
            end
        end
    end
    return best
end

local function BossMatches(m, b)
    local mk = BossKey(m.Name)
    if mk == b.Key then return true end
    if #b.Key >= 4 and mk:find(b.Key, 1, true) then
        for _, o in ipairs(Bosses) do
            if o ~= b and #o.Key > #b.Key and o.Key:find(b.Key, 1, true) and mk:find(o.Key, 1, true) then
                return false
            end
        end
        return true
    end
    return false
end

local function FindBossModel(b)
    local lists = {}
    local en = Workspace:FindFirstChild("Enemies")
    if en then lists[#lists + 1] = en:GetChildren() end
    lists[#lists + 1] = Workspace:GetChildren()
    for _, l in ipairs(lists) do
        for _, m in ipairs(l) do
            if m:IsA("Model") and not Players:GetPlayerFromCharacter(m) and IsAliveMob(m) and BossMatches(m, b) then
                return m
            end
        end
    end
    return nil
end

local function FindBoss(questTable, lv)
    for _, b in ipairs(Bosses) do
        if b.Island == questTable and lv >= b.Min and (BossCooldown[b.Name] or 0) < os.clock() then
            local m = FindBossModel(b)
            if m then return b, m end
        end
    end
    return nil
end

local function ComputeBossText(base, lv)
    local list = {}
    for _, b in ipairs(Bosses) do
        if b.Island == base.Table then table.insert(list, b) end
    end
    if #list == 0 then return "ไม่มีบอสในเกาะนี้" end
    for _, b in ipairs(list) do
        if lv >= b.Min and FindBossModel(b) then return "เกิดแล้ว · " .. b.Name end
    end
    if lv < list[1].Min then return "เลเวลไม่ถึง (Lv " .. list[1].Min .. ")" end
    return "ยังไม่เกิด"
end

local function ReadQuestUI()
    local pg = LP:FindFirstChild("PlayerGui")
    local main = pg and pg:FindFirstChild("Main")
    local q = main and main:FindFirstChild("Quest")
    if not q or not q.Visible then return nil end
    local text, cur, max = "", nil, nil
    for _, d in ipairs(q:GetDescendants()) do
        if d:IsA("TextLabel") and d.Text ~= "" then
            text = text .. " " .. d.Text
            local a, b = d.Text:match("%((%d+)/(%d+)%)")
            if a then cur, max = tonumber(a), tonumber(b) end
        end
    end
    return {Text = text, Cur = cur, Max = max}
end

local function QuestHas(qi, name)
    return Norm(qi.Text):find(Norm(name), 1, true) ~= nil
end

local function EquipWeapon()
    local c, hum = LP.Character, Hum()
    if not c or not hum then return nil end
    for _, t in ipairs(c:GetChildren()) do
        if t:IsA("Tool") and t.ToolTip == Config.Weapon then return t end
    end
    local bp = LP:FindFirstChild("Backpack")
    if bp then
        for _, t in ipairs(bp:GetChildren()) do
            if t:IsA("Tool") and t.ToolTip == Config.Weapon then
                hum:EquipTool(t)
                return t
            end
        end
    end
    return nil
end

----------------------------------------------------------------
-- HOVER
----------------------------------------------------------------
local function EnsureHover(hrp)
    local bv = hrp:FindFirstChild("LrapX_Hover")
    if not bv then
        bv = Instance.new("BodyVelocity")
        bv.Name = "LrapX_Hover"
        bv.MaxForce = Vector3.new(1e9, 1e9, 1e9)
        bv.Velocity = Vector3.zero
        bv.Parent = hrp
    end
end

local function ReleaseHover()
    local c = LP.Character
    if not c then return end
    local hrp = c:FindFirstChild("HumanoidRootPart")
    if hrp then
        local bv = hrp:FindFirstChild("LrapX_Hover")
        if bv then bv:Destroy() end
        hrp.CanCollide = true
    end
    for _, n in ipairs({"Head", "Torso", "UpperTorso", "LowerTorso"}) do
        local p = c:FindFirstChild(n)
        if p then p.CanCollide = true end
    end
end

Track(RunService.Heartbeat:Connect(function()
    if not Running then return end
    if State.Collecting then return end
    local hrp = HRP()
    if not hrp then return end
    local target
    if State.Mob and IsAliveMob(State.Mob) then
        target = State.Mob.HumanoidRootPart.Position + Vector3.new(0, Config.HoverHeight + State.Lift, 0)
    elseif State.HoldPos then
        target = State.HoldPos
    end
    if target and Config.AutoFarm and Alive() then
        EnsureHover(hrp)
        hrp.CFrame = CFrame.new(target)
        hrp.AssemblyLinearVelocity = Vector3.zero
        for _, p in ipairs(LP.Character:GetDescendants()) do
            if p:IsA("BasePart") then p.CanCollide = false end
        end
        State.Hovering = true
    elseif State.Hovering then
        State.Hovering = false
        ReleaseHover()
    end
end))

----------------------------------------------------------------
-- FARM
----------------------------------------------------------------
local function GoToNPC(pos)
    local hrp = HRP()
    if hrp and (hrp.Position - pos).Magnitude > 12 then
        hrp.CFrame = CFrame.new(pos + Vector3.new(0, 3, 0))
        task.wait(0.4)
    end
end

local function FarmStep()
    if State.Collecting then return end
    if not Alive() then
        State.Mob, State.HoldPos = nil, nil
        SetStatus("รอเกิดใหม่...")
        return
    end
    if not QuestRemote then SetStatus("ไม่พบ QuestRequest remote") return end

    local lv = GetPlayerLevel()
    local base = GetTargetQuest()
    local goal = {Kind="Mob", Name=base.Mob, Table=base.Table, Number=base.Number, NPC=base.NPC, Lift=0}
    local boss
    if Config.AutoBoss then boss = FindBoss(base.Table, lv) end
    if boss then
        goal = {Kind="Boss", Name=boss.Name, Table=boss.Table, Number=boss.Number, NPC=boss.NPC, Lift=4, Boss=boss}
    end
    State.QuestText = goal.Kind == "Boss" and ("Boss · " .. goal.Name)
        or (goal.Name .. " · Lv " .. base.Min .. "-" .. base.Max)

    local key = goal.Table .. ":" .. goal.Number
    local qi = ReadQuestUI()
    local needTake = false

    if not qi then
        needTake = true
    elseif ActiveQuestKey ~= key then
        if QuestHas(qi, goal.Name) then
            ActiveQuestKey = key
        else
            State.Mob, State.HoldPos = nil, nil
            SetStatus("ยกเลิกเควสเก่า...")
            pcall(function() QuestRemote:InvokeServer("AbandonQuest") end)
            ActiveQuestKey = nil
            task.wait(0.5)
            needTake = true
        end
    end

    if needTake then
        State.Mob, State.HoldPos = nil, nil
        SetStatus("วาร์ปไป NPC เควส...")
        GoToNPC(goal.NPC)
        SetStatus("รับเควส: " .. goal.Name)
        pcall(function()
            QuestRemote:InvokeServer("StartQuest", {Number = goal.Number, Table = goal.Table})
        end)
        task.wait(0.9)
        if ReadQuestUI() then
            ActiveQuestKey = key
        elseif goal.Kind == "Boss" then
            BossCooldown[goal.Name] = os.clock() + 90
            SetStatus("รับเควสบอสไม่ได้ · ข้ามไปฟาร์มมอน")
        end
        return
    end

    local mob
    if goal.Kind == "Boss" then mob = FindBossModel(goal.Boss) else mob = FindMob(goal.Name) end

    if mob then
        State.Mob, State.Lift, State.HoldPos = mob, goal.Lift, nil
        SetStatus((goal.Kind == "Boss" and "ตีบอส: " or "ฟาร์ม: ") .. goal.Name)
        EquipWeapon()
    else
        State.Mob = nil
        local sp = FindSpawn(goal.Name)
        State.HoldPos = sp and (sp + Vector3.new(0, Config.HoverHeight + 5, 0)) or (goal.NPC + Vector3.new(0, 25, 35))
        SetStatus("รอมอนเกิด: " .. goal.Name)
    end
end

task.spawn(function()
    while Running do
        task.wait(0.25)
        if Config.AutoFarm then
            local ok, err = pcall(FarmStep)
            if not ok then SetStatus("เกิดข้อผิดพลาด (ดู F9)") warn("[LrapX] " .. tostring(err)) end
        else
            State.Mob, State.HoldPos = nil, nil
            SetStatus("ปิดอยู่")
        end
    end
end)

-- โจมตี: ใช้ tool:Activate() เท่านั้น
task.spawn(function()
    while Running do
        task.wait(math.max(Config.AttackDelay, 0.03))
        if Config.AutoFarm and State.Mob and IsAliveMob(State.Mob) and Alive() then
            local tool = EquipWeapon()
            if tool and tool.Parent == LP.Character then
                pcall(function() tool:Activate() end)
            end
        end
    end
end)

-- Auto Stats
task.spawn(function()
    while Running do
        task.wait(0.3)
        local any = false
        for _, s in ipairs(StatNames) do if Config.AutoStats[s] then any = true end end
        if any and StatRemote then
            local d = LP:FindFirstChild("Data")
            local pv = d and d:FindFirstChild("Points")
            local p = pv and tonumber(pv.Value)
            if p == nil or p > 0 then
                for _, s in ipairs(StatNames) do
                    if Config.AutoStats[s] then
                        pcall(function() StatRemote:FireServer(s, 1) end)
                    end
                end
            end
        end
    end
end)

----------------------------------------------------------------
-- FRUIT: ESP / วาร์ปไปเก็บ / สุ่มผล
----------------------------------------------------------------
local FruitESP = {}
local FruitSkip = setmetatable({}, {__mode = "k"})
local FruitInfo = {Count = 0, Msg = "ยังไม่เจอผลในแมพ"}
local RollInfo = {Msg = "-"}

local function ClearFruitESP()
    for f, e in pairs(FruitESP) do
        pcall(function() e.Gui:Destroy() end)
        pcall(function() e.HL:Destroy() end)
        FruitESP[f] = nil
    end
end

local function FruitPartOf(m)
    if m:IsA("BasePart") then return m end
    local h = m:FindFirstChild("Handle")
    if h and h:IsA("BasePart") then return h end
    if m:IsA("Model") and m.PrimaryPart then return m.PrimaryPart end
    return m:FindFirstChildWhichIsA("BasePart", true)
end

local function OnGround(f)
    if not f.Parent or not f:IsDescendantOf(Workspace) then return false end
    local ch = LP.Character
    if ch and f:IsDescendantOf(ch) then return false end
    return true
end

-- ผลที่หล่นในแมพ: Tool/Model/Part ใน Workspace ที่ชื่อมีคำว่า fruit (หรืออยู่ในโฟลเดอร์ชื่อมี fruit)
local function ScanFruits()
    local out = {}
    local function consider(m, inFolder)
        if not (m:IsA("Tool") or m:IsA("Model") or m:IsA("BasePart")) then return end
        if Players:GetPlayerFromCharacter(m) then return end
        if m:IsA("Model") and m:FindFirstChildOfClass("Humanoid") then return end
        if not inFolder and not m.Name:lower():find("fruit", 1, true) then return end
        local part = FruitPartOf(m)
        if not part then return end
        local okSize, big = pcall(function()
            if m:IsA("Model") then return m:GetExtentsSize().Magnitude > 40 end
            return part.Size.Magnitude > 25
        end)
        if okSize and big then return end
        out[#out + 1] = {Fruit = m, Part = part}
    end
    for _, m in ipairs(Workspace:GetChildren()) do
        if m:IsA("Folder") then
            if m.Name:lower():find("fruit", 1, true) then
                for _, c in ipairs(m:GetChildren()) do consider(c, true) end
            end
        else
            consider(m, false)
        end
    end
    return out
end

local function MakeFruitESP(fruit, part)
    local bb = Instance.new("BillboardGui")
    bb.Name = "LrapX_ESP"
    bb.Adornee = part
    bb.AlwaysOnTop = true
    bb.Size = UDim2.fromOffset(170, 40)
    bb.StudsOffset = Vector3.new(0, 3, 0)
    local tl = Instance.new("TextLabel")
    tl.BackgroundTransparency = 1
    tl.Size = UDim2.fromScale(1, 1)
    tl.Font = Enum.Font.Merriweather   -- ฟอนต์เดียวกับ UI
    tl.TextSize = 13
    tl.TextColor3 = Color3.fromRGB(255, 138, 96)
    tl.TextStrokeTransparency = 0.4
    tl.Text = fruit.Name
    tl.Parent = bb
    bb.Parent = part
    local hl = Instance.new("Highlight")
    hl.Name = "LrapX_HL"
    hl.Adornee = fruit:IsA("Tool") and part or fruit
    hl.FillColor = Color3.fromRGB(255, 138, 96)
    hl.OutlineColor = Color3.new(1, 1, 1)
    hl.FillTransparency = 0.6
    hl.DepthMode = Enum.HighlightDepthMode.AlwaysOnTop
    hl.Parent = part
    return {Gui = bb, HL = hl, Label = tl}
end

local function UpdateFruitESP(list)
    local hrp = HRP()
    local alive = {}
    for _, e in ipairs(list) do
        alive[e.Fruit] = true
        local esp = FruitESP[e.Fruit]
        if not esp or not esp.Gui.Parent then
            if esp then
                pcall(function() esp.Gui:Destroy() end)
                pcall(function() esp.HL:Destroy() end)
            end
            esp = MakeFruitESP(e.Fruit, e.Part)
            FruitESP[e.Fruit] = esp
        end
        local d = hrp and (e.Part.Position - hrp.Position).Magnitude or 0
        esp.Label.Text = e.Fruit.Name .. "\n[" .. math.floor(d) .. "m]"
    end
    for f, esp in pairs(FruitESP) do
        if not alive[f] then
            pcall(function() esp.Gui:Destroy() end)
            pcall(function() esp.HL:Destroy() end)
            FruitESP[f] = nil
        end
    end
end

local function PickNearestFruit(list)
    local hrp = HRP()
    local best, bd
    for _, e in ipairs(list) do
        if (FruitSkip[e.Fruit] or 0) < os.clock() and OnGround(e.Fruit) then
            local d = hrp and (e.Part.Position - hrp.Position).Magnitude or 0
            if not bd or d < bd then best, bd = e, d end
        end
    end
    return best
end

-- วาร์ปไปทับผล + แตะ/กด prompt (หยุดฟาร์มชั่วคราวระหว่างเก็บ)
local function CollectFruit(e)
    if State.Collecting then return end
    State.Collecting = true
    FruitInfo.Msg = "กำลังไปเก็บ: " .. e.Fruit.Name
    local okRun, err = pcall(function()
        for _ = 1, 5 do
            if not (Running and OnGround(e.Fruit) and e.Part.Parent and Alive()) then break end
            local hrp = HRP()
            if not hrp then break end
            hrp.CFrame = CFrame.new(e.Part.Position + Vector3.new(0, 2, 0))
            hrp.AssemblyLinearVelocity = Vector3.zero
            pcall(function()
                if firetouchinterest then
                    firetouchinterest(hrp, e.Part, 0)
                    firetouchinterest(hrp, e.Part, 1)
                end
                if fireproximityprompt then
                    for _, d in ipairs(e.Fruit:GetDescendants()) do
                        if d:IsA("ProximityPrompt") then fireproximityprompt(d) end
                    end
                end
            end)
            task.wait(0.5)
        end
    end)
    if not okRun then warn("[LrapX] " .. tostring(err)) end
    if OnGround(e.Fruit) then
        FruitSkip[e.Fruit] = os.clock() + 30
        FruitInfo.Msg = "เก็บไม่สำเร็จ (ข้าม 30 วิ): " .. e.Fruit.Name
    else
        FruitInfo.Msg = "เก็บแล้ว: " .. e.Fruit.Name
    end
    State.Collecting = false
end

local function CollectNow()
    task.spawn(function()
        if State.Collecting then return end
        local best = PickNearestFruit(ScanFruits())
        if best then CollectFruit(best) else FruitInfo.Msg = "ไม่มีผลให้เก็บ" end
    end)
end

task.spawn(function()
    local known = setmetatable({}, {__mode = "k"})
    while Running do
        task.wait(0.5)
        local ok, err = pcall(function()
            local list = ScanFruits()
            FruitInfo.Count = #list
            for _, e in ipairs(list) do
                if not known[e.Fruit] then
                    known[e.Fruit] = true
                    FruitInfo.Msg = "ผลเกิด: " .. e.Fruit.Name
                end
            end
            if Config.FruitESP then UpdateFruitESP(list) else ClearFruitESP() end
            if Config.AutoFruit and not State.Collecting and Alive() and #list > 0 then
                local best = PickNearestFruit(list)
                if best then CollectFruit(best) end
            end
        end)
        if not ok then warn("[LrapX] fruit: " .. tostring(err)) end
    end
end)

-- สุ่มผลปีศาจ: หา remote จากชื่อ แล้วเรียกแบบไม่มี argument (ต้องยืนยันด้วย Cobalt)
local function CallRemote(remote, ...)
    local args = table.pack(...)
    local done, ok, res = false, false, nil
    task.spawn(function()
        if remote:IsA("RemoteFunction") then
            ok, res = pcall(function() return remote:InvokeServer(table.unpack(args, 1, args.n)) end)
        else
            ok = pcall(function() remote:FireServer(table.unpack(args, 1, args.n)) end)
        end
        done = true
    end)
    local t = os.clock()
    while not done and Running and os.clock() - t < 4 do task.wait(0.05) end
    return done and ok, res
end

local function FindRollRemote()
    local best, bestScore = nil, 0
    for _, d in ipairs(RS:GetDescendants()) do
        if d:IsA("RemoteFunction") or d:IsA("RemoteEvent") then
            local n = d.Name:lower()
            local sc = 0
            if n:find("random", 1, true) and n:find("fruit", 1, true) then sc = 5
            elseif n:find("gacha", 1, true) then sc = 4
            elseif (n:find("roll", 1, true) or n:find("spin", 1, true)) and n:find("fruit", 1, true) then sc = 4
            elseif n:find("cousin", 1, true) or n:find("dealer", 1, true) then sc = 2
            end
            if sc > bestScore then best, bestScore = d, sc end
        end
    end
    return best
end

local function RollFruit()
    local remote = FindRollRemote()
    if not remote then
        RollInfo.Msg = "ไม่พบ remote สุ่มผล (ต้องจับด้วย Cobalt)"
        return
    end
    local ok, res = CallRemote(remote)
    print("[LrapX] roll", remote:GetFullName(), ok, res)
    RollInfo.Msg = (ok and "สุ่มแล้ว · " or "สุ่มไม่สำเร็จ · ") .. remote.Name .. " → " .. tostring(res)
end

task.spawn(function()
    local last = 0
    while Running do
        task.wait(0.5)
        if Config.AutoRoll and Alive() and os.clock() - last >= Config.RollInterval then
            last = os.clock()
            local ok, err = pcall(RollFruit)
            if not ok then RollInfo.Msg = "สุ่มผิดพลาด (ดู F9)" warn("[LrapX] " .. tostring(err)) end
        end
    end
end)

-- Auto Redeem Codes
-- ลิสต์โค้ดของเกมนี้ (ยังว่าง · ใส่ที่นี่ หรือใช้ปุ่ม Add / Scan Game ในหน้า Codes)
-- ตัวพิมพ์เล็กใหญ่และเว้นวรรคท้ายต้องตรงเป๊ะ
local GameCodes = {}

local MarketplaceService = game:GetService("MarketplaceService")
local GameName = "กำลังอ่านชื่อเกม..."
task.spawn(function()
    local ok, info = pcall(function() return MarketplaceService:GetProductInfo(game.PlaceId) end)
    if ok and type(info) == "table" and info.Name then
        GameName = tostring(info.Name) .. " (" .. tostring(game.PlaceId) .. ")"
    else
        GameName = "อ่านชื่อเกมไม่ได้ (PlaceId " .. tostring(game.PlaceId) .. ")"
    end
end)

local CodeInfo = {Msg = "ยังไม่ได้ส่ง"}
local Redeeming, PendingRun, Scanning = false, false, false

local function CodeList()
    local list, seen = {}, {}
    local function add(c)
        if not seen[c] then seen[c] = true list[#list + 1] = c end
    end
    for _, c in ipairs(GameCodes) do add(c) end
    for _, c in ipairs(Config.CustomCodes) do add(c) end
    return list
end

-- หา remote แลกโค้ดใน ReplicatedStorage (ชื่อมี redeem / promo / coupon / code)
local function FindRedeemRemote()
    local best, bestScore = nil, 0
    for _, d in ipairs(RS:GetDescendants()) do
        if d:IsA("RemoteFunction") or d:IsA("RemoteEvent") then
            local n = d.Name:lower()
            local sc = 0
            if n:find("redeem", 1, true) then sc = 4
            elseif n:find("promo", 1, true) or n:find("coupon", 1, true) then sc = 3
            elseif n == "code" or n == "codes" or n == "entercode" or n == "usecode" then sc = 2
            end
            if sc > bestScore then best, bestScore = d, sc end
        end
    end
    return best
end

-- สแกน ModuleScript ที่ชื่อเกี่ยวกับโค้ด เผื่อเกมเก็บลิสต์ไว้ฝั่งไคลเอนต์
local function LooksLikeCode(str)
    return type(str) == "string" and #str >= 3 and #str <= 32 and str:match("^[%w_%-]+$") ~= nil
end

local function CollectStrings(t, out, depth, seen)
    if depth > 3 or seen[t] then return end
    seen[t] = true
    local n = 0
    for k, v in pairs(t) do
        n += 1
        if n > 400 then break end
        if type(v) == "table" then
            if type(k) == "string" and LooksLikeCode(k) then out[k] = true end
            CollectStrings(v, out, depth + 1, seen)
        elseif type(v) == "string" then
            if LooksLikeCode(v) then out[v] = true end
        elseif type(v) ~= "function" and type(k) == "string" and LooksLikeCode(k) then
            out[k] = true
        end
    end
end

local function ScanGameForCodes()
    local mods, seenMod = {}, {}
    local function addMod(m)
        if not seenMod[m] then seenMod[m] = true mods[#mods + 1] = m end
    end
    for _, d in ipairs(RS:GetDescendants()) do
        if d:IsA("ModuleScript") then addMod(d) end
    end
    if getloadedmodules then
        local ok, lm = pcall(getloadedmodules)
        if ok and type(lm) == "table" then
            for _, m in ipairs(lm) do
                if typeof(m) == "Instance" and m:IsA("ModuleScript") then addMod(m) end
            end
        end
    end
    local out, checked = {}, 0
    for _, m in ipairs(mods) do
        local nm = m.Name:lower()
        local hit = nm:find("code", 1, true) or nm:find("redeem", 1, true) or nm:find("promo", 1, true) or nm:find("coupon", 1, true)
        if hit and not nm:find("decode", 1, true) and not nm:find("encode", 1, true) then
            checked += 1
            local ok, res = pcall(require, m)
            if ok and type(res) == "table" then pcall(CollectStrings, res, out, 1, {}) end
        end
    end
    local list = {}
    for c in pairs(out) do list[#list + 1] = c end
    table.sort(list)
    return list, checked
end

local function SendCode(remote, code)
    local done, ok, res = false, false, nil
    task.spawn(function()
        if remote:IsA("RemoteFunction") then
            ok, res = pcall(function() return remote:InvokeServer(code) end)
        else
            ok = pcall(function() remote:FireServer(code) end)
        end
        done = true
    end)
    local t = os.clock()
    while not done and Running and os.clock() - t < 4 do task.wait(0.05) end
    return done and ok, res
end

local function RedeemCodes(force)
    if Redeeming then PendingRun = true return end
    Redeeming = true
    task.spawn(function()
        local okRun, err = pcall(function()
            local remote = FindRedeemRemote()
            if not remote then
                CodeInfo.Msg = "ไม่พบ Redeem remote (เช็คชื่อด้วย Cobalt)"
                return
            end
            local todo = {}
            for _, c in ipairs(CodeList()) do
                if force or not Config.Redeemed[c] then todo[#todo + 1] = c end
            end
            if #todo == 0 then
                CodeInfo.Msg = "ไม่มีโค้ดใหม่ให้ส่ง"
                return
            end
            local sent = 0
            for i, code in ipairs(todo) do
                if not Running then break end
                CodeInfo.Msg = string.format("กำลังส่ง %d/%d: %s", i, #todo, code)
                local ok, res = SendCode(remote, code)
                print("[LrapX] redeem", "[" .. code .. "]", ok, res)
                if ok then
                    sent += 1
                    Config.Redeemed[code] = true
                end
                task.wait(1.2)
            end
            Save()
            CodeInfo.Msg = string.format("ส่งแล้ว %d/%d โค้ด · ผลจริงดูใน F9", sent, #todo)
        end)
        if not okRun then CodeInfo.Msg = "เกิดข้อผิดพลาด (ดู F9)" warn("[LrapX] " .. tostring(err)) end
        Redeeming = false
        if PendingRun and Running then
            PendingRun = false
            RedeemCodes(false)
        end
    end)
end

local function ScanAndRedeem()
    if Scanning then return end
    Scanning = true
    CodeInfo.Msg = "กำลังสแกนหาโค้ดในเกม..."
    task.spawn(function()
        local ok, list, checked = pcall(ScanGameForCodes)
        if not ok then
            CodeInfo.Msg = "สแกนผิดพลาด (ดู F9)"
            warn("[LrapX] " .. tostring(list))
        elseif #list == 0 then
            CodeInfo.Msg = string.format("สแกน %d โมดูลแล้ว ไม่พบโค้ด (น่าจะเก็บฝั่งเซิร์ฟเวอร์)", checked)
        elseif #list > 60 then
            CodeInfo.Msg = string.format("พบ %d รายการ เยอะผิดปกติ (น่าจะไม่ใช่โค้ด) · ไม่ส่งอัตโนมัติ", #list)
            print("[LrapX] scan result:", table.concat(list, ", "))
        else
            local have = {}
            for _, c in ipairs(Config.CustomCodes) do have[c] = true end
            for _, c in ipairs(list) do
                if not have[c] then table.insert(Config.CustomCodes, c) end
            end
            Save()
            print("[LrapX] scan result:", table.concat(list, ", "))
            CodeInfo.Msg = string.format("สแกนเจอ %d โค้ด · กำลังส่ง", #list)
            RedeemCodes(false)
        end
        Scanning = false
    end)
end

----------------------------------------------------------------
-- CANDY (อีเว้นคริสต์มาส)
----------------------------------------------------------------
-- รายการแลก/ราคามาจากเว็บไกด์ ยังไม่ได้ยืนยันในเกม · ราคาไม่ตรงให้แก้เลข Cost ตรงนี้ได้เลย
-- Args = พารามิเตอร์ที่ส่งให้ CommF_:InvokeServer เวลาแลก (ยังเป็นค่าเดา ต้องยืนยันด้วย Cobalt)
-- วิธีเช็ค: ไปแลกของจริง 1 ครั้งด้วยมือ แล้วดูว่า Cobalt จับ CommF_ ส่งอะไร ก็เอามาแก้ Args ตรงนี้
local CandyShop = {
    {Name = "2x EXP 15 นาที",       Cost = 50,  Args = {"Candies", "Buy", 1}},
    {Name = "Stats Refund",         Cost = 75,  Args = {"Candies", "Buy", 2}},
    {Name = "Race Reroll",          Cost = 100, Args = {"Candies", "Buy", 3}},
    {Name = "Winter Gacha 1 ครั้ง", Cost = 100, Args = {"Candies", "Buy", 4}},
}

local CandyObj, CandyLastSearch = nil, 0
local function CandyNameMatch(n)
    n = tostring(n):lower()
    return (n:find("candy", 1, true) or n:find("candies", 1, true)) and not n:find("corn", 1, true)
end

local function GetCandy()
    if CandyObj and CandyObj.Parent then return tonumber(CandyObj.Value) end
    CandyObj = nil
    -- เช็ค attribute ก่อน
    for _, inst in ipairs({LP, LP:FindFirstChild("Data")}) do
        if inst then
            for k, v in pairs(inst:GetAttributes()) do
                if type(v) == "number" and CandyNameMatch(k) then return v end
            end
        end
    end
    -- สแกนหา IntValue/NumberValue ชื่อ candy (จำกัดทุก 5 วิ กันหน่วง)
    if os.clock() - CandyLastSearch < 5 then return nil end
    CandyLastSearch = os.clock()
    for _, d in ipairs(LP:GetDescendants()) do
        if (d:IsA("IntValue") or d:IsA("NumberValue")) and CandyNameMatch(d.Name) then
            CandyObj = d
            print("[LrapX] candy value:", d:GetFullName())
            return tonumber(d.Value)
        end
    end
    return nil
end

local CandyInfo = {Msg = "พร้อมแลก"}
local Exchanging = false

local function DumpValue(v, d)
    d = d or 0
    if type(v) == "table" then
        if d >= 3 then return "{...}" end
        local parts, n = {}, 0
        for k, x in pairs(v) do
            n += 1
            if n > 25 then parts[#parts + 1] = "..." break end
            parts[#parts + 1] = tostring(k) .. "=" .. DumpValue(x, d + 1)
        end
        return "{" .. table.concat(parts, ", ") .. "}"
    end
    return tostring(v)
end

local function GetCommF()
    local r = Remotes and Remotes:FindFirstChild("CommF_")
    return r
end

-- หา NPC แลก Candy (Magic Elf) ในแมพ แล้วเก็บ cache ไว้
local CandyNPC, CandyNPCSearch = nil, 0
local function FindCandyNPC()
    if CandyNPC and CandyNPC.Parent then return CandyNPC end
    CandyNPC = nil
    if os.clock() - CandyNPCSearch < 3 then return nil end
    CandyNPCSearch = os.clock()
    local function isElf(m)
        local n = m.Name:lower():gsub("[^%a]", "")
        return n == "magicelf" or n:find("magicelf", 1, true) ~= nil
    end
    local npcs = Workspace:FindFirstChild("NPCs")
    if npcs then
        for _, m in ipairs(npcs:GetDescendants()) do
            if m:IsA("Model") and isElf(m) then CandyNPC = m return m end
        end
    end
    for _, m in ipairs(Workspace:GetDescendants()) do
        if m:IsA("Model") and isElf(m) and not Players:GetPlayerFromCharacter(m) then
            CandyNPC = m
            return m
        end
    end
    return nil
end

local function ExchangeCandy(item)
    if Exchanging then return end
    local candy = GetCandy()
    if candy and candy < item.Cost then
        CandyInfo.Msg = "Candy ไม่พอสำหรับ " .. item.Name
        return
    end
    local remote = GetCommF()
    if not remote then CandyInfo.Msg = "ไม่พบ CommF_ remote" return end
    if not item.Args then CandyInfo.Msg = "ยังไม่ได้ตั้ง Args (จับด้วย Cobalt)" return end
    if not Alive() then CandyInfo.Msg = "ตัวละครตายอยู่ รอเกิดใหม่ก่อน" return end

    Exchanging = true
    CandyInfo.Msg = "กำลังหา NPC แลก Candy..."
    task.spawn(function()
        local prevCF
        local okRun, err = pcall(function()
            local npc = FindCandyNPC()
            if not npc then
                CandyInfo.Msg = "ไม่พบ NPC Magic Elf ในแมพนี้ (ต้องอยู่ทะเลที่มีเกาะ North Pole)"
                return
            end
            local hrp = HRP()
            if not hrp then return end
            local okPos, pos = pcall(function() return npc:GetPivot().Position end)
            if not okPos then CandyInfo.Msg = "อ่านตำแหน่ง NPC ไม่ได้" return end

            State.Collecting = true -- หยุดฟาร์ม/ลอยชั่วคราว
            prevCF = hrp.CFrame
            CandyInfo.Msg = "วาร์ปไปหา Magic Elf..."
            hrp.CFrame = CFrame.new(pos + Vector3.new(0, 3, 5))
            hrp.AssemblyLinearVelocity = Vector3.zero
            task.wait(0.8)

            -- เผื่อ NPC ใช้ prompt / click ในการเปิดร้าน
            pcall(function()
                for _, d in ipairs(npc:GetDescendants()) do
                    if fireproximityprompt and d:IsA("ProximityPrompt") then fireproximityprompt(d) end
                    if fireclickdetector and d:IsA("ClickDetector") then fireclickdetector(d) end
                end
            end)
            task.wait(0.4)

            CandyInfo.Msg = "กำลังแลก: " .. item.Name
            local before = GetCandy()
            local ok, res = CallRemote(remote, table.unpack(item.Args))
            print("[LrapX] candy exchange", item.Name, ok, DumpValue(res))
            task.wait(0.6)
            local after = GetCandy()
            if before and after and after < before then
                CandyInfo.Msg = string.format("แลกสำเร็จ · %s (-%d Candy)", item.Name, before - after)
            elseif ok then
                CandyInfo.Msg = "ส่งคำสั่งแล้วแต่ Candy ไม่ลด · Args น่าจะผิด · F9: " .. DumpValue(res):sub(1, 40)
            else
                CandyInfo.Msg = "แลกไม่สำเร็จ · เช็ค Args ด้วย Cobalt"
            end
        end)
        -- วาร์ปกลับที่เดิม
        pcall(function()
            local hrp = HRP()
            if hrp and prevCF then
                hrp.CFrame = prevCF
                hrp.AssemblyLinearVelocity = Vector3.zero
            end
        end)
        State.Collecting = false
        if not okRun then
            CandyInfo.Msg = "เกิดข้อผิดพลาด (ดู F9)"
            warn("[LrapX] " .. tostring(err))
        end
        Exchanging = false
    end)
end

-- ดูรายการร้านแลก Candy จากเซิร์ฟเวอร์ (ผลปริ้นใน F9) เอาไว้เช็ค Args/ราคา
local function CheckCandyShop()
    local remote = GetCommF()
    if not remote then CandyInfo.Msg = "ไม่พบ CommF_ remote" return end
    CandyInfo.Msg = "กำลังขอรายการร้านแลก..."
    task.spawn(function()
        local ok, res = CallRemote(remote, "Candies", "Check")
        print("[LrapX] candy shop check", ok, DumpValue(res))
        CandyInfo.Msg = ok and ("ได้รายการแล้ว ดูใน F9 · " .. DumpValue(res):sub(1, 50)) or "ขอรายการไม่สำเร็จ"
    end)
end

----------------------------------------------------------------
-- BELI / ชม.
----------------------------------------------------------------
local BeliObj, BeliSearch = nil, 0
local function GetBeli()
    if BeliObj and BeliObj.Parent then return tonumber(BeliObj.Value) end
    BeliObj = nil
    local d = LP:FindFirstChild("Data")
    local v = d and d:FindFirstChild("Beli")
    if not v then
        local ls = LP:FindFirstChild("leaderstats")
        v = ls and (ls:FindFirstChild("Beli") or ls:FindFirstChild("Money") or ls:FindFirstChild("Cash"))
    end
    if v and (v:IsA("IntValue") or v:IsA("NumberValue")) then
        BeliObj = v
        return tonumber(v.Value)
    end
    if os.clock() - BeliSearch < 5 then return nil end
    BeliSearch = os.clock()
    for _, x in ipairs(LP:GetDescendants()) do
        if x:IsA("IntValue") or x:IsA("NumberValue") then
            local n = x.Name:lower()
            if n == "beli" or n == "money" or n == "cash" then
                BeliObj = x
                print("[LrapX] beli value:", x:GetFullName())
                return tonumber(x.Value)
            end
        end
    end
    return nil
end

-- นับเฉพาะเงินที่เพิ่มขึ้นตอนเปิด Auto Farm (ใช้จ่ายไม่ลดยอด) ÷ เวลาที่ฟาร์มจริง
local Money = {Gained = 0, Last = nil, FarmSecs = 0, T = nil}
local function FmtNum(n)
    n = n or 0
    local out
    if n >= 1e9 then out = string.format("%.1fB", n / 1e9)
    elseif n >= 1e6 then out = string.format("%.1fM", n / 1e6)
    elseif n >= 1e3 then out = string.format("%.1fK", n / 1e3)
    else out = tostring(math.floor(n)) end
    return (out:gsub("%.0([KMB])", "%1"))
end
local function BeliRate()
    if Money.FarmSecs < 20 then return nil end
    return Money.Gained / (Money.FarmSecs / 3600)
end

-- Anti-AFK
Track(LP.Idled:Connect(function()
    pcall(function()
        VirtualUser:CaptureController()
        VirtualUser:ClickButton2(Vector2.new())
    end)
end))

----------------------------------------------------------------
-- UI  (ห่อทั้งส่วน UI ไว้ในฟังก์ชัน เพื่อไม่ให้ local ชั้นนอกสุดเกิน 200 ตัว)
----------------------------------------------------------------
print("[LrapX] 4/5 logic loaded, building UI...")
local function LrapX_BuildUI()
local C = {
    Background = Color3.fromRGB(8, 19, 15),      -- เขียวสนเข้ม
    Sidebar    = Color3.fromRGB(14, 34, 27),
    Panel      = Color3.fromRGB(15, 28, 23),
    Panel2     = Color3.fromRGB(23, 42, 34),
    Text       = Color3.fromRGB(252, 244, 228),  -- ขาวครีมอุ่น
    SubText    = Color3.fromRGB(150, 192, 170),  -- เขียวมินต์อ่อน
    Stroke     = Color3.fromRGB(54, 92, 73),
    Accent     = Color3.fromRGB(198, 42, 54),    -- แดงคริสต์มาส
    Accent2    = Color3.fromRGB(242, 192, 94),   -- ทอง
    Off        = Color3.fromRGB(46, 70, 60),
    Good       = Color3.fromRGB(98, 224, 140),
}
-- ฟอนต์ทั้ง UI เปลี่ยนที่นี่ที่เดียว: ตัวอังกฤษเป็น serif แบบในรูป · ภาษาไทยจะใช้ฟอนต์ไทย fallback ของ Roblox เอง
-- (ถ้าอยากลองตัวอื่น เช่น Enum.Font.Antique หรือ Enum.Font.Garamond แก้บรรทัดเดียวนี้)
local UIFont = Enum.Font.Merriweather
local GB, GM, GR, GK, GS = UIFont, UIFont, UIFont, UIFont, UIFont

local function make(className, props, parent)
    local o = Instance.new(className)
    for k, v in pairs(props or {}) do o[k] = v end
    o.Parent = parent
    return o
end

local function corner(p, r)
    make("UICorner", {CornerRadius = UDim.new(0, r or 8)}, p)
end

local function stroke(p, color, th, tr)
    return make("UIStroke", {Color = color or C.Stroke, Thickness = th or 1, Transparency = tr or 0}, p)
end

local function label(parent, name, text, size, pos, ts, color, font)
    return make("TextLabel", {
        Name = name, Size = size, Position = pos, BackgroundTransparency = 1, Text = text,
        TextColor3 = color or C.Text, TextSize = ts or 14, Font = font or GR,
        TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Center,
        TextTruncate = Enum.TextTruncate.AtEnd,
    }, parent)
end

-- จำเป้าหมายของ tween ล่าสุดของแต่ละ property ไว้ เพื่อให้ตอนเฟดทั้งหน้าต่างจบ ค่าที่ tween อื่นตั้งไว้ไม่ถูกทับด้วยค่าเก่า
local TweenGoal = setmetatable({}, {__mode = "k"})
local function NoteGoal(o, props, dur)
    local g = TweenGoal[o]
    if not g then g = {} TweenGoal[o] = g end
    local e = os.clock() + dur
    for k, v in pairs(props) do g[k] = {v = v, e = e} end
end

local function Tw(o, props, t)
    if not o or not o.Parent then return end
    NoteGoal(o, props, t or 0.18)
    TweenService:Create(o, TweenInfo.new(t or 0.18, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), props):Play()
end

-- tween แบบนุ่ม ๆ (ใช้กับย่อ/ขยายหน้าต่าง) · คืน tween เพื่อให้ Cancel ได้
local function TwSmooth(o, props, t, style, dir)
    if not o or not o.Parent then return nil end
    NoteGoal(o, props, t or 0.35)
    local tw = TweenService:Create(o, TweenInfo.new(t or 0.35, style or Enum.EasingStyle.Quint, dir or Enum.EasingDirection.Out), props)
    tw:Play()
    return tw
end

----------------------------------------------------------------
-- ตัวอักษรทุกตัว: ขาว + เฉดดำด้านล่าง (UIGradient แนวตั้ง) · ปรับตามความสูงของตัวอักษรจริง
----------------------------------------------------------------
local WHITE = Color3.new(1, 1, 1)
local SHADE = Color3.fromRGB(40, 40, 40)      -- สีเฉดล่างสุดของตัวอักษร (ยิ่งเข้มยิ่งดำ)

-- (เดิมใช้ไล่สีทอง-แดงที่หัวข้อ) ตอนนี้ทุกข้อความใช้เฉดขาว→ดำเหมือนกันผ่าน StyleText ด้านล่าง จึงไม่ต้องทำอะไรที่นี่
local function Grad() return nil end

-- จุดไล่สี: a..b = ช่วงความสูงของตัวอักษรในกรอบ (0..1) · strength = ความเข้มของเฉด (0..1)
local function ShadeKeys(a, b, strength)
    local EPS = 0.002
    local endCol = WHITE:Lerp(SHADE, strength)
    local t2 = math.clamp(a + (b - a) * 0.3, EPS, 1 - 3 * EPS)
    local t3 = math.clamp(b, t2 + EPS, 1 - EPS)
    return {
        ColorSequenceKeypoint.new(0, WHITE),
        ColorSequenceKeypoint.new(t2, WHITE),
        ColorSequenceKeypoint.new(t3, endCol),
        ColorSequenceKeypoint.new(1, endCol),
    }
end

local ShadeKey = setmetatable({}, {__mode = "k"})
local function FitShade(d, g)
    if not g.Parent then return end
    local h = d.AbsoluteSize.Y
    local a, b = 0.12, 1
    local multi = false
    if h >= 4 then
        local th = d.TextBounds.Y
        if th <= 0 then th = d.TextSize * 1.25 end
        multi = th > d.TextSize * 1.9
        local ratio = math.min(th / h, 1)
        local ya = d.TextYAlignment
        if ya == Enum.TextYAlignment.Top then a, b = 0, ratio
        elseif ya == Enum.TextYAlignment.Bottom then a, b = 1 - ratio, 1
        else a, b = (1 - ratio) / 2, (1 + ratio) / 2 end
    end
    local strength = math.clamp((d.TextSize - 9) / 14, 0.55, 1)
    if multi then strength *= 0.6 end
    local key = string.format("%.3f|%.3f|%.2f", a, b, strength)
    if ShadeKey[g] == key then return end
    ShadeKey[g] = key
    g.Color = ColorSequence.new(ShadeKeys(a, b, strength))
end

local Styled = setmetatable({}, {__mode = "k"})
local function StyleText(d)
    if Styled[d] then return end
    if d.Text == "" and not d:IsA("TextBox") then return end   -- ปุ่ม/กรอบที่ไม่มีข้อความ
    Styled[d] = true
    for _, c in ipairs(d:GetChildren()) do
        if c:IsA("UIGradient") then c:Destroy() end
    end
    local secondary = (d.TextColor3 == C.SubText)             -- ข้อความรอง: ยังขาวเหมือนกัน แต่จางลงนิดหน่อย
    d.TextColor3 = WHITE
    if secondary then d.TextTransparency = 0.32 end
    if d:IsA("TextBox") then d.PlaceholderColor3 = Color3.fromRGB(196, 202, 199) end
    local g = make("UIGradient", {Rotation = 90}, d)
    FitShade(d, g)
    d:GetPropertyChangedSignal("AbsoluteSize"):Connect(function() FitShade(d, g) end)
    d:GetPropertyChangedSignal("TextBounds"):Connect(function() FitShade(d, g) end)
end

----------------------------------------------------------------
-- เฟดทั้งกลุ่ม (ย่อ/ขยาย/สลับแท็บ/ซ่อน-แสดง): จำค่าโปร่งใสเดิมของทุกชิ้น แล้วไล่เข้า/ออกพร้อมกันแบบสมูท
----------------------------------------------------------------
local ActiveFades = {}

local function FadeProps(inst)
    if inst:IsA("UIStroke") then return {"Transparency"} end
    if inst:IsA("ScrollingFrame") then return {"BackgroundTransparency", "ScrollBarImageTransparency"} end
    if inst:IsA("TextLabel") or inst:IsA("TextButton") or inst:IsA("TextBox") then return {"BackgroundTransparency", "TextTransparency"} end
    if inst:IsA("ImageLabel") or inst:IsA("ImageButton") then return {"BackgroundTransparency", "ImageTransparency"} end
    if inst:IsA("GuiObject") then return {"BackgroundTransparency"} end
    return nil
end

local function CollectFade(root)
    local list = {}
    local function add(inst)
        local props = FadeProps(inst)
        if props then
            local base = {}
            for _, p in ipairs(props) do base[p] = inst[p] end
            list[#list + 1] = {inst = inst, props = props, base = base}
        end
    end
    add(root)
    for _, d in ipairs(root:GetDescendants()) do add(d) end
    return list
end

-- fadeIn = true: จากโปร่งใสเต็ม -> ค่าเดิม · false: จากค่าเดิม -> โปร่งใสเต็ม แล้วเรียก done (เช่นซ่อนวัตถุ) ก่อนคืนค่าเดิม
local function FadeTree(root, fadeIn, dur, done)
    local prev = ActiveFades[root]
    if prev then prev.Finish() end
    local list = CollectFade(root)
    local finished, conn = false, nil
    local t0 = os.clock()
    local handle = {}
    local function apply(a)   -- a = 1 เห็นเต็ม · 0 โปร่งใสเต็ม
        for _, r in ipairs(list) do
            local inst = r.inst
            if inst.Parent then
                for _, p in ipairs(r.props) do
                    local b = r.base[p]
                    inst[p] = b + (1 - b) * (1 - a)
                end
            end
        end
    end
    function handle.Finish()
        if finished then return end
        finished = true
        if conn then conn:Disconnect() end
        if ActiveFades[root] == handle then ActiveFades[root] = nil end
        if done then pcall(done) end
        -- คืนค่าเดิม · ถ้ามี tween อื่นตั้งเป้าหมายของ property นี้ไว้ระหว่าง/ก่อนเฟดจบ ให้ใช้เป้าหมายนั้นแทนค่าเก่า
        for _, r in ipairs(list) do
            local goals = TweenGoal[r.inst]
            if goals then
                for _, p in ipairs(r.props) do
                    local g = goals[p]
                    if g and g.e >= t0 and type(g.v) == "number" then r.base[p] = g.v end
                end
            end
        end
        apply(1)
    end
    ActiveFades[root] = handle
    apply(fadeIn and 0 or 1)
    conn = RunService.Heartbeat:Connect(function()
        if not Running then handle.Finish() return end
        local k = math.clamp((os.clock() - t0) / dur, 0, 1)
        local e = fadeIn and (1 - (1 - k) ^ 3) or (k * k * (3 - 2 * k))
        apply(fadeIn and e or (1 - e))
        if k >= 1 then handle.Finish() end
    end)
    return handle
end

-- ปุ่ม hover
local function Hover(b, base, over)
    b.MouseEnter:Connect(function() Tw(b, {BackgroundColor3 = over}, 0.12) end)
    b.MouseLeave:Connect(function() Tw(b, {BackgroundColor3 = base}, 0.15) end)
end

-- ไอคอนแบบเส้นบาง (line icon) วาดเองจากรูปทรง ไม่ต้องพึ่ง asset ID / อิโมจิ · พิกัดทั้งหมด 0..1 ของกรอบไอคอน
local function MakeIcon(parent, kind, px, x, y)
    local box = make("Frame", {Name = "Icon", Size = UDim2.fromOffset(px, px), Position = UDim2.fromOffset(x, y), BackgroundTransparency = 1, BorderSizePixel = 0}, parent)
    local fills, strokes = {}, {}
    local th = math.max(1.4, px * 0.085)

    -- เส้นตรง ปลายมน
    local function line(x1, y1, x2, y2, w)
        local t = w or th
        local dx, dy = (x2 - x1) * px, (y2 - y1) * px
        local f = make("Frame", {
            AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale((x1 + x2) / 2, (y1 + y2) / 2),
            Size = UDim2.fromOffset(math.sqrt(dx * dx + dy * dy) + t, t),
            Rotation = math.deg(math.atan2(dy, dx)), BackgroundColor3 = WHITE, BorderSizePixel = 0,
        }, box)
        make("UICorner", {CornerRadius = UDim.new(0.5, 0)}, f)
        fills[#fills + 1] = f
    end
    -- กรอบเส้น (สี่เหลี่ยมมุมมน / วงรี) ไม่ทึบ
    local function outline(cx, cy, w, h, r, rot)
        local f = make("Frame", {
            AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(cx, cy),
            Size = UDim2.fromOffset(math.max(1, w * px - th), math.max(1, h * px - th)),
            Rotation = rot or 0, BackgroundTransparency = 1, BorderSizePixel = 0,
        }, box)
        make("UICorner", {CornerRadius = UDim.new(0, r * px)}, f)
        strokes[#strokes + 1] = make("UIStroke", {Color = WHITE, Thickness = th, ApplyStrokeMode = Enum.ApplyStrokeMode.Border}, f)
    end
    local function circle(cx, cy, d) outline(cx, cy, d, d, d / 2) end

    if kind == "bars" then            -- กราฟสถิติ
        line(0.16, 0.14, 0.16, 0.86) line(0.16, 0.86, 0.9, 0.86)
        line(0.3, 0.62, 0.46, 0.44) line(0.46, 0.44, 0.6, 0.56) line(0.6, 0.56, 0.84, 0.24)
    elseif kind == "sword" then       -- ดาบ
        line(0.34, 0.66, 0.84, 0.16, th * 1.5)
        line(0.2, 0.52, 0.48, 0.8)
        line(0.31, 0.69, 0.14, 0.86)
    elseif kind == "fruit" then       -- ผลไม้
        circle(0.5, 0.6, 0.62)
        line(0.5, 0.3, 0.5, 0.14)
        outline(0.68, 0.17, 0.26, 0.13, 0.065, -25)
    elseif kind == "up" then          -- ลูกศรขึ้นสองชั้น
        line(0.2, 0.46, 0.5, 0.2) line(0.5, 0.2, 0.8, 0.46)
        line(0.2, 0.78, 0.5, 0.52) line(0.5, 0.52, 0.8, 0.78)
    elseif kind == "gift" then        -- กล่องของขวัญ
        outline(0.5, 0.7, 0.78, 0.46, 0.06)
        outline(0.5, 0.4, 0.92, 0.2, 0.05)
        line(0.5, 0.3, 0.5, 0.93)
        outline(0.36, 0.16, 0.24, 0.13, 0.065, -28)
        outline(0.64, 0.16, 0.24, 0.13, 0.065, 28)
    elseif kind == "gear" then        -- เฟือง
        circle(0.5, 0.5, 0.52)
        circle(0.5, 0.5, 0.2)
        for k = 0, 7 do
            local a = math.rad(k * 45)
            line(0.5 + 0.3 * math.cos(a), 0.5 + 0.3 * math.sin(a), 0.5 + 0.43 * math.cos(a), 0.5 + 0.43 * math.sin(a), th * 1.8)
        end
    elseif kind == "candy" then       -- ลูกอม
        circle(0.5, 0.5, 0.46)
        line(0.28, 0.5, 0.06, 0.3) line(0.06, 0.3, 0.06, 0.7) line(0.06, 0.7, 0.28, 0.5)
        line(0.72, 0.5, 0.94, 0.3) line(0.94, 0.3, 0.94, 0.7) line(0.94, 0.7, 0.72, 0.5)
    else
        circle(0.5, 0.5, 0.5)
    end
    return function(color)
        for _, f in ipairs(fills) do f.BackgroundColor3 = color end
        for _, st in ipairs(strokes) do st.Color = color end
    end, box
end

-- ScreenGui
local Gui = make("ScreenGui", {Name = "LrapX_UI", ResetOnSpawn = false, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, DisplayOrder = 999})
pcall(function() Gui.IgnoreGuiInset = true end)

local function KillStale(parent)
    if parent then
        local o = parent:FindFirstChild("LrapX_UI")
        if o then o:Destroy() end
    end
end
pcall(function() KillStale(CoreGui) end)
pcall(function() KillStale(gethui and gethui()) end)
pcall(function() KillStale(LP:FindFirstChild("PlayerGui")) end)

do
    local ok = pcall(function() Gui.Parent = (gethui and gethui()) or CoreGui end)
    if not ok or not Gui.Parent then Gui.Parent = LP:WaitForChild("PlayerGui") end
end

-- Cleanup
local function Cleanup()
    Running = false
    Config.AutoFarm = false
    for _, c in ipairs(Conns) do pcall(function() c:Disconnect() end) end
    pcall(ReleaseHover)
    pcall(ClearFruitESP)
    pcall(function() Gui:Destroy() end)
    env.LrapX_Cleanup = nil
end
env.LrapX_Cleanup = Cleanup

-- ขนาดหน้าต่าง
local cam = Workspace.CurrentCamera
local vp = cam and cam.ViewportSize or Vector2.new(1280, 720)
local NormalSize = Vector2.new(math.min(1060, vp.X - 30), math.min(500, vp.Y - 30))
local LargeSize  = Vector2.new(math.min(1200, vp.X - 20), math.min(580, vp.Y - 20))
local SideW = NormalSize.X < 900 and 190 or 232
local TOP = 56
local Collapsed, Large = false, false

local Main = make("Frame", {
    Name = "MainFrame",
    Size = UDim2.fromOffset(NormalSize.X, NormalSize.Y),
    AnchorPoint = Vector2.new(0.5, 0),
    Position = UDim2.new(0.5, 0, 0, math.max(8, (vp.Y - NormalSize.Y) / 2)),
    BackgroundColor3 = WHITE, BackgroundTransparency = 0.05,
    BorderSizePixel = 0, ClipsDescendants = true, Active = true,
}, Gui)
stroke(Main, C.Stroke, 1, 0.15)
-- พื้นหลังไล่เฉดเขียวสน เฉียงจากซ้ายบนไปขวาล่าง
make("UIGradient", {Rotation = 55, Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, Color3.fromRGB(34, 78, 61)),
    ColorSequenceKeypoint.new(0.55, Color3.fromRGB(14, 33, 26)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(7, 15, 12)),
})}, Main)
local MainScale = make("UIScale", {Scale = 1}, Main)   -- ใช้ตอนย่อ/ขยาย (ย่อเข้าหาแถบด้านบนตรงกลาง)

-- หิมะตก (วาดเองจากรูปทรง ไม่ใช้อิโมจิ) · ทำให้สมจริงขึ้น:
--   * หลายระยะลึก: เม็ดไกลเล็ก/จาง/ช้า  เม็ดใกล้ใหญ่/ชัด/เร็ว (ขยับต่างกันให้เกิดมิติ)
--   * ลมเปลี่ยนตามเวลาและกระโชกเป็นช่วง ๆ  เม็ดใกล้โดนลมมากกว่าเม็ดไกล
--   * แต่ละเม็ดส่ายซ้ายขวาด้วยจังหวะต่างกัน (ซ้อน 2 คลื่น) และความเร็วตกแกว่งเล็กน้อย
--   * เกล็ดผลึก 6 แฉกบางเม็ดหมุนช้า ๆ  และมีเม็ดเบลอใหญ่ ๆ ลอยอยู่หน้าสุดแบบกล้องไม่โฟกัส
local rng = Random.new()
local SNOW_WHITE = Color3.fromRGB(240, 248, 255)

local function Lerp(a, b, t) return a + (b - a) * t end

local function WindAt(t)
    local gust = 1 + 0.6 * math.noise(t * 0.45, 11.3)
    return (math.noise(t * 0.09, 4.2) * 70 + math.sin(t * 0.31) * 8) * gust
end

-- cfg: Count, ZMin, ZMax (0 = ไกล, 1 = ใกล้), SizeMin, SizeMax, VMin, VMax (px/วิ), W, H (ขนาดโดยประมาณตอนเริ่ม)
--      PadX (ขอบที่ไม่ให้เม็ดเข้า), Wind, Speed, Sway (ตัวคูณ), Crystals (โอกาสเป็นเกล็ดผลึก), Soft (เม็ดเบลอ)
local function NewSnow(layer, cfg)
    local sys = {
        Layer = layer, Flakes = {},
        PadX = cfg.PadX or -14, Wind = cfg.Wind or 1, Speed = cfg.Speed or 1, Sway = cfg.Sway or 1,
    }
    local lo, hi = sys.PadX, cfg.W - sys.PadX
    for i = 1, cfg.Count do
        local z = Lerp(cfg.ZMin, cfg.ZMax, rng:NextNumber() ^ 0.85)
        local crystal = (cfg.Crystals or 0) > 0 and z > 0.5 and rng:NextNumber() < cfg.Crystals
        local d = Lerp(cfg.SizeMin, cfg.SizeMax, z)
        local obj
        if crystal then
            d = math.clamp(d * 2.6, 9, 17)
            obj = make("Frame", {
                Size = UDim2.fromOffset(d, d), AnchorPoint = Vector2.new(0.5, 0.5), BackgroundTransparency = 1,
                BorderSizePixel = 0, Rotation = rng:NextNumber(0, 360),
            }, layer)
            for _, rot in ipairs({0, 60, 120}) do
                local r = make("Frame", {
                    AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5),
                    Size = UDim2.new(1, 0, 0, math.max(1, math.floor(d / 8))),
                    Rotation = rot, BackgroundColor3 = SNOW_WHITE, BackgroundTransparency = Lerp(0.55, 0.25, z), BorderSizePixel = 0,
                }, obj)
                corner(r, 2)
            end
        else
            obj = make("Frame", {
                Size = UDim2.fromOffset(d, d), AnchorPoint = Vector2.new(0.5, 0.5), BorderSizePixel = 0,
                BackgroundColor3 = SNOW_WHITE,
                BackgroundTransparency = cfg.Soft and rng:NextNumber(0.58, 0.8) or Lerp(0.78, 0.2, z),
            }, layer)
            corner(obj, d)
            if cfg.Soft then
                make("UIStroke", {Color = SNOW_WHITE, Thickness = d * 0.5, Transparency = 0.88}, obj)
            elseif z > 0.55 then
                make("UIStroke", {Color = SNOW_WHITE, Thickness = 1.2, Transparency = 0.8}, obj)
            end
        end
        local a1 = Lerp(3, 15, z) * rng:NextNumber(0.6, 1.1)
        sys.Flakes[i] = {
            obj = obj, size = d, z = z,
            x = lo + rng:NextNumber() * (hi - lo), y = rng:NextNumber() * cfg.H,
            vy = Lerp(cfg.VMin, cfg.VMax, z) * rng:NextNumber(0.85, 1.15),
            a1 = a1, f1 = rng:NextNumber(0.5, 1.3), p1 = rng:NextNumber(0, 6.28),
            a2 = a1 * 0.4, f2 = rng:NextNumber(1.9, 2.8), p2 = rng:NextNumber(0, 6.28),
            spin = crystal and rng:NextNumber(-35, 35) or 0,
        }
    end
    return sys
end

local function StepSnow(sys, t, dt, wind)
    local sz = sys.Layer.AbsoluteSize
    if sz.X < 10 or sz.Y < 10 then return end
    local W, H = sz.X, sz.Y
    local lo, hi = sys.PadX, W - sys.PadX
    local span = hi - lo
    local ww = wind * sys.Wind
    for _, f in ipairs(sys.Flakes) do
        local flutter = 1 + 0.18 * math.sin(t * 1.1 + f.p2)
        f.y += f.vy * sys.Speed * flutter * dt
        f.x += ww * (0.25 + 0.9 * f.z) * dt
        if f.y > H + f.size then
            f.y = -f.size - rng:NextNumber(0, 24)
            f.x = lo + rng:NextNumber() * span
        end
        if f.x > hi then f.x -= span elseif f.x < lo then f.x += span end
        local sx = (math.sin(t * f.f1 + f.p1) * f.a1 + math.sin(t * f.f2 + f.p2) * f.a2) * sys.Sway
        f.obj.Position = UDim2.fromOffset(f.x + sx, f.y)
        if f.spin ~= 0 then f.obj.Rotation = (f.obj.Rotation + f.spin * dt) % 360 end
    end
end

-- (หิมะสร้างในแถวหัวข้อด้านล่าง ไม่ได้คลุมทั้งหน้าต่างแล้ว)

-- Header
local Header = make("Frame", {Name = "TopBar", Size = UDim2.new(1, 0, 0, TOP), BackgroundTransparency = 1, BorderSizePixel = 0}, Main)
local HeaderBG = make("Frame", {Name = "TopBarBG", Size = UDim2.fromScale(1, 1), BackgroundColor3 = WHITE, BackgroundTransparency = 0.1, BorderSizePixel = 0}, Header)
make("UIGradient", {Rotation = 0, Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, Color3.fromRGB(38, 88, 69)),
    ColorSequenceKeypoint.new(0.45, Color3.fromRGB(23, 55, 44)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(14, 34, 28)),
})}, HeaderBG)

-- หิมะตก: เฉพาะแถวหัวข้อ (ชื่อ + ทั้งแถว) ไม่ตกที่แท็บ/ฟังก์ชันในแท็บ
-- ชั้นหลัง: อยู่หลังตัวหนังสือ (สร้างก่อน HeaderLeft / HeaderRight)
local SnowBackLayer = make("Frame", {Name = "SnowBack", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, BorderSizePixel = 0, ClipsDescendants = true}, Header)
local SnowBack = NewSnow(SnowBackLayer, {
    Count = 26, ZMin = 0.05, ZMax = 0.8, SizeMin = 1.6, SizeMax = 4.4, VMin = 8, VMax = 26,
    Crystals = 0.1, W = NormalSize.X, H = TOP,
})

local HeaderLeft = make("Frame", {Name = "TopBarLeft", Size = UDim2.new(0, SideW, 1, 0), BackgroundTransparency = 1, BorderSizePixel = 0}, Header)
make("ImageLabel", {
    Name = "HeaderLogo", Size = UDim2.fromOffset(44, 44), Position = UDim2.fromOffset(10, 6),
    BackgroundTransparency = 1, Image = "rbxassetid://135265237252768", ScaleType = Enum.ScaleType.Fit,
}, HeaderLeft)
Grad(label(HeaderLeft, "HubTitle", "LrapX", UDim2.fromOffset(120, 24), UDim2.fromOffset(62, 5), 21, Color3.new(1, 1, 1), GK))
label(HeaderLeft, "HubSubtitle", "Farm-premium", UDim2.fromOffset(SideW - 112, 18), UDim2.fromOffset(62, 30), SideW < 210 and 11 or 12, C.SubText)
local Badge = make("TextLabel", {
    Name = "VersionBadge", Size = UDim2.fromOffset(36, 16), Position = UDim2.fromOffset(SideW - 46, 31),
    BackgroundColor3 = C.Good, Text = "v0.1", TextColor3 = Color3.fromRGB(8, 30, 22),
    TextSize = 10, Font = GB, BorderSizePixel = 0,
}, HeaderLeft)
corner(Badge, 8)

local HeaderRight = make("Frame", {
    Name = "TopBarRight", Size = UDim2.new(1, -SideW, 1, 0), Position = UDim2.fromOffset(SideW, 0),
    BackgroundTransparency = 1, BorderSizePixel = 0,
}, Header)
local Crumb = label(HeaderRight, "Crumb", "LrapX  ›  Farming", UDim2.new(1, -120, 1, 0), UDim2.fromOffset(22, 0), 16, C.Text, GB)
local TopLine = make("Frame", {Name = "TopLine", Size = UDim2.new(1, 0, 0, 2), Position = UDim2.new(0, 0, 1, -2), BackgroundColor3 = Color3.new(1, 1, 1), BackgroundTransparency = 0.2, BorderSizePixel = 0}, Header)
make("UIGradient", {Color = ColorSequence.new({
    ColorSequenceKeypoint.new(0, C.Accent), ColorSequenceKeypoint.new(0.5, C.Accent2), ColorSequenceKeypoint.new(1, Color3.fromRGB(46, 160, 96)),
})}, TopLine)

-- ไฟจราจร (ขวาบน: เขียว เหลือง แดง)
local Lights = make("Frame", {
    Name = "Lights", Size = UDim2.fromOffset(58, 14), AnchorPoint = Vector2.new(1, 0.5),
    Position = UDim2.new(1, -16, 0.5, 0), BackgroundTransparency = 1,
}, HeaderRight)

local function LightDot(x, color, name)
    local b = make("TextButton", {
        Name = name, Size = UDim2.fromOffset(14, 14), Position = UDim2.fromOffset(x, 0),
        BackgroundColor3 = color, Text = "", AutoButtonColor = false, BorderSizePixel = 0,
    }, Lights)
    corner(b, 7)
    return b
end
local GreenDot  = LightDot(0,  Color3.fromRGB(63, 214, 114), "Green")
local YellowDot = LightDot(22, Color3.fromRGB(255, 189, 68), "Yellow")
local RedDot    = LightDot(44, Color3.fromRGB(255, 95, 87),  "Red")

-- ชั้นหน้า: เม็ดเบลอใหญ่ ๆ ลอยทับในแถวหัวข้อ (ไม่รับการแตะ)
local SnowFrontLayer = make("Frame", {Name = "SnowFront", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, BorderSizePixel = 0, ClipsDescendants = true, ZIndex = 30}, Header)
local SnowFront = NewSnow(SnowFrontLayer, {
    Count = 4, ZMin = 0.85, ZMax = 1, SizeMin = 5, SizeMax = 8, VMin = 30, VMax = 50,
    Soft = true, W = NormalSize.X, H = TOP,
})

local Body = make("Frame", {Name = "Body", Size = UDim2.new(1, 0, 1, -TOP), Position = UDim2.fromOffset(0, TOP), BackgroundTransparency = 1, BorderSizePixel = 0}, Main)

local function ApplySize()
    local sz = Large and LargeSize or NormalSize
    TwSmooth(Main, {Size = UDim2.fromOffset(sz.X, sz.Y)}, 0.45, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
end

-- แถบย่อ (ตอนกดปุ่มเหลือง): โลโก้ + ชื่อค่าย + จุดสถานะ + สถานะ + เงินเฉลี่ย/ชม. · แตะเพื่อเปิด ลากย้ายได้
local PILL_W, LOGO_SIZE = 330, 40
local PillUI = {}
local Logo = make("TextButton", {
    Name = "CollapsedPill", Size = UDim2.fromOffset(PILL_W, LOGO_SIZE),
    AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 10),
    BackgroundColor3 = WHITE, BackgroundTransparency = 0.05, BorderSizePixel = 0, AutoButtonColor = false,
    Text = "", Visible = false, ZIndex = 10,
}, Gui)
corner(Logo, 20)
stroke(Logo, C.Accent2, 1, 0.5)
make("UIGradient", {Rotation = 90, Color = ColorSequence.new(Color3.fromRGB(32, 74, 58), Color3.fromRGB(11, 26, 20))}, Logo)
local PillScale = make("UIScale", {Scale = 1}, Logo)

-- หิมะในแถบย่อ (สร้างก่อนองค์ประกอบอื่นเพื่อให้อยู่ด้านหลังตัวหนังสือ)
-- เม็ดอยู่เฉพาะช่วงตรงกลางแถบ (PadX = 22) ไม่ให้หลุดออกนอกขอบโค้งมนของแถบ
local SnowPillLayer = make("Frame", {Name = "PillSnow", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, BorderSizePixel = 0, ClipsDescendants = true}, Logo)
local SnowPill = NewSnow(SnowPillLayer, {
    Count = 18, ZMin = 0.1, ZMax = 0.9, SizeMin = 1.6, SizeMax = 3.4, VMin = 9, VMax = 26,
    PadX = 22, Wind = 0.4, Sway = 0.3, W = PILL_W, H = LOGO_SIZE,
})

-- ตัวขยับหิมะทั้งหมด (หน้าต่างเต็ม = ชั้นหลัง+ชั้นหน้า · ย่ออยู่ = หิมะในแถบ)
do
    local lastT = os.clock()
    Track(RunService.Heartbeat:Connect(function()
        local now = os.clock()
        local dt = math.min(now - lastT, 0.1)
        lastT = now
        if not Running or not Gui.Enabled then return end
        local wind = WindAt(now)
        if Main.Visible then
            StepSnow(SnowBack, now, dt, wind)
            StepSnow(SnowFront, now, dt, wind)
        elseif Logo.Visible then
            StepSnow(SnowPill, now, dt, wind)
        end
    end))
end
make("ImageLabel", {
    Name = "PillLogo", Size = UDim2.fromOffset(26, 26), Position = UDim2.fromOffset(11, 7), BackgroundTransparency = 1,
    Image = "rbxassetid://135265237252768", ScaleType = Enum.ScaleType.Crop,
}, Logo)
Grad(label(Logo, "PillName", "LrapX", UDim2.fromOffset(62, LOGO_SIZE), UDim2.fromOffset(46, 0), 15, Color3.new(1, 1, 1), GK))
PillUI.Dot = make("Frame", {Size = UDim2.fromOffset(9, 9), Position = UDim2.fromOffset(116, 15), BackgroundColor3 = C.Off, BorderSizePixel = 0}, Logo)
corner(PillUI.Dot, 5)
PillUI.Status = label(Logo, "PillStatus", "IDLE", UDim2.fromOffset(96, LOGO_SIZE), UDim2.fromOffset(132, 0), 11, C.Text, GS)
PillUI.Rate = label(Logo, "PillRate", "--/ชม", UDim2.fromOffset(100, LOGO_SIZE), UDim2.new(1, -114, 0, 0), 12, C.Accent2, GB)
PillUI.Rate.TextXAlignment = Enum.TextXAlignment.Right

local SavedPos, PillDragged = nil, false

-- ย่อ/ขยายแบบเฟด + ย่อขนาดเข้าหาแถบด้านบนตรงกลาง (ไม่ปุ๊บปั๊บ) · Animating กันกดซ้ำระหว่างเล่น
local Animating, AnimId = false, 0
local PILL_POS = UDim2.new(0.5, 0, 0, 10)
local function BeginAnim()
    Animating = true
    AnimId += 1
    local id = AnimId
    task.delay(1.2, function() if AnimId == id then Animating = false end end)   -- กันค้างถ้ามีอะไรพลาดกลางทาง
end
local function EndAnim() Animating = false end

local function Collapse()
    if Animating or Collapsed then return end
    BeginAnim()
    Collapsed = true
    -- ย่อแล้วแถบไปอยู่ด้านบนตรงกลางจอ (ลากย้ายต่อได้) · จำตำแหน่งหน้าต่างเดิมไว้ตอนเปิดกลับ
    SavedPos = Main.Position
    PillDragged = false
    Logo.Position = PILL_POS
    local t1 = TwSmooth(Main, {Position = PILL_POS}, 0.34, Enum.EasingStyle.Quint, Enum.EasingDirection.InOut)
    local t2 = TwSmooth(MainScale, {Scale = 0.5}, 0.34, Enum.EasingStyle.Quint, Enum.EasingDirection.InOut)
    FadeTree(Main, false, 0.32, function()
        if t1 then t1:Cancel() end
        if t2 then t2:Cancel() end
        Main.Visible = false
        Main.Position = SavedPos
        MainScale.Scale = 1
        PillScale.Scale = 0.8
        Logo.Visible = true
        FadeTree(Logo, true, 0.26)
        TwSmooth(PillScale, {Scale = 1}, 0.34, Enum.EasingStyle.Back, Enum.EasingDirection.Out)
        EndAnim()
    end)
end

local function Expand()
    if Animating or not Collapsed then return end
    BeginAnim()
    Collapsed = false
    local sz = Large and LargeSize or NormalSize
    local lp, ls = Logo.AbsolutePosition, Logo.AbsoluteSize
    local target
    if SavedPos and not PillDragged then
        -- ไม่ได้ลากแถบ -> กลับไปตำแหน่งเดิมของหน้าต่าง
        target = SavedPos
    else
        -- ลากแถบไปที่อื่นแล้ว -> เปิดหน้าต่างตรงจุดนั้น
        local cam2 = Workspace.CurrentCamera
        local vps = cam2 and cam2.ViewportSize or vp
        local left = math.clamp(lp.X + ls.X / 2 - sz.X / 2, 0, math.max(0, vps.X - sz.X))
        local top = math.clamp(lp.Y - 4, 0, math.max(0, vps.Y - sz.Y))
        target = UDim2.new(0, left + sz.X / 2, 0, top)
    end
    -- หน้าต่างเริ่มจากจุดของแถบ (ย่อเล็ก) แล้วค่อย ๆ ใหญ่ขึ้น + เฟดเข้า ขณะที่แถบเฟดออก
    Main.Position = UDim2.new(0, lp.X + ls.X / 2, 0, lp.Y)
    MainScale.Scale = 0.5
    Main.Visible = true
    FadeTree(Main, true, 0.3)
    FadeTree(Logo, false, 0.18, function()
        Logo.Visible = false
        PillScale.Scale = 1
    end)
    TwSmooth(Main, {Position = target}, 0.42, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
    TwSmooth(MainScale, {Scale = 1}, 0.42, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
    task.delay(0.44, EndAnim)
end

do
    local down, moved, dStart, lStart = false, false, nil, nil
    Logo.InputBegan:Connect(function(input)
        if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
            down, moved = true, false
            dStart = input.Position
            lStart = Logo.Position
        end
    end)
    Track(UIS.InputChanged:Connect(function(input)
        if down and (input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch) then
            local d = input.Position - dStart
            if d.Magnitude > 6 then moved = true end
            if moved then
                PillDragged = true
                Logo.Position = UDim2.new(lStart.X.Scale, lStart.X.Offset + d.X, lStart.Y.Scale, lStart.Y.Offset + d.Y)
            end
        end
    end))
    Track(UIS.InputEnded:Connect(function(input)
        if down and (input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch) then
            down = false
            if not moved then Expand() end
        end
    end))
end

-- หน้าต่างยืนยันก่อนปิดสคริปต์
local RED = Color3.fromRGB(255, 95, 87)
local Confirm = make("Frame", {
    Name = "CloseConfirm", Size = UDim2.fromScale(1, 1), BackgroundColor3 = Color3.new(0, 0, 0),
    BackgroundTransparency = 1, BorderSizePixel = 0, Visible = false, ZIndex = 50,
}, Gui)
local Scrim = make("TextButton", {Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "", AutoButtonColor = false, ZIndex = 50}, Confirm)

local CBox = make("Frame", {
    Size = UDim2.fromOffset(340, 196), AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5),
    BackgroundColor3 = WHITE, BorderSizePixel = 0, Active = true, ZIndex = 51,
}, Confirm)
corner(CBox, 14)
make("UIGradient", {Rotation = 90, Color = ColorSequence.new(Color3.fromRGB(30, 66, 53), Color3.fromRGB(12, 27, 22))}, CBox)
stroke(CBox, C.Stroke, 1, 0.15)
local CScale = make("UIScale", {Scale = 0.92}, CBox)

local CIcon = make("Frame", {
    Size = UDim2.fromOffset(46, 46), AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 20),
    BackgroundColor3 = RED, BackgroundTransparency = 0.85, BorderSizePixel = 0,
}, CBox)
corner(CIcon, 23)
stroke(CIcon, RED, 1.2, 0.45)
make("TextLabel", {
    Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Text = "!", TextColor3 = RED, TextSize = 26, Font = GK,
}, CIcon)

local CTitle = label(CBox, "T", "ปิดสคริปต์ LrapX?", UDim2.new(1, -40, 0, 26), UDim2.fromOffset(20, 76), 18, C.Text, GK)
CTitle.TextXAlignment = Enum.TextXAlignment.Center
local CDesc = label(CBox, "D", "ฟาร์มทั้งหมดจะหยุด และ UI จะถูกลบออก\nต้องรันสคริปต์ใหม่ถ้าจะกลับมาใช้", UDim2.new(1, -40, 0, 34), UDim2.fromOffset(20, 104), 12, C.SubText, GR)
CDesc.TextXAlignment = Enum.TextXAlignment.Center
CDesc.TextWrapped = true
CDesc.TextTruncate = Enum.TextTruncate.None

local CancelBtn = make("TextButton", {
    Size = UDim2.fromOffset(145, 38), Position = UDim2.fromOffset(20, 146), BackgroundColor3 = C.Panel2,
    Text = "ยกเลิก", TextColor3 = C.Text, TextSize = 14, Font = GS, AutoButtonColor = false, BorderSizePixel = 0,
}, CBox)
corner(CancelBtn, 9)
stroke(CancelBtn, C.Stroke, 1, 0.2)
Hover(CancelBtn, C.Panel2, C.Off)

local OkBtn = make("TextButton", {
    Size = UDim2.fromOffset(145, 38), Position = UDim2.fromOffset(175, 146), BackgroundColor3 = RED,
    Text = "ปิดสคริปต์", TextColor3 = Color3.new(1, 1, 1), TextSize = 14, Font = GB, AutoButtonColor = false, BorderSizePixel = 0,
}, CBox)
corner(OkBtn, 9)
Hover(OkBtn, RED, Color3.fromRGB(255, 125, 116))

local function ShowConfirm()
    CScale.Scale = 0.92
    Confirm.BackgroundTransparency = 1
    Confirm.Visible = true
    Tw(Confirm, {BackgroundTransparency = 0.45}, 0.2)
    Tw(CScale, {Scale = 1}, 0.2)
end
local function HideConfirm()
    Tw(Confirm, {BackgroundTransparency = 1}, 0.15)
    Tw(CScale, {Scale = 0.94}, 0.15)
    task.delay(0.16, function()
        if Confirm.Parent then Confirm.Visible = false end
    end)
end
CancelBtn.MouseButton1Click:Connect(HideConfirm)
Scrim.MouseButton1Click:Connect(HideConfirm)
OkBtn.MouseButton1Click:Connect(Cleanup)
Track(UIS.InputBegan:Connect(function(input)
    if input.KeyCode == Enum.KeyCode.Escape and Confirm.Visible then HideConfirm() end
end))

GreenDot.MouseButton1Click:Connect(function()
    Large = not Large
    ApplySize()
end)
YellowDot.MouseButton1Click:Connect(Collapse)
RedDot.MouseButton1Click:Connect(ShowConfirm)

-- Sidebar
local Sidebar = make("Frame", {Name = "Sidebar", Size = UDim2.new(0, SideW, 1, 0), BackgroundColor3 = WHITE, BackgroundTransparency = 0.12, BorderSizePixel = 0}, Body)
make("UIGradient", {Rotation = 90, Color = ColorSequence.new(Color3.fromRGB(28, 66, 52), Color3.fromRGB(10, 25, 20))}, Sidebar)
local Search = make("TextBox", {
    Name = "SearchBox", Size = UDim2.new(1, -16, 0, 34), Position = UDim2.fromOffset(8, 10),
    BackgroundColor3 = C.Panel, BackgroundTransparency = 0.1, BorderSizePixel = 0,
    PlaceholderText = "Search menu...", PlaceholderColor3 = C.SubText, Text = "",
    TextColor3 = C.Text, TextSize = 13, Font = GR, ClearTextOnFocus = false,
    TextXAlignment = Enum.TextXAlignment.Left,
}, Sidebar)
corner(Search, 9)
stroke(Search, C.Stroke, 1, 0.3)
make("UIPadding", {PaddingLeft = UDim.new(0, 10)}, Search)

local Menu = make("ScrollingFrame", {
    Name = "MenuList", Size = UDim2.new(1, -16, 1, -130), Position = UDim2.fromOffset(8, 54),
    BackgroundTransparency = 1, BorderSizePixel = 0, ScrollBarThickness = 2, ScrollBarImageColor3 = C.SubText,
    CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y,
}, Sidebar)
make("UIListLayout", {Padding = UDim.new(0, 5), SortOrder = Enum.SortOrder.LayoutOrder}, Menu)

-- โปรไฟล์ล่างซ้าย
local Footer = make("Frame", {
    Name = "ProfileCard", Size = UDim2.new(1, -16, 0, 62), Position = UDim2.new(0, 8, 1, -70),
    BackgroundColor3 = C.Panel, BackgroundTransparency = 0.1, BorderSizePixel = 0,
}, Sidebar)
corner(Footer, 10)
stroke(Footer, C.Stroke, 1, 0.4)
local Avatar = make("ImageLabel", {Name = "Avatar", Size = UDim2.fromOffset(38, 38), Position = UDim2.fromOffset(10, 12), BackgroundColor3 = C.Panel2, BorderSizePixel = 0, Image = ""}, Footer)
corner(Avatar, 19)
label(Footer, "DisplayName", LP.DisplayName, UDim2.new(1, -58, 0, 18), UDim2.fromOffset(56, 6), 13, C.Text, GB)
label(Footer, "UserName", "@" .. LP.Name, UDim2.new(1, -58, 0, 15), UDim2.fromOffset(56, 23), 11, C.SubText)
local FooterLevel = label(Footer, "Level", "Lv. 1", UDim2.new(1, -58, 0, 16), UDim2.fromOffset(56, 39), 11, C.Accent, GB)
task.spawn(function()
    local ok, img = pcall(function()
        return Players:GetUserThumbnailAsync(LP.UserId, Enum.ThumbnailType.HeadShot, Enum.ThumbnailSize.Size100x100)
    end)
    if ok and img and Avatar.Parent then Avatar.Image = img end
end)

-- Content
local Content = make("Frame", {Name = "ContentArea", Size = UDim2.new(1, -SideW, 1, 0), Position = UDim2.fromOffset(SideW, 0), BackgroundTransparency = 1, BorderSizePixel = 0}, Body)

local Pages, NavBtns, NavHeads, NavIcons, NavLabels = {}, {}, {}, {}, {}
local ICON_DIM = Color3.fromRGB(205, 210, 207)
local NavIconKind = {Statistics = "bars", Farming = "sword", Fruits = "fruit", ["Auto Stats"] = "up", Codes = "gift", Settings = "gear"}
local CurrentPage = "Farming"

local function NewPage(name)
    local p = make("ScrollingFrame", {
        Name = name .. "Page", Size = UDim2.new(1, 0, 1, 0), BackgroundTransparency = 1, BorderSizePixel = 0,
        ScrollBarThickness = 3, ScrollBarImageColor3 = C.Stroke, CanvasSize = UDim2.new(),
        AutomaticCanvasSize = Enum.AutomaticSize.Y, Visible = false,
    }, Content)
    make("UIPadding", {PaddingLeft = UDim.new(0, 18), PaddingRight = UDim.new(0, 18), PaddingTop = UDim.new(0, 16), PaddingBottom = UDim.new(0, 16)}, p)
    make("UIListLayout", {Padding = UDim.new(0, 12), SortOrder = Enum.SortOrder.LayoutOrder}, p)
    Pages[name] = p
    return p
end

-- สลับแท็บ: หน้าเดิมเฟดออก -> หน้าใหม่เฟดเข้า + เลื่อนขึ้นเบา ๆ · ปุ่มแท็บ/ไอคอน/ชื่อหัวข้อเปลี่ยนแบบค่อย ๆ
local PageToken = 0
local function SelectPage(name, instant)
    local prev = CurrentPage
    CurrentPage = name
    for n, b in pairs(NavBtns) do
        local on = (n == name)
        if instant then   -- ตอนเปิดสคริปต์: ตั้งค่าเลย ไม่ต้อง tween
            b.BackgroundColor3 = on and C.Accent or C.Panel2
            b.BackgroundTransparency = on and 0.15 or 0.45
            if NavLabels[n] then NavLabels[n].TextTransparency = on and 0 or 0.28 end
        else
            TwSmooth(b, {BackgroundColor3 = on and C.Accent or C.Panel2, BackgroundTransparency = on and 0.15 or 0.45}, 0.3, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
            if NavLabels[n] then Tw(NavLabels[n], {TextTransparency = on and 0 or 0.28}, 0.25) end
        end
        if NavIcons[n] then NavIcons[n](on and WHITE or ICON_DIM) end
    end
    local newPg = Pages[name]
    if instant then
        for n, p in pairs(Pages) do p.Visible = (n == name) end
        Crumb.Text = "LrapX  ›  " .. name
        return
    end
    if prev == name or not newPg then return end

    PageToken += 1
    local my = PageToken

    -- ชื่อหัวข้อด้านบน: เฟดออก -> เปลี่ยนข้อความ -> เฟดเข้า
    Tw(Crumb, {TextTransparency = 1}, 0.1)
    task.delay(0.11, function()
        if not Crumb.Parent then return end
        Crumb.Text = "LrapX  ›  " .. CurrentPage
        Tw(Crumb, {TextTransparency = 0}, 0.2)
    end)

    local revealed = false
    local function reveal()
        if revealed or my ~= PageToken then return end
        revealed = true
        local h = ActiveFades[newPg]
        if h then h.Finish() end
        newPg.Position = UDim2.fromOffset(0, 14)
        newPg.Visible = true
        FadeTree(newPg, true, 0.28)
        TwSmooth(newPg, {Position = UDim2.fromOffset(0, 0)}, 0.34, Enum.EasingStyle.Quint, Enum.EasingDirection.Out)
    end
    local anyOld = false
    for n, p in pairs(Pages) do
        if n ~= name and p.Visible then
            anyOld = true
            FadeTree(p, false, 0.14, function()
                p.Visible = false
                p.Position = UDim2.fromOffset(0, 0)
                reveal()
            end)
        end
    end
    if not anyOld then reveal() end
end

do
    local Sections = {
        {"GENERAL", {"Statistics"}},
        {"FARM", {"Farming", "Fruits", "Auto Stats"}},
        {"OTHER", {"Codes", "Settings"}},
    }
    local order = 0
    for _, sec in ipairs(Sections) do
        order += 1
        local h = label(Menu, "Section_" .. sec[1], sec[1], UDim2.new(1, -8, 0, 24), UDim2.fromOffset(8, 0), 10, C.Accent2, GB)
        h.LayoutOrder = order
        table.insert(NavHeads, h)
        for _, item in ipairs(sec[2]) do
            order += 1
            -- ปุ่มแท็บ: ไอคอนอยู่ซ้าย (x=14) · ชื่อแท็บเป็นป้ายแยกเริ่มที่ x=44 -> ไม่ทับกันแล้ว
            -- (เดิมใช้ UIPadding ซ้าย 42 บนปุ่ม ซึ่งดันไอคอนที่เป็นลูกไปทับชื่อแท็บด้วย)
            local b = make("TextButton", {
                Name = (item:gsub("%s", "")) .. "Button", Size = UDim2.new(1, -4, 0, 38),
                BackgroundColor3 = C.Panel2, BackgroundTransparency = 0.45, BorderSizePixel = 0,
                Text = "", LayoutOrder = order, AutoButtonColor = false,
            }, Menu)
            corner(b, 8)
            NavBtns[item] = b
            NavIcons[item] = MakeIcon(b, NavIconKind[item] or "bars", 18, 14, 10)
            NavLabels[item] = label(b, "TabName", item, UDim2.new(1, -52, 1, 0), UDim2.fromOffset(44, 0), 14, C.Text, GS)
            b.MouseButton1Click:Connect(function() SelectPage(item) end)
            b.MouseEnter:Connect(function()
                if CurrentPage ~= item then Tw(b, {BackgroundTransparency = 0.25}, 0.1) end
            end)
            b.MouseLeave:Connect(function()
                if CurrentPage ~= item then Tw(b, {BackgroundTransparency = 0.45}, 0.1) end
            end)
        end
    end
    Search:GetPropertyChangedSignal("Text"):Connect(function()
        local q = Search.Text:lower()
        for n, b in pairs(NavBtns) do b.Visible = (q == "") or (n:lower():find(q, 1, true) ~= nil) end
        for _, h in ipairs(NavHeads) do h.Visible = (q == "") end
    end)
end

----------------------------------------------------------------
-- คอมโพเนนต์
----------------------------------------------------------------
local function Card(parent, h, order)
    local f = make("Frame", {Size = UDim2.new(1, 0, 0, h), BackgroundColor3 = WHITE, BackgroundTransparency = 0.2, BorderSizePixel = 0, LayoutOrder = order or 0}, parent)
    corner(f, 9)
    stroke(f, C.Stroke, 1, 0.35)
    make("UIGradient", {Rotation = 90, Color = ColorSequence.new(Color3.fromRGB(32, 66, 53), Color3.fromRGB(14, 29, 24))}, f)
    return f
end

local function Heading(parent, order, title, sub)
    local f = make("Frame", {Size = UDim2.new(1, 0, 0, 46), BackgroundTransparency = 1, LayoutOrder = order}, parent)
    local t = label(f, "Title", title, UDim2.new(1, 0, 0, 30), UDim2.fromOffset(0, -2), 24, Color3.new(1, 1, 1), GK)
    Grad(t)
    label(f, "Sub", sub, UDim2.new(1, 0, 0, 18), UDim2.fromOffset(0, 29), 12, C.SubText, GM)
    return f
end

local function Toggle(parent, order, title, desc, value, cb)
    local row = Card(parent, 58, order)
    label(row, "Title", title, UDim2.new(1, -90, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(row, "Desc", desc, UDim2.new(1, -90, 0, 16), UDim2.fromOffset(14, 30), 12, C.SubText, GR)
    local track = make("TextButton", {
        Size = UDim2.fromOffset(44, 24), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0),
        BackgroundColor3 = value and C.Accent or C.Off, Text = "", AutoButtonColor = false, BorderSizePixel = 0,
    }, row)
    corner(track, 12)
    local knob = make("Frame", {
        Size = UDim2.fromOffset(18, 18),
        Position = value and UDim2.fromOffset(23, 3) or UDim2.fromOffset(3, 3),
        BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0,
    }, track)
    corner(knob, 9)
    local function set(v)
        value = v
        Tw(track, {BackgroundColor3 = v and C.Accent or C.Off})
        Tw(knob, {Position = v and UDim2.fromOffset(23, 3) or UDim2.fromOffset(3, 3)})
        if cb then cb(v) end
    end
    track.MouseButton1Click:Connect(function() set(not value) end)
    return {Set = set}
end

local function Stepper(parent, order, title, desc, min, max, step, get, set, fmt)
    local card = Card(parent, 58, order)
    label(card, "Title", title, UDim2.new(1, -190, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(card, "Desc", desc, UDim2.new(1, -190, 0, 16), UDim2.fromOffset(14, 30), 12, C.SubText, GR)
    local box = make("Frame", {
        Size = UDim2.fromOffset(150, 30), AnchorPoint = Vector2.new(1, 0.5),
        Position = UDim2.new(1, -14, 0.5, 0), BackgroundColor3 = C.Panel2, BorderSizePixel = 0,
    }, card)
    corner(box, 8)
    stroke(box, C.Stroke, 1, 0.4)
    local val = make("TextLabel", {
        Size = UDim2.new(1, -60, 1, 0), Position = UDim2.fromOffset(30, 0), BackgroundTransparency = 1,
        Text = "", TextColor3 = C.Text, TextSize = 13, Font = GM,
    }, box)
    local function render() val.Text = fmt(get()) end
    local function bump(d)
        local v = math.floor((get() + d * step) * 100 + 0.5) / 100
        set(math.clamp(v, min, max))
        render()
    end
    local function btn(txt, x, d)
        local b = make("TextButton", {
            Size = UDim2.fromOffset(30, 30), Position = UDim2.fromOffset(x, 0), BackgroundTransparency = 1,
            Text = txt, TextColor3 = C.Accent, TextSize = 18, Font = GB, AutoButtonColor = false,
        }, box)
        b.MouseButton1Click:Connect(function() bump(d) end)
    end
    btn("-", 0, -1)
    btn("+", 120, 1)
    render()
end

local function Segmented(parent, order, title, desc, options, getValue, onPick)
    local card = Card(parent, 92, order)
    label(card, "Title", title, UDim2.new(1, -28, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(card, "Desc", desc, UDim2.new(1, -28, 0, 16), UDim2.fromOffset(14, 29), 12, C.SubText, GR)
    local bar = make("Frame", {Position = UDim2.fromOffset(14, 50), Size = UDim2.new(1, -28, 0, 32), BackgroundColor3 = C.Panel2, BorderSizePixel = 0}, card)
    corner(bar, 9)
    stroke(bar, C.Stroke, 1, 0.4)
    local n = #options
    local pill = make("Frame", {Size = UDim2.new(1 / n, -6, 1, -6), Position = UDim2.new(0, 3, 0, 3), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0}, bar)
    corner(pill, 7)
    make("UIGradient", {Color = ColorSequence.new(C.Accent, C.Accent2)}, pill)
    local btns = {}
    local function refresh(instant)
        local cur = getValue()
        for i, o in ipairs(options) do
            if o == cur then
                Tw(pill, {Position = UDim2.new((i - 1) / n, 3, 0, 3)}, instant and 0 or 0.22)
            end
            local tt = (o == cur) and 0 or 0.4
            if instant then btns[i].TextTransparency = tt else Tw(btns[i], {TextTransparency = tt}, 0.2) end
        end
    end
    for i, o in ipairs(options) do
        local b = make("TextButton", {
            Size = UDim2.new(1 / n, 0, 1, 0), Position = UDim2.new((i - 1) / n, 0, 0, 0), BackgroundTransparency = 1,
            Text = o, TextSize = 13, Font = GM, TextColor3 = C.Text, AutoButtonColor = false, ZIndex = 2,
        }, bar)
        btns[i] = b
        b.MouseButton1Click:Connect(function()
            onPick(o)
            refresh()
        end)
    end
    refresh(true)
end

local function ChipGroup(parent, order, title, desc, options, state, onChange)
    local nrows = math.ceil(#options / 3)
    local gh = nrows * 34 + (nrows - 1) * 8
    local card = Card(parent, 58 + gh + 8, order)
    label(card, "Title", title, UDim2.new(1, -120, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(card, "Desc", desc, UDim2.new(1, -120, 0, 16), UDim2.fromOffset(14, 29), 12, C.SubText, GR)
    local counter = label(card, "Counter", "", UDim2.fromOffset(90, 20), UDim2.new(1, -104, 0, 9), 12, C.Accent, GB)
    counter.TextXAlignment = Enum.TextXAlignment.Right
    local grid = make("Frame", {Position = UDim2.fromOffset(14, 54), Size = UDim2.new(1, -28, 0, gh), BackgroundTransparency = 1}, card)
    make("UIGridLayout", {CellSize = UDim2.new(1 / 3, -6, 0, 34), CellPadding = UDim2.fromOffset(8, 8), SortOrder = Enum.SortOrder.LayoutOrder}, grid)
    local function count()
        local n = 0
        for _, o in ipairs(options) do if state[o] then n += 1 end end
        counter.Text = n .. " เลือก"
    end
    for i, o in ipairs(options) do
        local chip = make("TextButton", {LayoutOrder = i, BackgroundColor3 = C.Panel2, BackgroundTransparency = 0, Text = "", AutoButtonColor = false, BorderSizePixel = 0}, grid)
        corner(chip, 8)
        local st = stroke(chip, C.Stroke, 1, 0.3)
        local dot = make("Frame", {Size = UDim2.fromOffset(8, 8), Position = UDim2.fromOffset(12, 13), BackgroundColor3 = C.Off, BorderSizePixel = 0}, chip)
        corner(dot, 4)
        local txt = label(chip, "T", o, UDim2.new(1, -34, 1, 0), UDim2.fromOffset(28, 0), 13, C.Text, GM)
        local function render(instant)
            local on = state[o]
            local t = instant and 0 or 0.18
            Tw(chip, {BackgroundColor3 = on and C.Accent or C.Panel2, BackgroundTransparency = on and 0.8 or 0}, t)
            Tw(st, {Color = on and C.Accent or C.Stroke, Thickness = on and 1.6 or 1, Transparency = on and 0 or 0.3}, t)
            Tw(dot, {BackgroundColor3 = on and C.Accent or C.Off}, t)
            Tw(txt, {TextTransparency = on and 0 or 0.35}, t)
        end
        render(true)
        chip.MouseButton1Click:Connect(function()
            state[o] = not state[o]
            render()
            count()
            onChange()
        end)
    end
    count()
end

local function Dropdown(parent, order, title, desc, options, getValue, onPick)
    local HEAD = 56
    local card = Card(parent, HEAD, order)
    card.ClipsDescendants = true
    local head = make("TextButton", {Size = UDim2.new(1, 0, 0, HEAD), BackgroundTransparency = 1, Text = "", AutoButtonColor = false}, card)
    label(head, "Title", title, UDim2.new(1, -270, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(head, "Desc", desc, UDim2.new(1, -270, 0, 16), UDim2.fromOffset(14, 30), 12, C.SubText, GR)
    local pill = make("TextLabel", {
        AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -40, 0.5, 0), Size = UDim2.fromOffset(190, 28),
        BackgroundColor3 = C.Panel2, Text = "", TextColor3 = C.Text, TextSize = 12, Font = GM,
        TextTruncate = Enum.TextTruncate.AtEnd, BorderSizePixel = 0,
    }, head)
    corner(pill, 8)
    stroke(pill, C.Stroke, 1, 0.4)
    local chev = make("TextLabel", {
        Size = UDim2.fromOffset(20, 20), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0),
        BackgroundTransparency = 1, Text = "▾", TextColor3 = C.SubText, TextSize = 15, Font = GB,
    }, head)

    local hasSearch = #options > 6
    local bodyY = HEAD
    local searchBox
    if hasSearch then
        searchBox = make("TextBox", {
            Position = UDim2.fromOffset(12, HEAD + 2), Size = UDim2.new(1, -24, 0, 30), BackgroundColor3 = C.Panel2,
            PlaceholderText = "ค้นหา...", PlaceholderColor3 = C.SubText, Text = "", TextColor3 = C.Text,
            TextSize = 12, Font = GR, ClearTextOnFocus = false, TextXAlignment = Enum.TextXAlignment.Left, BorderSizePixel = 0,
        }, card)
        corner(searchBox, 8)
        stroke(searchBox, C.Stroke, 1, 0.4)
        make("UIPadding", {PaddingLeft = UDim.new(0, 10)}, searchBox)
        bodyY = HEAD + 38
    end
    local listH = math.min(#options * 37 + 4, 208)
    local list = make("ScrollingFrame", {
        Position = UDim2.fromOffset(8, bodyY), Size = UDim2.new(1, -16, 0, listH), BackgroundTransparency = 1,
        BorderSizePixel = 0, ScrollBarThickness = 3, ScrollBarImageColor3 = C.Stroke,
        CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y,
    }, card)
    make("UIListLayout", {Padding = UDim.new(0, 3), SortOrder = Enum.SortOrder.LayoutOrder}, list)
    local fullH = bodyY + listH + 10

    local rows = {}
    local open = false
    local setOpen

    local function refresh()
        local cur = getValue()
        for _, r in ipairs(rows) do
            local sel = (r.Value == cur)
            r.Sel = sel
            r.Bar.Visible = sel
            Tw(r.Btn, {BackgroundColor3 = sel and C.Accent or C.Panel2, BackgroundTransparency = sel and 0.78 or 1}, 0.12)
            r.Name.TextTransparency = sel and 0 or 0.3
            r.BadgeL.TextTransparency = sel and 0 or 0.3
            if sel then pill.Text = r.Text end
        end
    end

    for i, o in ipairs(options) do
        local btn = make("TextButton", {LayoutOrder = i, Size = UDim2.new(1, -6, 0, 34), BackgroundColor3 = C.Panel2, BackgroundTransparency = 1, Text = "", AutoButtonColor = false, BorderSizePixel = 0}, list)
        corner(btn, 8)
        local bar = make("Frame", {Size = UDim2.fromOffset(3, 18), Position = UDim2.fromOffset(4, 8), BackgroundColor3 = C.Accent, BorderSizePixel = 0, Visible = false}, btn)
        corner(bar, 2)
        local badgeL = make("TextLabel", {Size = UDim2.fromOffset(80, 20), Position = UDim2.fromOffset(14, 7), BackgroundColor3 = C.Panel, Text = o.Badge, TextColor3 = C.Text, TextSize = 10, Font = GB, BorderSizePixel = 0}, btn)
        corner(badgeL, 6)
        local nm = label(btn, "N", o.Text, UDim2.new(1, -110, 1, 0), UDim2.fromOffset(104, 0), 13, C.Text, GM)
        local r = {Btn = btn, Bar = bar, BadgeL = badgeL, Name = nm, Value = o.Value, Text = o.Text, Badge = o.Badge, Sel = false}
        rows[i] = r
        btn.MouseEnter:Connect(function() if not r.Sel then Tw(btn, {BackgroundTransparency = 0.55}, 0.1) end end)
        btn.MouseLeave:Connect(function() if not r.Sel then Tw(btn, {BackgroundTransparency = 1}, 0.1) end end)
        btn.MouseButton1Click:Connect(function()
            onPick(o.Value)
            refresh()
            setOpen(false)
        end)
    end

    setOpen = function(v)
        open = v
        Tw(card, {Size = UDim2.new(1, 0, 0, v and fullH or HEAD)}, 0.22)
        Tw(chev, {Rotation = v and 180 or 0}, 0.2)
        if v then
            for i, r in ipairs(rows) do
                r.Name.TextTransparency = 1
                task.delay(math.min(i * 0.012, 0.25), function()
                    if r.Name.Parent then Tw(r.Name, {TextTransparency = r.Sel and 0 or 0.3}, 0.2) end
                end)
            end
        elseif searchBox then
            searchBox.Text = ""
        end
    end
    head.MouseButton1Click:Connect(function() setOpen(not open) end)

    if searchBox then
        searchBox:GetPropertyChangedSignal("Text"):Connect(function()
            local q = searchBox.Text:lower()
            for _, r in ipairs(rows) do
                r.Btn.Visible = (q == "") or (r.Text:lower():find(q, 1, true) ~= nil) or (r.Badge:lower():find(q, 1, true) ~= nil)
            end
        end)
    end
    refresh()
end

local function ActionRow(parent, order, title, desc, btnText, cb)
    local row = Card(parent, 58, order)
    label(row, "Title", title, UDim2.new(1, -150, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(row, "Desc", desc, UDim2.new(1, -150, 0, 16), UDim2.fromOffset(14, 30), 12, C.SubText, GR)
    local b = make("TextButton", {
        Size = UDim2.fromOffset(110, 30), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0),
                BackgroundColor3 = C.Accent, Text = btnText, TextColor3 = Color3.new(1, 1, 1), TextSize = 13, Font = GB,
        AutoButtonColor = false, BorderSizePixel = 0,
    }, row)
    corner(b, 8)
    b.MouseButton1Click:Connect(function()
        Tw(b, {BackgroundColor3 = C.Accent2}, 0.08)
        task.delay(0.15, function() Tw(b, {BackgroundColor3 = C.Accent}, 0.2) end)
        cb()
    end)
    return b
end

local function InputRow(parent, order, title, desc, placeholder, btnText, cb)
    local row = Card(parent, 58, order)
    label(row, "Title", title, UDim2.new(1, -300, 0, 20), UDim2.fromOffset(14, 9), 15, C.Text, GS)
    label(row, "Desc", desc, UDim2.new(1, -300, 0, 16), UDim2.fromOffset(14, 30), 12, C.SubText, GR)
    local b = make("TextButton", {
        Size = UDim2.fromOffset(64, 30), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0),
        BackgroundColor3 = C.Accent, Text = btnText, TextColor3 = Color3.new(1, 1, 1), TextSize = 13, Font = GB,
        AutoButtonColor = false, BorderSizePixel = 0,
    }, row)
    corner(b, 8)
    local box = make("TextBox", {
        Size = UDim2.fromOffset(170, 30), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -86, 0.5, 0),
        BackgroundColor3 = C.Panel2, PlaceholderText = placeholder, PlaceholderColor3 = C.SubText, Text = "",
        TextColor3 = C.Text, TextSize = 12, Font = GR, ClearTextOnFocus = false, BorderSizePixel = 0,
        TextXAlignment = Enum.TextXAlignment.Left,
    }, row)
    corner(box, 8)
    stroke(box, C.Stroke, 1, 0.4)
    make("UIPadding", {PaddingLeft = UDim.new(0, 10)}, box)
    local function submit()
        if cb(box.Text) then box.Text = "" end
    end
    b.MouseButton1Click:Connect(submit)
    box.FocusLost:Connect(function(enter) if enter then submit() end end)
end

----------------------------------------------------------------
-- หน้าต่าง ๆ
----------------------------------------------------------------
local UI = {}

-- Statistics
do
    local pg = NewPage("Statistics")
    local hd = Heading(pg, 1, "Statistics", "ภาพรวมการฟาร์มแบบเรียลไทม์")
    -- ป้าย LIVE + จุดเขียว (กะพริบเบาๆ)
    local live = make("Frame", {
        Name = "LivePill", Size = UDim2.fromOffset(72, 26), AnchorPoint = Vector2.new(1, 0),
        Position = UDim2.new(1, 0, 0, 2), BackgroundColor3 = C.Panel, BackgroundTransparency = 0.1, BorderSizePixel = 0,
    }, hd)
    corner(live, 13)
    stroke(live, C.Good, 1, 0.5)
    local liveDot = make("Frame", {Size = UDim2.fromOffset(8, 8), Position = UDim2.fromOffset(12, 9), BackgroundColor3 = C.Good, BorderSizePixel = 0}, live)
    corner(liveDot, 4)
    label(live, "LiveText", "LIVE", UDim2.fromOffset(44, 26), UDim2.fromOffset(26, 0), 12, C.Good, GB)
    task.spawn(function()
        local dim = false
        while Running do
            dim = not dim
            Tw(liveDot, {BackgroundTransparency = dim and 0.65 or 0}, 0.8)
            task.wait(0.9)
        end
    end)
    local grid = make("Frame", {Size = UDim2.new(1, 0, 0, 296), BackgroundTransparency = 1, LayoutOrder = 2}, pg)
    make("UIGridLayout", {CellSize = UDim2.new(1 / 3, -7, 0, 92), CellPadding = UDim2.fromOffset(10, 10), SortOrder = Enum.SortOrder.LayoutOrder}, grid)
    local function StatCard(i, title, size)
        local c = Card(grid, 92, i)
        label(c, "CardTitle", title, UDim2.new(1, -24, 0, 20), UDim2.fromOffset(12, 10), 10, C.SubText, GB)
        return label(c, "CardValue", "--", UDim2.new(1, -24, 0, 34), UDim2.fromOffset(12, 38), size, C.Text, GK)
    end
    UI.CardLevel    = StatCard(1, "LEVEL", 22)
    UI.CardStatus   = StatCard(2, "STATUS", 15)
    UI.CardSession  = StatCard(3, "SESSION", 22)
    UI.CardQuest    = StatCard(4, "QUEST", 15)
    UI.CardProgress = StatCard(5, "PROGRESS", 22)
    UI.CardBoss     = StatCard(6, "BOSS", 15)
    UI.CardBeli     = StatCard(7, "BELI", 22)
    UI.CardRate     = StatCard(8, "BELI / ชม.", 22)
    UI.CardGain     = StatCard(9, "EARNED (SESSION)", 22)

    local ch = 52 + #CandyShop * 30 + 58
    local cc = Card(pg, ch, 3)
    label(cc, "Title", "CHRISTMAS CANDY", UDim2.new(1, -160, 0, 18), UDim2.fromOffset(14, 14), 11, C.SubText, GB)
    UI.CandyCount = label(cc, "Count", "--", UDim2.fromOffset(160, 30), UDim2.new(1, -174, 0, 8), 24, Color3.new(1, 1, 1), GK)
    Grad(UI.CandyCount)
    UI.CandyCount.TextXAlignment = Enum.TextXAlignment.Right
    UI.CandyRows, UI.CandyBtns = {}, {}
    for i, it in ipairs(CandyShop) do
        local y = 44 + (i - 1) * 30
        make("Frame", {Size = UDim2.new(1, -28, 0, 1), Position = UDim2.fromOffset(14, y - 3), BackgroundColor3 = C.Stroke, BackgroundTransparency = 0.7, BorderSizePixel = 0}, cc)
        label(cc, "N" .. i, it.Name, UDim2.new(1, -330, 0, 26), UDim2.fromOffset(14, y), 14, C.Text, GS)
        local cost = label(cc, "C" .. i, tostring(it.Cost), UDim2.fromOffset(34, 26), UDim2.new(1, -308, 0, y), 13, C.SubText, GM)
        cost.TextXAlignment = Enum.TextXAlignment.Right
        -- ไอคอนลูกอมสีขาว (วาดเอง แทนอิโมจิ)
        local _, candyBox = MakeIcon(cc, "candy", 16, 0, 0)
        candyBox.Position = UDim2.new(1, -268, 0, y + 5)
        local stt = label(cc, "S" .. i, "-", UDim2.fromOffset(130, 26), UDim2.new(1, -226, 0, y), 12, C.SubText, GB)
        stt.TextXAlignment = Enum.TextXAlignment.Right
        local eb = make("TextButton", {
            Size = UDim2.fromOffset(78, 26), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -14, 0, y),
            BackgroundColor3 = C.Accent, Text = "แลก  ›", TextColor3 = Color3.new(1, 1, 1), TextSize = 13, Font = GB,
            AutoButtonColor = false, BorderSizePixel = 0,
        }, cc)
        corner(eb, 13)
        stroke(eb, C.Accent2, 1, 0.55)
        Hover(eb, C.Accent, C.Accent2)
        eb.MouseButton1Click:Connect(function() ExchangeCandy(it) end)
        UI.CandyRows[i] = stt
        UI.CandyBtns[i] = eb
    end
    local fy = 44 + #CandyShop * 30 + 2
    UI.CandyMsg = label(cc, "Msg", "-", UDim2.new(1, -150, 0, 20), UDim2.fromOffset(14, fy), 12, C.Text, GM)
    local chk = make("TextButton", {
        Size = UDim2.fromOffset(120, 22), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -14, 0, fy),
        BackgroundColor3 = C.Panel2, Text = "เช็ครายการร้าน", TextColor3 = C.SubText, TextSize = 11, Font = GM,
        AutoButtonColor = false, BorderSizePixel = 0,
    }, cc)
    corner(chk, 7)
    stroke(chk, C.Stroke, 1, 0.3)
    Hover(chk, C.Panel2, C.Off)
    chk.MouseButton1Click:Connect(CheckCandyShop)
    label(cc, "Note", "รายการ/ราคา/Args เป็นค่าเดา ยังไม่ยืนยันในเกม · แก้ได้ที่ CandyShop", UDim2.new(1, -28, 0, 16), UDim2.new(0, 14, 1, -22), 10, C.SubText, GR)
end

-- Farming
do
    local pg = NewPage("Farming")
    Heading(pg, 1, "Farming", "ตั้งค่าและควบคุมออโต้ฟาร์ม")

    local card = Card(pg, 46 + 5 * 28 + 8, 2)
    label(card, "Title", "LIVE STATUS", UDim2.new(1, -60, 0, 18), UDim2.fromOffset(14, 12), 11, C.SubText, GB)
    UI.Dot = make("Frame", {Size = UDim2.fromOffset(8, 8), Position = UDim2.new(1, -22, 0, 17), BackgroundColor3 = C.Off, BorderSizePixel = 0}, card)
    corner(UI.Dot, 4)
    local names = {"Status", "Quest", "Progress", "Level", "Boss"}
    for i, n in ipairs(names) do
        local y = 40 + (i - 1) * 28
        make("Frame", {Size = UDim2.new(1, -28, 0, 1), Position = UDim2.fromOffset(14, y - 3), BackgroundColor3 = C.Stroke, BackgroundTransparency = 0.7, BorderSizePixel = 0}, card)
        label(card, n .. "L", n, UDim2.fromOffset(100, 24), UDim2.fromOffset(14, y), 13, C.SubText, GM)
        UI["Row" .. n] = label(card, n .. "V", "-", UDim2.new(1, -130, 0, 24), UDim2.fromOffset(116, y), 13, C.Text, GM)
    end

    Toggle(pg, 3, "Auto Farm", "ฟาร์มตามเควสอัตโนมัติ (เริ่มปิดทุกครั้งที่รันสคริปต์)", false, function(v)
        Config.AutoFarm = v
        if not v then State.Mob, State.HoldPos = nil, nil end
        Save()
    end)
    Toggle(pg, 4, "Boss Priority", "ถ้าบอสเกาะนี้เกิด ให้รับเควสบอสก่อน แล้วกลับมาฟาร์มมอน", Config.AutoBoss, function(v)
        Config.AutoBoss = v
        Save()
    end)

    local opts = {{Text = "Auto (ตามเลเวล)", Badge = "AUTO", Value = 0}}
    for i, q in ipairs(Quests) do
        table.insert(opts, {Text = q.Mob, Badge = "Lv " .. q.Min .. "-" .. q.Max, Value = i})
    end
    Dropdown(pg, 5, "Quest Selector", "เลือกเควส/มอนที่จะฟาร์ม", opts,
        function() return Config.QuestIdx end,
        function(v) Config.QuestIdx = v Save() end)

    Segmented(pg, 6, "Weapon", "อาวุธที่ใช้ตี (ตรงกับ ToolTip ของไอเท็ม)", {"Melee", "Sword", "Gun", "Blox Fruit"},
        function() return Config.Weapon end,
        function(v) Config.Weapon = v Save() end)
end

-- Codes
do
    local pg = NewPage("Codes")
    Heading(pg, 1, "Codes", "ใส่โค้ดรางวัลอัตโนมัติ (เฉพาะเกมที่เล่นอยู่)")
    local st = Card(pg, 78, 2)
    label(st, "Title", "STATUS", UDim2.new(1, -28, 0, 18), UDim2.fromOffset(14, 8), 11, C.SubText, GB)
    UI.CodesGame = label(st, "Game", "GAME: -", UDim2.new(1, -28, 0, 18), UDim2.fromOffset(14, 26), 12, C.SubText, GM)
    UI.CodesMsg = label(st, "Msg", "-", UDim2.new(1, -28, 0, 20), UDim2.fromOffset(14, 48), 13, C.Text, GM)
    Toggle(pg, 3, "Auto Redeem", "ส่งโค้ดที่ยังไม่เคยส่งให้อัตโนมัติทุกครั้งที่รันสคริปต์", Config.AutoRedeem, function(v)
        Config.AutoRedeem = v
        Save()
        if v then RedeemCodes(false) end
    end)
    ActionRow(pg, 4, "Scan Game", "สแกนหาโค้ดในโมดูลของเกมนี้ แล้วส่งให้อัตโนมัติ", "Scan", ScanAndRedeem)
    ActionRow(pg, 5, "Redeem All", "ส่งทุกโค้ดในลิสต์ใหม่อีกรอบ", "Redeem", function() RedeemCodes(true) end)
    InputRow(pg, 6, "Add Code", "พิมพ์โค้ดเอง กด Add แล้วส่งทันที", "ใส่โค้ดที่นี่...", "Add", function(txt)
        local code = txt:gsub("[\r\n\t]", "")
        code = code:gsub("^%s+", "")
        if #code == 0 then return false end
        local exists = false
        for _, c in ipairs(Config.CustomCodes) do if c == code then exists = true end end
        if not exists then table.insert(Config.CustomCodes, code) end
        Config.Redeemed[code] = nil
        Save()
        RedeemCodes(false)
        return true
    end)
end

-- Fruits
do
    local pg = NewPage("Fruits")
    Heading(pg, 1, "Fruits", "ESP ผลปีศาจ · วาร์ปไปเก็บ · สุ่มผล")
    local st = Card(pg, 78, 2)
    label(st, "Title", "STATUS", UDim2.new(1, -28, 0, 18), UDim2.fromOffset(14, 8), 11, C.SubText, GB)
    UI.FruitMsg = label(st, "F", "-", UDim2.new(1, -28, 0, 18), UDim2.fromOffset(14, 26), 13, C.Text, GM)
    UI.RollMsg = label(st, "R", "-", UDim2.new(1, -28, 0, 18), UDim2.fromOffset(14, 48), 12, C.SubText, GM)
    Toggle(pg, 3, "Fruit ESP", "แสดงชื่อ ระยะ และไฮไลต์ผลที่เกิดในแมพ", Config.FruitESP, function(v)
        Config.FruitESP = v
        Save()
    end)
    Toggle(pg, 4, "Auto Collect", "ผลเกิดแล้ววาร์ปไปเก็บอัตโนมัติ (หยุดฟาร์มชั่วคราว)", Config.AutoFruit, function(v)
        Config.AutoFruit = v
        Save()
    end)
    ActionRow(pg, 5, "Collect Now", "วาร์ปไปเก็บผลที่ใกล้สุดทันที", "Go", CollectNow)
    Toggle(pg, 6, "Auto Roll", "สุ่มผลปีศาจซ้ำตามเวลา (อาจเสียเงินในเกม)", Config.AutoRoll, function(v)
        Config.AutoRoll = v
        Save()
    end)
    Stepper(pg, 7, "Roll Interval", "เว้นกี่วินาทีต่อการสุ่ม · 5-300", 5, 300, 5,
        function() return Config.RollInterval end,
        function(v) Config.RollInterval = v Save() end,
        function(v) return v .. "s" end)
    ActionRow(pg, 8, "Roll Now", "สุ่มผลปีศาจ 1 ครั้ง", "Roll", function() task.spawn(RollFruit) end)
end

-- Auto Stats
do
    local pg = NewPage("Auto Stats")
    Heading(pg, 1, "Auto Stats", "เลือกได้หลายสถานะพร้อมกัน บันทึกอัตโนมัติ")
    ChipGroup(pg, 2, "Stats", "แต้มจะถูกอัพให้ทุกสถานะที่เลือก", StatNames, Config.AutoStats, function() Save() end)
end

-- Settings
do
    local pg = NewPage("Settings")
    Heading(pg, 1, "Settings", "ปรับค่าการลอยและความเร็วการโจมตี")
    Stepper(pg, 2, "Hover Height", "ความสูงเหนือหัวมอน (studs) · 3-20", 3, 20, 1,
        function() return Config.HoverHeight end,
        function(v) Config.HoverHeight = v Save() end,
        function(v) return v .. " studs" end)
    Stepper(pg, 3, "Attack Delay", "ระยะห่างระหว่างการโจมตี · 0.05-0.5 วินาที", 0.05, 0.5, 0.05,
        function() return Config.AttackDelay end,
        function(v) Config.AttackDelay = v Save() end,
        function(v) return string.format("%.2fs", v) end)
    local note = Card(pg, 50, 4)
    label(note, "N", "RightCtrl = ซ่อน/แสดง   ·   ปุ่มเขียว = ขยาย   ปุ่มเหลือง = ย่อเป็นแถบ   ปุ่มแดง = ปิดสคริปต์", UDim2.new(1, -28, 1, 0), UDim2.fromOffset(14, 0), 12, C.SubText, GM)
end

-- ทำตัวอักษรทุกตัวในหน้าต่าง (รวมแถบย่อ/หน้าต่างยืนยัน) ให้เป็นสีขาวไล่เฉดดำด้านล่าง
for _, d in ipairs(Gui:GetDescendants()) do
    if d:IsA("TextLabel") or d:IsA("TextButton") or d:IsA("TextBox") then
        local okS, errS = pcall(StyleText, d)
        if not okS then warn("[LrapX] StyleText: " .. tostring(errS)) break end
    end
end

SelectPage("Farming", true)
FadeTree(Main, true, 0.5)   -- เปิดสคริปต์ครั้งแรกให้ค่อย ๆ เฟดเข้า

-- Auto Redeem ตอนเริ่ม (รอตัวละคร/ทีมพร้อมก่อน)
if Config.AutoRedeem then
    task.spawn(function()
        local t0 = os.clock()
        while Running and not (LP.Character and Hum()) and os.clock() - t0 < 60 do task.wait(0.5) end
        local t1 = os.clock()
        while Running and LP.Team == nil and os.clock() - t1 < 20 do task.wait(0.5) end
        task.wait(1.5)
        if Running and Config.AutoRedeem then RedeemCodes(false) end
    end)
end

----------------------------------------------------------------
-- อัพเดต UI สด
----------------------------------------------------------------
local function fmtTime(s)
    s = math.floor(s)
    return string.format("%02d:%02d:%02d", math.floor(s / 3600), math.floor(s % 3600 / 60), s % 60)
end

task.spawn(function()
    local lastBoss = 0
    while Running do
        pcall(function()
            local lv = GetPlayerLevel()
            local qi = ReadQuestUI()
            local base = GetTargetQuest()
            if os.clock() - lastBoss > 1 then
                lastBoss = os.clock()
                State.BossText = ComputeBossText(base, lv)
            end
            local questText = (qi and State.QuestText) or ("เป้าหมาย: " .. base.Mob)
            local prog = (qi and qi.Cur and qi.Max) and (qi.Cur .. "/" .. qi.Max) or "-"

            UI.RowStatus.Text = State.Status
            UI.RowQuest.Text = questText
            UI.RowProgress.Text = prog
            UI.RowLevel.Text = tostring(lv)
            UI.RowBoss.Text = State.BossText
            UI.Dot.BackgroundColor3 = Config.AutoFarm and C.Good or C.Off

            UI.CardLevel.Text = tostring(lv)
            UI.CardStatus.Text = Config.AutoFarm and "FARMING" or "IDLE"
            UI.CardSession.Text = fmtTime(os.clock() - StartClock)
            UI.CardQuest.Text = questText
            UI.CardProgress.Text = prog
            UI.CardBoss.Text = State.BossText

            local nowT = os.clock()
            local dtT = math.min(nowT - (Money.T or nowT), 1)
            Money.T = nowT
            if Config.AutoFarm then Money.FarmSecs += dtT end
            local beli = GetBeli()
            if beli then
                if Money.Last and Config.AutoFarm and beli > Money.Last then Money.Gained += beli - Money.Last end
                Money.Last = beli
            end
            local rate = BeliRate()
            local rateTxt = rate and (FmtNum(rate) .. "/ชม") or "--/ชม"
            UI.CardBeli.Text = beli and FmtNum(beli) or "--"
            UI.CardRate.Text = rateTxt
            UI.CardGain.Text = "+" .. FmtNum(Money.Gained)
            local busy = Exchanging or State.Collecting
            PillUI.Status.Text = Exchanging and "EXCHANGING" or (State.Collecting and "COLLECTING" or (Config.AutoFarm and "FARMING" or "IDLE"))
            PillUI.Dot.BackgroundColor3 = (Config.AutoFarm or busy) and C.Good or C.Off
            PillUI.Rate.Text = rateTxt
            FooterLevel.Text = "Lv. " .. lv

            local cl = CodeList()
            local nSent = 0
            for _, c in ipairs(cl) do if Config.Redeemed[c] then nSent += 1 end end
            UI.CodesMsg.Text = nSent .. "/" .. #cl .. " ส่งแล้ว · " .. CodeInfo.Msg
            UI.CodesGame.Text = "GAME: " .. GameName
            UI.FruitMsg.Text = "พบผล " .. FruitInfo.Count .. " ลูก · " .. FruitInfo.Msg
            UI.RollMsg.Text = "สุ่มผล: " .. RollInfo.Msg

            local candy = GetCandy()
            UI.CandyCount.Text = candy and tostring(candy) or "ไม่พบค่า"
            UI.CandyMsg.Text = CandyInfo.Msg
            for i, it in ipairs(CandyShop) do
                local r = UI.CandyRows[i]
                local can = candy ~= nil and candy >= it.Cost
                UI.CandyBtns[i].BackgroundTransparency = can and 0 or 0.65
                UI.CandyBtns[i].TextTransparency = can and 0 or 0.4
                UI.CandyBtns[i].Text = Exchanging and "..." or "แลก  ›"
                if candy then
                    if candy >= it.Cost then
                        r.Text = "แลกได้ ×" .. math.floor(candy / it.Cost)
                        r.TextTransparency = 0
                    else
                        r.Text = "ขาดอีก " .. (it.Cost - candy)
                        r.TextTransparency = 0.35
                    end
                else
                    r.Text = "-"
                    r.TextTransparency = 0.35
                end
            end
        end)
        task.wait(0.25)
    end
end)

----------------------------------------------------------------
-- ลากหน้าต่าง + ซ่อนด้วย RightCtrl
------------------------

-- ===== LrapX tail: ส่วนท้ายที่หายไป (ต่อจากบรรทัดสุดท้ายของไฟล์เดิม ขึ้นบรรทัดใหม่ก่อนวาง) =====

do
    local dragging, dragStart, startPos = false, nil, nil
    local function attach(frame)
        frame.InputBegan:Connect(function(input)
            if dragging then return end
            if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
                dragging = true
                dragStart = input.Position
                startPos = Main.Position
            end
        end)
    end
    attach(Header)
    attach(HeaderBG)
    attach(HeaderLeft)
    attach(HeaderRight)
    Track(UIS.InputChanged:Connect(function(input)
        if not dragging then return end
        if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
            local d = input.Position - dragStart
            Main.Position = UDim2.new(startPos.X.Scale, startPos.X.Offset + d.X, startPos.Y.Scale, startPos.Y.Offset + d.Y)
        end
    end))
    Track(UIS.InputEnded:Connect(function(input)
        if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
            dragging = false
        end
    end))
end

-- ซ่อน/แสดงด้วย RightCtrl แบบเฟด
Track(UIS.InputBegan:Connect(function(input)
    if input.KeyCode == Enum.KeyCode.RightControl and not UIS:GetFocusedTextBox() then
        if Animating then return end
        local root = Collapsed and Logo or Main
        BeginAnim()
        if Gui.Enabled then
            FadeTree(root, false, 0.2, function()
                Gui.Enabled = false
                EndAnim()
            end)
        else
            Gui.Enabled = true
            FadeTree(root, true, 0.25, EndAnim)
        end
    end
end))

end -- ปิด LrapX_BuildUI

local okUI, errUI = pcall(LrapX_BuildUI)
if not okUI then
    Running = false
    Config.AutoFarm = false
    for _, c in ipairs(Conns) do pcall(function() c:Disconnect() end) end
    pcall(ReleaseHover)
    pcall(ClearFruitESP)
    error(errUI, 0)
end
print("[LrapX] 5/5 UI ready")

end, function(e)
    return tostring(e) .. "\n" .. debug.traceback()
end)
if not LrapX_ok then LrapX_Report(LrapX_err) end
