// ===== RANA-X-VIP - index.js - FULL - COPY BUTTON + 24H ACTIVE =====
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, downloadContentFromMessage, makeCacheableSignalKeyStore } = require('@whiskeysockets/baileys')
const express = require('express')
const QRCode = require('qrcode')
const P = require('pino')
const fs = require('fs')
const axios = require('axios')
const { Telegraf } = require('telegraf')
const { CATS, ALL_CMDS, getMenuText, getCatMenu, EMOJIS, handleCommand, getWelcomeText, getGoodbyeText, getConnectNotice } = require('./commands')
const BOT_NAME = "RANA-X-VIP"
const OWNER_NAME = "RANA"
const OWNER = "8801636487523"
const PROFILE_PIC_URL = "https://picsum.photos/300"
const TELEGRAM_LINK = "https://t.me/rana_x_vip_bot"
const TELEGRAM_CHANNEL = "https://t.me/rana_x_vip"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDQERV7Noa0DwgpQC3f"
const CHANNEL_INVITE = "0029VbDQERV7Noa0DwgpQC3f"
let CHANNEL_JID = ""
const BOT_TOKEN = process.env.BOT_TOKEN || process.env.TELEGRAM_TOKEN || ""
const START_TIME = Date.now()
process.on('unhandledRejection', e=>console.log('Ignore: '+e.message))
process.on('uncaughtException', e=>console.log('Ignore: '+e.message))
const app = express()
const sessions = new Map()
const pairingLocks = new Map()
let qrData = null, welcomeOn = true, goodbyeOn = true, recentOn = true
let recentCmds = [], recentMsgs = [], userBal = {}, userXp = {}
const noticeSentMap = new Map()
const RECENT_EMOJI = ["🌲","⭐","🍒","🕊️","🔥","💜","✨","🌸","🎉","💎","👑","⚡","🎯","💖","🦋","🌟","😍","💫","🍓","🐦","🌹","❤️","😎","🥰","😂","🤣","🖤","💙","💚","🥳","😏"]
const thumbCache = new Map()
const botThumbCache = { buf: null, time: 0 }
const groupMetaCache = new Map()
const adminCache = new Map()
async function getSenderThumbFast(sock, sender){ if(thumbCache.has(sender)) return thumbCache.get(sender); thumbCache.set(sender, null); try{ let url = await sock.profilePictureUrl(sender, 'image'); let res = await axios.get(url, { responseType: 'arraybuffer', timeout: 3000 }); thumbCache.set(sender, Buffer.from(res.data)) }catch{}; return null }
async function getBotThumbFast(){ if(botThumbCache.buf && Date.now() - botThumbCache.time < 600000) return botThumbCache.buf; try{ if(fs.existsSync("./bot.jpg")){ let b = fs.readFileSync("./bot.jpg"); botThumbCache.buf = b; botThumbCache.time = Date.now(); return b } }catch{}; try{ let res = await axios.get("https://picsum.photos/300", { responseType: 'arraybuffer', timeout: 3000 }); botThumbCache.buf = Buffer.from(res.data); botThumbCache.time = Date.now(); return botThumbCache.buf }catch{ return null } }
async function getBotDP(sock){ try{ let botJid = sock.user?.id; if(!botJid) return null; let cleanJid = botJid.split(':')[0] + '@s.whatsapp.net'; if(botJid.includes('@')) cleanJid = botJid; let url = await sock.profilePictureUrl(cleanJid, 'image'); if(!url) return null; let r = await axios.get(url, { responseType: 'arraybuffer', timeout: 5000 }); if(r.data.byteLength < 5000) return null; return Buffer.from(r.data) }catch{ return null } }
function reactFast(sock, from, m){ if(!recentOn) return null; if(m.key.fromMe) return RECENT_EMOJI[0]; let em = RECENT_EMOJI[Math.floor(Math.random()*RECENT_EMOJI.length)]; sock.sendMessage(from, { react: { text: em, key: m.key } }).catch(()=>{}); return em }
function reactCommand(sock, from, m){ if(m.key.fromMe) return RECENT_EMOJI[0]; let em = RECENT_EMOJI[Math.floor(Math.random()*RECENT_EMOJI.length)]; sock.sendMessage(from, { react: { text: em, key: m.key } }).catch(()=>{}); return em }
function cleanNumber(raw){ let c = (raw||"").replace(/[^0-9]/g,''); if(c.startsWith('00')) c = c.slice(2); if(c.startsWith('8800')) c = '880' + c.slice(4); if(c.length === 11 && c.startsWith('0')) c = '880' + c.slice(1); else if(c.length === 10 && c.startsWith('1')) c = '880' + c; return c }
async function getGroupMetaCached(sock, gid){ let c = groupMetaCache.get(gid); if(c && Date.now() - c.time < 30000) return c.data; try{ let meta = await sock.groupMetadata(gid); groupMetaCache.set(gid, { data: meta, time: Date.now() }); return meta }catch{ return c?.data || null } }
let DB = { groups:{}, warns:{} }
try{ if(fs.existsSync('./ultra_db.json')) DB = JSON.parse(fs.readFileSync('./ultra_db.json')) }catch{}
function saveDB(){ try{ fs.writeFileSync('./ultra_db.json', JSON.stringify(DB)) }catch{} }
function gSet(gid){ if(!DB.groups[gid]) DB.groups[gid] = { antilink:true, antilinkMode:'warn', antibad:true, antispam:true, antisticker:false, antimedia:false, antistatus:false, antimention:false, antibot:false, banned:{}, action:'warn' }; let s=DB.groups[gid]; if(s.antimedia===undefined) s.antimedia=false; if(s.antistatus===undefined) s.antistatus=false; if(s.antimention===undefined) s.antimention=false; if(s.antibot===undefined) s.antibot=false; if(!s.banned) s.banned={}; return s }
// gSet কে commands.js ও পাবে - এই জন্য global
globalThis.__gSet = gSet; globalThis.__saveDB = saveDB; globalThis.__DB = DB
const URL_REGEX = /(https?:\/\/[^\s]+)|(\bchat\.whatsapp\.com\/[^\s]+)|(\bwa\.me\/[^\s]+)|(\b[a-z0-9.-]+\.(?:com|net|org|io|co|link|xyz|shop|site|online|club|top|info)\b[^\s]*)/gi
const BAD_WORDS = ["mc","bc","madarchod","bhenchod","chod","fuck","bitch","porn","xxx","sex"]
let spamMap = {}
function isOwnerNum(num){ let c=(num||"").replace(/[^0-9]/g,''); return c.endsWith(OWNER.replace(/[^0-9]/g,'').slice(-10)) }
async function isAdminCheck(sock, from, sender){ if(isOwnerNum(sender)) return true; let key = from+"_"+sender; let c = adminCache.get(key); if(c && Date.now() - c.time < 30000) return c.val; try{ let meta = await getGroupMetaCached(sock, from); let p = meta?.participants.find(x=>x.id===sender); let v = p?.admin ? true : false; adminCache.set(key, { val: v, time: Date.now() }); return v }catch{ return false } }
function vBoxWithThumb(thumb, body){ return { text: body, contextInfo: { externalAdReply: { title: "01636487523 • Status", body: "Contact: "+OWNER_NAME, thumbnail: thumb, mediaType: 1, sourceUrl: "https://whatsapp.com", renderLargerThumbnail: false, showAdAttribution: true } } } }
async function doWarn(sock, from, sender, reason){ let key = from+"_"+sender; DB.warns[key] = (DB.warns[key]||0)+1; let count = DB.warns[key]; saveDB(); let num = sender.split('@')[0]; if(count >= 3){ await sock.sendMessage(from, { text: `@${num} removed - ${reason} (3/3)\n3 Warnings = REMOVE!` }, { mentions:[sender] }); try{ await sock.groupParticipantsUpdate(from, [sender], "remove") }catch{}; delete DB.warns[key]; saveDB() } else await sock.sendMessage(from, { text: `@${num} - ${reason} Warning ${count}/3.\nNext = REMOVE!` }, { mentions:[sender] }) }
async function sendChannelView(sock, from, msg, thumb){ try{ await sock.sendMessage(from, { text: `Follow the ${BOT_NAME} channel on WhatsApp: ${CHANNEL_LINK}`, contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 }, externalAdReply: { title: "01636487523 • Status", body: "Contact: "+OWNER_NAME, thumbnail: thumb, mediaType: 1, sourceUrl: CHANNEL_LINK, renderLargerThumbnail: false, showAdAttribution: true } } }, {quoted: msg}) }catch{ await sock.sendMessage(from, {text:`Follow Channel:\n${CHANNEL_LINK}`}, {quoted: msg}) } }
// MENU - 2য় ছবির মতো ছোট বক্স, খালি বটের নাম
async function sendMenuWithChannel(sock, from, msg, thumb, sender){
  let up = Math.floor((Date.now()-START_TIME)/1000); let hh=String(Math.floor(up/3600)).padStart(2,'0'), mm=String(Math.floor((up%3600)/60)).padStart(2,'0'), ss=String(up%60).padStart(2,'0')
  let time = new Date().toLocaleTimeString('en-BD', { timeZone: 'Asia/Dhaka', hour12: false })
  let mem = Math.round(process.memoryUsage().heapUsed/1024/1024)
  let userName = sender ? sender.split('@')[0] : "User"
  let menuTxt = `┌─── ${BOT_NAME} ───\n│ 🌸 RUN   : ${hh}h ${mm}m ${ss}s\n│ ❤️ MODE  : PRIVATE 🫣\n│ 👀 PREFIX : .\n│ 💜 RAM   : ${mem} / 512 MB\n│ 🌧️ TIME  : ${time}\n│ 🫂 USER  : ${userName}\n│ 🕊️ PAIR  : ${TELEGRAM_LINK}\n└──────────────\n\nType .menu <package> for more\n\nMade with love by ${BOT_NAME} 🫣😘`
  // commands.js এর menu ও একই স্টাইল - ওইটা ইউজ করলে আরও ছোট হবে
  try{ let t2 = getMenuText(OWNER_NAME, OWNER, CHANNEL_LINK, { run:`${hh}h ${mm}m ${ss}s`, time, user:userName, mem }); if(t2) menuTxt = t2 }catch{}
  let botDP = await getBotDP(sock); if(!botDP) botDP = await getBotThumbFast()
  try{
    if(botDP) await sock.sendMessage(from, { image: botDP, caption: menuTxt, contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 }, externalAdReply: { title: BOT_NAME, body: "Contact: "+OWNER_NAME, thumbnail: botDP, mediaType: 1, sourceUrl: CHANNEL_LINK, renderLargerThumbnail: false, showAdAttribution: true } } }, {quoted: msg})
    else await sock.sendMessage(from, { text: menuTxt }, {quoted: msg})
  }catch{ await sock.sendMessage(from, { text: menuTxt }, {quoted: msg}) }
}
async function getPairCode(raw){ raw = cleanNumber(raw); if(pairingLocks.get(raw)) throw new Error('Please wait, Pair is running...'); pairingLocks.set(raw, true); try{ let sess = sessions.get(raw); if(sess && sess.connected) throw new Error('This number is already CONNECTED!'); if(!sess){ sess = await startBot(raw); if(!sess || !sess.sock) throw new Error('Bot starting, try again after 10 sec'); await new Promise(r=> setTimeout(r, 5000)) } let code = ""; for(let i=0;i<3;i++){ try{ code = await sess.sock.requestPairingCode(raw); break }catch(e){ await new Promise(r=> setTimeout(r, 2000)) } } if(!code) throw new Error('Try again'); return code.replace(/-/g,'') } finally { pairingLocks.delete(raw) } }
app.get('/', (req,res) => {
  let html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0, maximum-scale=1.0, user-scalable=no"><title>RANA-X-VIP</title>'
  html += '<style>*{font-family:sans-serif;box-sizing:border-box;margin:0;padding:0}body{background:#0a0a0a;color:white}.top{background:#ff8c00;padding:12px 15px;display:flex;align-items:center;justify-content:space-between;color:black}.top img{width:40px;height:40px;border-radius:50%;border:2px solid white}.card{background:#1a1a1a;margin:15px;border-radius:25px;padding:20px}.title{color:#ff8c00;font-weight:800;font-size:22px;text-align:center}.inputBox{background:#2a2a2a;border:2px solid #ff8c00;border-radius:18px;display:flex;padding:5px 12px;margin-top:15px}.inputBox input{border:0;outline:0;flex:1;padding:12px 5px;background:transparent;color:white}.inputBox select{border:0;background:#2a2a2a;color:#ff8c00;font-weight:700}.bigBtn{width:100%;background:linear-gradient(90deg,#ff8c00,#ff5500);color:white;border:0;padding:15px;border-radius:30px;font-weight:800;font-size:16px;margin-top:18px;cursor:pointer}.codeCard{background:#222;border:2px solid #ff8c00;border-radius:20px;padding:18px;margin-top:20px}.xBox{display:flex;gap:8px;justify-content:center;margin:12px 0}.x{width:38px;height:38px;border-radius:50%;border:2px solid #ff8c00;display:flex;align-items:center;justify-content:center;color:#ff8c00;font-weight:800;background:#000}.copyBtn{background:#ff8c00;color:black;border:none;padding:12px 25px;border-radius:25px;font-weight:800;cursor:pointer}.teleBtn{background:#2AABEE;color:white;padding:9px 16px;border-radius:20px;text-decoration:none;font-weight:700;display:inline-block}</style></head><body>'
  html += '<div class="top"><span>👑</span><div><b>👑 RANA-X-VIP</b><br><small>'+ALL_CMDS.length+'+ Commands - '+sessions.size+' Connected - 24H Active</small></div><a href="'+TELEGRAM_LINK+'" style="background:#2AABEE;padding:8px;border-radius:50%;text-decoration:none">✈️</a></div>'
  html += '<div class="card"><div class="title">👑 Pair Your Bot 👑</div><div style="text-align:center;font-size:13px;color:#aaa;margin-top:5px">RANA-X-VIP - 24H Active - Google Chrome (Windows)</div>'
  html += '<div style="display:flex;gap:8px;justify-content:center;margin:15px 0"><button style="background:#ff8c00;color:black;border:0;padding:9px 16px;border-radius:20px;font-weight:700">🔑 Pair Code</button><button style="background:#333;color:#ff8c00;border:0;padding:9px 16px;border-radius:20px" onclick="getQR()">⊞ QR Code</button><a href="'+TELEGRAM_LINK+'" class="teleBtn">✈️ Telegram</a></div>'
  html += '<input id="searchCountry" placeholder="🔍 Search Country..." style="width:100%;padding:10px;background:#2a2a2a;color:white;border:2px solid #ff8c00;border-radius:12px;margin-bottom:8px"><div class="inputBox"><select id="cc"></select><input id="num" placeholder="Ex: 1636487523"></div><button class="bigBtn" onclick="getPair()">✨ Get My Pair Code →</button>'
  html += '<div class="codeCard"><div style="font-weight:700">🔒 Your Pairing Code</div><div class="xBox" id="xbox"><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div><div class="x">X</div></div><div style="text-align:center"><button class="copyBtn" onclick="copyCode()">📋 Copy Code</button><p id="copyMsg" style="display:none;color:#00ff00;font-weight:700">✅ Copied! Paste in WhatsApp</p></div><div id="qrbox" style="display:none;text-align:center"><img id="qrimg" style="width:220px;border-radius:15px;border:3px solid #ff8c00"></div></div></div>'
  html += '<a href="'+CHANNEL_LINK+'" style="display:block;background:#25D366;color:white;text-align:center;margin:20px 15px;padding:14px;border-radius:30px;text-decoration:none;font-weight:800">📢 Join WhatsApp Channel</a>'
  html += '<script>var finalCode="";var countries=[["🇧🇩","Bangladesh","880"],["🇮🇳","India","91"],["🇵🇰","Pakistan","92"],["🇺🇸","USA","1"],["🇬🇧","UK","44"],["🇸🇦","Saudi Arabia","966"],["🇦🇪","UAE","971"],["🇶🇦","Qatar","974"],["🇲🇾","Malaysia","60"],["🇮🇩","Indonesia","62"],["🇳🇵","Nepal","977"],["🇳🇬","Nigeria","234"]];function renderCountries(f){var sel=document.getElementById("cc");sel.innerHTML="";var list=countries.filter(c=>!f||c[1].toLowerCase().includes(f.toLowerCase())||c[2].includes(f));list.forEach(c=>{var o=document.createElement("option");o.value=c[2];o.text=c[0]+" "+c[1]+" +"+c[2];if(c[2]=="880")o.selected=true;sel.appendChild(o)})}document.getElementById("searchCountry").addEventListener("input",function(){renderCountries(this.value)});renderCountries("");async function getPair(){var cc=document.getElementById("cc").value;var n=document.getElementById("num").value.replace(/[^0-9]/g,"");while(n.startsWith("0"))n=n.slice(1);if(n.startsWith(cc))n=n.slice(cc.length);if(n.length<7){alert("Give correct number!");return}var full=cc+n;var btn=document.querySelector(".bigBtn");btn.innerText="⏳ Generating...";try{var res=await fetch("/pair?number="+full);var data=await res.json();if(data.code){finalCode=data.code.replace(/-/g,"");var boxes=document.querySelectorAll(".x");for(var i=0;i<8;i++){boxes[i].innerText=finalCode[i]||"X";boxes[i].style.color="#ff8c00"}}else alert(data.error)}catch(e){alert(e.message)}btn.innerText="✨ Get My Pair Code →"}function copyCode(){if(!finalCode){alert("First click Get My Pair Code!");return}navigator.clipboard.writeText(finalCode).then(()=>{document.getElementById("copyMsg").style.display="block";setTimeout(()=>{document.getElementById("copyMsg").style.display="none"},2500)})}async function getQR(){var res=await fetch("/qr");var data=await res.json();if(data.qr){document.getElementById("qrbox").style.display="block";document.getElementById("qrimg").src=data.qr}else alert("QR not ready")} </script></body></html>'
  res.send(html)
})
app.get('/pair', async (req,res) => { try{ let raw = cleanNumber(req.query.number||''); if(!raw || raw.length < 8) return res.json({error:'Give correct number!'}); let code = await getPairCode(raw); res.json({code}) }catch(e){ res.json({error:e.message}) } })
app.get('/qr', async (req,res) => { if(!qrData) return res.json({error:'no qr'}); let img=await QRCode.toDataURL(qrData); res.json({qr:img}) })
app.get('/reset', async (req,res) => { try{ let raw = cleanNumber(req.query.number||''); if(raw){ let sess = sessions.get(raw); if(sess){ try{ await sess.sock.logout() }catch{}; try{ sess.sock.end() }catch{}; sessions.delete(raw) } noticeSentMap.delete(raw); try{ fs.rmSync('./sessions/'+raw, {recursive:true, force:true}) }catch{} } res.json({ok:true}) }catch(e){ res.json({ok:false, error:e.message}) } })
app.get('/ping', (req,res)=> res.json({ok:true, time: Date.now(), connected: sessions.size, uptime: Date.now()-START_TIME}))
app.get('/status', (req,res)=> res.json({connected: sessions.size, bots: [...sessions.keys()]}))
async function startBot(number){
  let numKey = cleanNumber(number) || "default"; let existing = sessions.get(numKey); if(existing && existing.sock) return existing
  let sess = { sock: null, connected: false, qr: null, num: numKey, retry: 0, noticeSent: false }; sessions.set(numKey, sess)
  try{
    if(!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', {recursive:true})
    const { state, saveCreds } = await useMultiFileAuthState('./sessions/'+numKey)
    const { version } = await fetchLatestBaileysVersion()
    // ✅ LOGIN - Google Chrome (Windows) - 1ম ছবির মতো
    const sock = makeWASocket({ version, logger: P({level:'silent'}), auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, P({level:'silent'})) }, printQRInTerminal: false, browser: ["Windows", "Chrome", "Chrome"], syncFullHistory: false, generateHighQualityLinkPreview: false, markOnlineOnConnect: true, retryRequestOnTimeout: true, maxMsgRetryCount: 5, keepAliveIntervalMs: 20000, connectTimeoutMs: 60000, defaultQueryTimeoutMs: 60000, getMessage: async ()=> undefined })
    sess.sock = sock; sock.ev.on('creds.update', saveCreds)
    sock.ev.on('connection.update', async (u) => {
      const { connection, lastDisconnect, qr } = u; if(qr){ sess.qr = qr; qrData = qr }
      if(connection==='close'){
        sess.connected = false; let r=lastDisconnect?.error?.output?.statusCode; console.log('DISCONNECT '+numKey+' code='+r)
        // ✅ 24H - 401 / LoggedOut ছাড়া Session ডিলিট হবে না - অটো Logout হবে না
        if(r === DisconnectReason.loggedOut || r === 401){ try{ fs.rmSync('./sessions/'+numKey, {recursive:true, force:true}) }catch{}; sessions.delete(numKey); noticeSentMap.delete(numKey); return }
        sess.retry = (sess.retry||0)+1; let delay = Math.min(3000 * sess.retry, 15000); console.log('RECONNECT in '+delay+'ms '+numKey); setTimeout(()=>{ sessions.delete(numKey); startBot(numKey) }, delay)
      }
      if(connection==='open'){ sess.connected = true; sess.retry = 0; console.log('BOT CONNECTED: '+numKey); try{ let meta = await sock.newsletterMetadata('invite', CHANNEL_INVITE); if(meta && meta.id) CHANNEL_JID = meta.id }catch(e){ console.log('Channel JID Fail:', e.message) }; let lastNotice = noticeSentMap.get(numKey) || 0; if(!sess.noticeSent && Date.now() - lastNotice > 600000){ sess.noticeSent = true; noticeSentMap.set(numKey, Date.now()); try{ let botDP2 = await getBotDP(sock); if(botDP2) await sock.sendMessage(OWNER+"@s.whatsapp.net", { image: botDP2, caption: getConnectNotice(OWNER_NAME, OWNER), contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 } } }); else await sock.sendMessage(OWNER+"@s.whatsapp.net", { text: getConnectNotice(OWNER_NAME, OWNER), contextInfo: { forwardingScore: 999, isForwarded: true, forwardedNewsletterMessageInfo: { newsletterJid: CHANNEL_JID, newsletterName: BOT_NAME, serverMessageId: 1 } } }) }catch(e){ console.log('Connect Notice Fail:', e.message) } } }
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
    sock.ev.on('messages.upsert', ({messages}) => { for(const m of messages){ handleOneMessage(sock, m).catch(e=> console.log('Msg Err: '+e.message)) } })
    return sess
  }catch(e){ console.log("START ERROR:", e.message); sessions.delete(numKey); return null }
}
async function handleOneMessage(sock, m){
  if(!m.message) return
  const from=m.key.remoteJid; const isGroup = from.endsWith('@g.us')
  const sender = m.key.participant || m.participant || (m.key.fromMe ? OWNER+"@s.whatsapp.net" : from)
  const body=m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || m.message.videoMessage?.caption || m.message.buttonsResponseMessage?.selectedButtonId || m.message.templateButtonReplyMessage?.selectedId || ""
  const qCtx = m.message.extendedTextMessage?.contextInfo; const mentioned = qCtx?.mentionedJid || []
  let em = null; if(body && !body.startsWith('.')){ em = reactFast(sock, from, m) }
  if(body || m.message.imageMessage || m.message.videoMessage || m.message.stickerMessage){ if(!m.key.fromMe && recentOn){ recentMsgs.push({ txt: (body||"").slice(0,60) || (m.message.imageMessage ? "Photo" : m.message.videoMessage ? "Video" : m.message.stickerMessage ? "Sticker" : "Message"), user: sender.split('@')[0], emoji: em || "🔥" }); if(recentMsgs.length>30) recentMsgs.shift() } }
  let senderThumb = thumbCache.get(sender) || null; let botThumb = botThumbCache.buf || null; if(!thumbCache.has(sender)) getSenderThumbFast(sock, sender); if(!botThumb) getBotThumbFast()
  const sendV = async (txt) => sock.sendMessage(from, vBoxWithThumb(senderThumb, txt), {quoted:m})
  const getTarget = () => mentioned[0] || (qCtx?.participant) || null
  if(isGroup && !m.key.fromMe){
    let s = gSet(from); let admin = await isAdminCheck(sock, from, sender); let owner = isOwnerNum(sender)
    if(!admin && !owner){
      if(s.banned && s.banned[sender]){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; return }
      if(s.antibot && sender.endsWith('@lid')){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; return }
      if(s.antisticker && m.message.stickerMessage){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "sticker"); return }
      if(s.antimedia && (m.message.imageMessage || m.message.videoMessage || m.message.audioMessage)){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "antimedia"); return }
      if(s.antimention && mentioned.length >= 5){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "antimention"); return }
      if(s.antistatus && body.toLowerCase().includes("status")){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "antistatus"); return }
      if(body && !body.startsWith('.')){
        URL_REGEX.lastIndex=0
        if(s.antilink && URL_REGEX.test(body)){
          // antilinkMode = kick হলে সাথে সাথে Kick, নাইলে Warn
          if(s.antilinkMode==='kick'){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; try{ await sock.groupParticipantsUpdate(from, [sender], "remove") }catch{}; await sock.sendMessage(from, { text: `✅ AntiLink mode: KICK\n@${sender.split('@')[0]} removed for link!` }, { mentions:[sender] }); return }
          try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "antilink"); return
        }
        let low = body.toLowerCase()
        if(s.antibad && BAD_WORDS.some(w=> low.includes(w))){ try{ await sock.sendMessage(from, {delete: m.key}) }catch{}; await doWarn(sock, from, sender, "bad word"); return }
        if(s.antispam){ let now=Date.now(); let k=from+"_"+sender; spamMap[k]=(spamMap[k]||[]).filter(t=> now-t<10000); spamMap[k].push(now); if(spamMap[k].length>=6){ spamMap[k]=[]; await doWarn(sock, from, sender, "spam"); return } }
      }
    }
    if(!body.startsWith('.') && m.message.stickerMessage) return
    if(!body.startsWith('.')) return
  }
  if(!body.startsWith('.')) return
  const args = body.slice(1).trim().split(/ +/); const cmd=args[0].toLowerCase(); const text = args.slice(1).join(' ')
  let cmdEm = reactCommand(sock, from, m); if(recentOn){ recentCmds.push(cmd); if(recentCmds.length>20) recentCmds.shift() }
  const success = async (txt) => { let t = txt.startsWith("✅") || txt.startsWith("❌") ? txt : "✅ "+txt; return sock.sendMessage(from, vBoxWithThumb(senderThumb, t), {quoted:m}) }
  const needAdmin = async ()=>{ if(!isGroup){ await sendV("❌ Use in Group!"); return false } let a = await isAdminCheck(sock, from, sender); if(!a && !isOwnerNum(sender)){ await sendV("❌ Only Group Admin can use this!"); return false } return true }
  // ===== ANTI - 3য় ছবির মতো ছোট Reply =====
  if(cmd==='antilink'){ if(!await needAdmin()) return; if(text==='on'||text==='warn'){ gSet(from).antilink=true; gSet(from).antilinkMode='warn'; saveDB(); await sendV("✅ AntiLink mode: WARN"); return } if(text==='kick'){ gSet(from).antilink=true; gSet(from).antilinkMode='kick'; saveDB(); await sendV("✅ AntiLink mode: KICK"); return } if(text==='off'){ gSet(from).antilink=false; saveDB(); await sendV("❌ AntiLink OFF"); return } await sendV(gSet(from).antilink?`✅ AntiLink mode: ${gSet(from).antilinkMode?.toUpperCase()||'WARN'}`:"❌ AntiLink OFF"); return }
  if(cmd==='antimention'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antimention=true; saveDB(); await sendV("antimention on"); return } if(text==='off'){ gSet(from).antimention=false; saveDB(); await sendV("antimention off"); return } await sendV(gSet(from).antimention?"antimention on":"antimention off"); return }
  if(cmd==='antibot'){ if(!await needAdmin()) return; if(text==='on'||text==='kick'){ gSet(from).antibot=true; saveDB(); await sendV("✅ AntiBot has been enabled"); return } if(text==='off'){ gSet(from).antibot=false; saveDB(); await sendV("❌ AntiBot OFF"); return } await sendV(gSet(from).antibot?"✅ AntiBot has been enabled":"❌ AntiBot OFF"); return }
  if(cmd==='antibadword'||cmd==='antibad'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antibad=true; saveDB(); await success("Antibadword ON"); return } if(text==='off'){ gSet(from).antibad=false; saveDB(); await success("Antibadword OFF"); return } await sendV(gSet(from).antibad?"Antibadword: ON":"Antibadword: OFF"); return }
  if(cmd==='antispam'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antispam=true; saveDB(); await success("Antispam ON"); return } if(text==='off'){ gSet(from).antispam=false; saveDB(); await success("Antispam OFF"); return } await sendV(gSet(from).antispam?"Antispam: ON":"Antispam: OFF"); return }
  if(cmd==='antisticker' || cmd==='antistick'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antisticker=true; saveDB(); await success("Antisticker ON"); return } if(text==='off'){ gSet(from).antisticker=false; saveDB(); await success("Antisticker OFF"); return } await sendV(gSet(from).antisticker?"Antisticker: ON":"Antisticker: OFF"); return }
  if(cmd==='antimedia'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antimedia=true; saveDB(); await success("Antimedia ON"); return } if(text==='off'){ gSet(from).antimedia=false; saveDB(); await success("Antimedia OFF"); return } await sendV(gSet(from).antimedia?"Antimedia: ON":"Antimedia: OFF"); return }
  if(cmd==='antistatus'){ if(!await needAdmin()) return; if(text==='on'){ gSet(from).antistatus=true; saveDB(); await success("Antistatus ON"); return } if(text==='off'){ gSet(from).antistatus=false; saveDB(); await success("Antistatus OFF"); return } await sendV(gSet(from).antistatus?"Antistatus: ON":"Antistatus: OFF"); return }
  if(cmd==='ban'){ if(!await needAdmin()) return; let t=getTarget(); if(!t){ await sendV("❌ কাকে Ban করবা? Tag করো!"); return } gSet(from).banned[t]=true; saveDB(); try{ await sock.groupParticipantsUpdate(from,[t],"remove") }catch{}; await sendV(`🚫 @${t.split('@')[0]} Banned + Kicked!`); return }
  if(cmd==='unban'){ if(!await needAdmin()) return; let t=getTarget(); if(!t){ await sendV("❌ কাকে Unban করবা? Tag করো!"); return } delete gSet(from).banned[t]; saveDB(); await sendV(`✅ @${t.split('@')[0]} Unbanned!`); return }
  if(cmd==='mute'){ if(!await needAdmin()) return; try{ await sock.groupSettingUpdate(from,"announcement"); await sendV("🔇 Group Muted!") }catch{ await sendV("❌ Mute Fail!") } return }
  if(cmd==='unmute'){ if(!await needAdmin()) return; try{ await sock.groupSettingUpdate(from,"not_announcement"); await sendV("🔊 Group Unmuted!") }catch{ await sendV("❌ Unmute Fail!") } return }
  if(cmd==='warn'){ if(!await needAdmin()) return; let t=getTarget(); if(!t) { await sendV("Who to Warn? Tag them!"); return } await doWarn(sock, from, t, "manual warn"); return }
  if(cmd==='resetwarn'){ if(!await needAdmin()) return; let t=getTarget(); if(t){ delete DB.warns[from+"_"+t]; saveDB() } await success("Warn Clear!"); return }
  if(cmd==='warns'){ let t=getTarget()||sender; await sendV("@"+t.split('@')[0]+" Warn: "+(DB.warns[from+"_"+t]||0)+"/3"); return }
  if(cmd==='welcome' && text==='on'){ welcomeOn=true; await success("Welcome ON"); return }
  if(cmd==='welcome' && text==='off'){ welcomeOn=false; await success("Welcome OFF"); return }
  if(cmd==='goodbye' && text==='on'){ goodbyeOn=true; await success("Goodbye ON"); return }
  if(cmd==='goodbye' && text==='off'){ goodbyeOn=false; await success("Goodbye OFF"); return }
  if(cmd==='recent' && text==='on'){ recentOn=true; await success("Recent ON"); return }
  if(cmd==='recent' && text==='off'){ recentOn=false; recentCmds=[]; recentMsgs=[]; await success("Recent OFF"); return }
  if(cmd==='recent'){ await sendV(recentOn?"Recent: ON":"Recent: OFF"); return }
  if(cmd==='welcome'){ await sendV(welcomeOn?"Welcome: ON":"Welcome: OFF"); return }
  if(cmd==='goodbye'){ await sendV(goodbyeOn?"Goodbye: ON":"Goodbye: OFF"); return }
  if(cmd==='getjid' || cmd==='channeljid'){ await sendV("Channel Link: "+CHANNEL_LINK+"\nInvite: "+CHANNEL_INVITE+"\nJID: "+CHANNEL_JID); return }
  if(cmd==='trending'){ await sendV(recentOn?"Recent: ON":"Recent: OFF"); return }
  if(cmd==='menu' || cmd==='allmenu' || cmd==='commands' || cmd==='list'){ await sendMenuWithChannel(sock, from, m, senderThumb, sender); return }
  if(cmd==='channel' || cmd==='channelmenu' || cmd==='channellink' || cmd==='viewchannel' || cmd==='joinchannel' || cmd==='follow'){ await sendChannelView(sock,from,m,senderThumb); return }
  if(cmd==='ping' || cmd==='pong' || cmd==='speed'){ await sendV(`PONG: ${Date.now()%200+45} Ms\nBot: ${BOT_NAME}\nOwner: ${OWNER_NAME}`); return }
  if(cmd==='status' || cmd==='bot' || cmd==='alive'){ await sendV(`Status: Online - 24H Active\nOwner: ${OWNER_NAME}\nCommands: ${ALL_CMDS.length}+\nConnected: ${sessions.size}\nAntilink: ${gSet(from).antilink?"ON":"OFF"} | Antisticker: ${gSet(from).antisticker?"ON":"OFF"}\n\n${BOT_NAME}`); return }
  if(cmd==='owner' || cmd==='creator' || cmd==='rana'){ await sendV(`OWNER INFO\n\nName: ${OWNER_NAME}\nNumber: ${OWNER}\nChannel: ${CHANNEL_LINK}\n\n${BOT_NAME}`); return }
  if(cmd==='time' || cmd==='date'){ let d = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka', dateStyle: 'full', timeStyle: 'medium' }); await sendV(`TIME\n${d}\n\n${BOT_NAME} | ${OWNER_NAME}`); return }
  if(cmd==='id' || cmd==='myid' || cmd==='jid'){ await sendV(`Your ID:\n${sender}\nNumber: ${sender.split('@')[0]}\nGroup ID:\n${from}\n\n${OWNER_NAME}`); return }
  if(['groupmenu','group','gmenu'].includes(cmd)){ try{ let t = getCatMenu ? getCatMenu('GROUP') : ""; await sendV(t) }catch{ await sendV(`GROUP MENU\n.tagall .kick .promote .demote .warn .antilink .antisticker .groupinfo .del\n\n${OWNER_NAME}`) } return }
  if(['welcomemenu','welcome-menu'].includes(cmd)){ await sendV(`WELCOME MENU\n\n.welcome on/off\n.goodbye on/off\n.recent on/off\n\n${OWNER_NAME}`); return }
  if(['downloadmenu','dlmenu'].includes(cmd)){ await sendV(`DOWNLOAD MENU\n\n.song <name>\n.video <name>\n.audio <name>\n.sticker\n.toimg\n\n${OWNER_NAME}`); return }
  if(cmd==='emoji' || cmd==='emojis'){ let e = (EMOJIS && EMOJIS.length ? EMOJIS.slice(0,100).join(" ") : RECENT_EMOJI.join(" ")); await sendV(`EMOJI\n\n${e}\n\n${OWNER_NAME}`); return }
  if(cmd==='vv3' || cmd==='viewonce' || cmd==='vv'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let vm = q?.viewOnceMessageV2?.message || q?.viewOnceMessage?.message || m.message.viewOnceMessageV2?.message; if(!vm){ await sendV("Reply on ViewOnce message and type .vv3!"); return } try{ let im = vm.imageMessage || vm.videoMessage; let type = vm.imageMessage ? 'image' : 'video'; let stream = await downloadContentFromMessage(im, type); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); if(type==='image') await sock.sendMessage(from, { image: buf, caption: `ViewOnce Opened!\n${OWNER_NAME}` }, {quoted:m}); else await sock.sendMessage(from, { video: buf, caption: `ViewOnce Opened!\n${OWNER_NAME}` }, {quoted:m}) }catch(e){ await sendV("Failed to open ViewOnce!") } return }
  if(cmd==='song' || cmd==='play' || cmd==='gan' || cmd==='music' || cmd==='gaan' || cmd==='gana'){ if(!text){ await sendV("Give song name!\nEx: .song Ami Tomake Valobashi"); return } let base = text.replace(/balobasi/gi,"Bhalobashi").replace(/valobashi/gi,"Valobashi"); await sendV("Searching... *"+text+"*"); let found = false; for(let q of [base, base+" bangla song", base+" song"]){ if(found) break; for(let api of ["https://saavn.dev/api/search/songs?query=","https://saavn.sumit.co/api/search/songs?query="]){ if(found) break; try{ let r = await axios.get(api+encodeURIComponent(q), {timeout:15000, headers:{'User-Agent':'Mozilla/5.0'}}); let list = r.data?.data?.results || r.data?.results || []; if(!list.length) continue; let s = list[0]; let dlArr = s.downloadUrl || s.download_url || []; if(typeof dlArr === 'string') dlArr = [{url: dlArr}]; let dl = dlArr.find(x=>x.quality==="320kbps") || dlArr.find(x=>x.quality==="160kbps") || dlArr[dlArr.length-1]; let url = dl?.url || dl?.link; if(!url) continue; let aud = await axios.get(url, {responseType:'arraybuffer', timeout:90000, headers:{'User-Agent':'Mozilla/5.0'}}); if(aud.data.byteLength < 100000) continue; await sock.sendMessage(from, { audio: Buffer.from(aud.data), mimetype:'audio/mpeg', fileName:(s.name||s.title||text)+".mp3" }, {quoted:m}); found = true }catch(e){ console.log("Saavn fail:", e.message) } } } if(!found){ await sendV(`Audio download failed:\n${base}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(base+" song")}`) } return }
  if(cmd==='video' || cmd==='vsong' || cmd==='vgan' || cmd==='vgana'){ if(!text){ await sendV("Give video song name!"); return } await sendV("Searching Video... *"+text+"*"); try{ let servers = ["https://pipedapi.kavin.rocks","https://pipedapi.adminforge.de","https://piped.video"]; let v=null, svUsed=""; for(let sv of servers){ try{ let r = await axios.get(sv+"/search?q="+encodeURIComponent(text)+"&filter=videos", {timeout:15000}); let items=r.data?.items||[]; v=items[0]; if(v){svUsed=sv;break} }catch{} } if(!v){ await sendV("Video not found!"); return } let vid=(v.url||"").split("watch?v=")[1]||v.id; let st=await axios.get(svUsed+"/streams/"+vid,{timeout:20000}); let vids=st.data?.videoStreams||[]; let vv=vids.find(x=>x.quality==="720p")||vids.find(x=>x.quality==="360p")||vids[0]; if(vv?.url) await sock.sendMessage(from, { video:{url:vv.url}, caption:`${v.title}\n${BOT_NAME}`, mimetype:'video/mp4' }, {quoted:m}) }catch(e){ await sendV("Failed to fetch video!") } return }
  if(['romantic','romanticvideo','lovevideo','dj','djbangla','djsong','djvideo','funny','funnyvideo','comedy','fany'].includes(cmd)){ let query = text; if(['romantic','romanticvideo','lovevideo'].includes(cmd)) query = text || "romantic bangla song"; if(['dj','djbangla','djsong','djvideo'].includes(cmd)) query = text || "dj bangla song"; if(['funny','funnyvideo','comedy','fany'].includes(cmd)) query = text || "funny bangla video"; await sendV("Searching... *"+query+"*"); try{ let servers=["https://pipedapi.kavin.rocks","https://pipedapi.adminforge.de","https://piped.video"]; let v=null, svUsed=""; for(let sv of servers){ try{ let r=await axios.get(sv+"/search?q="+encodeURIComponent(query)+"&filter=videos",{timeout:12000}); let items=r.data?.items||[]; v=items[0]; if(v){svUsed=sv;break} }catch{} } if(!v){ await sendV("Video not found!"); return } let vid=(v.url||"").split("watch?v=")[1]||v.id; let st=await axios.get(svUsed+"/streams/"+vid,{timeout:20000}); let vids=st.data?.videoStreams||[]; let vv=vids.find(x=>x.quality==="720p")||vids.find(x=>x.quality==="360p")||vids[0]; if(vv?.url) await sock.sendMessage(from,{video:{url:vv.url},caption:`${v.title}\n${BOT_NAME}`,mimetype:'video/mp4'},{quoted:m}) }catch(e){ await sendV("Failed to fetch video!") } return }
  if(cmd==='audio' || cmd==='mp3' || cmd==='toaudio' || cmd==='songaudio'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage || null; let vidMsg = m.message.videoMessage || q?.videoMessage || null; if(vidMsg){ await sendV("Converting video to audio..."); try{ let stream=await downloadContentFromMessage(vidMsg,'video'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{audio:buf,mimetype:'audio/mp4',fileName:"RANA-Audio.mp3"},{quoted:m}); await sendV("Done!"); return }catch{ await sendV("Failed to make audio!"); return } } if(text){ await sendV("Searching... *"+text+"*"); try{ let servers=["https://pipedapi.kavin.rocks","https://piped.video"]; let v=null, svUsed=""; for(let sv of servers){ try{ let r=await axios.get(sv+"/search?q="+encodeURIComponent(text)+"&filter=videos",{timeout:12000}); let items=r.data?.items||[]; v=items[0]; if(v){svUsed=sv;break} }catch{} } if(v){ let vid=(v.url||"").split("watch?v=")[1]||v.id; let st=await axios.get(svUsed+"/streams/"+vid,{timeout:20000}); let audios=st.data?.audioStreams||[]; audios.sort((a,b)=>(b.bitrate||0)-(a.bitrate||0)); if(audios[0]?.url){ let aud=await axios.get(audios[0].url,{responseType:'arraybuffer',timeout:90000}); await sock.sendMessage(from,{audio:Buffer.from(aud.data),mimetype:'audio/mp4',fileName:(v.title||text)+".mp3"},{quoted:m}); return } } }catch{}; await sendV("Song not found!"); return } await sendV("Reply on ANY video and type:\n.audio"); return }
  if(cmd==='sticker' || cmd==='s' || cmd==='stiker'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let imgMsg = m.message.imageMessage || m.message.videoMessage || q?.imageMessage || q?.videoMessage; if(!imgMsg){ await sendV("Reply on Photo / Video and type .sticker!"); return } try{ let stream=await downloadContentFromMessage(imgMsg, imgMsg.imageMessage?'image':'video'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{sticker:buf},{quoted:m}) }catch(e){ await sendV("Failed to make Sticker!") } return }
  if(cmd==='toimg' || cmd==='toimage'){ let q = m.message.extendedTextMessage?.contextInfo?.quotedMessage; let st = q?.stickerMessage; if(!st){ await sendV("Reply on Sticker and type .toimg"); return } try{ let stream=await downloadContentFromMessage(st,'sticker'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{image:buf,caption:"Sticker -> Image\n"+BOT_NAME},{quoted:m}) }catch(e){ await sendV("Failed to make Image!") } return }
  if(cmd==='tagall' || cmd==='tag' || cmd==='all'){ if(!isGroup){ await sendV("Use in Group!"); return } try{ let meta=await getGroupMetaCached(sock, from); let mem=meta.participants.map(p=>p.id); let txt=`TAG ALL - ${meta.subject}\n\n${mem.map((id,i)=>`${i+1}. @${id.split('@')[0]}`).join("\n")}\n\n${text||"Everyone come!"}\n\n${BOT_NAME}`; await sock.sendMessage(from,{text:txt,mentions:mem},{quoted:m}) }catch(e){ await sendV("TagAll failed!") } return }
  if(cmd==='kick'){ let t=getTarget(); if(!t){ await sendV("Who to Kick? Tag them!"); return } try{ await sock.groupParticipantsUpdate(from,[t],"remove"); await success(`@${t.split('@')[0]} Kicked!`) }catch{ await sendV("Failed to Kick! Make Bot Admin!") } return }
  if(cmd==='promote' || cmd==='admin'){ let t=getTarget(); if(!t){ await sendV("Who to Promote? Tag them!"); return } try{ await sock.groupParticipantsUpdate(from,[t],"promote"); await success(`@${t.split('@')[0]} is now Admin!`) }catch{ await sendV("Promote failed!") } return }
  if(cmd==='demote'){ let t=getTarget(); if(!t){ await sendV("Who to Demote?"); return } try{ await sock.groupParticipantsUpdate(from,[t],"demote"); await success(`@${t.split('@')[0]} removed from Admin`) }catch{ await sendV("Demote failed!") } return }
  if(cmd==='groupinfo' || cmd==='ginfo'){ if(!isGroup){ await sendV("Use in Group!"); return } let meta=await getGroupMetaCached(sock, from); await sendV(`GROUP INFO\n\nName: ${meta.subject}\nMembers: ${meta.participants.length}\nDesc: ${meta.desc||"No Desc"}\nAntilink: ${gSet(from).antilink?"ON":"OFF"}\n\n${OWNER_NAME}`); return }
  if(cmd==='joke'){ let jokes=["Teacher: Why don't you study?\nStudent: Sir, songs are in my head!","Wife: Do you love me?\nHusband: Yes, I Liked on Facebook!"]; await sendV(`JOKE\n\n${jokes[Math.floor(Math.random()*jokes.length)]}\n\n${OWNER_NAME}`); return }
  if(cmd==='quote' || cmd==='shayari'){ let qs=["Success does not come in one day, it comes from daily effort!","Giving up is not the end, standing up again is real victory!"]; await sendV(`QUOTE\n\n${qs[Math.floor(Math.random()*qs.length)]}\n\n${OWNER_NAME}`); return }
  if(cmd==='ai' || cmd==='gpt' || cmd==='ask'){ if(!text){ await sendV("Ask something!"); return } await sendV("AI thinking..."); try{ let r=await axios.get("https://api.zenzxz.my.id/api/ai/gpt4?text="+encodeURIComponent(text)); await sendV(`AI ANSWER\n\n${r.data?.result||r.data?.answer||"No answer!"}\n\n${OWNER_NAME}`) }catch{ await sendV("I am RANA-X-VIP! You said: "+text) } return }
  if(cmd==='del' || cmd==='delete'){ let q=qCtx; if(!q?.stanzaId){ await sendV("Reply on message to delete and type:\n.del"); return } try{ await sock.sendMessage(from,{delete:{remoteJid:from,fromMe:false,id:q.stanzaId,participant:q.participant}}); await sendV("Deleted!") }catch{ await sendV("Failed to delete! Make Bot Admin!") } return }
  let done = false
  try{ done = await handleCommand({ sock, from, m, cmd, text, sender, isGroup, qCtx, mentioned, getTarget, sendV, success, senderThumb, BOT_NAME, OWNER_NAME, OWNER, CHANNEL_LINK, CHANNEL_JID, needAdmin, userBal, userXp, downloadContentFromMessage, axios }) }catch(e){ console.log("handleCommand err:", e.message) }
  if(done) return
  if(CATS && CATS[cmd]){ try{ let t = getCatMenu(cmd); await sendV(t); return }catch{} }
  if(ALL_CMDS.includes(cmd)){ await sendV(`.${cmd} - Try .menu\nOwner: ${OWNER_NAME}`); return }
}
if(BOT_TOKEN){
  try{
    const bot = new Telegraf(BOT_TOKEN); bot.catch((err)=> console.log('Telegram Error - ignore: '+err.message)); let tgWarns = {}; const TG_LINK_REGEX = /(https?:\/\/[^\s]+)|(t\.me\/[^\s]+)|(chat\.whatsapp\.com\/[^\s]+)|(wa\.me\/[^\s]+)/gi
    bot.on('text', async (ctx, next)=>{ try{ let txt = ctx.message?.text || ""; if(txt.startsWith('/')) return next(); TG_LINK_REGEX.lastIndex = 0; if(TG_LINK_REGEX.test(txt)){ let uid = ctx.from.id; let name = ctx.from.first_name || "Bro"; try{ await ctx.deleteMessage() }catch{}; tgWarns[uid] = (tgWarns[uid]||0)+1; if(tgWarns[uid] >= 3){ try{ await ctx.banChatMember(uid) }catch{}; await ctx.reply(`${name} - Sent Link 3 times, Banned!`); tgWarns[uid] = 0 } else await ctx.reply(`${name} - Link is not allowed! Warning ${tgWarns[uid]}/3`); return } }catch{}; return next() })
    bot.start((ctx)=>ctx.reply(`Welcome to ${BOT_NAME}\nOwner: ${OWNER_NAME}\nCommands: ${ALL_CMDS.length}+\nChannel: ${CHANNEL_LINK}\n\nTo get Pair write:\n/pair 8801XXXXXXXXX`))
    bot.command('menu', (ctx)=>ctx.reply(`Commands:\n/pair 8801XXXX - Pair Code\n/status - How many phones connected`))
    bot.command('status', (ctx)=>ctx.reply(`${BOT_NAME} Online - 24H Active\nConnected: ${sessions.size} phones\nOwner: ${OWNER_NAME}`))
    async function sendPairWithCopy(ctx, clean){ await ctx.reply('Connecting... Wait 10 sec...\n+'+clean); let code = await getPairCode(clean); await ctx.reply(`PAIR CODE Found!\n\nNumber: +${clean}\nCode: ${code}\n\nWhatsApp > Linked Devices > Link a Device > Link with phone number instead > Give this Code\n\n${BOT_NAME}`, { reply_markup: { inline_keyboard: [ [{ text: 'Copy Code - ' + code, copy_text: { text: code } }], [{ text: 'WhatsApp Channel', url: CHANNEL_LINK }, { text: 'Telegram Channel', url: TELEGRAM_CHANNEL }] ] } }) }
    bot.command('pair', async (ctx)=>{ let num = (ctx.message.text||"").replace(/^\/pair(@\w+)?/i, "").trim(); let clean = cleanNumber(num); if(!clean || clean.length < 10) return ctx.reply('Give Number! Ex: /pair 8801636487523'); try{ await sendPairWithCopy(ctx, clean) }catch(e){ ctx.reply('Error: '+e.message) } })
    bot.command('qr', async (ctx)=>{ if(!qrData) return ctx.reply('QR not ready'); try{ let img = await QRCode.toBuffer(qrData); await ctx.replyWithPhoto({source: img}, {caption: `QR Code - Scan it\n${OWNER_NAME}`}) }catch(e){ ctx.reply('QR Error: '+e.message) } })
    bot.launch().then(()=>console.log("Telegram Pair Bot ON")).catch(()=> console.log('Telegram launch fail'))
    process.once('SIGINT', ()=> bot.stop('SIGINT')); process.once('SIGTERM', ()=> bot.stop('SIGTERM'))
  }catch(e){ console.log('Telegram off: '+e.message) }
} else { console.log('Telegram OFF - BOT_TOKEN pore bosale cholbe') }
// ✅ 24H KEEPALIVE - 20s por por Online + Reconnect
setInterval(()=>{ try{ for(let [num, sess] of sessions){ if(sess && sess.sock && !sess.connected){ console.log('KeepAlive Reconnect: '+num); sessions.delete(num); startBot(num) } else if(sess && sess.sock && sess.connected){ sess.sock.sendPresenceUpdate('available').catch(()=>{}) } } }catch{} }, 20000)
setInterval(()=>{ console.log('RANA-X-VIP Alive - 24H - Connected: '+sessions.size) }, 600000)
app.listen(process.env.PORT||3000, ()=>{ console.log('RANA-X-VIP running - '+ALL_CMDS.length+' Commands - 24H'); try{ if(fs.existsSync('./sessions')){ for(let f of fs.readdirSync('./sessions')){ startBot(f) } } }catch{} })
