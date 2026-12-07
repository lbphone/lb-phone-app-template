RegisterNUICallback("notify", function(data, cb)
    if type(data.title) == "string" then
        exports["lb-phone"]:SendNotification({
            app = Config.Identifier,
            title = data.title:sub(1, 40),
            content = type(data.content) == "string" and data.content:sub(1, 120) or nil
        })
    end

    cb("ok")
end)

RegisterNUICallback("drawNotification", function(data, cb)
    if type(data.message) == "string" then
        BeginTextCommandThefeedPost("STRING")
        AddTextComponentSubstringPlayerName(data.message:sub(1, 120))
        EndTextCommandThefeedPostTicker(false, false)
    end

    cb("ok")
end)

RegisterNUICallback("ping", function(_, cb)
    local coords = GetEntityCoords(PlayerPedId())
    local street = GetStreetNameAtCoord(coords.x, coords.y, coords.z)

    cb({
        name = GetPlayerName(PlayerId()),
        serverId = GetPlayerServerId(PlayerId()),
        street = GetStreetNameFromHashKey(street)
    })
end)

RegisterNUICallback("replyLater", function(data, cb)
    local seconds = type(data.seconds) == "number" and math.max(1, math.min(10, data.seconds)) or 2

    SetTimeout(seconds * 1000, function()
        SendAppMessage("luaMessage", { text = "Hello from Lua, " .. seconds .. " seconds later", from = "The replyLater callback" })
    end)

    cb("ok")
end)

RegisterNUICallback("openApp", function(data, cb)
    if type(data.topic) == "string" then
        exports["lb-phone"]:OpenApp(Config.Identifier, { topic = data.topic, from = "lua" })
    end

    cb("ok")
end)

RegisterCommand("appguide", function(_, args)
    local text = table.concat(args, " ")

    SendAppMessage("luaMessage", { text = text ~= "" and text or "Hello from the chat", from = "The /appguide command" })
end, false)
