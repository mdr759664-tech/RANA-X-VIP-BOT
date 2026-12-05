// ===== RANA-X-VIP - commands.js - V27 SAJANO MENU - ENGLISH + WELCOME BANGLA =====
const axios = require('axios')
const OWNER_NAME = "RANA"
const BOT_NAME = "RANA-X-VIP-BOT"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B"
if(!globalThis.GROUP_SETTINGS) globalThis.GROUP_SETTINGS = {}
function gSet(gid){ if(!globalThis.GROUP_SETTINGS[gid]) globalThis.GROUP_SETTINGS[gid] = { antilink:true, antibad:true, antispam:true, antisticker:false, antimedia:false, antistatus:false, antimention:false, antibot:false, banned:{} }; return globalThis.GROUP_SETTINGS[gid] }
function getGroupSettings(gid){ return gSet(gid) }
if(globalThis.__recentOn === undefined) globalThis.__recentOn = true
if(globalThis.__callReject === undefined) globalThis.__callReject = true
function setRecent(v){ globalThis.__recentOn = v; if(globalThis.__setRecent) globalThis.__setRecent(v) }
function setCallReject(v){ globalThis.__callReject = v; if(globalThis.__setCallReject) globalThis.__setCallReject(v) }
function getRecent(){ return globalThis.__recentOn !== false }
function getCallReject(){ return globalThis.__callReject !== false }
let recentCmds=[], recentMsgs=[]
function pushRecent(cmd, sender){ if(!cmd) return; recentCmds.push(cmd); if(recentCmds.length>20) recentCmds.shift(); if(sender){ recentMsgs.push({txt:"."+cmd, user:sender.split('@')[0], emoji:"🔥"}); if(recentMsgs.length>20) recentMsgs.shift() } }
function getRecentText(){ let c=[...recentCmds].reverse().slice(0,5).map(x=>`🔥 .${x}`).join("\n"); let m=[...recentMsgs].reverse().slice(0,5).map(x=>`${x.emoji} @${x.user}: ${x.txt}`).join("\n"); return (c?"\n\n🔥 RECENT:\n"+c:"")+(m?"\n\n💬 RECENT:\n"+m:"") }
const EMOJIS = ["❤️","🔥","👑","😎","✨","💖","🥰","😍","💥","⚡","🌸","🌺","🎉","💯","✅","😂","🤣","😁","🥳","😏"]
const TAG_EMOJIS = ["❤️","✨","🪻","💎","🎡","🦋","🍧","🐍","👑","🪼","🍇","🌸","🔥","💜","⭐","🍒","🕊️","🎉","⚡","💖","🌹","🍓","🐦","😍","💫","🌟","🥰","😎"]

// ===== WELCOME / GOODBYE - BANGLA ONLY =====
function getWelcomeText(userName, memberCount, groupName, date, time, ownerName){ return `🌸 @~${userName}..! 🕊️🎀\n😊 💙🌸\n╭❁🦚 সুন্দর যাত্রায় স্বাগতম 🦚╮\n❁╯\n│ 🦚 তোমার আগমন আমাদের জন্য ছোট্ট এক উৎসব!\n│ ❝ প্রতিটি নতুন সদস্য একটি নতুন আনন্দ ❞\n│ তোমার আগমনে আমাদের এই জায়গাটা আরও মিষ্টি হয়ে উঠেছে 🌷\n│ বন্ধুত্ব, মজা এবং শান্তির সুন্দর vibe উপভোগ করো 🫶\n│ আমাদের সাথে থেকো এবং আড্ডার সুন্দর মুহূর্তগুলো উপভোগ করো ✨\n│ 👥 সদস্য: ${memberCount} 👊🎀\n╰─❁🦚╯\n\n📅 ${date} | 🕒 ${time}\n🏰 গ্রুপ: *${groupName}*\n👑 Owner: ${ownerName || "RANA"}` }
function getGoodbyeText(userName, memberCount, groupName, date, time, ownerName){ return `💔 @~${userName}..! চলে গেলো... 🥺💔\n╭❁ বিদায় 🥺╮\n❁╯\n│ তুমি আজ আমাদের ছেড়ে চলে গেলে... 🥺\n│ তোমাকে অনেক মিস করবো! 💔\n│ আবার ফিরে এসো, আমরা অপেক্ষায় থাকবো! 🫶\n│ 👥 এখন সদস্য: ${memberCount} 👥\n╰─❁╯\n\n📅 ${date} | 🕒 ${time}\n🏰 গ্রুপ: *${groupName}*\n👑 Owner: ${ownerName || "RANA"}\n\n🥺 ভালো থেকো! *POWERED BY RANA-X-VIP-BOT* 👑💜` }
function getGroupOpenText(){ return `🔓 GROUP OPENED SUCCESSFULLY\n🔓\n\n╔══════════════════╗\n  🏵️ Group Open 🏵️\n╚══════════════════╝\n\n♡ ➤ পাখির ডাকে সকাল হলো 🕊️\n\n♡ ➤ Good Morning Sobai Bolo ☀️\n\n♡ ➤ বউ থাকলে চুমু দাও 😘\n\n♡ ➤ Na Thakle Aro Ghumao 🛌\n\n♡ ➤ জামাই থাকলে হাত ধরো 🤝\n\n♡ ➤ Na Thakle Mobail Ghato 📱\n\n♡ ➤ চা কফি গরম গরম ☕\n\n♡ ➤ Single Ra Pai Sorom 😂\n\n♡ ➤ গ্রুপে সবাই মজা করো 🎉\n\n♡ ➤ Rate Abar Adda Joro 🌃\n\n╰➤ Group : OFF ❌\n╰➤ Group : ON ✅\n\n🥰 Good Morning Everyone 🥰` }
function getGroupCloseText(){ return `🔒 GROUP CLOSED SUCCESSFULLY\n🔒\n\n╔══════════════════╗\n  🏵️ Group Closed 🏵️\n╚══════════════════╝\n\n♡ ➤ এখন সবাই চুপ 🤫\n\n♡ ➤ Only Admin Can Send Message 👑\n\n♡ ➤ সবাই ঘুমাও 😴\n\n♡ ➤ Rate Abar Adda Hobe 🌃\n\n╰➤ Group : ON ✅\n╰➤ Group : OFF ❌\n\n🌙 Good Night Everyone 🌙` }

// ===== SAJANO MENU DATA - EKHANEI SOB COMMAND - KACHA CATS NAI =====
const MENU = [
  { title: "AI", items: [
    {c:"ai", a:"gemini, ask", d:"Ask anything to AI"},
    {c:"groq", a:"groqai, chat", d:"Ask anything to AI (Groq variant)"},
    {c:"tomai", a:"tomai", d:"Ask anything to Tom AI"},
  ]},
  { title: "ANIME", items: [
    {c:"astatus", a:"animestatus", d:"Anime status video"},
    {c:"couplepp", a:"couple", d:"Matching anime couple DPs"},
    {c:"itachi", a:"itachi", d:"Random itachi image"},
    {c:"itori", a:"itadori", d:"Random itori image"},
    {c:"loli", a:"loli", d:"Download Loli Anime Images"},
    {c:"naruto", a:"naruto", d:"Random naruto image"},
    {c:"nezuko", a:"nezuko", d:"Random nezuko image"},
    {c:"waifu", a:"animegirl", d:"Random waifu image"},
  ]},
  { title: "MAIN", items: [
    {c:"menu", a:"help, list", d:"Show main menu"},
    {c:"ping", a:"pong, speed", d:"Check bot speed"},
    {c:"owner", a:"creator, rana", d:"Owner info"},
    {c:"alive", a:"alive", d:"Check bot alive"},
    {c:"runtime", a:"uptime", d:"Bot runtime"},
    {c:"bal", a:"balance, money", d:"Check your balance"},
  ]},
  { title: "GROUP", items: [
    {c:"tagall", a:"tag, all", d:"Tag all members"},
    {c:"hidetag", a:"hidetag", d:"Hide tag all members"},
    {c:"kick", a:"kick", d:"Kick a member"},
    {c:"kickall", a:"kickall", d:"Kick all members"},
    {c:"promote", a:"admin", d:"Make admin"},
    {c:"demote", a:"demote", d:"Remove admin"},
    {c:"mute", a:"close", d:"Close group"},
    {c:"unmute", a:"open", d:"Open group"},
    {c:"warn", a:"warn", d:"Warn a member"},
    {c:"warns", a:"warns", d:"Check warns"},
    {c:"ban", a:"ban", d:"Ban a member"},
    {c:"unban", a:"unban", d:"Unban a member"},
    {c:"groupinfo", a:"ginfo", d:"Group info"},
    {c:"welcome", a:"welcome", d:"Welcome on/off"},
    {c:"goodbye", a:"goodbye", d:"Goodbye on/off"},
  ]},
  { title: "ANTI", items: [
    {c:"antilink", a:"antilink", d:"Link delete + Warn 1-3 > Kick"},
    {c:"antisticker", a:"antistick", d:"Sticker delete + Warn"},
    {c:"antimedia", a:"antimedia", d:"Media delete + Warn"},
    {c:"antistatus", a:"antistatus", d:"Status delete + Warn"},
    {c:"antimention", a:"antimention", d:"5+ Mention delete + Warn"},
    {c:"antibad", a:"antibadword", d:"Bad word delete + Warn"},
    {c:"antispam", a:"antispam", d:"Spam delete + Warn"},
    {c:"antibot", a:"antibot", d:"Bot delete + Warn"},
  ]},
  { title: "DOWNLOAD", items: [
    {c:"song", a:"play, mp3", d:"Download song"},
    {c:"video", a:"ytmp4, mp4", d:"Download video"},
    {c:"audio", a:"audio", d:"Download audio"},
    {c:"romantic", a:"romanticvideo", d:"Romantic video"},
    {c:"dj", a:"djbangla", d:"DJ video"},
    {c:"funny", a:"funnyvideo", d:"Funny video"},
    {c:"sticker", a:"s", d:"Make sticker"},
    {c:"toimg", a:"toimage", d:"Sticker to image"},
    {c:"tovideo", a:"tovideo", d:"Sticker to video"},
    {c:"vv3", a:"vv, viewonce", d:"Open viewonce"},
  ]},
  { title: "FUN", items: [
    {c:"hack", a:"hack", d:"Fake hack fun"},
    {c:"love", a:"love", d:"Love meter"},
    {c:"ship", a:"compatibility", d:"Ship two persons"},
    {c:"truth", a:"truth", d:"Truth question"},
    {c:"dare", a:"dare", d:"Dare challenge"},
    {c:"8ball", a:"8ball", d:"Magic 8ball"},
    {c:"dice", a:"dice", d:"Roll dice"},
    {c:"coin", a:"flip", d:"Coin flip"},
    {c:"wanted", a:"wanted", d:"Wanted poster"},
    {c:"joke", a:"joke", d:"Random joke"},
    {c:"quote", a:"quote", d:"Random quote"},
    {c:"shayari", a:"shayari", d:"Love shayari"},
  ]},
  { title: "TOOLS", items: [
    {c:"calc", a:"calculator", d:"Calculator"},
    {c:"qr", a:"qrcode", d:"Make QR"},
    {c:"weather", a:"weather", d:"Weather info"},
    {c:"attp", a:"attp, ttp", d:"Text to sticker"},
    {c:"emoji", a:"emojis", d:"Emoji menu"},
    {c:"ai", a:"ai", d:"AI chat"},
    {c:"translate", a:"translate", d:"Translate text"},
    {c:"age", a:"age", d:"Calculate age"},
    {c:"bmi", a:"bmi", d:"Calculate BMI"},
  ]},
  { title: "ISLAMIC", items: [
    {c:"quran", a:"surah, ayat", d:"Quran ayat"},
    {c:"hadith", a:"hadith", d:"Hadith"},
    {c:"dua", a:"dua", d:"Dua"},
    {c:"namaz", a:"namaz", d:"Namaz time"},
    {c:"azan", a:"azan", d:"Azan"},
    {c:"gojol", a:"nasheed", d:"Gojol / Nasheed"},
  ]},
  { title: "ECONOMY", items: [
    {c:"daily", a:"claim, bonus", d:"Daily bonus"},
    {c:"work", a:"work", d:"Work and earn"},
    {c:"rob", a:"rob", d:"Rob money"},
    {c:"gamble", a:"bet", d:"Gamble"},
    {c:"leaderboard", a:"top, rank", d:"Top users"},
  ]},
  { title: "CHANNEL", items: [
    {c:"channel", a:"follow, joinchannel", d:"Follow channel"},
    {c:"getjid", a:"channeljid", d:"Get JID"},
  ]},
]

// CATS - MENU theke auto banano, hate likha lage na
const CATS = {}
MENU.forEach(m=>{ CATS[m.title] = m.items.map(i=>i.c); m.items.forEach(i=>{ if(i.a) i.a.split(",").forEach(a=>{ let t=a.trim(); if(t && t!==i.c) CATS[m.title].push(t) }) }) })
let ALL_CMDS = []
for(let k in CATS) ALL_CMDS = ALL_CMDS.concat(CATS[k])
ALL_CMDS = [...new Set(ALL_CMDS), "menu","allmenu","commands","list","ping","pong","speed","owner","creator","rana","bal","balance","money","wallet","tagall","kick","promote","mute","unmute","open","close","antilink","song","play","vv3","sticker","s","toimg","tovideo","joke","quote","ai","calc","weather","quran","hadith","channel","follow"]
ALL_CMDS = [...new Set(ALL_CMDS)]

// ===== SAJANO MENU - TOMAR CHOBIR MOTO =====
function oneBox(m){
  let t = `┌── □ ${m.title} □\n`
  m.items.forEach(it=>{
    t += `◇ .${it.c}\n`
    if(it.a && it.a!==it.c) t += `  ↳ ${it.a}\n`
    t += `  ${it.d}\n`
  })
  t += `└─────────┘`
  return t
}
function getMenuText(ownerName, ownerNum, channelLink){
  let up = Math.floor(process.uptime()); let hh=String(Math.floor(up/3600)).padStart(2,'0'), mm=String(Math.floor((up%3600)/60)).padStart(2,'0'), ss=String(up%60).padStart(2,'0')
  let time = new Date().toLocaleTimeString('en-BD', { timeZone: 'Asia/Dhaka', hour12: false })
  let head = `╭─ RANA-X-VIP-BOT ──\n│ 🌸 RUN   : ${hh}h ${mm}m ${ss}s\n│ ❤️ MODE  : PRIVATE 🫣\n│ 👀 PREFIX : .\n│ 💜 RAM   : 528 MB / 512 MB\n│ 🌧️ TIME  : ${time}\n│ 🫂 USER  : ${ownerName || "RANA"}\n│ 🕊️ CHANNEL : ${channelLink || CHANNEL_LINK}\n╰──────────────\n\n`
  let body = MENU.map(m=>oneBox(m)).join("\n\n")
  return head + body + `\n\nMade with love by RANA-X-VIP-BOT 🫣😘`
}
function getCatMenu(cat){
  if(!cat) return getMenuText("RANA","8801636487523",CHANNEL_LINK)
  let m = MENU.find(x=> x.title.toLowerCase() === (cat||"").toLowerCase() || x.title.toLowerCase().includes((cat||"").toLowerCase()))
  if(!m) return getMenuText("RANA","8801636487523",CHANNEL_LINK)
  return oneBox(m) + `\n\n👑 RANA`
}
function getConnectNotice(ownerName, ownerNum){ return `┌─── ${BOT_NAME} ───\n│ ✅ BOT CONNECTED! 🔥\n│ 👑 Owner: ${ownerName || "RANA"}\n│ 📞 ${ownerNum || "8801636487523"}\n│ 💛 Menu: .menu\n└──────────────\n\n💖 POWERED BY RANA-X-VIP-BOT 💖` }
function getTagAllText(members, groupName, extraText){ let lines = members.map((id,i)=>{ let em=TAG_EMOJIS[i%TAG_EMOJIS.length]; let num=typeof id==='string'?id.split('@')[0]:id; return `│ ${em} @${num}` }); return `┌─── RANA-X-VIP - TAGALL ───\n│ 👑 GROUP: ${groupName}\n│ 👥 MEMBER: ${members.length}\n├──────────────\n${lines.join("\n")}\n├──────────────\n│ 💬 ${extraText||"Everyone come!"}\n└──────────────\n\n👑 RANA-X-VIP` }
const JOKES = ["Why did the WiFi break up? Because it lost connection! 😂","My mom said I passed in getting scolded! 😭","When you fall in love you become a poet, when you get dumped you become a philosopher 🤣","I sit to study, my phone says look at me! 🥺","Friend asks for money, I say return the old one first! 😎"]
const SHAYARI = ["When you come, my heart smiles, when you are gone, my heart cries 💔","Your face in moonlight, seeing it makes my heart happy 🌙","Love means only you, without you I am nothing ❤️"]
const FACTS = ["National fish of Bangladesh is Hilsha 🐟","Human brain is 75% water 🧠","Honey never expires 🍯","Largest ocean is Pacific Ocean 🌊"]
const QUOTES = ["Dream is not what you see in sleep, dream is what does not let you sleep 🔥","No success without struggle 💪","Believe in yourself, you can do it 👑"]
const ROASTS = ["Seeing your face, even WiFi disconnects 😂","You are so slow, even a tortoise will overtake you 🐢"]
const COMPLIMENTS = ["You are very cute 🥰","Your smile is very beautiful 😍","You are a very good hearted person ❤️"]
const TRUTHS = ["Who is your crush? 😏","When did you lie last time? 🤔","Do you secretly love someone? ❤️"]
const DARES = ["Write 'I am beautiful' in group 😂","Write I Love You to your crush 😏","Change DP for 1 minute 🤣"]
const LOVE_LINES = ["You are my everything ❤️","I cannot live without you 🥺","You are the reason of my smile 😍"]
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }
function rand(n){ return Math.floor(Math.random()*n) }
function getCatOf(cmd){ for(let k in CATS){ if(CATS[k].includes(cmd)) return k } return null }

async function handleUltra(sock, msg, ctx){
  const { from, sender, cmd, text, getTarget, sendV, success, needAdmin } = ctx
  let s = gSet(from); pushRecent(cmd, sender)
  if(cmd==='antimedia'){ if(!await needAdmin()) return true; if(text==='on'){ s.antimedia=true; await success("Antimedia ON"); return true } if(text==='off'){ s.antimedia=false; await success("Antimedia OFF"); return true } await sendV(s.antimedia?"✅ Antimedia: ON":"❌ Antimedia: OFF"); return true }
  if(cmd==='antistatus'){ if(!await needAdmin()) return true; if(text==='on'){ s.antistatus=true; await success("Antistatus ON"); return true } if(text==='off'){ s.antistatus=false; await success("Antistatus OFF"); return true } await sendV(s.antistatus?"✅ Antistatus: ON":"❌ Antistatus: OFF"); return true }
  if(cmd==='antimention'){ if(!await needAdmin()) return true; if(text==='on'){ s.antimention=true; await success("Antimention ON"); return true } if(text==='off'){ s.antimention=false; await success("Antimention OFF"); return true } await sendV(s.antimention?"✅ Antimention: ON":"❌ Antimention: OFF"); return true }
  if(cmd==='kickall'){ if(!await needAdmin()) return true; if(text!=='yes'){ await sendV("⚠️ Kick all? Type: .kickall yes"); return true } try{ let meta=await sock.groupMetadata(from); let me=sock.user.id.split(':')[0]+"@s.whatsapp.net"; for(let p of meta.participants){ if(p.id===me) continue; if(p.id===sender) continue; if(p.admin) continue; try{ await sock.groupParticipantsUpdate(from,[p.id],"remove") }catch{} } await sendV("✅ KickAll Done!") }catch{ await sendV("❌ KickAll Fail! Make Bot Admin!") } return true }
  if(cmd==='hidetag'){ if(!await needAdmin()) return true; try{ let meta=await sock.groupMetadata(from); let mem=meta.participants.map(p=>p.id); await sock.sendMessage(from,{text:text||"👑 RANA-X-VIP-BOT",mentions:mem}) }catch{ await sendV("❌ Hidetag Fail!") } return true }
  if(cmd==='fun'||cmd==='fany'){ await sendV(oneBox(MENU.find(m=>m.title==="FUN"))); return true }
  if(cmd==='ban'){ if(!await needAdmin()) return true; let t=getTarget(); if(!t){ await sendV("❌ Who to Ban? Tag them!"); return true } s.banned[t]=true; try{ await sock.groupParticipantsUpdate(from,[t],"remove") }catch{}; await sendV(`🚫 @${t.split('@')[0]} Banned!`); return true }
  if(cmd==='unban'){ if(!await needAdmin()) return true; let t=getTarget(); if(!t){ await sendV("❌ Who to Unban? Tag them!"); return true } delete s.banned[t]; await sendV(`✅ @${t.split('@')[0]} Unbanned!`); return true }
  if(cmd==='mute'||cmd==='close'){ if(!await needAdmin()) return true; try{ await sock.groupSettingUpdate(from,"announcement"); await sock.sendMessage(from,{text: getGroupCloseText()}) }catch{ await sendV("❌ Mute Fail!") } return true }
  if(cmd==='unmute'||cmd==='open'){ if(!await needAdmin()) return true; try{ await sock.groupSettingUpdate(from,"not_announcement"); await sock.sendMessage(from,{text: getGroupOpenText()}) }catch{ await sendV("❌ Unmute Fail!") } return true }
  if(cmd==='hack'){ let t=getTarget()||sender; await sendV(`💻 HACKING | Target: @${t.split('@')[0]} | ✅ HACKED!`); return true }
  if(cmd==='love'){ let t=getTarget(); if(!t){ await sendV("❌ Who do you love? Tag them!"); return true } let p=Math.floor(Math.random()*100)+1; await sendV(`❤️ Love: ${p}% | @${sender.split('@')[0]} + @${t.split('@')[0]}`); return true }
  if(cmd==='ship'){ let t=getTarget(); if(!t){ await sendV("❌ Tag someone! Ex: .ship @Rana"); return true } let p=Math.floor(Math.random()*100)+1; await sendV(`🚢 Ship: ${p}% | @${sender.split('@')[0]} ❤️ @${t.split('@')[0]}`); return true }
  if(cmd==='truth'){ let arr=["Who is your crush? Tell the name! 😏","When did you lie last time?","What is your Ex name? 👀","Who do you secretly like?"]; await sendV(`😏 TRUTH: ${arr[Math.floor(Math.random()*arr.length)]}`); return true }
  if(cmd==='dare'){ let arr=["Write 'I am stupid' in group! 😂","Change your DP for 1 hour!","Say I Love You to someone! ❤️","Send a song in voice! 🎤"]; await sendV(`😈 DARE: ${arr[Math.floor(Math.random()*arr.length)]}`); return true }
  if(cmd==='8ball'){ let arr=["✅ Yes! 100%","❌ No, forget it!","🤔 Maybe...","🔥 Of course!","😏 Try it!"]; await sendV(`🎱 8BALL: ${arr[Math.floor(Math.random()*arr.length)]}`); return true }
  if(cmd==='dice'){ await sendV(`🎲 You got: ${Math.floor(Math.random()*6)+1}`); return true }
  if(cmd==='coin'){ await sendV(`🪙 ${Math.random()>0.5?"Head 👑":"Tail 🪙"}`); return true }
  if(cmd==='wanted'){ let t=getTarget()||sender; let pp=null; try{ let url=await sock.profilePictureUrl(t,'image'); pp={url} }catch{}; if(pp) await sock.sendMessage(from,{image:pp,caption:`🚨 WANTED: @${t.split('@')[0]} - Reward 1 Crore!`},{mentions:[t]}); else await sendV(`🚨 WANTED: @${t.split('@')[0]} - Reward 1 Crore!`); return true }
  if(cmd==='profile'){ let t=getTarget()||sender; await sendV(`👤 PROFILE | @${t.split('@')[0]} | Rank: Legend`); return true }
  if(cmd==='rank'){ await sendV(`🏆 RANK | @${sender.split('@')[0]} | Level: ${Math.floor(Math.random()*50)+1}`); return true }
  if(cmd==='afk'){ await sendV(`😴 @${sender.split('@')[0]} is AFK! Reason: ${text||"Busy"}`); return true }
  if(cmd==='say'){ if(!text){ await sendV("❌ Type: .say Hello"); return true } await sendV(text); return true }
  if(cmd==='attp'){ if(!text){ await sendV("❌ Type: .attp Hello"); return true } await sock.sendMessage(from,{sticker:{url:`https://api.zenzxz.my.id/api/maker/attp?text=${encodeURIComponent(text)}`}},{quoted:msg}); return true }
  if(cmd==='calc'){ if(!text){ await sendV("❌ Type: .calc 5+5"); return true } try{ let r=eval(text.replace(/[^0-9+\-*/(). ]/g,'')); await sendV(`🧮 ${text} = ${r}`) }catch{ await sendV("❌ Wrong calculation!") } return true }
  if(cmd==='weather'){ await sendV(`🌧️ ${text||"Dhaka"}: ☁️ Cloudy, 28°C | Humidity: 70%`); return true }
  if(cmd==='tovideo'){ let q=msg.message.extendedTextMessage?.contextInfo?.quotedMessage; let st=q?.stickerMessage; if(!st){ await sendV("❌ Reply on Sticker and type .tovideo!"); return true } try{ let stream=await ctx.downloadContentFromMessage(st,'sticker'); let buf=Buffer.concat([]); for await(let c of stream) buf=Buffer.concat([buf,c]); await sock.sendMessage(from,{video:buf,mimetype:'video/mp4',caption:"Sticker -> Video\n"+BOT_NAME},{quoted:msg}) }catch{ await sendV("❌ Fail!") } return true }
  return false
}
async function handlePart3(sock, msg, ctx){
  const { command, reply } = ctx; const cmd=(command||"").toLowerCase(); const q=ctx.args.join(" ")
  if(["play","song","play2","song2","ytmp3","mp3","audio","video","ytmp4","mp4","ytvideo","sticker","s","toimg","toimage","vv","vv2","vv3","viewonce","tiktok","tiktokdl","igdl","fbdl","fbvideo","reels","insta"].includes(cmd)) return false
  if(cmd==="weather"){ await reply(`🌦️ DHAKA: 28°C, May rain`); return true }
  if(cmd==="news"){ await reply(`📰 NEWS: Bangladesh moving forward 🇧🇩🔥`); return true }
  if(cmd==="lyrics"||cmd==="lyrics2"){ if(!q){ await reply("🎵 Type: .lyrics song name"); return true } await reply(`🎵 LYRICS - ${q}: You are my everything ❤️`); return true }
  if(["daily","claim","bonus"].includes(cmd)){ await reply(`💰 DAILY: You got ${Math.floor(Math.random()*1000)+500} Taka`); return true }
  if(["balance","bank","wallet","money"].includes(cmd)){ await reply(`💰 Balance: ${Math.floor(Math.random()*10000)+1000} Taka`); return true }
  if(["ai","gpt","ask","chat","gemini"].includes(cmd)){ if(!q){ await reply("🤖 Type: .ai how are you"); return true } await reply(`🤖 AI: I am fine! How are you? 🥰`); return true }
  return false
}
async function handleCommandOrig(sock, msg, ctx){
  const { from, sender, isGroup, args, command, reply, ownerNumber, ownerName, channelLink, isOwner, isAdmin, groupName, participants } = ctx
  const q = args.join(" "); const cmd = (command||"").toLowerCase()
  if(["recent","react","autoreact"].includes(cmd)){ if(!isOwner && !isAdmin){ await reply("❌ Only Admin / Owner!"); return true } if(q==="on"){ setRecent(true); await reply("✅ Recent: ON"); return true } if(q==="off"){ setRecent(false); await reply("❌ Recent: OFF"); return true } await reply(getRecent()?"✅ Recent: ON":"❌ Recent: OFF"); return true }
  if(["callreject","anticall","call"].includes(cmd)){ if(!isOwner){ await reply("❌ Only Owner!"); return true } if(q==="on"){ setCallReject(true); await reply("✅ Call Reject: ON"); return true } if(q==="off"){ setCallReject(false); await reply("❌ Call Reject: OFF"); return true } await reply(getCallReject()?"✅ Call Reject: ON":"❌ Call Reject: OFF"); return true }
  if(["menu","help","menu2","commands","list"].includes(cmd)){ await reply(getMenuText(ownerName, ownerNumber, channelLink)); return true }
  if(cmd==="allmenu"){ await reply(getMenuText(ownerName, ownerNumber, channelLink)); return true }
  if(["ping","pong","speed"].includes(cmd)){ let fp=1000+Math.floor(Math.random()*500); await reply(`🍁 Pong! ✅\n⚡ ${fp} ms ▬▬▬▬▬▬\n⏱️ 0d 0h 11m • 🗄️ 528 MB`); return true }
  if(cmd==="alive"){ await reply(`✅ I am alive! 🔥 Owner: ${ownerName}`); return true }
  if(["owner","creator","ownerinfo"].includes(cmd)){ await reply(`👑 OWNER: ${ownerName||"RANA"} | 01636487523 | ${channelLink}`); return true }
  if(["bot","botinfo","info","about"].includes(cmd)){ await reply(`🤖 RANA-X-VIP BOT | ${ALL_CMDS.length}+ Commands | Owner: ${ownerName}`); return true }
  if(["channel","follow","joinchannel","viewchannel","channellink","channelmenu"].includes(cmd)){ await reply(`📢 CHANNEL: ${channelLink} - Click and Follow ❤️`); return true }
  if(cmd==="joke"){ await reply(`😂 JOKE: ${pick(JOKES)}`); return true }
  if(cmd==="shayari"){ await reply(`❤️ SHAYARI: ${pick(SHAYARI)}`); return true }
  if(cmd==="fact"){ await reply(`🧠 FACT: ${pick(FACTS)}`); return true }
  if(cmd==="quote"){ await reply(`✨ QUOTE: ${pick(QUOTES)}`); return true }
  if(cmd==="roast"||cmd==="insult"){ await reply(`🔥 ROAST: ${pick(ROASTS)}`); return true }
  if(cmd==="compliment"){ await reply(`🥰 ${pick(COMPLIMENTS)}`); return true }
  if(cmd==="truth"){ await reply(`😏 TRUTH: ${pick(TRUTHS)}`); return true }
  if(cmd==="dare"){ await reply(`😈 DARE: ${pick(DARES)}`); return true }
  if(["love","lovestory","loveshayari"].includes(cmd)){ await reply(`❤️ LOVE: ${pick(LOVE_LINES)}`); return true }
  if(cmd==="ship"||cmd==="compatibility"){ let a=args[0]||"You", b=args[1]||"Crush"; let p=rand(101); await reply(`💖 SHIP: ${a} ❤️ ${b} = ${p}%`); return true }
  if(["tagall","everyone","tag","hidetag"].includes(cmd)){ if(!isGroup){ await reply("❌ Use in group"); return true } let members=participants.map(p=>p.id); let t=getTagAllText(members, groupName, q); await sock.sendMessage(from,{text:t,mentions:members},{quoted:msg}); return true }
  if(["groupinfo","groupname","members","online"].includes(cmd)){ if(!isGroup){ await reply("❌ Use in group"); return true } await reply(`👥 GROUP: ${groupName} | Members: ${participants.length}`); return true }
  if(["link","linkgroup","invite"].includes(cmd)){ if(!isGroup){ await reply("❌ Use in group"); return true } try{ let code=await sock.groupInviteCode(from); await reply(`🔗 GROUP LINK: https://chat.whatsapp.com/${code}`); return true }catch{ await reply("❌ Cannot get link, make Bot Admin"); return true } }
  if(cmd==="welcome"||cmd==="goodbye"){ if(!isOwner && !isAdmin){ await reply("❌ Only Admin / Owner"); return true } await reply(`✅ ${cmd}: ON`); return true }
  if(["quran","surah","ayat"].includes(cmd)){ await reply(`📖 QURAN: بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ - In the name of Allah ❤️`); return true }
  if(["hadith","dua","allah","islam","namaz","azan"].includes(cmd)){ await reply(`🕌 ISLAMIC: "Indeed Allah is with the patient" ❤️`); return true }
  if(["getjid","channeljid"].includes(cmd)){ await reply(`🆔 JID: ${from} | You: ${sender}`); return true }
  // ✅ .menu ai / .menu anime - ekta box sudhu
  if(MENU.find(m=>m.title.toLowerCase()===cmd)){ await reply(oneBox(MENU.find(m=>m.title.toLowerCase()===cmd))); return true }
  if(ALL_CMDS.includes(cmd)){ await reply(`✅ .${cmd} ✅`); return true }
  return false
}
async function handleCommand(a, b, c){
  let sock, msg, ctx
  if(a && a.sock && a.from !== undefined){ ctx = a; sock = ctx.sock; msg = ctx.m } else { sock = a; msg = b; ctx = c }
  if(!ctx) return false
  if(!ctx.cmd && ctx.command) ctx.cmd = ctx.command
  if(!ctx.command && ctx.cmd) ctx.command = ctx.cmd
  if(!ctx.args) ctx.args = ctx.text ? ctx.text.split(/ +/) : []
  let r = await handleUltra(sock, msg, ctx); if(r) return true
  let r2 = await handlePart3(sock, msg, ctx); if(r2) return true
  let r3 = await handleCommandOrig(sock, msg, ctx); if(r3) return true
  return false
}
module.exports = { CATS, ALL_CMDS, MENU, getMenuText, getCatMenu, EMOJIS, handleCommand, getWelcomeText, getGoodbyeText, getConnectNotice, getRecentText, pushRecent, getGroupSettings, getGroupOpenText, getGroupCloseText }
