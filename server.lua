AddEventHandler('playerConnecting', function(name, setKickReason, deferrals)
    deferrals.handover({
        name = name
    })
end)