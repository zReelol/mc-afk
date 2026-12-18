const mineflayer = require('mineflayer')

function connect() {
  const bot = mineflayer.createBot({
    host: process.env.MC_HOST,
    port: parseInt(process.env.MC_PORT || '25565'),
    username: process.env.MC_USER,
    password: process.env.MC_PASS,        // only needed for premium servers
    auth: process.env.MC_AUTH || 'microsoft',
    // version: '1.20.4',                 // uncomment and match server version if needed
  })

  bot.on('spawn', () => {
    console.log('Spawned — AFK mode on')
    // Anti-AFK: jump every 30s (replace with lookYaw version if you get flight-kicked)
    setInterval(() => bot.setControlState('jump', true), 30000)
    setInterval(() => bot.setControlState('jump', false), 31000)
  })

  bot.on('end', () => {
    console.log('Disconnected, retrying in 15s')
    setTimeout(connect, 15000)
  })

  bot.on('error', e => console.log('Error:', e.message))
}
connect()
