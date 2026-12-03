// ===== RANA-X-VIP - index.js - FULL =====
require('http').createServer((req,res)=>res.end('RANA-X-VIP BOT ONLINE')).listen(process.env.PORT || 3000)
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, downloadContentFromMessage, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const { handleCommand, getMenuText, getWelcomeMenu, getGoodbyeMenu, getConnectNotice } = require('./commands.js')

const OWNER = "8801636487523"
const OWNER_NAME = "RANA"
const BOT_NAME = "RANA-X-VIP"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029Vb6s"
const CHANNEL_JID = ""

globalThis.BOT_STATE = { recentOn:true, autoReactOn:true, welcomeOn:true, goodbyeOn:true, antilinkOn:true, antistickerOn:false, antimediaOn:false, antistatusOn:false, antimentionOn:false }
globalThis.BOT_MODE = "public"
globalThis.WARNS = {}
let userBal = {}
let userXp = {}

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({
    version,
    logger: pino({level:'silent'}),
    printQRInTerminal: true,
    auth: state,
    browser: ["RANA-X-VIP","Chrome","1.0"]
  })
  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async (u)=>{
    const { connection, lastDisconnect } = u
    if(connection === 'open'){
      console.log('✅ BOT CONNECTED - RANA-X-VIP')
      try{ await sock.sendMessage(OWNER+"@s.whatsapp.net", { text: getConnectNotice() }) }catch(e){ console.log("Notify fail:", e.message) }
    }
    if(connection === 'close'){
      let code = lastDisconnect?.error?.output?.statusCode
      console.log('Connection closed, code:', code)
      if(code !== DisconnectReason.loggedOut) start()
      else console.log('LOGGED OUT - Delete session folder and pair again')
    }
  })

  sock.ev.on('messages.upsert', async ({messages})=>{
    try{
      let m = messages[0]
      if(!m.message || !m.key) return
      // fromMe allow for self-test - RANA FIX
      if(m.key.fromMe && m.key.remoteJid !== sock.user.id) return;
      let from = m.key.remoteJid
      let isGroup = from.endsWith('@g.us')
      let sender = m.key.participant || m.key.remoteJid
      let body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || m.message.videoMessage?.caption || ""
      if(!body) return

      // ANTI-LINK - group only, admin safe
      if(isGroup && globalThis.BOT_STATE.antilinkOn && /chat\.whatsapp\.com\/|https?:\/\//i.test(body)){
        let meta = await sock.groupMetadata(from).catch(()=>null)
        let isAdmin = meta?.participants?.find(p=>p.id===sender)?.admin
        if(!isAdmin){
          try{ await sock.sendMessage(from, { delete: { remoteJid: from, fromMe: false, id: m.key.id, participant: sender } }) }catch{}
          return
        }
      }

      if(!body.startsWith('.')) return
      let args = body.slice(1).trim().split(/ +/)
      let cmd = args.shift().toLowerCase()
      let text = args.join(' ')
      let qCtx = m.message.extendedTextMessage?.contextInfo
      let mentioned = qCtx?.mentionedJid || []
      let getTarget = ()=>{
        if(mentioned[0]) return mentioned[0]
        if(qCtx?.participant) return qCtx.participant
        if(text){ let n = text.replace(/[^0-9]/g,''); if(n.length>=10) return n+"@s.whatsapp.net" }
        return null
      }
      let sendV = async (txt)=>{ await sock.sendMessage(from, { text: txt }, { quoted: m }) }
      let success = async (txt)=>{ await sendV(txt) }

      // PRIVATE MODE - only owner
      if(globalThis.BOT_MODE === "private" && sender.replace(/[^0-9]/g,'') !== OWNER){ return }

      let done = await handleCommand({ sock, from, m, cmd, text, sender, isGroup, qCtx, mentioned, getTarget, sendV, success, senderThumb: null, BOT_NAME, OWNER_NAME, OWNER, CHANNEL_LINK, CHANNEL_JID, needAdmin: false, userBal, userXp, downloadContentFromMessage, state: globalThis.BOT_STATE })
      if(!done && !['menu','ping'].includes(cmd)){
        // unknown command - ignore, no spam
      }
    }catch(e){ console.log("MSG ERR:", e.message) }
  })

  sock.ev.on('group-participants.update', async (u)=>{
    try{
      if(u.action === 'add' && globalThis.BOT_STATE.welcomeOn){
        for(let p of u.participants){
          let meta = await sock.groupMetadata(u.id).catch(()=>null)
          await sock.sendMessage(u.id, { text: getWelcomeMenu(p, meta?.subject||"Group", meta?.participants?.length||0, OWNER_NAME), mentions:[p] })
        }
      }
      if(u.action === 'remove' && globalThis.BOT_STATE.goodbyeOn){
        for(let p of u.participants){
          let meta = await sock.groupMetadata(u.id).catch(()=>null)
          await sock.sendMessage(u.id, { text: getGoodbyeMenu(p, meta?.subject||"Group", meta?.participants?.length||0), mentions:[p] })
        }
      }
    }catch(e){ console.log("WELCOME ERR:", e.message) }
  })
}
start()
