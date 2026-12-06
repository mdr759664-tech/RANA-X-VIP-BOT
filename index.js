// ===== RANA-X-VIP-BOT - V46 - Google Chrome - WhatsApp Chine + Login Fix =====
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, downloadContentFromMessage, makeCacheableSignalKeyStore, fetchLatestBaileysVersion, Browsers } = require('@whiskeysockets/baileys')
const express = require('express')
const QRCode = require('qrcode')
const P = require('pino')
const fs = require('fs')
const axios = require('axios')
const { CATS, ALL_CMDS, MENU, getMenuText, getCatMenu, EMOJIS, handleCommand, getWelcomeText, getGoodbyeText, getConnectNotice, getGroupOpenText, getGroupCloseText } = require('./commands')
const BOT_NAME = "RANA-X-VIP-BOT"
const OWNER_NAME = "🐬⃟ᴠͥɪͣᴘͫ×͜×🇷┳◇┳𝗝♥︎‿♥︎𝗥𝗔𝗡𝗔"
const OWNER = "8801636487523"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B"
const CHANNEL_INVITE = "0029VbDF4POH5JLyfJOmwZ3B"
let CHANNEL_JID = ""
const START_TIME = Date.now()
process.on('unhandledRejection', e=>{ let m=(e?.message||'').toString(); if(m.includes('Bad MAC')||m.includes('decrypt')||m.includes('Session')||m.includes('Connection Closed')||m.includes('Connection')||m.includes('Timeout')||m.includes('428')) return; console.log('Ignore: '+m) })
process.on('uncaughtException', e=>{ let m=(e?.message||'').toString(); if(m.includes('Bad MAC')||m.includes('decrypt')||m.includes('Session')||m.includes('Connection Closed')||m.includes('Connection')||m.includes('Timeout')||m.includes('428')) return; console.log('Ignore: '+m) })
const app = express()
const sessions = new Map()
const pairingLocks = new Map()
const creatingSockets = new Set()
const _pairCache = new Map()
// ✅ V46 - Google Chrome (Windows) - WhatsApp 100% chine - Linked Devices e "Google Chrome"
const BROWSER = Browsers.windows("Chrome")
let _cachedVersion = null, _cachedAt = 0
async function getLatestVersion(){
  if(_cachedVersion && Date.now() - _cachedAt < 3600000) return _cachedVersion
  try{ const r = await fetchLatestBaileysVersion(); if(r && r.version){ _cachedVersion = r.version; _cachedAt = Date.now(); return r.version } }catch{}
  return _cachedVersion || [2, 3000, 1056109635]
}
let qrData = null, welcomeOn = true, goodbyeOn = true, recentOn = true, callRejectOn = true
let userBal = {}, userXp = {}, recentCmds = [], recentMsgs = []
const noticeSentMap = new Map()
if(globalThis.__recentOn === undefined) globalThis.__recentOn = true
if(globalThis.__callReject === undefined) globalThis.__callReject = true
globalThis.__setRecent = (v)=>{ recentOn = !!v; globalThis.__recentOn = !!v }
globalThis.__setCallReject = (v)=>{ callRejectOn = !!v; globalThis.__callReject = !!v }
const RECENT_EMOJI = ["🌲","⭐","🍒","🕊️","🔥","💜","✨","🌸","🎉","💎","👑","⚡","🎯","💖","🦋","🌟","😍","💫","🍓","🐦","🌹","❤️","😎","🥰","😂","🤣","🖤","💙","💚","🥳","😏"]
const thumbCache = new Map()
const botThumbCache = { buf: null, time: 0 }
const groupMetaCache = new Map()
const adminCache = new Map()
const msgRetryCounterCache = new Map()
async function getSenderThumbFast(sock, sender){ if(thumbCache.has(sender)) return thumbCache.get(sender); thumbCache.set(sender, null); try{ let url = await sock.profilePictureUrl(sender, 'image'); let res = await axios.get(url, { responseType: 'arraybuffer', timeout: 3000 }); thumbCache.set(sender, Buffer.from(res.data)) }catch{}; return null }
async function getBotThumbFast(){ if(botThumbCache.buf && Date.now() - botThumbCache.time < 600000) return botThumbCache.buf; try{ if(fs.existsSync("./bot.jpg")){ let b = fs.readFileSync("./bot.jpg"); botThumbCache.buf = b; botThumbCache.time = Date.now(); return b } }catch{}; try{ let res = await axios.get("https://picsum.photos/300", { responseType: 'arraybuffer', timeout: 3000 }); botThumbCache.buf = Buffer.from(res.data); botThumbCache.time = Date.now(); return botThumbCache.buf }catch{ return null } }
async function getBotDP(sock){ try{ let botJid = sock.user?.id; if(!botJid) return null; let cleanJid = botJid.split(':')[0] + '@s.whatsapp.net'; if(botJid.includes('@')) cleanJid = botJid; let url = await sock.profilePictureUrl(cleanJid, 'image'); if(!url) return null; let r = await axios.get(url, { responseType: 'arraybuffer', timeout: 5000 }); if(r.data.byteLength < 5000) return null; return Buffer.from(r.data) }catch{ return null } }
function reactFast(sock, from, m){ if(!recentOn) return null; if(globalThis.__recentOn === false) return null; if(m.key.fromMe) return RECENT_EMOJI[0]; let em = RECENT_EMOJI[Math.floor(Math.random()*RECENT_EMOJI.length)]; sock.sendMessage(from, { react: { text: em, key: m.key } }).catch(()=>{}); return em }
function reactCommand(sock, from, m){ if(!recentOn && globalThis.__recentOn === false) return null; if(m.key.fromMe) return RECENT_EMOJI[0]; let em = RECENT_EMOJI[Math.floor(Math.random()*RECENT_EMOJI.length)]; sock.sendMessage(from, { react: { text: em, key: m.key } }).catch(()=>{}); return em }
function cleanNumber(raw){ let c = (raw||"").replace(/[^0-9]/g,''); if(c.startsWith('00')) c = c.slice(2); if(c.startsWith('8800')) c = '880' + c.slice(4); if(c.length === 11 && c.startsWith('0')) c = '880' + c.slice(1); else if(c.length === 10 && c.startsWith('1')) c = '880' + c; return c }
async function getGroupMetaCached(sock, gid){ let c = groupMetaCache.get(gid); if(c && Date.now() - c.time < 30000) return c.data; try{ let meta = await sock.groupMetadata(gid); groupMetaCache.set(gid, { data: meta, time: Date.now() }); return meta }catch{ return c?.data || null } }
let DB = { groups:{}, warns:{} }
try{ if(fs.existsSync('./ultra_db.json')) DB = JSON.parse(fs.readFileSync('./ultra_db.json')) }catch{}
function saveDB(){ try{ fs.writeFileSync('./ultra_db.json', JSON.stringify(DB)) }catch{} }
function gSet(gid){ if(!DB.groups[gid]) DB.groups[gid] = { antilink:true, antilinkMode:'warn', antibad:true, antispam:true, antisticker:false, antimedia:false, antistatus:false, antimention:false, antibot:false, banned:{}, action:'warn' }; let s=DB.groups[gid]; if(s.antimedia===undefined) s.antimedia=false; if(s.antistatus===undefined) s.antistatus=false; if(s.antimention===undefined) s.antimention=false; if(s.antibot===undefined) s.antibot=false; if(!s.banned) s.banned={}; return s }
globalThis.__gSet = gSet; globalThis.__saveDB = saveDB; globalThis.__DB = DB
const URL_REGEX = /(https?:\/\/[^\s]+)|(\bchat\.whatsapp\.com\/[^\s]+)|(\bwa\.me\/[^\s]+)|(\b[a-z0-9.-]+\.(?:com|net|org|io|co|link|xyz|shop|site|online|club|top|info)\b[^\s]*)/gi
const BAD_WORDS = ["mc","bc","madarchod","bhenchod","chod","fuck","bitch","porn","xxx","sex"]
let spamMap = {}
function isOwnerNum(num){ let c=(num||"").replace(/[^0-9]/g,''); return c.endsWith(OWNER.replace(/[^0-9]/g,'').slice(-10)) }
async function isAdminCheck(sock, from, sender){ if(isOwnerNum(sender)) return true; let key = from+"_"+sender; let c = adminCache.get(key); if(c && Date.now() - c.time < 30000) return c.val; try{ let meta = await getGroupMetaCached(sock, from); let p = meta?.participants.find(x=>x.id===sender); let v = p?.admin ? true : false; adminCache.set(key, { val: v, time: Date.now() }); return v }catch{ return false } }
function openText(){ try{ return getGroupOpenText() }catch{ return "🔓 GROUP OPENED SUCCESSFULLY" } }
function closeText(){ try{ return getGroupCloseText() }catch{ return "🔒 GROUP CLOSED SUCCESSFULLY" } }
function smallBox(sender, thumb, txt){ return { text: txt, contextInfo: { externalAdReply: { title: sender.split('@')[0] + " • Status", body: "Contact: " + OWNER_NAME, thumbnail: thumb, mediaType: 1, renderLargerThumbnail: false, showAdAttribution: false } } } }
async function doWarn(sock, from, sender, reason){ let key = from+"_"+sender; DB.warns[key] = (DB.warns[key]||0)+1; let count = DB.warns[key]; saveDB(); let num = sender.split('@')[0]; if(count >= 3){ await sock.sendMessage(from, { text: `@${num} Kicked! Reason: ${reason} (3/3 Warning)` }, { mentions:[sender] }); try{ await sock.groupParticipantsUpdate(from, [sender], "remove") }catch{}; delete DB.warns[key]; saveDB() } else await sock.sendMessage(from, { text: `@${num} Warning ${count}/3 | Reason: ${reason}` }, { mentions:[sender] }) }
async function sendChannelView(sock, from, msg, thumb){ try{ await sock.sendMessage(from, { text: `Follow the ${BOT_NAME} channel on WhatsApp: ${CHANNEL_LINK}`, contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 }, externalAdReply: { title: "01636487523 • Status", body: "Contact: "+OWNER_NAME, thumbnail: thumb, mediaType: 1, sourceUrl: CHANNEL_LINK, renderLargerThumbnail: false, showAdAttribution: false } } }, {quoted: msg}) }catch{ await sock.sendMessage(from, {text:`Follow Channel:\n${CHANNEL_LINK}`}, {quoted: msg}) } }
async function sendMenuWithChannel(sock, from, msg, thumb, sender){
  let up = Math.floor((Date.now()-START_TIME)/1000); let hh=String(Math.floor(up/3600)).padStart(2,'0'), mm=String(Math.floor((up%3600)/60)).padStart(2,'0'), ss=String(up%60).padStart(2,'0')
  let menuTxt = ""
  try{ menuTxt = getMenuText(OWNER_NAME, OWNER, CHANNEL_LINK) }catch{ menuTxt = `RANA-X-VIP-BOT\nRUN: ${hh}h ${mm}m ${ss}s` }
  if(!CHANNEL_JID && typeof sock.newsletterMetadata === 'function'){ try{ let meta = await sock.newsletterMetadata('invite', CHANNEL_INVITE); if(meta && meta.id) CHANNEL_JID = meta.id }catch{} }
  let botDP = await getBotDP(sock); if(!botDP) botDP = await getBotThumbFast()
  let ctxInfo = { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 }, externalAdReply: { title: BOT_NAME, body: "Tap to View Channel 👆", thumbnail: botDP, mediaType: 1, sourceUrl: CHANNEL_LINK, renderLargerThumbnail: false, showAdAttribution: false } }
  try{
    if(botDP) await sock.sendMessage(from, { image: botDP, caption: menuTxt, contextInfo: ctxInfo }, {quoted: msg})
    else await sock.sendMessage(from, { text: menuTxt, contextInfo: ctxInfo }, {quoted: msg})
  }catch{ await sock.sendMessage(from, { text: menuTxt, contextInfo: ctxInfo }, {quoted: msg}) }
}
// ===== BOT SOCKET - NORMAL =====
async function createBotSocket(numKey){
  if(creatingSockets.has(numKey)) throw new Error('Socket already creating...')
  creatingSockets.add(numKey)
  try{
    if(!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', {recursive:true})
    const { state, saveCreds } = await useMultiFileAuthState('./sessions/'+numKey)
    const version = await getLatestVersion()
    const sock = makeWASocket({ version, logger: P({level:'silent'}), auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, P({level:'silent'})) }, printQRInTerminal: false, browser: BROWSER, syncFullHistory: false, markOnlineOnConnect: false, retryRequestOnTimeout: true, maxMsgRetryCount: 2, keepAliveIntervalMs: 30000, connectTimeoutMs: 60000, defaultQueryTimeoutMs: 60000, msgRetryCounterCache: msgRetryCounterCache, shouldSyncHistoryMessage: ()=>false, shouldIgnoreJid: (jid)=> jid==='status@broadcast', getMessage: async ()=> undefined })
    sock.ev.on('creds.update', saveCreds)
    let sess = { sock, connected: false, qr: null, num: numKey, retry: 0, noticeSent: false, isPairing: false }
    sessions.set(numKey, sess)
    attachBotEvents(sock, sess, numKey)
    return { sock, sess, alreadyRegistered: !!state.creds.registered }
  } finally { creatingSockets.delete(numKey) }
}
// ✅ V46 - PAIR SOCKET - Code dewar por o beche thakbe, open aslei Bot hobe
async function createPairingSocket(numKey){
  if(!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', {recursive:true})
  const { state, saveCreds } = await useMultiFileAuthState('./sessions/'+numKey)
  const version = await getLatestVersion()
  const sock = makeWASocket({ version, logger: P({level:'silent'}), auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, P({level:'silent'})) }, printQRInTerminal: false, browser: BROWSER, syncFullHistory: false, markOnlineOnConnect: false, retryRequestOnTimeout: true, maxMsgRetryCount: 2, keepAliveIntervalMs: 30000, connectTimeoutMs: 60000, defaultQueryTimeoutMs: 60000, msgRetryCounterCache: msgRetryCounterCache, shouldSyncHistoryMessage: ()=>false, shouldIgnoreJid: (jid)=> jid==='status@broadcast', getMessage: async ()=> undefined })
  sock.ev.on('creds.update', saveCreds)
  let sess = { sock, connected: false, qr: null, num: numKey, retry: 0, noticeSent: false, isPairing: true }
  sessions.set(numKey, sess)
  // ✅ V46 FIX - Pair socket kei Bot banabo, notun socket na - Code dhukalei open hobe
  attachBotEvents(sock, sess, numKey)
  sess._connecting = new Promise((resolve)=>{
    let done = false
    let to = setTimeout(()=>{ if(!done){ done=true; resolve('timeout') } }, 15000)
    sock.ev.on('connection.update', (u)=>{
      if(u.qr){ sess.qr = u.qr; qrData = u.qr }
      if(u.connection==='connecting' && !done){ done=true; clearTimeout(to); resolve('connecting') }
      if(u.connection==='open' && !done){ done=true; clearTimeout(to); resolve('open') }
      if(u.connection==='close' && !done){ done=true; clearTimeout(to); resolve('close') }
    })
  })
  return { sock, sess }
}
// ✅ V46 - Pair - Socket beche thakbe, 60 sec e same Code
async function getPairCode(raw){
  raw = cleanNumber(raw)
  if(pairingLocks.get(raw)) throw new Error('একটু দাঁড়াও, Pair চলতেছে...')
  let cached = _pairCache.get(raw)
  if(cached && Date.now() - cached.time < 60000 && sessions.get(raw)?.sock) return cached.code
  pairingLocks.set(raw, true)
  try{
    let sess = sessions.get(raw)
    if(sess && sess.connected) throw new Error('Already CONNECTED as Google Chrome! .ball লিখো, Pair লাগবো না')
    try{ let st=null; try{ st=JSON.parse(fs.readFileSync('./sessions/'+raw+'/creds.json','utf8')) }catch{}; if(st && st.registered && st.me && st.me.id){ throw new Error('Already Linked as Google Chrome! Phone e Linked Devices > Google Chrome > Log Out kore tarpor abar Pair dao') } if(st && st.registered && st.me && !st.me.id){ fs.rmSync('./sessions/'+raw, {recursive:true, force:true}) } }catch(e){ if(e.message.includes('Already Linked')) throw e }
    if(sess && sess.sock){ try{ sess.sock.end() }catch{}; sessions.delete(raw); await new Promise(r=>setTimeout(r, 2000)) }
    let code = null, lastErr = null
    for(let attempt=0; attempt<3; attempt++){
      try{
        let { sock, sess: cur } = await createPairingSocket(raw)
        console.log('V46 Google Chrome socket, connecting wait... attempt ' + attempt)
        let st = await cur._connecting
        console.log('V46 Socket status: ' + st)
        if(st === 'close'){ try{ sock.end() }catch{}; sessions.delete(raw); await new Promise(r=>setTimeout(r, 3000)); continue }
        code = await sock.requestPairingCode(raw)
        console.log('V46 Pair Code pelo: ' + code)
        if(code) break
      }catch(e){
        lastErr = e
        console.log('V46 Pair try '+attempt+' fail: '+e.message)
        try{ sessions.get(raw)?.sock?.end() }catch{}; sessions.delete(raw)
        await new Promise(r=>setTimeout(r, 3000))
      }
    }
    if(!code) throw lastErr || new Error('WhatsApp ব্যস্ত, 1 মিনিট পরে আবার চেষ্টা করো')
    let finCode = code.replace(/-/g,'')
    _pairCache.set(raw, { code: finCode, time: Date.now() })
    // ✅ Socket delete korbo na - Code dhukanor jonno ei Socket e beche thakbe
    return finCode
  } finally { pairingLocks.delete(raw) }
}
app.get('/', (req,res) => {
  let html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>RANA-X-VIP-BOT</title>'
  html += '<style>*{font-family:sans-serif;box-sizing:border-box;margin:0;padding:0}body{background:#0a0a0a;color:white}.top{background:#ff8c00;padding:12px 15px;display:flex;align-items:center;justify-content:space-between;color:black}.card{background:#1a1a1a;margin:15px;border-radius:25px;padding:20px}.title{color:#ff8c00;font-weight:800;font-size:22px;text-align:center}.inputBox{background:#2a2a2a;border:2px solid #ff8c00;border-radius:18px;display:flex;padding:5px 12px;margin-top:15px}.inputBox input{border:0;outline:0;flex:1;padding:12px 5px;background:transparent;color:white}.inputBox select{border:0;background:#2a2a2a;color:#ff8c00;font-weight:700}.bigBtn{width:100%;background:linear-gradient(90deg,#ff8c00,#ff5500);color:white;border:0;padding:15px;border-radius:30px;font-weight:800;font-size:16px;margin-top:18px;cursor:pointer}.codeCard{background:#222;border:2px solid #ff8c00;border-radius:20px;padding:18px;margin-top:20px}.xBox{display:flex;gap:8px;justify-content:center;margin:12px 0}.x{width:38px;height:38px;border-radius:50%;border:2px solid #ff8c00;display:flex;align-items:center;justify-content:center;color:#ff8c00;font-weight:800;background:#000}.copyBtn{background:#ff8c00;color:black;border:none;padding:12px 25px;border-radius:25px;font-weight:800;cursor:pointer}</style></head><body>'
  html += '<div class="top"><span>👑</span><div><b>👑 RANA-X-VIP-BOT</b><br><small>'+ALL_CMDS.length+'+ Commands - '+sessions.size+' Connected - 24H Active - Public</small></div><span>🔥</span></div>'
  html += '<div class="card"><div class="title">👑 Pair Your Bot 👑</div><div style="text-align:center;font-size:13px;color:#aaa;margin-top:5px">RANA-X-VIP-BOT - 24H Active - Auto Online - Public Bot</div>'
  html += '<div style="display:flex;gap:8px;justify-content:center;margin:15px 0"><button style="background:#ff8c00;color:black;border:0;padding:9px 16px;border-radius:20px;font-weight:700">🔑 Pair Code</button><button style="background:#333;color:#ff8c00;border:0;padding:9px 16px;border-radius:20px" onclick="getQR()">⊞ QR Code</button></div>'
  html += '<input id="searchCountry" placeholder="🔍 Search Country..." style="width:100%;padding:10px;background:#2a2a2a;color:white;border:2px solid #ff8c00;border-radius:12px;margin-bottom:8px"><div class="inputBox"><select id="cc"></select><input id="num" placeholder="Ex: 1636487523"></div><button class="bigBtn" onclick="getPair()">✨ Get My Pair Code →</button><p style="text-align:center;color:#aaa;font-size:12px;margin-top:10px">⚠️ 1 বার চাপ দিয়া একটু দাঁড়াও। Code আসবো।</p>'
  html += '<div class="codeCard"><div style="font-weight:700">🔒 Your Pairing Code</div><div class="xBox" id="xbox"><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div></div><div style="text-align:center"><button class="copyBtn" onclick="copyCode()">📋 Copy Code</button><p id="copyMsg" style="display:none;color:#00ff00;font-weight:700">✅ Copied! Paste in WhatsApp</p></div><div id="qrbox" style="display:none;text-align:center"><img id="qrimg" style="width:220px;border-radius:15px;border:3px solid #ff8c00"></div></div></div>'
  html += '<a href="'+CHANNEL_LINK+'" style="display:block;background:#25D366;color:white;text-align:center;margin:20px 15px;padding:14px;border-radius:30px;text-decoration:none;font-weight:800">📢 Join WhatsApp Channel</a>'
  html += '<script>var finalCode="";var countries=[["🇧🇩","Bangladesh","880"],["🇮🇳","India","91"],["🇵🇰","Pakistan","92"],["🇺🇸","USA","1"],["🇬🇧","UK","44"],["🇸🇦","Saudi Arabia","966"],["🇦🇪","UAE","971"],["🇶🇦","Qatar","974"],["🇲🇾","Malaysia","60"],["🇮🇩","Indonesia","62"],["🇳🇵","Nepal","977"],["🇳🇬","Nigeria","234"]];function renderCountries(f){var sel=document.getElementById("cc");sel.innerHTML="";var list=countries.filter(c=>!f||c[1].toLowerCase().includes(f.toLowerCase())||c[2].includes(f));list.forEach(c=>{var o=document.createElement("option");o.value=c[2];o.text=c[0]+" "+c[1]+" +"+c[2];if(c[2]=="880")o.selected=true;sel.appendChild(o)})}document.getElementById("searchCountry").addEventListener("input",function(){renderCountries(this.value)});renderCountries("");async function getPair(){var cc=document.getElementById("cc").value;var n=document.getElementById("num").value.replace(/[^0-9]/g,"");while(n.startsWith("0"))n=n.slice(1);if(n.startsWith(cc))n=n.slice(cc.length);if(n.length<7){alert("Give correct number!");return}var full=cc+n;var btn=document.querySelector(".bigBtn");btn.innerText="⏳ Generating...";try{var res=await fetch("/pair?number="+full);var data=await res.json();if(data.code){finalCode=data.code.replace(/-/g,"");var boxes=document.querySelectorAll(".x");for(var i=0;i<8;i++){boxes[i].innerText=finalCode[i]||"X";boxes[i].style.color="#ff8c00"}}else alert(data.error)}catch(e){alert(e.message)}btn.innerText="✨ Get My Pair Code →"}function copyCode(){if(!finalCode){alert("First click Get My Pair Code!");return}navigator.clipboard.writeText(finalCode).then(()=>{document.getElementById("copyMsg").style.display="block";setTimeout(()=>{document.getElementById("copyMsg").style.display="none"},2500)})}async function getQR(){var res=await fetch("/qr");var data=await res.json();if(data.qr){document.getElementById("qrbox").style.display="block";document.getElementById("qrimg").src=data.qr}else alert("QR not ready - Age Pair Code diye 1 bar try koro")} </script></body></html>'
  res.send(html)
})
app.get('/pair', async (req,res) => { try{ let raw = cleanNumber(req.query.number||''); if(!raw || raw.length < 8) return res.json({error:'Give correct number!'}); let code = await getPairCode(raw); res.json({code}) }catch(e){ res.json({error:e.message}) } })
app.get('/qr', async (req,res) => { if(!qrData) return res.json({error:'no qr'}); let img=await QRCode.toDataURL(qrData); res.json({qr:img}) })
app.get('/reset', async (req,res) => { try{ let raw = cleanNumber(req.query.number||''); if(raw){ let sess = sessions.get(raw); if(sess && sess.sock){ try{ sess.sock.end() }catch{}; sessions.delete(raw) } noticeSentMap.delete(raw); _pairCache.delete(raw); try{ fs.rmSync('./sessions/'+raw, {recursive:true, force:true}) }catch{} } res.json({ok:true}) }catch(e){ res.json({ok:false, error:e.message}) } })
app.get('/ping', (req,res)=> res.json({ok:true, time: Date.now(), connected: sessions.size, uptime: Date.now()-START_TIME, recent: globalThis.__recentOn, callReject: globalThis.__callReject}))
app.get('/status', (req,res)=> res.json({connected: sessions.size, bots: [...sessions.keys()]}))
app.get('/wakeup', async (req,res)=>{ try{ if(fs.existsSync('./sessions')){ for(let f of fs.readdirSync('./sessions')){ if(f.startsWith('.')||f==='__warm__') continue; let s=sessions.get(f); if(!s || !s.connected){ let st=null; try{ st=JSON.parse(fs.readFileSync('./sessions/'+f+'/creds.json','utf8')) }catch{}; if(st && st.registered) await startBot(f) } } } res.json({ok:true, connected: sessions.size}) }catch(e){ res.json({ok:false, error:e.message}) } })
async function startBot(number){
  let numKey = cleanNumber(number) || "default"
  let existing = sessions.get(numKey)
  if(existing && existing.sock){ if(existing.connected) return existing; return existing }
  if(creatingSockets.has(numKey)) return existing
  if(pairingLocks.get(numKey)) return existing
  await createBotSocket(numKey)
  return sessions.get(numKey)
}
function attachBotEvents(sock, sess, numKey){
    if(sock._rXAttached) return; sock._rXAttached = true
    sock.ev.on('connection.update', async (u) => {
      const { connection, lastDisconnect, qr } = u; if(qr){ sess.qr = qr; qrData = qr }
      if(connection==='close'){
        sess.connected = false
        if(sess.isPairing){
          // ✅ Pair cholte thakle close holeo delete korbo na - WhatsApp abar open pathabe Code dhukale
          console.log('PAIR SOCKET CLOSE, WAIT FOR CODE - '+numKey)
          return
        }
        let r=lastDisconnect?.error?.output?.statusCode; console.log('DISCONNECT '+numKey+' code='+r)
        if(r === DisconnectReason.loggedOut || r === 401 || r === 403){ try{ fs.rmSync('./sessions/'+numKey, {recursive:true, force:true}) }catch{}; sessions.delete(numKey); noticeSentMap.delete(numKey); console.log('LOGGED OUT - Need new Pairing - '+numKey); return }
        sess.retry = (sess.retry||0)+1; if(sess.retry > 5){ console.log('Too many retry, stopping - '+numKey); sessions.delete(numKey); return }
        let delay = Math.min(5000 * sess.retry, 20000); console.log('RECONNECT in '+delay+'ms '+numKey); setTimeout(()=>{ if(!sessions.has(numKey)) return; if(sessions.get(numKey)?.isPairing) return; if(pairingLocks.get(numKey)) return; sessions.delete(numKey); startBot(numKey) }, delay); return
      }
      if(connection==='open'){ sess.connected = true; sess.retry = 0; sess.isPairing = false; console.log('BOT CONNECTED: '+numKey); if(typeof sock.newsletterMetadata === 'function'){ try{ let meta = await sock.newsletterMetadata('invite', CHANNEL_INVITE); if(meta && meta.id) CHANNEL_JID = meta.id }catch(e){ console.log('Channel JID Fail:', e.message) } }; let lastNotice = noticeSentMap.get(numKey) || 0; if(!sess.noticeSent && Date.now() - lastNotice > 600000){ sess.noticeSent = true; noticeSentMap.set(numKey, Date.now()); try{ let botDP2 = await getBotDP(sock); if(botDP2) await sock.sendMessage(OWNER+"@s.whatsapp.net", { image: botDP2, caption: getConnectNotice(OWNER_NAME, OWNER), contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 } } }); else await sock.sendMessage(OWNER+"@s.whatsapp.net", { text: getConnectNotice(OWNER_NAME, OWNER), contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 } } }) }catch(e){ console.log('Connect Notice Fail:', e.message) } } }
    })
    sock.ev.on('call', async (calls) => {
      if(callRejectOn === false || globalThis.__callReject === false) return
      for(let c of calls){ if(c.status === 'offer'){ try{ await sock.rejectCall(c.id, c.from) }catch(e){ console.log('Reject Fail:', e.message) } try{ await sock.sendMessage(c.from, { text: `❌ Call Rejected!\n\n${BOT_NAME} Call is not allowed! ❌\nPlease chat in message.\n\n👑 RANA-X-VIP` }) }catch{} } }
    })
    sock.ev.on('group-participants.update', async (anu) => {
      try{
        groupMetaCache.delete(anu.id); let meta = await getGroupMetaCached(sock, anu.id); let gName = meta.subject; let memberCount = meta.participants.length
        let date = new Date().toLocaleDateString('en-BD', { timeZone: 'Asia/Dhaka', day: 'numeric', month: 'long', year: 'numeric' }); let time = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: true })
        for(let num of anu.participants){ let userName = num.split('@')[0]; let pp; try{ pp = await sock.profilePictureUrl(num, 'image') } catch{ pp = "https://ui-avatars.com/api/?name="+userName+"&background=ff8c00&color=fff&size=512&bold=true" }
          if(anu.action == 'add' && welcomeOn){ let t = getWelcomeText(userName, memberCount, gName, date, time, OWNER_NAME); await sock.sendMessage(anu.id, { image: { url: pp }, caption: t, mentions: [num] }) }
          if(anu.action == 'remove' && goodbyeOn){ let t2 = getGoodbyeText(userName, memberCount, gName, date, time, OWNER_NAME); await sock.sendMessage(anu.id, { image: { url: pp }, caption: t2, mentions: [num] }) }
          if(anu.action == 'promote'){ await sock.sendMessage(anu.id, { image: { url: pp }, caption: `Congratulations @${userName}! You are now Admin!\n\n${BOT_NAME}`, mentions: [num] }) }
          if(anu.action == 'demote'){ await sock.sendMessage(anu.id, { text: `@${userName} removed from Admin.\n\n${BOT_NAME}`, mentions: [num] }) }
        }
      }catch(e){ console.log('Welcome Err:'+e.message) }
    })
    sock.ev.on('messages.upsert', ({messages, type}) => { 
      if(type !== 'notify') return
      for(const m of messages){ 
        try{
          if(!m.message) continue
          if(m.key.remoteJid === 'status@broadcast') continue
          if(m.message.ephemeralMessage) m.message = m.message.ephemeralMessage.message
          if(m.message.viewOnceMessageV2) m.message = m.message.viewOnceMessageV2.message
          if(m.message.viewOnceMessage) m.message = m.message.viewOnceMessage.message
          console.log('MSG GOT:', m.key.fromMe, m.key.remoteJid, (m.message?.conversation||m.message?.extendedTextMessage?.text||'').slice(0,50))
          handleOneMessage(sock, m).catch(e=>{ let mm=(e?.message||'').toString(); if(mm.includes('Bad MAC')||mm.includes('decrypt')) return; console.log('Msg Err: '+mm) })
        }catch(e){ let mm=(e?.message||'').toString(); if(mm.includes('Bad MAC')||mm.includes('decrypt')) continue; console.log('Upsert Err: '+mm) }
      } 
    })
}
async function handleOneMessage(sock, m){
  if(!m.message) return
  const from = m.key.remoteJid
  if(from === 'status@broadcast') return
  const isGroup = from.endsWith('@g.us')
  const isSelf = !!m.key.fromMe
  let botJid = ""
  try{ botJid = sock.user?.id || "" }catch{}
  let botNum = botJid ? botJid.split(':')[0].split('@')[0] : ""
  let sender = ""
  if(isSelf){ sender = botJid.includes('@') ? botJid : (botNum + "@s.whatsapp.net") } else { sender = m.key.participant || m.participant || from }
  const isOwnerSender = isOwnerNum(sender) || isSelf || (botNum && sender.includes(botNum))
  const isSelfChat = !isGroup && (isSelf || from === sender)
  const body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || m.message.videoMessage?.caption || m.message.buttonsResponseMessage?.selectedButtonId || m.message.templateButtonReplyMessage?.selectedId || ""
  const qCtx = m.message.extendedTextMessage?.contextInfo; const mentioned = qCtx?.mentionedJid || []
  if(userBal[sender] === undefined) userBal[sender] = 10000
  if(userXp[sender] === undefined) userXp[sender] = 0
  let senderThumb = thumbCache.get(sender) || null; if(!thumbCache.has(sender)) getSenderThumbFast(sock, sender)
  const sendV = async (txt) => sock.sendMessage(from, smallBox(sender, senderThumb, txt), {quoted:m})
  const getTarget = () => mentioned[0] || (qCtx?.participant) || null
  if(isGroup && !isSelf && !isOwnerSender){
    let s = gSet(from); let admin = await isAdminCheck(sock, from, sender)
    if(!admin){
      if(s.banned && s.banned[sender]){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; return }
      if(s.antisticker && m.message.stickerMessage){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "Sticker"); return }
      if(s.antimedia && (m.message.imageMessage || m.message.videoMessage || m.message.audioMessage)){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "Media"); return }
      if(s.antimention && mentioned.length >= 5){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "Mention"); return }
      if(body && !body.startsWith('.')){
        URL_REGEX.lastIndex=0
        if(s.antilink && URL_REGEX.test(body)){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "Link"); return }
        let low = body.toLowerCase()
        if(s.antibad && BAD_WORDS.some(w=> low.includes(w))){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "Bad Word"); return }
        if(s.antispam){ let now=Date.now(); let k=from+"_"+sender; spamMap[k]=(spamMap[k]||[]).filter(t=> now-t<10000); spamMap[k].push(now); if(spamMap[k].length>=6){ spamMap[k]=[]; await doWarn(sock, from, sender, "Spam"); return } }
      }
    }
    if(!body.startsWith('.') && m.message.stickerMessage) return
    if(!body.startsWith('.')){ if(body) reactFast(sock, from, m); return }
  }
  if(!body.startsWith('.')){ if(body && !isSelf) reactFast(sock, from, m); return }
  const args = body.slice(1).trim().split(/ +/); const cmd=args[0].toLowerCase(); const text = args.slice(1).join(' ')
  reactCommand(sock, from, m)
  const success = async (txt) => { let t = txt.startsWith("✅") || txt.startsWith("❌") ? txt : "✅ "+txt; return sock.sendMessage(from, smallBox(sender, senderThumb, t), {quoted:m}) }
  const GROUP_ONLY = ['tagall','tag','all','kick','promote','admin','demote','ban','unban','mute','unmute','open','close','warn','resetwarn','warns','groupinfo','ginfo','antilink','antimention','antibot','antibadword','antibad','antispam','antisticker','antistick','antimedia','antistatus','welcome','goodbye']
  const needAdmin = async ()=>{ if(!isGroup){ await sendV("❌ Use this command in group!"); return false } if(isOwnerSender) return true; let a = await isAdminCheck(sock, from, sender); if(!a){ await sendV("❌ Only Group Admin can use this!"); return false } return true }
  if(cmd==='ball' || cmd==='bol' || cmd==='b' || cmd==='ballkhel' || cmd==='cricket'){
    let balls = ["⚪ BALL - DOT BALL! Kono run nai! 😴","🏏 BALL - 1 RUN! Single niye strike change! 🏃","🏏 BALL - 2 RUN! Valo running! 🔥","🏏 BALL - 3 RUN! Super running! 💪","💥 BALL - FOUR! 4 RUN! Chokka! 🎉","🔥🔥 BALL - SIX! 6 RUN! Bishal chokka! 🚀","😱 BALL - OUT! WICKET GONE! Bowled! 🎯","⚡ BALL - WIDE BALL! Extra run! 😂","😎 BALL - NO BALL + FREE HIT! Moja! 🎁","👑 BALL - Yorker! Batsman beche gelo! 🛡️","🎯 BALL - Bouncer! Matha bachao! 😅","💎 BALL - Perfect Ball! RANA-X VIP Ball! 👑"];
    let pick = balls[Math.floor(Math.random()*balls.length)];
    await sock.sendMessage(from, smallBox(sender, senderThumb, `🏏 RANA-X BALL GAME 🏏\n\n${pick}\n\nAbar khelte .ball likho!\n👑 ${BOT_NAME}`), {quoted:m}); return
  }
  if(cmd==='ballscore' || cmd==='score'){ let r1 = Math.floor(Math.random()*180)+120, w1 = Math.floor(Math.random()*8)+1, r2 = Math.floor(Math.random()*170)+100; await sendV(`🏏 LIVE SCORE - RANA-X\n\n🇧🇩 BAN: ${r1}/${w1} (20 Ov)\n🇮🇳 IND: ${r2}/5 (18.2 Ov)\n\nAbar dekhte .ballscore likho!`); return }
  if(cmd==='ping' || cmd==='pong' || cmd==='speed'){ let fp = 1000 + Math.floor(Math.random()*500); let up = Math.floor(process.uptime()); let dd = Math.floor(up/86400), hh = Math.floor((up%86400)/3600), mm = Math.floor((up%3600)/60); await sock.sendMessage(from, smallBox(sender, senderThumb, `🍁 Pong! ✅\n⚡ ${fp} ms ▬▬▬▬▬▬\n⏱️ ${dd}d ${hh}h ${mm}m • 🗄️ 528 MB`), {quoted:m}); return }
  if(cmd==='menu' || cmd==='allmenu' || cmd==='commands' || cmd==='list'){ await sendMenuWithChannel(sock, from, m, senderThumb, sender); return }
  if(cmd==='channel' || cmd==='channelmenu' || cmd==='channellink' || cmd==='viewchannel' || cmd==='joinchannel' || cmd==='follow'){ await sendChannelView(sock,from,m,senderThumb); return }
  if(cmd==='owner' || cmd==='creator' || cmd==='rana'){ await sendV(`OWNER INFO\n\nName: ${OWNER_NAME}\nNumber: ${OWNER}\nBot: ${botNum}\nBalance: ${userBal[sender]}\nChannel: ${CHANNEL_LINK}\n\n${BOT_NAME}`); return }
  if(cmd==='bal' || cmd==='balance' || cmd==='money' || cmd==='wallet'){ await sendV(`💰 Balance: ${userBal[sender]}\nUser: ${sender.split('@')[0]}`); return }
  if(cmd==='mute' || cmd==='close'){ if(!await needAdmin()) return; try{ await sock.groupSettingUpdate(from,"announcement"); await sock.sendMessage(from, { text: closeText() }) }catch{ await sendV("❌ Mute Fail!") } return }
  if(cmd==='unmute' || cmd==='open'){ if(!await needAdmin()) return; try{ await sock.groupSettingUpdate(from,"not_announcement"); await sock.sendMessage(from, { text: openText() }) }catch{ await sendV("❌ Unmute Fail!") } return }
  try{
    let ctx = { sock, from, m, cmd, text, sender, isGroup, isSelf, isSelfChat, qCtx, mentioned, getTarget, sendV, success, senderThumb, BOT_NAME, OWNER_NAME, OWNER, CHANNEL_LINK, CHANNEL_JID, needAdmin, userBal, userXp, downloadContentFromMessage, axios, body, args, command: cmd, reply: sendV, ownerNumber: OWNER, ownerName: OWNER_NAME, channelLink: CHANNEL_LINK, isOwner: isOwnerSender, isAdmin: isGroup ? await isAdminCheck(sock, from, sender).catch(()=>false) : true, groupName: isGroup ? (await getGroupMetaCached(sock, from))?.subject : "Inbox", participants: isGroup ? (await getGroupMetaCached(sock, from))?.participants : [], getGroupOpenText: openText, getGroupCloseText: closeText }
    let done = null
    try{ done = await handleCommand(ctx) }catch(e){ console.log("handleCommand err:", e.message) }
    if(done === true) return
  }catch(e){ console.log("handleCommand err2:", e.message) }
  if(GROUP_ONLY.includes(cmd) && !isGroup){ await sendV("❌ Use this command in group!"); return }
  if(cmd==='antilink'){ if(!await needAdmin()) return; if(text==='on'||text==='warn'||text==='kick'){ gSet(from).antilink=true; gSet(from).antilinkMode='warn'; saveDB(); await sendV("✅ AntiLink: ON | Warn 1-3 > Kick"); return } if(text==='off'){ gSet(from).antilink=false; saveDB(); await sendV("❌ AntiLink: OFF"); return } await sendV(gSet(from).antilink?"✅ AntiLink: ON | Warn 1-3 > Kick":"❌ AntiLink: OFF"); return }
  if(cmd==='antimention'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antimention=true; saveDB(); await sendV("✅ Antimention: ON"); return } if(text==='off'){ gSet(from).antimention=false; saveDB(); await sendV("❌ Antimention: OFF"); return } await sendV(gSet(from).antimention?"✅ Antimention: ON":"❌ Antimention: OFF"); return }
  if(cmd==='antibot'){ if(!await needAdmin()) return; if(text==='on'||text==='kick'){ gSet(from).antibot=true; saveDB(); await sendV("✅ AntiBot: ON"); return } if(text==='off'){ gSet(from).antibot=false; saveDB(); await sendV("❌ AntiBot: OFF"); return } await sendV(gSet(from).antibot?"✅ AntiBot: ON":"❌ AntiBot: OFF"); return }
  if(cmd==='antibadword'||cmd==='antibad'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antibad=true; saveDB(); await success("Antibadword ON"); return } if(text==='off'){ gSet(from).antibad=false; saveDB(); await success("Antibadword OFF"); return } await sendV(gSet(from).antibad?"✅ Antibadword: ON":"❌ Antibadword: OFF"); return }
  if(cmd==='antispam'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antispam=true; saveDB(); await success("Antispam ON"); return } if(text==='off'){ gSet(from).antispam=false; saveDB(); await success("Antispam OFF"); return } await sendV(gSet(from).antispam?"✅ Antispam: ON":"❌ Antispam: OFF"); return }
  if(cmd==='antisticker' || cmd==='antistick'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antisticker=true; saveDB(); await success("Antisticker ON"); return } if(text==='off'){ gSet(from).antisticker=false; saveDB(); await success("Antisticker OFF"); return } await sendV(gSet(from).antisticker?"✅ Antisticker: ON":"❌ Antisticker: OFF"); return }
  if(cmd==='antimedia'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antimedia=true; saveDB(); await success("Antimedia ON"); return } if(text==='off'){ gSet(from).antimedia=false; saveDB(); await success("Antimedia OFF"); return } await sendV(gSet(from).antimedia?"✅ Antimedia: ON":"❌ Antimedia: OFF"); return }
  if(cmd==='antistatus'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antistatus=true; saveDB(); await success("Antistatus ON"); return } if(text==='off'){ gSet(from).antistatus=false; saveDB(); await success("Antistatus OFF"); return } await sendV(gSet(from).antistatus?"✅ Antistatus: ON":"❌ Antistatus: OFF"); return }
  if(cmd==='ban'){ if(!await needAdmin()) return; let t=getTarget(); if(!t){ await sendV("❌ Who to Ban? Tag them!"); return } gSet(from).banned[t]=true; saveDB(); try{ await sock.groupParticipantsUpdate(from,[t],"remove") }catch{}; await sendV(`🚫 @${t.split('@')[0]} Banned!`); return }
  if(cmd==='unban'){ if(!await needAdmin()) return; let t=getTarget(); if(!t){ await sendV("❌ Who to Unban? Tag them!"); return } delete gSet(from).banned[t]; saveDB(); await sendV(`✅ @${t.split('@')[0]} Unbanned!`); return }
  if(cmd==='warn'){ if(!await needAdmin()) return; let t=getTarget(); if(!t) { await sendV("Who to Warn? Tag them!"); return } await doWarn(sock, from, t, "Manual Warn"); return }
  if(cmd==='resetwarn'){ if(!await needAdmin()) return; let t=getTarget(); if(t){ delete DB.warns[from+"_"+t]; saveDB() } await success("Warn Clear!"); return }
  if(cmd==='warns'){ let t=getTarget()||sender; await sendV("@"+t.split('@')[0]+" Warn: "+(DB.warns[from+"_"+t]||0)+"/3"); return }
  if(cmd==='welcome' && text==='on'){ if(!await needAdmin()) return; welcomeOn=true; await success("Welcome ON"); return }
  if(cmd==='welcome' && text==='off'){ if(!await needAdmin()) return; welcomeOn=false; await success("Welcome OFF"); return }
  if(cmd==='goodbye' && text==='on'){ if(!await needAdmin()) return; goodbyeOn=true; await success("Goodbye ON"); return }
  if(cmd==='goodbye' && text==='off'){ if(!await needAdmin()) return; goodbyeOn=false; await success("Goodbye OFF"); return }
  if(cmd==='welcome'){ await sendV(welcomeOn?"✅ Welcome: ON":"❌ Welcome: OFF"); return }
  if(cmd==='goodbye'){ await sendV(goodbyeOn?"✅ Goodbye: ON":"❌ Goodbye: OFF"); return }
  if(cmd==='tagall' || cmd==='tag' || cmd==='all'){ if(!isGroup){ await sendV("Use in Group!"); return } try{ let meta=await getGroupMetaCached(sock, from); let mem=meta.participants.map(p=>p.id); let txt=`TAG ALL - ${meta.subject}\n\n${mem.map((id,i)=>`${i+1}. @${id.split('@')[0]}`).join("\n")}\n\n${text||"Everyone come!"}\n\n${BOT_NAME}`; await sock.sendMessage(from,{text:txt,mentions:mem},{quoted:m}) }catch(e){ await sendV("TagAll failed!") } return }
  if(cmd==='kick'){ let t=getTarget(); if(!t){ await sendV("Who to Kick? Tag them!"); return } try{ await sock.groupParticipantsUpdate(from,[t],"remove"); await success(`@${t.split('@')[0]} Kicked!`) }catch{ await sendV("Failed to Kick! Make Bot Admin!") } return }
  if(cmd==='promote' || cmd==='admin'){ let t=getTarget(); if(!t){ await sendV("Who to Promote? Tag them!"); return } try{ await sock.groupParticipantsUpdate(from,[t],"promote"); await success(`@${t.split('@')[0]} is now Admin!`) }catch{ await sendV("Promote failed!") } return }
  if(cmd==='demote'){ let t=getTarget(); if(!t){ await sendV("Who to Demote?"); return } try{ await sock.groupParticipantsUpdate(from,[t],"demote"); await success(`@${t.split('@')[0]} removed from Admin`) }catch{ await sendV("Demote failed!") } return }
  if(cmd==='groupinfo' || cmd==='ginfo'){ if(!isGroup){ await sendV("Use in Group!"); return } let meta=await getGroupMetaCached(sock, from); await sendV(`GROUP INFO\n\nName: ${meta.subject}\nMembers: ${meta.participants.length}\nDesc: ${meta.desc||"No Desc"}\nAntilink: ${gSet(from).antilink?"ON":"OFF"}\n\n${OWNER_NAME}`); return }
  if(cmd==='sticker' || cmd==='s' || cmd==='stiker'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let imgMsg = m.message.imageMessage || m.message.videoMessage || q?.imageMessage || q?.videoMessage; if(!imgMsg){ await sendV("Reply on Photo / Video and type .sticker!"); return } try{ let stream=await downloadContentFromMessage(imgMsg, imgMsg.imageMessage?'image':'video'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{sticker:buf},{quoted:m}) }catch(e){ await sendV("Failed to make Sticker!") } return }
  if(cmd==='toimg' || cmd==='toimage'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let st = q?.stickerMessage; if(!st){ await sendV("Reply on Sticker and type .toimg"); return } try{ let stream=await downloadContentFromMessage(st,'sticker'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{image:buf,caption:"Sticker -> Image\n"+BOT_NAME},{quoted:m}) }catch(e){ await sendV("Failed to make Image!") } return }
  if(cmd==='vv3' || cmd==='viewonce' || cmd==='vv'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let vm = q?.viewOnceMessageV2?.message || q?.viewOnceMessage?.message || m.message.viewOnceMessageV2?.message; if(!vm){ await sendV("Reply on ViewOnce message and type .vv3!"); return } try{ let im = vm.imageMessage || vm.videoMessage; let type = vm.imageMessage ? 'image' : 'video'; let stream = await downloadContentFromMessage(im, type); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); if(type==='image') await sock.sendMessage(from, { image: buf, caption: `ViewOnce Opened!\n${OWNER_NAME}` }, {quoted:m}); else await sock.sendMessage(from, { video: buf, caption: `ViewOnce Opened!\n${OWNER_NAME}` }, {quoted:m}) }catch(e){ await sendV("Failed to open ViewOnce!") } return }
  if(cmd==='song' || cmd==='play'){ if(!text){ await sendV("Give song name!\nEx: .song Ami Tomake Valobashi"); return } await sendV("Searching... *"+text+"*"); let found=false; for(let q of [text, text+" bangla song"]){ if(found) break; for(let api of ["https://saavn.dev/api/search/songs?query=","https://saavn.sumit.co/api/search/songs?query="]){ if(found) break; try{ let r = await axios.get(api+encodeURIComponent(q), {timeout:15000, headers:{'User-Agent':'Mozilla/5.0'}}); let list = r.data?.data?.results || r.data?.results || []; if(!list.length) continue; let s = list[0]; let dlArr = s.downloadUrl || s.download_url || []; if(typeof dlArr === 'string') dlArr = [{url: dlArr}]; let dl = dlArr.find(x=>x.quality==="320kbps") || dlArr.find(x=>x.quality==="160kbps") || dlArr[dlArr.length-1]; let url = dl?.url || dl?.link; if(!url) continue; let aud = await axios.get(url, {responseType:'arraybuffer', timeout:90000, headers:{'User-Agent':'Mozilla/5.0'}}); if(aud.data.byteLength < 100000) continue; await sock.sendMessage(from, { audio: Buffer.from(aud.data), mimetype:'audio/mpeg', fileName:(s.name||s.title||text)+".mp3" }, {quoted:m}); found = true }catch(e){ console.log("Saavn fail:", e.message) } } } if(!found){ await sendV(`Audio download failed:\n${text}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(text+" song")}`) } return }
  if(cmd==='del' || cmd==='delete'){ let q=qCtx; if(!q?.stanzaId){ await sendV("Reply on message to delete and type:\n.del"); return } try{ await sock.sendMessage(from,{delete:{remoteJid:from,fromMe:false,id:q.stanzaId,participant:q.participant}}); await sendV("Deleted!") }catch{ await sendV("Failed to delete! Make Bot Admin!") } return }
  if(ALL_CMDS.includes(cmd)){ await sendV(`✅ .${cmd} ✅`); return }
}
console.log('Telegram OFF - WhatsApp Only Mode')
setInterval(()=>{ try{ for(let [num, sess] of sessions){ if(sess && sess.sock && sess.connected){ sess.sock.sendPresenceUpdate('available').catch(()=>{}) } } }catch{} }, 60000)
setInterval(()=>{ console.log('RANA-X-VIP-BOT Alive - 24H - Connected: '+sessions.size) }, 600000)
let _wakeupRunning = false
setInterval(async()=>{ if(_wakeupRunning) return; _wakeupRunning = true; try{ if(fs.existsSync('./sessions')){ for(let f of fs.readdirSync('./sessions')){ if(f.startsWith('.')) continue; if(pairingLocks.get(f)) continue; if(creatingSockets.has(f)) continue; let s=sessions.get(f); if(!s || !s.connected){ let st=null; try{ st=JSON.parse(fs.readFileSync('./sessions/'+f+'/creds.json','utf8')) }catch{}; if(st && st.registered && !sessions.get(f)?.isPairing){ console.log('AUTO WAKEUP: '+f); await startBot(f) } } } } }catch{} finally{ _wakeupRunning = false } }, 300000)
let _autoStarted = false
app.listen(process.env.PORT||3000, ()=>{ console.log('RANA-X-VIP-BOT running - '+ALL_CMDS.length+' Commands - 24H - V46 Google Chrome READY'); if(_autoStarted) return; _autoStarted = true; setTimeout(async()=>{ try{ if(fs.existsSync('./sessions')){ for(let f of fs.readdirSync('./sessions')){ if(f.startsWith('.')||f==='__warm__') continue; if(pairingLocks.get(f)) continue; let st=null; try{ st=JSON.parse(fs.readFileSync('./sessions/'+f+'/creds.json','utf8')) }catch{}; if(st && st.registered){ console.log('AUTO START BOT: '+f); await startBot(f) } } } }catch(e){ console.log('AutoStart Err: '+e.message) } }, 2000) })
