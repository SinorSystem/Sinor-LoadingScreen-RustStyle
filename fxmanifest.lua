fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'SinorSystem'
description 'sinor-LoadingScreen - Rust style loading screen (standalone)'
version '1.0.1'

loadscreen 'html/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

client_script 'client.lua'
server_script 'server.lua'

files {
    'html/index.html',
    'html/style.css',
    'html/config.js',
    'html/script.js',
    'html/img/*',
    'html/music/*'
}

escrow_ignore {
    'config.lua',
    'client.lua',
    'server.lua',
    'html/index.html',
    'html/style.css',
    'html/config.js',
    'html/script.js'
}

