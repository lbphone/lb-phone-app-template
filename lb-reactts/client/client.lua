while GetResourceState("lb-phone") ~= "started" do
    Wait(500)
end

Wait(1000)

local url = GetResourceMetadata(GetCurrentResourceName(), "ui_page", 0)

local function AddApp()
    local added, errorMessage = exports["lb-phone"]:AddCustomApp({
        identifier = Config.Identifier,

        name = Config.Name,
        description = Config.Description,
        developer = Config.Developer,

        defaultApp = Config.DefaultApp,
        size = 59812,

        images = {
            "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/screenshot-light.png",
            "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/screenshot-dark.png"
        },

        ui = url:find("http") and url or GetCurrentResourceName() .. "/" .. url,
        icon = url:find("http") and url .. "/public/icon.svg" or "https://cfx-nui-" .. GetCurrentResourceName() .. "/ui/dist/icon.svg",

        fixBlur = true,

        onClose = function()
            exports["lb-phone"]:DisableWalkableCam()
        end
    })

    if not added then
        print("Could not add app:", errorMessage)
    end
end

AddApp()

AddEventHandler("onResourceStart", function(resource)
    if resource == "lb-phone" then
        AddApp()
    end
end)

local cars = {
    { plate = "LB 2041", name = "Elegy RH8", location = "Pillbox Hill", fuel = 82, color = "blue", locked = true, coords = vector2(215.0, -810.0) },
    { plate = "LB 7730", name = "Sultan RS", location = "Impound lot", fuel = 40, color = "orange", locked = true, coords = vector2(409.0, -1623.0) },
    { plate = "LB 0919", name = "Bati 801", location = "Vinewood Hills", fuel = 15, color = "green", locked = false, coords = vector2(-171.0, 498.0) },
    { plate = "LB 5512", name = "Granger", location = "Sandy Shores", fuel = 64, color = "grey", locked = true, coords = vector2(1853.0, 3686.0) }
}

local function carsForApp()
    local list = {}

    for i, car in ipairs(cars) do
        list[i] = { plate = car.plate, name = car.name, location = car.location, fuel = car.fuel, color = car.color, locked = car.locked }
    end

    return list
end

RegisterNUICallback("getCars", function(_, cb)
    cb(carsForApp())
end)

RegisterNUICallback("findCar", function(data, cb)
    for _, car in ipairs(cars) do
        if car.plate == data.plate then
            SetNewWaypoint(car.coords.x, car.coords.y)
            cb(true)
            return
        end
    end

    cb(false)
end)

RegisterNUICallback("drawNotification", function(data, cb)
    BeginTextCommandThefeedPost("STRING")
    AddTextComponentSubstringPlayerName(data.message)
    EndTextCommandThefeedPostTicker(false, false)

    cb("ok")
end)

RegisterCommand("refuel", function()
    for _, car in ipairs(cars) do
        car.fuel = 100
    end

    SendAppMessage("carsUpdated", carsForApp())
end, false)

RegisterNUICallback("toggleCamera", function(toggle, cb)
    if toggle then
        exports["lb-phone"]:EnableWalkableCam()
    else
        exports["lb-phone"]:DisableWalkableCam()
    end

    cb("ok")
end)
