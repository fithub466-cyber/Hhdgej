--[[ mock_env.lua
     Roblox API จำลองสำหรับรัน LrapX_BuildUI() บน Lua 5.3 (fengari)
     ใช้หา runtime error (เช่น index ตัวเลขด้วยตัวเลข) โดยไม่ต้องเข้า Roblox
]]
------------------------------------------------------------------ math / string
math.clamp = function(v, a, b)
    if v < a then return a elseif v > b then return b else return v end
end
math.atan2 = function(y, x)
    if x > 0 then return math.atan(y / x) end
    if x < 0 then
        if y >= 0 then return math.atan(y / x) + math.pi end
        return math.atan(y / x) - math.pi
    end
    if y > 0 then return math.pi / 2 elseif y < 0 then return -math.pi / 2 end
    return 0
end
table.find = table.find or function(t, v)
    for i, x in ipairs(t) do if x == v then return i end end
    return nil
end
os.clock = os.clock or function() return 0 end

------------------------------------------------------------------ universal ANY
local ANY
ANY = setmetatable({}, {
    __index    = function(t, k) if type(k) == "number" then return nil end return ANY end,
    __newindex = function(t, k, v) rawset(t, k, v) end,
    __call     = function() return ANY end,
    __tostring = function() return "" end,
    __concat   = function(a, b) return tostring(a) .. tostring(b) end,
    __len      = function() return 0 end,
    __add      = function() return 0 end,
    __sub      = function() return 0 end,
    __mul      = function() return 0 end,
    __div      = function() return 0 end,
    __mod      = function() return 0 end,
    __pow      = function() return 0 end,
    __unm      = function() return 0 end,
    __lt       = function() return false end,
    __le       = function() return false end,
    __eq       = function() return false end,
})
setmetatable(_G, { __index = function() return ANY end })

------------------------------------------------------------------ vectors / colors
Vector2 = { new = function(x, y) return { X = x or 0, Y = y or 0 } end }
Vector3 = { new = function(x, y, z) return { X = x or 0, Y = y or 0, Z = z or 0 } end }
Color3  = {
    new    = function(r, g, b) return { R = r or 0, G = g or 0, B = b or 0 } end,
    fromRGB = function(r, g, b) return { R = r, G = g, B = b } end,
}
UDim = { new = function(s, o) return { Scale = s or 0, Offset = o or 0 } end }
UDim2 = {
    new = function(a, b, c, d)
        return { X = UDim.new(a, b), Y = UDim.new(c, d) }
    end,
    fromOffset = function(x, y) return UDim2.new(0, x or 0, 0, y or 0) end,
    fromScale  = function(x, y) return UDim2.new(x or 0, 0, y or 0, 0) end,
}
ColorSequence         = { new = function() return ANY end }
ColorSequenceKeypoint = { new = function() return ANY end }
TweenInfo             = { new = function() return ANY end }
Enum                  = ANY

------------------------------------------------------------------ event
local Event = {}
Event.__index = Event
function Event.new() return setmetatable({ list = {} }, Event) end
function Event:Connect(fn) table.insert(self.list, fn); return { Disconnect = function() end } end
function Event:Fire(...) for _, f in ipairs(self.list) do f(...) end end
function Event:Wait() end

------------------------------------------------------------------ Instance
ALL = {}
local ObjMT = {}
function ObjMT:__index(k)
    local v = rawget(self, k)
    if v ~= nil then return v end
    if k == "IsA" then
        return function(s, c)
            if c == "GuiObject" then return true end
            return rawget(s, "__class") == c
        end
    elseif k == "GetChildren" then
        return function(s) return rawget(s, "__children") end
    elseif k == "GetDescendants" then
        return function(s)
            local out = {}
            local function walk(n)
                for _, c in ipairs(rawget(n, "__children") or {}) do
                    out[#out + 1] = c
                    walk(c)
                end
            end
            walk(s)
            return out
        end
    elseif k == "FindFirstChild" then
        return function(s, n)
            for _, c in ipairs(rawget(s, "__children") or {}) do
                if rawget(c, "Name") == n then return c end
            end
            return nil
        end
    elseif k == "WaitForChild" then
        return function() return newObj("Folder") end
    elseif k == "SetAttribute" then
        return function(s, a, b) rawget(s, "__attrs")[a] = b end
    elseif k == "GetAttribute" then
        return function(s, a) return rawget(s, "__attrs")[a] end
    elseif k == "GetPropertyChangedSignal" then
        return function(s, prop)
            local key = "pcs:" .. tostring(prop)
            local e = rawget(s, "__events")[key]
            if not e then e = Event.new(); rawget(s, "__events")[key] = e end
            return e
        end
    elseif k == "Create" then
        return function() return { Play = function() end, Cancel = function() end } end
    elseif k == "PreloadAsync" then
        return function(_, objs, cb)
            if type(cb) == "function" then
                for _, o in ipairs(objs or {}) do cb(o, ANY) end
            end
        end
    elseif k == "GetTextSize" then
        return function() return { X = 100, Y = 20 } end
    elseif k == "GetFocusedTextBox" then
        return function() return nil end
    elseif k == "Destroy" or k == "CaptureFocus" or k == "ReleaseFocus" then
        return function() end
    elseif k == "Clone" then
        return function(s) return newObj(rawget(s, "__class")) end
    elseif k == "NextNumber" then
        return function(s, a, b) return ((a or 0) + (b or 1)) / 2 end
    elseif k == "NextInteger" then
        return function(s, a) return a or 0 end
    end
    -- ที่เหลือ treat เป็น RBXScriptSignal
    local e = rawget(self, "__events")[k]
    if not e then e = Event.new(); rawget(self, "__events")[k] = e end
    return e
end
function ObjMT:__newindex(k, v)
    if k == "Parent" and type(v) == "table" and rawget(v, "__children") then
        table.insert(rawget(v, "__children"), self)
    end
    rawset(self, k, v)
end

function newObj(class)
    local o = {}
    local d = {
        __class = class, __children = {}, __events = {}, __attrs = {},
        Name = "", Parent = nil, Visible = true, Active = false, Enabled = true,
        ZIndex = 1, Rotation = 0, LayoutOrder = 0, Scale = 1, Value = 0,
        BackgroundTransparency = 0, BorderSizePixel = 0, TextTransparency = 0,
        ImageTransparency = 0, Transparency = 0, ScrollBarImageTransparency = 0,
        Thickness = 1, ScrollBarThickness = 0, TextSize = 14, Text = "",
        Size = UDim2.new(0, 0, 0, 0), Position = UDim2.new(0, 0, 0, 0),
        CanvasSize = UDim2.new(0, 0, 0, 0), CellSize = UDim2.new(0, 0, 0, 0),
        CellPadding = UDim2.new(0, 0, 0, 0), CornerRadius = UDim.new(0, 0),
        PaddingLeft = UDim.new(0, 0), PaddingRight = UDim.new(0, 0),
        PaddingTop = UDim.new(0, 0), PaddingBottom = UDim.new(0, 0),
        AnchorPoint = Vector2.new(0, 0),
        AbsolutePosition = Vector2.new(0, 0), AbsoluteSize = Vector2.new(800, 600),
        BackgroundColor3 = Color3.new(0, 0, 0), TextColor3 = Color3.new(1, 1, 1),
        ImageColor3 = Color3.new(1, 1, 1), Color = Color3.new(1, 1, 1),
        PlaceholderColor3 = Color3.new(.5, .5, .5), ScrollBarImageColor3 = Color3.new(.5, .5, .5),
        Font = ANY, TextXAlignment = ANY, TextYAlignment = ANY, TextTruncate = ANY,
        TextWrapped = false, ClearTextOnFocus = false, AutoButtonColor = false,
        ClipsDescendants = false, AutomaticCanvasSize = ANY, ScrollingDirection = ANY,
        ZIndexBehavior = ANY, FillDirection = ANY, VerticalAlignment = ANY, SortOrder = ANY,
        ApplyStrokeMode = ANY, ResetOnSpawn = false, DisplayOrder = 0, IgnoreGuiInset = false,
        PlaceholderText = "",
    }
    for k, v in pairs(d) do o[k] = v end
    setmetatable(o, ObjMT)
    ALL[#ALL + 1] = o
    if #ALL > 50000 then
        error("MOCK OBJECT CAP at " .. #ALL .. " :: " .. tostring(debug.traceback("", 2)), 0)
    end
    return o
end

Instance = { new = function(class) return newObj(class) end }
Random   = { new = function() return newObj("Random") end }

------------------------------------------------------------------ services / globals
CoreGui      = newObj("CoreGui")
LP           = newObj("Player")
Workspace    = newObj("Workspace")
Workspace.CurrentCamera = { ViewportSize = Vector2.new(1800, 800) }
TextService  = newObj("TextService")
TweenService = newObj("TweenService")
RunService   = newObj("RunService")
UIS          = newObj("UserInputService")
gethui       = function() return nil end
env          = {}
Conns        = {}
Running      = true
Track        = function(c) table.insert(Conns, c); return c end
ReleaseHover    = function() end
ClearFruitESP   = function() end
Save            = function() end
RedeemCodes     = function() end
FmtNum          = function(n) return tostring(n) end
GetBeli         = function() return 0 end
GetCandy        = function() return nil end
GetPlayerLevel  = function() return 1 end
ComputeBossText = function() return "" end
GetTargetQuest  = function() return "" end
ReadQuestUI     = function() return "" end
BeliRate        = function() return 0 end
ExchangeCandy   = function() end
FindCandyIslandPos = function() return nil end
FindCandyNPC       = function() return nil end
DELAYED = {}
task = {
    delay = function(t, f) if type(f) == "function" then table.insert(DELAYED, f) end end,
    spawn = function() end,
    wait = function() end,
    defer = function(f) if type(f) == "function" then table.insert(DELAYED, f) end end,
}
function FlushDelayed()
    local q = DELAYED
    DELAYED = {}
    for _, f in ipairs(q) do f() end
    return #q
end
wait, spawn, delay, tick, typeof = function() end, function() end, function() end, os.clock, type

Config = {
    AutoFarm = false, AutoRedeem = false, AutoBoss = false, AutoFruit = false,
    AutoMastery = false, AutoRoll = false, AutoStats = {}, CustomCodes = {},
    Redeemed = {}, MasterySkills = {}, HoverHeight = 10, MasteryHP = 35,
    QuestIdx = 0, RollInterval = 30, SkillDelay = 0.2, AttackDelay = 0.1,
    Weapon = "Sword", MasteryWeapon = "Sword", json = "",
}
setmetatable(Config, { __index = function() return 0 end })
State = setmetatable({ Mob = nil, HoldPos = nil, Status = "", MasteryMsg = "" },
    { __index = function() return 0 end })
Money = { FarmSecs = 0, Gained = 0, Last = 0 }
CandyShop, Quests, Islands, NpcOptions, CodeList, Codes = {}, {}, {}, {}, {}, {}
StatNames = {"Melee", "Defense", "Sword", "Gun", "Blox Fruit"}
ScanAndRedeem, CollectNow, RollFruit = function() end, function() end, function() end
FruitInfo, RollInfo = { Count = 0, Msg = "" }, { Msg = "" }

------------------------------------------------------------------ vector3 จำลอง (รองรับการลบ/บวก + Magnitude)
function V3(x, y, z)
    local v = { X = x or 0, Y = y or 0, Z = z or 0 }
    v.Magnitude = math.sqrt(v.X * v.X + v.Y * v.Y + v.Z * v.Z)
    setmetatable(v, {
        __sub = function(a, b) return V3(a.X - b.X, a.Y - b.Y, (a.Z or 0) - (b.Z or 0)) end,
        __add = function(a, b) return V3(a.X + b.X, a.Y + b.Y, (a.Z or 0) + (b.Z or 0)) end,
    })
    return v
end

------------------------------------------------------------------ event firing helpers
function fireEvent(name, arg)
    for _, o in ipairs(ALL) do
        local e = rawget(o, "__events") and rawget(o, "__events")[name]
        if e then e:Fire(arg) end
    end
end
function firePCS(prop)
    for _, o in ipairs(ALL) do
        local e = rawget(o, "__events") and rawget(o, "__events")["pcs:" .. prop]
        if e then e:Fire() end
    end
end
