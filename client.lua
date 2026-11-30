local FALLBACK_CLOSE_MS = 45000 -- safety: close this long after the session starts if nothing else did

local closed = false

local function closeLoadingScreen()
    if closed then return end
    closed = true
    SendLoadingScreenMessage(json.encode({ eventName = 'sinor:fadeOut' }))
    Wait(900)
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
end

local function onLoaded()
    CreateThread(closeLoadingScreen)
end

-- Standalone
AddEventHandler('playerSpawned', onLoaded)

-- QBCore + Qbox
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', onLoaded)

-- ESX
RegisterNetEvent('esx:playerLoaded', onLoaded)

-- Fallback
CreateThread(function()
    while not NetworkIsSessionStarted() do
        Wait(500)
    end
    Wait(FALLBACK_CLOSE_MS)
    closeLoadingScreen()
end)
