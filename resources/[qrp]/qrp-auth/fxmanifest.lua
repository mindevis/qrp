fx_version 'cerulean'
game 'gta5'

name 'qrp-auth'
author 'mindevis'
description 'QRP auth'
version '1.0.0'

dependency 'qrp-core'

loadscreen 'nui/loading/index.html'
loadscreen_cursor 'yes'

files {
  'nui/loading/index.html',
  'nui/loading/style.css',
  'nui/loading/app.js',
  'nui/loading/assets/city.jpg',
  'nui/loading/assets/qrp-logo.svg',
  'nui/loading/assets/qrp-fm.mp3',
}

server_script 'dist/server.js'
