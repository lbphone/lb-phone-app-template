local trayId
local tray = { visible = false, progress = 0, text = "" }
local updates = { "Picked up at Legion Square", "On the freeway", "Two stops away", "Around the corner" }
local updateIndex = 1

local function Publish()
    SendAppMessage("trayUpdated", tray)
end

local function MinutesLeft()
    return math.ceil((100 - tray.progress) / 10) .. " min"
end

local function RemoveTray(event)
    if trayId then
        exports["lb-phone"]:RemoveLiveTray(trayId)
    end

    trayId = nil
    tray.visible = false
    tray.event = event

    Publish()
end

local function UpdateTray(patch)
    if trayId then
        exports["lb-phone"]:UpdateLiveTray(trayId, patch)
    end
end

local function SetProgress(progress)
    tray.progress = math.max(0, math.min(100, math.floor(progress)))

    if tray.progress < 100 then
        UpdateTray({ progress = tray.progress, badge = MinutesLeft() })
        Publish()
        return
    end

    tray.text = "Delivered"
    UpdateTray({ progress = 100, text = tray.text, badge = "Done" })
    Publish()

    local delivered = trayId

    SetTimeout(4000, function()
        if trayId == delivered then
            RemoveTray("Delivered, then removed by Lua")
        end
    end)
end

local function NextUpdate()
    updateIndex = updateIndex % #updates + 1
    tray.text = updates[updateIndex]

    UpdateTray({ text = tray.text })
    Publish()
end

local function ShowTray()
    if trayId then
        exports["lb-phone"]:RemoveLiveTray(trayId)
    end

    updateIndex = 1
    tray = { visible = true, progress = 0, text = updates[1], event = tray.event }

    local id, errorMessage = exports["lb-phone"]:ShowLiveTray({
        icon = "IoCube",
        title = "Delivery",
        text = tray.text,
        color = "#30d158",
        progress = 0,
        badge = MinutesLeft(),
        removable = true,
        buttons = {
            {
                id = "call",
                label = "Call driver",
                icon = "IoCall",
                color = "green",
                click = function()
                    tray.event = "Pressed Call driver"
                    Publish()
                end
            },
            {
                id = "cancel",
                label = "Cancel",
                icon = "IoClose",
                color = "red",
                click = function()
                    RemoveTray("Pressed Cancel")
                end
            }
        },
        handlers = {
            tap = function()
                tray.event = "Tapped the tray"
                Publish()
            end,
            remove = function()
                trayId = nil
                tray.visible = false
                tray.event = "Swiped away"
                Publish()
            end
        }
    })

    if not id then
        print("Could not show the live tray:", errorMessage)
        tray.visible = false
        Publish()
        return
    end

    trayId = id
    Publish()

    CreateThread(function()
        while trayId == id and tray.progress < 100 do
            Wait(1000)

            if trayId == id then
                SetProgress(tray.progress + 2)
            end
        end
    end)
end

RegisterNUICallback("tray:get", function(_, cb)
    cb(tray)
end)

RegisterNUICallback("tray:show", function(_, cb)
    ShowTray()
    cb("ok")
end)

RegisterNUICallback("tray:text", function(_, cb)
    NextUpdate()
    cb("ok")
end)

RegisterNUICallback("tray:progress", function(data, cb)
    if trayId and type(data.progress) == "number" then
        SetProgress(data.progress)
    end

    cb("ok")
end)

RegisterNUICallback("tray:remove", function(_, cb)
    RemoveTray("Removed from the app")
    cb("ok")
end)
