local counter = 0
local todos = { "Buy fuel", "Call Lamar", "Pick up the car" }
local lastEvent
local registered = false

local function TodoRows()
    local rows = {}

    for i, todo in ipairs(todos) do
        rows[i] = { label = todo }
    end

    return rows
end

local function GameData()
    local ped = PlayerPedId()

    return {
        title = "In the game",
        icon = "IoGameController",
        tint = "#0a84ff",
        items = {
            { label = "Time", value = ("%02d:%02d"):format(GetClockHours(), GetClockMinutes()) },
            { label = "Players", value = tostring(#GetActivePlayers()) },
            { label = "Speed", value = math.floor(GetEntitySpeed(ped) * 3.6) .. " km/h" }
        }
    }
end

local function WidgetState()
    return { counter = counter, todos = todos, game = GameData().items, event = lastEvent }
end

local function PushWidgets(event)
    lastEvent = event or lastEvent

    exports["lb-phone"]:UpdateCustomWidget(Config.Identifier, "counter", "value", tostring(counter))
    exports["lb-phone"]:UpdateCustomWidget(Config.Identifier, "todo", "rows", TodoRows())

    SendAppMessage("widgetsUpdated", WidgetState())
end

local function CountBy(amount, event)
    counter = math.max(0, counter + amount)
    PushWidgets(event)
end

local function ResetCounter(event)
    counter = 0
    PushWidgets(event)
end

local function FinishFirstTodo()
    if #todos == 0 then
        return
    end

    local finished = table.remove(todos, 1)

    PushWidgets("Finished “" .. finished .. "” on the home screen")
end

function GuideWidgets()
    return {
        {
            id = "counter",
            name = "Counter",
            description = "A number you change from the app or from the widget.",
            sizes = { "small", "medium" },
            layout = "stat",
            data = {
                title = "Counter",
                icon = "IoAddCircle",
                tint = "#ff9f0a",
                value = tostring(counter),
                caption = "taps",
                buttons = {
                    { id = "add", label = "Add one", icon = "IoAdd", click = function() CountBy(1, "Add one, on the home screen") end },
                    { id = "reset", label = "Reset", icon = "IoRefresh", click = function() ResetCounter("Reset, on the home screen") end }
                }
            }
        },
        {
            id = "todo",
            name = "To-do",
            description = "The to-do list from the app.",
            sizes = { "small", "medium" },
            layout = "list",
            data = {
                title = "To-do",
                icon = "IoCheckmarkCircle",
                tint = "#30d158",
                rows = TodoRows(),
                empty = "All done",
                buttons = {
                    { id = "done", label = "Done", icon = "IoCheckmark", click = FinishFirstTodo }
                }
            }
        },
        {
            id = "game",
            name = "In the game",
            description = "The time, the players and your speed, sent by Lua every 10 seconds.",
            sizes = { "medium" },
            layout = "stats",
            data = GameData()
        }
    }
end

function WidgetsRegistered()
    registered = true
end

CreateThread(function()
    while true do
        Wait(10000)

        if registered and GetResourceState("lb-phone") == "started" then
            exports["lb-phone"]:SetCustomWidget(Config.Identifier, "game", GameData())
            SendAppMessage("widgetsUpdated", WidgetState())
        end
    end
end)

RegisterNUICallback("widgets:get", function(_, cb)
    cb(WidgetState())
end)

RegisterNUICallback("widgets:count", function(data, cb)
    if data.reset then
        ResetCounter("Reset, in the app")
    elseif type(data.by) == "number" then
        CountBy(data.by, data.by > 0 and "Added one, in the app" or "Took one away, in the app")
    end

    cb("ok")
end)

RegisterNUICallback("widgets:addTodo", function(data, cb)
    if type(data.label) == "string" and #data.label > 0 and #todos < 8 then
        todos[#todos + 1] = data.label:sub(1, 30)
        PushWidgets("Added a to-do, in the app")
    end

    cb("ok")
end)

RegisterNUICallback("widgets:removeTodo", function(data, cb)
    if type(data.index) == "number" and todos[data.index] then
        table.remove(todos, data.index)
        PushWidgets("Finished a to-do, in the app")
    end

    cb("ok")
end)
