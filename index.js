// ===== RANA-X-VIP - index.js - OLD DESIGN - BLACK + ORANGE + CROWN =====
const http = require('http')
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, downloadContentFromMessage, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const { handleCommand, getMenuText, getWelcomeText, getGoodbyeText, getConnectNotice } = require('./commands.js')

const OWNER = "8801636487523"
const OWNER_NAME = "RANA"
const BOT_NAME = "RANA-X-VIP"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDQERV7Noa0DwgpQC3f"
const CHANNEL_JID = "120207...@newsletter"

globalThis.BOT_STATE = { recentOn:true, autoReactOn:true, welcomeOn:true, goodbyeOn:true, antilinkOn:true, antistickerOn:false, antimediaOn:false, antistatusOn:false, antimentionOn:false }
globalThis.BOT_MODE = "public"
globalThis.WARNS = {}
let userBal = {}
let userXp = {}
let sock = null
let pairCodeData = { code: "", number: "", status: "CONNECTING..." }

// ===== WEB PAGE - RANA-X-VIP OLD DESIGN =====
const HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RANA-X-VIP-BOT</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:Arial}
body{background:#0a0a0a;color:#fff;min-height:100vh;padding:15px}
.top{background:#e91e63;padding:14px;text-align:center;font-weight:900;font-size:19px;letter-spacing:1px}
.card{background:#111;border-radius:18px;padding:22px 18px;max-width:480px;margin:12px auto;text-align:center;border:1px solid #222}
.logo{width:95px;height:95px;border-radius:20px;object-fit:cover;border:2px solid #ff7a00}
h1{font-size:28px;margin:12px 0 5px;letter-spacing:1px}
.sub{color:#888;font-size:13px}
.pill{background:#1e1e1e;color:#777;padding:8px 18px;border-radius:20px;display:inline-block;margin:14px 0;font-size:12px}
.row{display:flex;justify-content:space-between;align-items:center;margin:14px 0}
.row b{font-size:12px;letter-spacing:1px;color:#aaa}
.refresh{color:#ff7a00;font-size:13px}
.server{border:2px solid #ff7a00;border-radius:14px;padding:13px;text-align:left;display:flex;gap:12px;align-items:center;margin-bottom:10px;background:#1a0f00}
.server.off{border-color:#333;background:#141414}
.server h3{font-size:17px}.server p{color:#888;font-size:12px}.server span{margin-left:auto;color:#777;font-size:13px}
.dot{width:22px;height:22px;border-radius:50%;border:2px solid #ff7a00;display:flex;align-items:center;justify-content:center}
.dot i{width:11px;height:11px;background:#ff7a00;border-radius:50%;display:block}
.dot.off{border-color:#555}.dot.off i{display:none}
.steps{display:flex;align-items:center;justify-content:center;gap:0;margin:18px 0}
.num{width:38px;height:38px;border-radius:50%;background:#ff7a00;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:16px}
.num.off{background:#333;color:#999}.line{width:70px;height:3px;background:#333}
.label{text-align:left;font-size:12px;color:#aaa;letter-spacing:1px;margin:12px 0 5px}
.label span{color:#666;display:block;font-size:11px}
.inputs{display:flex;gap:8px}
.inputs div{background:#1a1a1a;border:1px solid #333;border-radius:10px;padding:13px;font-size:16px}
.inputs input{flex:1;background:#111;border:2px solid #ff7a00;border-radius:10px;padding:13px;color:#fff;font-size:16px;outline:none;width:100%}
.check{display:flex;gap:18px;margin:16px 0;font-size:14px}
.check label{display:flex;gap:7px;align-items:center}
.check input{accent-color:#ff7a00;width:18px;height:18px}
.btn{background:linear-gradient(90deg,#ff7a00,#ff5722);border:none;color:#fff;width:100%;padding:15px;border-radius:12px;font-size:17px;font-weight:900;cursor:pointer}
.tele{background:#0a1a2e;border-radius:12px;padding:15px;margin-top:14px}
.tele b{font-size:16px}.tele p{color:#ccc;font-size:13px;margin:6px 0}.tele span{font-weight:900}
.codebox{background:#000;border:2px dashed #ff7a00;border-radius:12px;padding:18px;font-size:28px;font-weight:900;letter-spacing:6px;margin-top:12px;display:none}
</style></head><body>
<div class="top">🔒 RANA-X-VIP-BOT</div>
<div class="card">
<img class="logo" src="https://i.ibb.co/3yQJzX9/crown.png" onerror="this.src='https://cdn-icons-png.flaticon.com/512/6941/6941888.png'">
<h1>RANA-X-VIP-BOT</h1><p class="sub">Enter your WhatsApp number to link your device.</p>
<div class="pill">● <span id="st">CONNECTING...</span></div>
<div class="row"><b>SELECT SERVER</b><span class="refresh">↻ refresh</span></div>
<div class="server" onclick="sel(this)"><div class="dot"><i></i></div><div><h3>heroku</h3><p>Fast • Recommended</p></div><span>-/100</span></div>
<div class="server off" onclick="sel(this)"><div class="dot off"><i></i></div><div><h3>railway</h3><p>Backup Server</p></div><span>-/100</span></div>
<div class="steps"><div class="num">1</div><div class="line"></div><div class="num off">2</div><div class="line"></div><div class="num off">3</div></div>
<div class="label">STEP 1 - YOUR NUMBER<span>WhatsApp number, with country code</span></div>
<div class="inputs"><div>+880</div><input id="num" placeholder="16XXXXXXXXX" maxlength="10"></div>
<div class="check"><label><input type="checkbox" checked> Enable sound</label><label><input type="checkbox" checked> Video on</label></div>
<label style="display:flex;gap:7px;font-size:13px;margin-bottom:14px"><input type="checkbox" checked style="accent-color:#ff7a00"> Remember this number on this device</label>
<button class="btn" onclick="getCode()">⚡ Get Pair Code</button>
<div class="codebox" id="codeBox"></div>
<div class="tele"><b>✈️ TELEGRAM থেকে Pair Code নাও</b><p>Telegram এ <b>@RanaXVipBot</b> কে <b>/pair</b></p><p><span>88016XXXXXXXXX</span> লিখো</p></div>
</div>
<script>
function sel(el){document.querySelectorAll('.server').forEach(s=>{s.classList.add('off');s.querySelector('.dot').classList.add('off')});el.classList.remove('off');el.querySelector('.dot').classList.remove('off')}
async function getCode(){let n=document.getElementById('num').value.trim();if(n.length<10){alert('10 Digit Number দাও!');return}
let r=await fetch('/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({number:'880'+n})});let d=await r.json();
if(d.code){document.getElementById('codeBox').style.display='block';document.getElementById('codeBox').innerText=d.code;document.getElementById('st').innerText='PAIR CODE READY - WhatsApp > Linked Devices > Link with phone number';}
else alert(d.error||'Error!')}
setInterval(async()=>{let r=await fetch('/status');let d=await r.json();document.getElementById('st').innerText=d.status},3000)
</script></body></html>`

const server = http.createServer(async (req,res)=>{
  if(req.url === '/status'){ res.writeHead(200,{'Content-Type':'application/json'}); res.end(JSON.stringify({status: pairCodeData.status})); return }
  if(req.url === '/pair' && req.method === 'POST'){
    let body=''; req.on('data',c=>body+=c); req.on('end', async()=>{
      try{
        let {number} = JSON.parse(body)
        if(!sock){ await start(); }
        let code = await sock.requestPairingCode(number)
        pairCodeData = { code, number, status: "PAIR CODE READY" }
        res.writeHead(200,{'Content-Type':'application/json'}); res.end(JSON.stringify({code}))
      }catch(e){ res.writeHead(500,{'Content-Type':'application/json'}); res.end(JSON.stringify({error: e.message})) }
    }); return
  }
  res.writeHead(200,{'Content-Type':'text/html'}); res.end(HTML)
})
server.listen(process.env.PORT || 3000, ()=> console.log('RANA-X-VIP WEB ON'))

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys')
  const { version } = await fetchLatestBaileysVersion()
  sock = makeWASocket({ version, logger: pino({level:'silent'}), printQRInTerminal: false, auth: state, browser: ['RANA-X-VIP','Chrome','1.0'] })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', async (u)=>{
    const { connection, lastDisconnect } = u
    if(connection === 'close'){
      pairCodeData.status = "RECONNECTING..."
      let rc = lastDisconnect?.error?.output?.statusCode
      if(rc !== DisconnectReason.loggedOut) setTimeout(start, 3000)
      else { try{ fs.rmSync('auth_info_baileys',{recursive:true,force:true}) }catch{} setTimeout(start,2000) }
    }
    if(connection === 'open'){
      pairCodeData.status = "✅ BOT CONNECTED - RANA-X-VIP ONLINE"
      console.log('RANA-X-VIP CONNECTED')
      try{ await sock.sendMessage(OWNER+"@s.whatsapp.net", { text: getConnectNotice(OWNER_NAME, OWNER) }) }catch{}
    }
  })
  sock.ev.on('messages.upsert', async ({messages})=>{
    for(let m of messages){ handleOneMessage(m).catch(e=>console.log('Msg Err: '+e.message)) }
  })
  sock.ev.on('group-participants.update', async (u)=>{
    try{
      let meta = await sock.groupMetadata(u.id)
      for(let p of u.participants){
        let name = p.split('@')[0]
        let d = new Date(); let date = d.toLocaleDateString('en-GB'); let time = d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})
        if(u.action === 'add' && globalThis.BOT_STATE.welcomeOn){
          await sock.sendMessage(u.id, { text: getWelcomeText(name, meta.participants.length, meta.subject, date, time, OWNER_NAME), mentions:[p] })
        }
        if(u.action === 'remove' && globalThis.BOT_STATE.goodbyeOn){
          await sock.sendMessage(u.id, { text: getGoodbyeText(name, meta.participants.length, meta.subject, date, time, OWNER_NAME), mentions:[p] })
        }
      }
    }catch{}
  })
  async function handleOneMessage(m){
    if(!m.message) return
    let from = m.key.remoteJid
    let isGroup = from.endsWith('@g.us')
    let sender = isGroup ? (m.key.participant || m.participant) : from
    let body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || m.message.videoMessage?.caption || ""
    if(!body.startsWith('.')) return
    let parts = body.slice(1).trim().split(/\s+/)
    let cmd = parts[0].toLowerCase(); let text = parts.slice(1).join(' ')
    let qCtx = m.message.extendedTextMessage?.contextInfo
    let mentioned = qCtx?.mentionedJid || []
    let getTarget = ()=> mentioned[0] || qCtx?.participant || null
    let sendV = async (t)=> await sock.sendMessage(from, { text: t }, {quoted: m})
    let needAdmin = async ()=>{
      if(!isGroup) return true
      try{ let meta = await sock.groupMetadata(from); let me = meta.participants.find(p=>p.id.includes(sock.user.id.split(':')[0])); if(me?.admin) return true; await sendV('❌ Bot কে Admin করো!'); return false }catch{ return false }
    }
    // MENU - RANA-X-VIP STYLE - DP সহ
    if(cmd === 'menu' || cmd === 'allmenu'){
      try{
        let dp = null; try{ dp = await sock.profilePictureUrl(sock.user.id.split(':')[0]+"@s.whatsapp.net",'image') }catch{}
        let menuTxt = getMenuText(OWNER_NAME, OWNER, CHANNEL_LINK)
        if(dp) await sock.sendMessage(from, { image: {url: dp}, caption: menuTxt }, {quoted: m})
        else await sendV(menuTxt)
      }catch{ await sendV(getMenuText(OWNER_NAME, OWNER, CHANNEL_LINK)) }
      return
    }
    let done = await handleCommand({ sock, from, m, cmd, text, sender, isGroup, qCtx, mentioned, getTarget, sendV, success: sendV, senderThumb: null, BOT_NAME, OWNER_NAME, OWNER, CHANNEL_LINK, CHANNEL_JID, needAdmin, userBal, userXp, downloadContentFromMessage, axios: require('axios') })
    if(done) return
    // BAKI COMMAND - index.js er puran logic ekhane thakbe
    if(cmd === 'ping'){ await sendV('🏓 Pong! RANA-X-VIP ONLINE ✅'); return }
    if(cmd === 'owner'){ await sendV('👑 Owner: '+OWNER_NAME+'\n📞 '+OWNER); return }
    if(cmd === 'status'){ await sendV('✅ RANA-X-VIP ONLINE\n👑 Owner: '+OWNER_NAME); return }
    if(cmd === 'time'){ await sendV('🕒 '+new Date().toLocaleString('en-GB',{timeZone:'Asia/Dhaka'})); return }
  }
}
start()
