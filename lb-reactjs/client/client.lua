local resourceName = GetCurrentResourceName()
local url = GetResourceMetadata(resourceName, "ui_page", 0)
local devServer = url:find("http") ~= nil

local function Asset(file)
    if devServer then
        return url .. "/" .. file
    end

    return "https://cfx-nui-" .. resourceName .. "/" .. Config.Assets .. "/" .. file
end

local function AddApp()
    local added, errorMessage = exports["lb-phone"]:AddCustomApp({
        identifier = Config.Identifier,

        name = Config.Name,
        description = Config.Description,
        developer = Config.Developer,

        defaultApp = Config.DefaultApp,
        size = 59812,

        images = {
            Asset("screenshot-light.png"),
            Asset("screenshot-dark.png")
        },

        ui = devServer and url or resourceName .. "/" .. url,
        icon = Asset("icon.svg"),

        fixBlur = true,

        share = {
            accepts = { "image", "location", "note", Config.Identifier .. ":tip" },
            label = "Open in " .. Config.Name
        },

        widgets = GuideWidgets()
    })

    if not added then
        print("Could not add app:", errorMessage)
        return
    end

    WidgetsRegistered()
end

CreateThread(function()
    while GetResourceState("lb-phone") ~= "started" do
        Wait(500)
    end

    Wait(1000)

    AddApp()
end)

AddEventHandler("onResourceStart", function(resource)
    if resource == "lb-phone" then
        AddApp()
    end
end)
