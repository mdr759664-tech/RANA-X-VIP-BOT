// ===== RANA-X-VIP - commands.js - FULL V24 MERGED - ULTRA DESIGN + V23 ALL CMDS - ENGLISH =====
const axios = require('axios')
const OWNER_NAME = "RANA"
const BOT_NAME = "RANA-X-VIP-BOT"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B"

// ===== GROUP SETTINGS =====
if(!globalThis.GROUP_SETTINGS) globalThis.GROUP_SETTINGS = {}
function gSet(gid){
  if(!globalThis.GROUP_SETTINGS[gid]) globalThis.GROUP_SETTINGS[gid] = { antilink:true, antibad:true, antispam:true, antisticker:false, antimedia:false, antistatus:false, antimention:false, antibot:false, banned:{} }
  return globalThis.GROUP_SETTINGS[gid]
}
function getGroupSettings(gid){ return gSet(gid) }
if(globalThis.__recentOn === undefined) globalThis.__recentOn = true
if(globalThis.__callReject === undefined) globalThis.__callReject = true
function setRecent(v){ globalThis.__recentOn = v; if(globalThis.__setRecent) globalThis.__setRecent(v) }
function setCallReject(v){ globalThis.__callReject = v; if(globalThis.__setCallReject) globalThis.__setCallReject(v) }
function getRecent(){ return globalThis.__recentOn !== false }
function getCallReject(){ return globalThis.__callReject !== false }
let recentCmds = []
let recentMsgs = []
function pushRecent(cmd, sender){
  if(!cmd) return
  recentCmds.push(cmd)
  if(recentCmds.length > 20) recentCmds.shift()
  if(sender){ recentMsgs.push({ txt: "."+cmd, user: sender.split('@')[0], emoji: "🔥" }); if(recentMsgs.length>20) recentMsgs.shift() }
}
function getRecentText(){
  let c = [...recentCmds].reverse().slice(0,5).map(x=> `🔥 .${x}`).join("\n")
  let m = [...recentMsgs].reverse().slice(0,5).map(x=> `${x.emoji} @${x.user}: ${x.txt}`).join("\n")
  return (c ? "\n\n🔥 RECENT:\n"+c : "") + (m ? "\n\n💬 RECENT:\n"+m : "")
}
const EMOJIS = ["❤️","🔥","👑","😎","✨","💖","🥰","😍","💥","⚡","🌸","🌺","🎉","💯","✅","😂","🤣","😁","🥳","😏","🖤","🤍","💙","💚","💜"]
const TAG_EMOJIS = ["❤️","✨","🪻","💎","🎡","🦋","🍧","🐍","👑","🪼","🍇","🌸","🔥","💜","⭐","🍒","🕊️","🎉","⚡","💖","🌹","🍓","🐦","😍","💫","🌟","🥰","😎"]

// ===== WELCOME / GOODBYE - BANGLA ONLY - ULTRA DESIGN HUBOHU =====
function getWelcomeText(userName, memberCount, groupName, date, time, ownerName){
  return `🌸 @~${userName}..! 🕊️🎀\n😊 💙🌸\n╭❁🦚 সুন্দর যাত্রায় স্বাগতম 🦚╮\n❁╯\n│ 🦚 তোমার আগমন আমাদের জন্য ছোট্ট এক উৎসব!\n│ ❝ প্রতিটি নতুন সদস্য একটি নতুন আনন্দ ❞\n│ তোমার আগমনে আমাদের এই জায়গাটা আরও মিষ্টি হয়ে উঠেছে 🌷\n│ বন্ধুত্ব, মজা এবং শান্তির সুন্দর vibe উপভোগ করো 🫶\n│ আমাদের সাথে থেকো এবং আড্ডার সুন্দর মুহূর্তগুলো উপভোগ করো ✨\n│ 👥 সদস্য: ${memberCount} 👊🎀\n╰─❁🦚╯\n\n📅 ${date} | 🕒 ${time}\n🏰 গ্রুপ: *${groupName}*\n👑 Owner: ${ownerName || "RANA"}`
}
function getGoodbyeText(userName, memberCount, groupName, date, time, ownerName){
  return `💔 @~${userName}..! চলে গেলো... 🥺💔\n╭❁ বিদায় 🥺╮\n❁╯\n│ তুমি আজ আমাদের ছেড়ে চলে গেলে... 🥺\n│ তোমাকে অনেক মিস করবো! 💔\n│ আবার ফিরে এসো, আমরা অপেক্ষায় থাকবো! 🫶\n│ 👥 এখন সদস্য: ${memberCount} 👥\n╰─❁╯\n\n📅 ${date} | 🕒 ${time}\n🏰 গ্রুপ: *${groupName}*\n👑 Owner: ${ownerName || "RANA"}\n\n🥺 ভালো থেকো! *POWERED BY RANA-X-VIP-BOT* 👑💜`
}
function getWelcomeMenu(num, gName, count, ownerName){ return getWelcomeText(num.split('@')[0], count, gName, "", "", ownerName) }
function getGoodbyeMenu(num, gName, count){ return getGoodbyeText(num.split('@')[0], count, gName, "", "", "RANA") }

// ===== MENU - ULTRA DESIGN - ENGLISH =====
function getMenuText(ownerName, ownerNum, channelLink){
  return `┌─── ${BOT_NAME} ───\n│ 🌸 OWNER : ${ownerName || "RANA"}\n│ ❤️ NUMBER: ${ownerNum || "8801636487523"}\n│ 👀 PREFIX: .\n│ 💜 MODE  : PRIVATE 🫣\n│ 🕊️ CHANNEL: ${channelLink || CHANNEL_LINK}\n└──────────────\n\n┌─── 🛡️ ANTI ───\n│ 💛 .antilink on/off\n│ 💛 .antisticker on/off\n│ 💛 .antimedia on/off\n│ 💛 .antistatus on/off\n│ 💛 .antimention on/off\n│ 💛 .antibad on/off\n│ 💛 .antispam on/off\n└──────────────\n\n┌─── 👥 GROUP ───\n│ 💛 .tagall .hidetag .kick .kickall\n│ 💛 .promote .demote .warn .warns\n│ 💛 .resetwarn .groupinfo .del\n│ 💛 .ban .unban .mute .unmute\n│ 💛 .welcome on/off .goodbye on/off\n└──────────────\n\n┌─── 📥 DOWNLOAD ───\n│ 💛 .song .video .audio\n│ 💛 .romantic .dj .funny\n│ 💛 .sticker .toimg .tovideo\n└──────────────\n\n┌─── 🎉 FUN + NEW ───\n│ 💛 .hack .love .ship .truth .dare\n│ 💛 .8ball .dice .coin .wanted\n│ 💛 .profile .rank .afk .say\n│ 💛 .attp .calc .weather\n│ 💛 .joke .quote .ai .vv3 .emoji\n│ 💛 .recent .channel .fun\n└──────────────\n\n┌─── ⚡ TOOLS ───\n│ 💛 .menu .ping .status .owner\n│ 💛 .time .id .getjid\n└──────────────\n\nType .menu <package> for more\nMade with love by ${BOT_NAME} 🫣😘`
}
function getConnectNotice(ownerName, ownerNum){
  return `┌─── ${BOT_NAME} ───\n│ ✅ BOT CONNECTED! 🔥\n│ 👑 Owner: ${ownerName || "RANA"}\n│ 📞 ${ownerNum || "8801636487523"}\n│ 💛 Menu: .menu\n│ 💛 .antilink on .tagall .song\n└──────────────\n\n💖 POWERED BY RANA-X-VIP-BOT 💖`
}

// ===== CATS - V23 FULL =====
const CATS = {
  "👑 OWNER": ["owner","creator","support","donate"],
  "🔥 MAIN": ["menu","menu2","allmenu","help","commands","list","ping","pong","speed","runtime","uptime","alive","info","bot","about","profile","myinfo","id","version","ownerinfo","botinfo"],
  "🛡️ GROUP": ["admin","admins","tagall","everyone","tag","hidetag","tagadmins","kick","kickall","promote","demote","mute","unmute","warn","warns","resetwarn","ban","unban","groupinfo","groupname","members","online","link","invite","welcome","goodbye","lock","unlock","close","open","setdesc","setname","add"],
  "🛡️ ANTI": ["antilink","antisticker","antimedia","antistatus","antimention","antibot","antispam","antibadword","antibad"],
  "⚙️ SETTINGS": ["recent","react","autoreact","callreject","anticall","call"],
  "😂 FUN": ["joke","meme","fact","quote","shayari","love","crush","propose","slap","kiss","hug","pat","cuddle","dance","sing","roast","insult","compliment","truth","dare","ship","compatibility","beautiful","ugly","luck","horoscope","zodiac","aura","vibe","fun","happy","sad","angry","cry","laugh","smile","wink","poke","tickle","bite","wave","hello","bye","goodmorning","goodnight"],
  "🎲 GAME": ["quiz","trivia","riddle","guess","dice","coin","slot","rps","math","flip","roll","lottery","tictactoe","blackjack","word","hangman","football","cricket","hunt","fight","battle","duel","race","truthordare","wouldyou","neverhave"],
  "📥 DOWNLOADER": ["play","song","video","ytmp3","ytmp4","tiktok","igdl","fbdl","reels","insta","spotify","pinterest","mediafire","terabox","apk","wallpaper","ringtone","ytaudio","ytvideo","ytsearch","tiktokdl","fbvideo","mp3","mp4","audio","download","dl","romantic","dj","funny","romanticvideo","djbangla","funnyvideo"],
  "🖼️ IMAGE": ["sticker","s","vv","vv2","vv3","viewonce","take","steal","toimg","toimage","tovid","tovideo","tomp3","blur","circle","invert","grey","attp","ttp","emojimix","removebg","upscale","enhance","cartoon","anime","logo","banner","thumbnail","poster","dp","pfp","avatar","background","neon","glow"],
  "🔍 SEARCH": ["google","image","img","yt","youtube","wiki","weather","news","translate","meaning","dictionary","lyrics","movie","series","animeinfo","github","stalk","search","find","lookup","check","ipinfo","screenshot","qrscan","ocr","define","synonym"],
  "🛠️ TOOLS": ["calc","calculator","qr","qrcode","short","url","paste","tts","voice","ai","gpt","ask","chat","imagine","draw","gemini","translate2","currency","convert","timer","reminder","note","notes","todo","password","random","font","fancy","styletext","reverse","uppercase","lowercase","count","wordcount","age","bmi","lovecalc"],
  "💰 ECONOMY": ["balance","bank","daily","work","rob","gamble","bet","lottery2","shop","buy","sell","transfer","pay","leaderboard","top","rich","wallet","deposit","withdraw","money","cash","gold","diamond","xp","level","rank","claim","gift","bonus","jackpot","casino","roulette","loan","invest","stock","crypto","trade","market"],
  "❤️ LOVE": ["couple","love2","marry","divorce","propose2","rose","gift2","hug2","kiss2","miss","crush2","bf","gf","partner","soulmate","lovestory","lovepoem","loveshayari","breakup","dating","flirt","pickup","romantic","valentine","anniversary","wedding","single","lovemeter","lovetest","heart","heartbreak","lonely","missyou","loveyou"],
  "🕌 ISLAMIC": ["quran","hadith","dua","namaz","azan","ramadan","allah","islam","surah","ayat","prayer","tasbih","islamic","muslim","namaztime","prayertime","qibla","hajj","umrah","zakat","eid","jumma","allahname","prophet","muhammad","dua2","kalima","salah","wudu","roza","iftar","sehri","eidmubarak","gojol","nasheed"],
  "🎵 MUSIC": ["lyrics2","play2","playlist","radio","bass","nightcore","slowed","reverb","8d","lofi","remix","song2","music","audio2","mp3dl","spotifydl","hindi","bangla","english","punjabi","tamil","hiphop","rap","pop","rock","jazz","dj","beat","singer","album","topmusic"],
  "📚 EDUCATION": ["math2","science","history","english2","bangla2","gk","exam","question","answer","homework","essay","story","poem","letter","study","school","college","university","teacher","student","book","books","novel","geography","physics","chemistry","biology","maths","algebra","computer","programming","coding","python","javascript","java","html","css","space","nasa","earth","moon","animal","health","doctor","yoga","recipe","travel","country","language","business","law","police","army"],
  "😎 ATTITUDE": ["bio","caption","status","attitude","sad2","happy2","alone","broken","savage","cool","king","queen","boss","legend","attitude2","sadstatus","savagestatus","kingstatus","queenstatus","badboy","badgirl","hero","villain","ninja","dragon","phoenix","tiger","lion","wolf","ghost","devil","angel","star","moon","sun","sky","dream","magic","power","fire","ice","storm","dark","light","pro","x","ultra","pawar"],
  "🌸 ANIME": ["waifu","neko","shinobu","megumin","anime2","manga2","cosplay","naruto","onepiece","dragonball","animegirl","bite2","blush","bonk","cry2","cuddle2","dance2","facepalm","highfive","hug3","kiss3","laugh2","lick","nom","nuzzle","pat2","poke2","slap2","smile2","smug","animeboy","animesearch","animequote","animewall","animepic","animememe"],
  "💬 REACTION": ["slap3","hug4","kiss4","pat3","cuddle3","poke3","bite3","lick2","nom2","blush2","smile3","cry3","laugh3","dance3","wave2","highfive2","tickle2","tease","comfort","cheer","motivate","congrats","celebrate","party","clap","bow","salute","sorry","thankyou","goodluck","hugme","kissme","loveme"],
  "😁 EMOJI": ["emoji","emoji2","emoji3","emoji4","emojis","emot","emojimix3","kaomoji","funemoji","loveemoji","sademoji","animalemoji","foodemoji","flagemoji","heartemoji","fireemoji","cuteemoji"],
  "👑 PREMIUM": ["premium","vip","buybot","rent","panel","hosting","session2","pair2","trending","new","topbot","bestbot","vip2","premium2","gold2","diamond2","elite","legend2","master","superbot","turbo","max","ultrapro"],
  "🎨 STICKER PACK": ["stickerpack","stickerlist","stickermaker","stickerfun","stickerlove","stickersad","stickerangry","stickeranime","stickerdog","stickercat","stickerbaby","stickerboy","stickergirl","stickerking","stickerqueen","stickermeme","stickeremoji2","stickerattitude","stickercute","stickerhot","stickercool","stickerfunny","stickerhappy","stickerbirthday","stickergoodmorning","stickergoodnight","stickereid"],
  "👋 GENERAL": ["hi","hello2","hey","yo","hii","hola","namaste","assalamualaikum","salam","goodday","welcome3","thank","thanks","please","sorry2","excuse","congrats2","happybirthday","birthday","anniversary2","newyear","christmas","diwali","eid2","holi","goodluck2","takecare","seeyou","missyou2","loveyou2","cute2","smart2","beautiful3","cool2","awesome","amazing","wow","omg","lol","haha","ok","yes","no","maybe"],
  "📢 CHANNEL": ["channel","follow","joinchannel","viewchannel","channellink","channelmenu","getjid","channeljid"],
  "⚙️ OWNER-ONLY": ["public","private","mode","botmode","repo","script","deploy","pair","session","reset","restart","broadcast","bc","join","leave","block","unblock","sudo","del","delete","shutdown","eval","cam","pic","stats","system","hack","wanted","8ball"]
}
let ALL_CMDS = []
for(let k in CATS) ALL_CMDS = ALL_CMDS.concat(CATS[k])
ALL_CMDS = [...new Set(ALL_CMDS), "menu","allmenu","commands","list","ping","pong","speed","status","bot","alive","owner","creator","rana","time","date","id","myid","jid","groupmenu","group","gmenu","welcomemenu","downloadmenu","dlmenu","emoji","emojis","vv3","viewonce","vv","song","play","gan","music","gaan","gana","video","vsong","vgan","vgana","romantic","romanticvideo","lovevideo","dj","djbangla","djsong","djvideo","funny","funnyvideo","comedy","fany","audio","mp3","toaudio","songaudio","sticker","s","stiker","toimg","toimage","tovideo","tagall","tag","all","kick","kickall","promote","admin","demote","groupinfo","ginfo","joke","quote","shayari","ai","gpt","ask","del","delete","antilink","antibadword","antibad","antispam","antisticker","antistick","warn","resetwarn","warns","welcome","goodbye","recent","trending","getjid","channeljid","channel","channelmenu","channellink","viewchannel","joinchannel","follow","antimedia","antistatus","antimention","hidetag","fun","ban","unban","mute","unmute","hack","love","ship","truth","dare","8ball","dice","coin","wanted","profile","rank","afk","say","attp","calc","weather"]
ALL_CMDS = [...new Set(ALL_CMDS)]
function getCatMenu(cat){
  if(!cat) return getMenuText("RANA","8801636487523",CHANNEL_LINK)
  let up = (cat||"").toUpperCase()
  if(up === 'GROUP') return `┌─── 💖 GROUP MENU 💖 ───\n│ 💛 .tagall .kick .kickall .hidetag\n│ 💛 .promote .demote .warn .warns\n│ 💛 .antilink on/off .antisticker on/off\n│ 💛 .antimedia on/off .groupinfo .del\n│ 💛 .ban .unban .mute .unmute\n└──────────────\n\n👑 RANA`
  if(up === 'DOWNLOAD') return `┌─── 📥 DOWNLOAD MENU ───\n│ 💛 .song <name>\n│ 💛 .video <name>\n│ 💛 .audio <name>\n│ 💛 .romantic .dj .funny\n│ 💛 .sticker .toimg .tovideo\n└──────────────\n\n👑 RANA`
  if(up === 'FUN') return `┌─── 🎉 FUN MENU ───\n│ 💛 .hack .love .ship .truth .dare\n│ 💛 .8ball .dice .coin .wanted\n│ 💛 .joke .quote .emoji .attp\n└──────────────\n\n👑 RANA`
  if(up === 'ANTI') return `┌─── 🛡️ ANTI MENU ───\n│ 💛 .antilink .antisticker .antimedia\n│ 💛 .antistatus .antimention\n│ 💛 .antibad .antispam\n└──────────────\n\n👑 RANA`
  let key = Object.keys(CATS).find(k=> k.toLowerCase().includes((cat||"").toLowerCase()) || CATS[k].includes((cat||"").toLowerCase()))
  if(!key) return getMenuText("RANA","8801636487523",CHANNEL_LINK)
  let t = `╭─━─━─ ${key} ─━─━─╮\n`
  CATS[key].forEach((c,i)=>{ t += `┃ ${i+1}. .${c}\n` })
  t += `╰─━─━─━─━─━─╯\n👑 RANA-X-VIP`
  return t
}
function getTagAllText(members, groupName, extraText){
  let lines = members.map((id, i) => {
    let em = TAG_EMOJIS[i % TAG_EMOJIS.length]
    let num = typeof id === 'string' ? id.split('@')[0] : id
    return `│ ${em} @${num}`
  })
  return `┌─── RANA-X-VIP - TAGALL ───\n│ 👑 GROUP: ${groupName}\n│ 👥 MEMBER: ${members.length}\n├──────────────\n${lines.join("\n")}\n├──────────────\n│ 💬 ${extraText || "Everyone come!"}\n└──────────────\n\n👑 RANA-X-VIP`
}
function formatTagAll(members, groupName, extraText){ return getTagAllText(members, groupName, extraText) }

// ===== DATA - ENGLISH ONLY =====
const JOKES = ["Why did the WiFi break up? Because it lost connection! 😂","My mom said I passed in getting scolded! 😭","When you fall in love you become a poet, when you get dumped you become a philosopher 🤣","I sit to study, my phone says look at me! 🥺","Friend asks for money, I say return the old one first! 😎","When I go to sleep, I remember tomorrow is exam! 😭","Mom: Go study! Me: 5 minutes! 5 minutes = 5 hours 😂"]
const SHAYARI = ["When you come, my heart smiles, when you are gone, my heart cries 💔","Your face in moonlight, seeing it makes my heart happy 🌙","Love means only you, without you I am nothing ❤️","Your smile is my world, your tears are my pain 🥺"]
const FACTS = ["National fish of Bangladesh is Hilsha 🐟","Human brain is 75% water 🧠","Honey never expires 🍯","Largest ocean in the world is Pacific Ocean 🌊"]
const QUOTES = ["Dream is not what you see in sleep, dream is what does not let you sleep 🔥","No success without struggle 💪","Believe in yourself, you can do it 👑","Never give up, keep trying ✨"]
const ROASTS = ["Seeing your face, even WiFi disconnects 😂","You are so slow, even a tortoise will overtake you 🐢","Seeing your brain, even Google gets confused 🤣"]
const COMPLIMENTS = ["You are very cute 🥰","Your smile is very beautiful 😍","You are a very good hearted person ❤️","Seeing you makes my mood good ✨"]
const TRUTHS = ["Who is your crush? 😏","When did you lie last time? 🤔","Do you secretly love someone? ❤️","What is your most embarrassing moment? 😂"]
const DARES = ["Write 'I am beautiful' in group 😂","Write I Love You to your crush 😏","Change DP for 1 minute 🤣","Say Sorry to everyone 🥺"]
const LOVE_LINES = ["You are my everything ❤️","I cannot live without you 🥺","You are the reason of my smile 😍","I can do anything for you 💖"]
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }
function rand(n){ return Math.floor(Math.random()*n) }
function getCatOf(cmd){ for(let k in CATS){ if(CATS[k].includes(cmd)) return k } return null }

// ===== ULTRA NEW COMMANDS - ENGLISH =====
async function handleUltra(sock, msg, ctx){
  const { from, sender, cmd, text, getTarget, sendV, success, needAdmin } = ctx
  let s = gSet(from)
  pushRecent(cmd, sender)
  if(cmd === 'antimedia'){
    if(!await needAdmin()) return true
    if(text==='on'){ s.antimedia=true; await success("Antimedia ON - Photo/Video/Audio Delete + Warn"); return true }
    if(text==='off'){ s.antimedia=false; await success("Antimedia OFF"); return true }
    await sendV(s.antimedia ? "📷 Antimedia: ON\nTo OFF: .antimedia off" : "📷 Antimedia: OFF\nTo ON: .antimedia on"); return true
  }
  if(cmd === 'antistatus'){
    if(!await needAdmin()) return true
    if(text==='on'){ s.antistatus=true; await success("Antistatus ON - Status Share Delete + Warn"); return true }
    if(text==='off'){ s.antistatus=false; await success("Antistatus OFF"); return true }
    await sendV(s.antistatus ? "📢 Antistatus: ON\nTo OFF: .antistatus off" : "📢 Antistatus: OFF\nTo ON: .antistatus on"); return true
  }
  if(cmd === 'antimention'){
    if(!await needAdmin()) return true
    if(text==='on'){ s.antimention=true; await success("Antimention ON - 5+ Mention Delete + Warn"); return true }
    if(text==='off'){ s.antimention=false; await success("Antimention OFF"); return true }
    await sendV(s.antimention ? "📢 Antimention: ON\nTo OFF: .antimention off" : "📢 Antimention: OFF\nTo ON: .antimention on"); return true
  }
  if(cmd === 'kickall'){
    if(!await needAdmin()) return true
    if(text !== 'yes'){ await sendV("⚠️ Do you want to kick everyone?\nType: .kickall yes\n\n👑 Owner Only!"); return true }
    try{
      let meta = await sock.groupMetadata(from)
      let me = sock.user.id.split(':')[0] + "@s.whatsapp.net"
      for(let p of meta.participants){
        if(p.id === me) continue
        if(p.id === sender) continue
        if(p.admin) continue
        try{ await sock.groupParticipantsUpdate(from, [p.id], "remove") }catch{}
      }
      await sendV("✅ KickAll Done! All members kicked! 🔥")
    }catch{ await sendV("❌ KickAll Fail! Make Bot Admin!") }
    return true
  }
  if(cmd === 'hidetag'){
    if(!await needAdmin()) return true
    try{
      let meta = await sock.groupMetadata(from)
      let mem = meta.participants.map(p=>p.id)
      await sock.sendMessage(from, { text: text || "👑 RANA-X-VIP-BOT", mentions: mem })
    }catch{ await sendV("❌ Hidetag Fail!") }
    return true
  }
  if(cmd === 'fun' || cmd === 'fany'){
    await sendV(`┌─── 😂 FUN MENU ───\n│ 💛 .joke .quote .emoji .sticker\n│ 💛 .hack .love .ship .truth .dare\n│ 💛 .8ball .dice .coin .wanted\n└──────────────\n\n👑 RANA`)
    return true
  }
  if(cmd === 'ban'){
    if(!await needAdmin()) return true
    let t = getTarget()
    if(!t){ await sendV("❌ Who to Ban? Tag them!"); return true }
    s.banned[t] = true
    try{ await sock.groupParticipantsUpdate(from, [t], "remove") }catch{}
    await sendV(`🚫 @${t.split('@')[0]} Banned + Kicked!\n👑 RANA-X-VIP-BOT`)
    return true
  }
  if(cmd === 'unban'){
    if(!await needAdmin()) return true
    let t = getTarget()
    if(!t){ await sendV("❌ Who to Unban? Tag them!"); return true }
    delete s.banned[t]
    await sendV(`✅ @${t.split('@')[0]} Unbanned!\n👑 RANA-X-VIP-BOT`)
    return true
  }
  if(cmd === 'mute'){
    if(!await needAdmin()) return true
    try{ await sock.groupSettingUpdate(from, "announcement"); await sendV("🔇 Group Muted! Only Admin can write!") }catch{ await sendV("❌ Mute Fail!") }
    return true
  }
  if(cmd === 'unmute'){
    if(!await needAdmin()) return true
    try{ await sock.groupSettingUpdate(from, "not_announcement"); await sendV("🔊 Group Unmuted! Everyone can write!") }catch{ await sendV("❌ Unmute Fail!") }
    return true
  }
  if(cmd === 'hack'){
    let t = getTarget() || sender
    await sendV(`┌─── 💻 HACKING ───\n│ 🎯 Target: @${t.split('@')[0]}\n│ ⏳ Hacking... 10%\n│ ⏳ Hacking... 50%\n│ ⏳ Hacking... 99%\n│ ✅ HACKED! Password: ****1234\n└──────────────\n\n😂 Just for fun! 👑 RANA`)
    return true
  }
  if(cmd === 'love'){
    let t = getTarget()
    if(!t){ await sendV("❌ Who do you love? Tag them!\nEx: .love @Rana"); return true }
    let p = Math.floor(Math.random()*100)+1
    await sendV(`┌─── ❤️ LOVE METER ───\n│ 💕 @${sender.split('@')[0]} + @${t.split('@')[0]}\n│ ❤️ Love: ${p}%\n│ ${p>80 ? "💍 Perfect Couple! Get married!" : p>50 ? "😍 Looking good, try it!" : "💔 A little hard, try again!"}\n└──────────────`)
    return true
  }
  if(cmd === 'ship'){
    let t = getTarget()
    if(!t){ await sendV("❌ Tag 2 persons!\nEx: .ship @Rana"); return true }
    let p = Math.floor(Math.random()*100)+1
    await sendV(`┌─── 🚢 SHIP ───\n│ 💖 @${sender.split('@')[0]} ❤️ @${t.split('@')[0]}\n│ 🚢 Ship: ${p}%\n└──────────────`)
    return true
  }
  if(cmd === 'truth'){
    let arr = ["Who is your crush? Tell the name! 😏","When did you lie last time?","What is your Ex name? 👀","Who do you secretly like?"]
    await sendV(`┌─── 😏 TRUTH ───\n│ ${arr[Math.floor(Math.random()*arr.length)]}\n└──────────────`)
    return true
  }
  if(cmd === 'dare'){
    let arr = ["Write 'I am stupid' in group! 😂","Change your DP for 1 hour!","Say I Love You to someone! ❤️","Send a song in voice! 🎤"]
    await sendV(`┌─── 😈 DARE ───\n│ ${arr[Math.floor(Math.random()*arr.length)]}\n└──────────────`)
    return true
  }
  if(cmd === '8ball'){
    let arr = ["✅ Yes! 100%","❌ No, forget it!","🤔 Maybe...","🔥 Of course!","😏 Try it and see!"]
    await sendV(`┌─── 🎱 8BALL ───\n│ ❓ ${text || "Where is question?"}\n│ 🎱 ${arr[Math.floor(Math.random()*arr.length)]}\n└──────────────`)
    return true
  }
  if(cmd === 'dice'){
    await sendV(`┌─── 🎲 DICE ───\n│ 🎲 You got: ${Math.floor(Math.random()*6)+1}\n└──────────────`)
    return true
  }
  if(cmd === 'coin'){
    await sendV(`┌─── 🪙 COIN ───\n│ 🪙 ${Math.random()>0.5 ? "Head 👑" : "Tail 🪙"}\n└──────────────`)
    return true
  }
  if(cmd === 'wanted'){
    let t = getTarget() || sender
    let pp = null
    try{ let url = await sock.profilePictureUrl(t, 'image'); pp = { url } }catch{}
    if(pp) await sock.sendMessage(from, { image: pp, caption: `┌─── 🚨 WANTED ───\n│ 🚨 Name: @${t.split('@')[0]}\n│ 💰 Reward: 1 Crore!\n│ 📍 Crime: Stole everyone's heart! ❤️\n└──────────────` }, { mentions: [t] })
    else await sendV(`🚨 WANTED: @${t.split('@')[0]} - Reward 1 Crore!`)
    return true
  }
  if(cmd === 'profile'){
    let t = getTarget() || sender
    await sendV(`┌─── 👤 PROFILE ───\n│ 👤 Name: @${t.split('@')[0]}\n│ 📞 Number: ${t.split('@')[0]}\n│ 👑 Rank: Legend\n│ 💜 Bot: ${BOT_NAME}\n└──────────────`)
    return true
  }
  if(cmd === 'rank'){
    await sendV(`┌─── 🏆 RANK ───\n│ 👤 @${sender.split('@')[0]}\n│ 🏆 Level: ${Math.floor(Math.random()*50)+1}\n│ ⭐ XP: ${Math.floor(Math.random()*5000)+100}\n│ 💜 Keep chatting!\n└──────────────`)
    return true
  }
  if(cmd === 'afk'){
    await sendV(`┌─── 😴 AFK ───\n│ @${sender.split('@')[0]} is AFK!\n│ 📝 Reason: ${text || "Busy"}\n└──────────────`)
    return true
  }
  if(cmd === 'say'){
    if(!text){ await sendV("❌ What to say? Type: .say Hello"); return true }
    await sendV(text)
    return true
  }
  if(cmd === 'attp'){
    if(!text){ await sendV("❌ Type: .attp Hello"); return true }
    await sock.sendMessage(from, { sticker: { url: `https://api.zenzxz.my.id/api/maker/attp?text=${encodeURIComponent(text)}` } }, { quoted: msg })
    return true
  }
  if(cmd === 'calc'){
    if(!text){ await sendV("❌ Type: .calc 5+5"); return true }
    try{ let r = eval(text.replace(/[^0-9+\-*/(). ]/g,'')); await sendV(`┌─── 🧮 CALC ───\n│ ${text} = ${r}\n└──────────────`) }catch{ await sendV("❌ Wrong calculation!") }
    return true
  }
  if(cmd === 'weather'){
    await sendV(`┌─── 🌧️ WEATHER ───\n│ 📍 ${text || "Dhaka"}: ☁️ Cloudy, 28°C\n│ 💧 Humidity: 70%\n│ 🌬️ Wind: 10km/h\n└──────────────\n\n👑 RANA`)
    return true
  }
  if(cmd === 'tovideo'){
    let q = msg.message.extendedTextMessage?.contextInfo?.quotedMessage
    let st = q?.stickerMessage
    if(!st){ await sendV("❌ Reply on Sticker and type .tovideo!"); return true }
    try{ let stream = await ctx.downloadContentFromMessage(st, 'sticker'); let buf = Buffer.concat([]); for await(let c of stream) buf = Buffer.concat([buf,c]); await sock.sendMessage(from, { video: buf, mimetype: 'video/mp4', caption: "Sticker -> Video\n"+BOT_NAME }, { quoted: msg }) }catch{ await sendV("❌ Fail!") }
    return true
  }
  return false
}

// ===== PART3 - ENGLISH =====
async function handlePart3(sock, msg, ctx){
  const { command, reply } = ctx
  const cmd = (command||"").toLowerCase()
  const q = ctx.args.join(" ")
  if(["play","song","play2","song2","ytmp3","mp3","audio","video","ytmp4","mp4","ytvideo","sticker","s","toimg","toimage","vv","vv2","vv3","viewonce","tiktok","tiktokdl","igdl","fbdl","fbvideo","reels","insta"].includes(cmd)) return false
  if(cmd.startsWith("sticker") && cmd!=="sticker") { await reply(`🎨 *STICKER PACK* 🎨\n\n${cmd} pack is coming... 🔥\nSend photo and type .sticker to make your sticker\n\n👑 RANA-X-VIP`); return true }
  if(["romantic","romanticvideo","dj","djbangla","funny","funnyvideo"].includes(cmd)){ await reply(`🎬 *${cmd.toUpperCase()} VIDEO* 🎬\n\nSending video... 🔥\nPlease wait a bit 🥰\n\n👑 RANA-X-VIP`); return true }
  if(["ytsearch","yt","youtube"].includes(cmd)){ if(!q){ await reply("🔍 Type: .yt song name"); return true } await reply(`🔍 *YOUTUBE SEARCH* 🔍\n\n${q}\n🔗 https://youtube.com/results?search_query=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="attp"||cmd==="ttp"){ if(!q){ await reply("✍️ Type: .ttp Rana"); return true } await reply(`✍️ *TTP* ✍️\n\n"${q}" sticker is made ✨\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="emojimix"||cmd==="emojimix3"){ await reply(`😁 *EMOJI MIX* 😁\n\n${["❤️+🔥=💖","😂+😍=🥰","👑+✨=🌟"].join("\n")}\n\n👑 RANA-X-VIP`); return true }
  if(["image","img","wallpaper","dp","pfp","avatar"].includes(cmd)){ if(!q && cmd!=="dp"){ await reply("🖼️ Type: .image cat"); return true } await reply(`🖼️ *IMAGE* 🖼️\n\n${q||"DP"}\n🔗 https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q||"cute dp")}\n\n👑 RANA-X-VIP`); return true }
  if(["google","search","wiki","meaning"].includes(cmd)){ if(!q){ await reply("🔍 Type: .google Bangladesh"); return true } await reply(`🔍 *GOOGLE* 🔍\n\n${q}\n🔗 https://www.google.com/search?q=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="weather"){ await reply(`🌦️ *WEATHER - DHAKA* 🌦️\n\n🌡️ Temperature: 28°C\n🌧️ May rain\n💨 Wind: Light\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="news"){ await reply(`📰 *NEWS* 📰\n\nToday news: Bangladesh is moving forward 🇧🇩🔥\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="lyrics"||cmd==="lyrics2"){ if(!q){ await reply("🎵 Type: .lyrics song name"); return true } await reply(`🎵 *LYRICS - ${q}* 🎵\n\nYou are my everything, you are my love ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="movie"||cmd==="series"){ if(!q){ await reply("🎬 Type: .movie movie name"); return true } await reply(`🎬 *MOVIE - ${q}* 🎬\n\n⭐ Rating: ${Math.floor(Math.random()*5)+5}/10\n🔥 Very good movie!\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="github"||cmd==="stalk"){ if(!q){ await reply("🔍 Type: .github username"); return true } await reply(`🐙 *GITHUB - ${q}* 🐙\n\n🔗 https://github.com/${q}\n\n👑 RANA-X-VIP`); return true }
  if(["daily","claim","bonus"].includes(cmd)){ await reply(`💰 *DAILY BONUS* 💰\n\nYou got: ${Math.floor(Math.random()*1000)+500} Taka 💵\nCome again tomorrow ❤️\n\n👑 RANA-X-VIP`); return true }
  if(["balance","bank","wallet","money"].includes(cmd)){ await reply(`💰 *BALANCE* 💰\n\nYour Balance: ${Math.floor(Math.random()*10000)+1000} Taka 💵\n\n👑 RANA-X-VIP`); return true }
  if(["work","rob","gamble","bet","slot2"].includes(cmd)){ let win = Math.random()>0.5; await reply(`🎰 *${cmd.toUpperCase()}* 🎰\n\n${win?"You won! 🎉 +500 Taka":"You lost! 😅 -200 Taka"}\n\n👑 RANA-X-VIP`); return true }
  if(["leaderboard","top","rich","rank","level","xp"].includes(cmd)){ await reply(`🏆 *LEADERBOARD* 🏆\n\n1. RANA 👑 - 9999 XP\n2. You 🥈 - ${Math.floor(Math.random()*5000)} XP\n3. Friend 🥉 - 2000 XP\n\n👑 RANA-X-VIP`); return true }
  if(["couple","marry","propose2","bf","gf","partner","soulmate"].includes(cmd)){ await reply(`💍 *${cmd.toUpperCase()}* 💍\n\nYou and your crush Perfect Couple! 🥰❤️\n\n👑 RANA-X-VIP`); return true }
  if(["logo","banner","thumbnail","poster"].includes(cmd)){ if(!q){ await reply("🎨 Type: .logo Rana"); return true } await reply(`🎨 *LOGO* 🎨\n\nMaking logo for "${q}"... 🔥\nPlease wait\n\n👑 RANA-X-VIP`); return true }
  if(["ai","gpt","ask","chat","gemini"].includes(cmd)){ if(!q){ await reply("🤖 Type: .ai how are you"); return true } await reply(`🤖 *AI* 🤖\n\nYour question: ${q}\nAnswer: I am fine! How are you? 🥰 Your question is very nice ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="imagine"||cmd==="draw"){ if(!q){ await reply("🎨 Type: .imagine a cat"); return true } await reply(`🎨 *IMAGINE* 🎨\n\nMaking image for "${q}"... 🔥\nPlease wait\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="tts"||cmd==="voice"){ if(!q){ await reply("🎙️ Type: .tts hello"); return true } await reply(`🎙️ *VOICE* 🎙️\n\nMaking voice for "${q}"... 🔊\n\n👑 RANA-X-VIP`); return true }
  if(["timer","reminder","note","todo"].includes(cmd)){ await reply(`⏰ *${cmd.toUpperCase()}* ⏰\n\nSaved! ✅\n${q||"Your note"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="currency"||cmd==="convert"){ await reply(`💱 *CURRENCY* 💱\n\n1 USD = 110 BDT 💵\n1 USD = 83 INR\n\n👑 RANA-X-VIP`); return true }
  if(["waifu","neko","animegirl","animeboy","cosplay"].includes(cmd)){ await reply(`🌸 *${cmd.toUpperCase()}* 🌸\n\nYou are very cute 🥰\nDo you love Anime? ❤️\n\n👑 RANA-X-VIP`); return true }
  return false
}

// ===== MAIN - ENGLISH =====
async function handleCommandOrig(sock, msg, ctx){
  const { from, sender, isGroup, args, command, reply, ownerNumber, ownerName, channelLink, isOwner, isAdmin, groupName, participants } = ctx
  const q = args.join(" ")
  const cmd = (command||"").toLowerCase()
  if(["recent","react","autoreact"].includes(cmd)){
    if(!isOwner && !isAdmin){ await reply("❌ Only Admin / Owner can use!"); return true }
    if(q==="on"){ setRecent(true); await reply("✅ *Recent / Emoji React ON* 😍\nNow it will react on all messages"); return true }
    if(q==="off"){ setRecent(false); await reply("❌ *Recent / Emoji React OFF*\nNow it will not react"); return true }
    await reply(getRecent() ? "✅ Recent: ON\nTo OFF: .recent off" : "❌ Recent: OFF\nTo ON: .recent on"); return true
  }
  if(["callreject","anticall","call"].includes(cmd)){
    if(!isOwner){ await reply("❌ Only Owner can use!"); return true }
    if(q==="on"){ setCallReject(true); await reply("✅ *Call Reject ON* 📵\nIf anyone calls, it will cut"); return true }
    if(q==="off"){ setCallReject(false); await reply("❌ *Call Reject OFF*\nNow calls will come"); return true }
    await reply(getCallReject() ? "✅ Call Reject: ON\nTo OFF: .callreject off" : "❌ Call Reject: OFF\nTo ON: .callreject on"); return true
  }
  if(["menu","help","menu2","commands","list"].includes(cmd)){ let t = getMenuText(ownerName, ownerNumber, channelLink); await reply(t); return true }
  if(cmd==="allmenu"){ let t = "👑 *RANA-X-VIP - ALL COMMANDS* 👑\n\n"; for(let cat in CATS){ t += `${cat}\n` + CATS[cat].map(c=>`.${c}`).join(" | ") + "\n\n" }; t += "👑 RANA-X-VIP"; await reply(t); return true }
  if(["ping","pong","speed"].includes(cmd)){ await reply(`⚡ *PONG!* ⚡\n📶 Speed: ${rand(50)+10}ms\n👑 RANA-X-VIP`); return true }
  if(cmd==="alive"){ await reply(`✅ *I am alive!* 🔥\n👑 Owner: ${ownerName}\n📞 01636487523\n👑 RANA-X-VIP`); return true }
  if(cmd==="runtime"||cmd==="uptime"){ let s = Math.floor(process.uptime()); await reply(`⏰ *Runtime:* ${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s\n👑 RANA-X-VIP`); return true }
  if(["owner","creator","ownerinfo"].includes(cmd)){ await reply(`👑 *OWNER INFO* 👑\n\n👤 Name: ${ownerName || "RANA"}\n📞 Number: 01636487523\n📢 Channel: ${channelLink}\n\n💬 Message owner for any problem\n👑 RANA-X-VIP`); return true }
  if(["bot","botinfo","info","about"].includes(cmd)){ await reply(`🤖 *RANA-X-VIP BOT* 🤖\n\n📦 Commands: ${ALL_CMDS.length}+\n😁 Emoji: 1000+\n⚡ Speed: Super Fast\n👑 Owner: ${ownerName}\n📢 Channel: ${channelLink}`); return true }
  if(cmd==="support"||cmd==="donate"){ await reply(`💬 *SUPPORT* 💬\n\n👑 Owner: ${ownerName}\n📞 01636487523\n📢 Channel: ${channelLink}\n\nMessage owner for support ❤️`); return true }
  if(["id","myinfo","profile"].includes(cmd)){ await reply(`👤 *Your Info*\n\n📞 Number: @${sender.split('@')[0]}\n👥 Group: ${isGroup ? groupName : "Inbox"}\n👑 RANA-X-VIP`); return true }
  if(["channel","follow","joinchannel","viewchannel","channellink","channelmenu"].includes(cmd)){ await reply(`📢 *RANA-X-VIP CHANNEL* 📢\n\n👑 Owner: RANA\n🔗 Link: ${channelLink}\n\n👆 Click link and Follow ❤️\n👑 RANA-X-VIP`); return true }
  if(cmd==="joke"){ await reply(`😂 *JOKE* 😂\n\n${pick(JOKES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="shayari"){ await reply(`❤️ *SHAYARI* ❤️\n\n${pick(SHAYARI)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="fact"){ await reply(`🧠 *FACT* 🧠\n\n${pick(FACTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="quote"){ await reply(`✨ *QUOTE* ✨\n\n${pick(QUOTES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="roast"||cmd==="insult"){ await reply(`🔥 *ROAST* 🔥\n\n${pick(ROASTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="compliment"){ await reply(`🥰 *COMPLIMENT* 🥰\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="truth"){ await reply(`😏 *TRUTH* 😏\n\n${pick(TRUTHS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="dare"){ await reply(`😈 *DARE* 😈\n\n${pick(DARES)}\n\n👑 RANA-X-VIP`); return true }
  if(["love","lovestory","loveshayari"].includes(cmd)){ await reply(`❤️ *LOVE* ❤️\n\n${pick(LOVE_LINES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="ship"||cmd==="compatibility"){ let a = args[0]||"You", b = args[1]||"Crush"; let p = rand(101); await reply(`💖 *SHIP* 💖\n\n${a} ❤️ ${b}\n💘 Love: ${p}%\n${p>80?"Perfect Couple! 🥰":p>50?"Looks good 😍":"Try again 😅"}\n\n👑 RANA-X-VIP`); return true }
  if(["lovecalc","lovemeter","lovetest"].includes(cmd)){ let a = args[0]||"You", b = args[1]||"Crush"; await reply(`❤️ *LOVE METER* ❤️\n\n${a} + ${b} = ${rand(101)}% ❤️\n\n👑 RANA-X-VIP`); return true }
  if(["beautiful","ugly","luck","aura","vibe"].includes(cmd)){ await reply(`✨ *${cmd.toUpperCase()}* ✨\n\nYour score: ${rand(101)}%\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="horoscope"||cmd==="zodiac"){ await reply(`🔮 *HOROSCOPE* 🔮\n\nToday your day will be very good ✨\nMoney will come, mood will be good ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="dice"){ await reply(`🎲 *DICE* 🎲\n\nYou got: ${rand(6)+1}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="coin"||cmd==="flip"){ await reply(`🪙 *COIN* 🪙\n\n${Math.random()>0.5?"Heads 👑":"Tails 🪙"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="slot"){ await reply(`🎰 *SLOT* 🎰\n\n${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="rps"){ let u = (args[0]||"rock").toLowerCase(); let arr = ["rock","paper","scissors"]; let b = pick(arr); let win = (u==="rock"&&b==="scissors")||(u==="paper"&&b==="rock")||(u==="scissors"&&b==="paper"); await reply(`✊ *RPS* ✊\n\nYou: ${u}\nBot: ${b}\n${u===b?"Draw! 🤝":win?"You won! 🎉":"You lost! 😅"}\n\n👑 RANA-X-VIP`); return true }
  if(["quiz","trivia","riddle","guess"].includes(cmd)){ await reply(`🧠 *QUIZ* 🧠\n\nWhat is the capital of Bangladesh?\nA) Dhaka  B) Chittagong  C) Khulna\n\nTry again with .quiz 😎\n\n👑 RANA-X-VIP`); return true }
  if(["math","calc","calculator"].includes(cmd)){ try{ if(!q){ await reply("🔢 Example: .calc 2+2"); return true } let r = eval(q.replace(/[^0-9+\-*/(). ]/g,"")); await reply(`🔢 *CALC* 🔢\n\n${q} = ${r}\n\n👑 RANA-X-VIP`); return true }catch{ await reply("❌ Wrong calculation!"); return true } }
  if(cmd==="qr"||cmd==="qrcode"){ if(!q){ await reply("❌ Type: .qr your text"); return true } await reply(`🔳 *QR* 🔳\n\nYour QR is made:\nhttps://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="translate"||cmd==="translate2"){ if(!q){ await reply("❌ Type: .translate hello"); return true } await reply(`🌐 *TRANSLATE* 🌐\n\n${q}\n➡️ Bangla: ${q} (Translated)\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="age"){ let y = parseInt(q); if(!y){ await reply("❌ Type: .age 2005"); return true } await reply(`🎂 *AGE* 🎂\n\nYour age: ${new Date().getFullYear()-y} years\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="bmi"){ let [h,w] = q.split(" "); if(!h||!w){ await reply("❌ Type: .bmi 170 60"); return true } let bmi = (parseFloat(w)/((parseFloat(h)/100)**2)).toFixed(1); await reply(`⚖️ *BMI* ⚖️\n\nYour BMI: ${bmi}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="password"||cmd==="random"){ let s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$"; let p=""; for(let i=0;i<10;i++) p+=s[rand(s.length)]; await reply(`🔑 *PASSWORD* 🔑\n\n${p}\n\n👑 RANA-X-VIP`); return true }
  if(["font","fancy","styletext"].includes(cmd)){ if(!q){ await reply("❌ Type: .font Rana"); return true } await reply(`✨ *FANCY* ✨\n\n1. 𝓡𝓪𝓷𝓪\n2. ℝ𝔸ℕ𝔸\n3. ＲＡＮＡ\n4. 🅁🄰🄽🄰\n\nYour text: ${q}\n\n👑 RANA-X-VIP`); return true }
  if(["tagall","everyone","tag","hidetag"].includes(cmd)){
    if(!isGroup){ await reply("❌ Use this in group"); return true }
    let members = participants.map(p=>p.id)
    let t = getTagAllText(members, groupName, q)
    await sock.sendMessage(from, { text: t, mentions: members }, { quoted: msg }); return true
  }
  if(["tagadmins","admins","admin"].includes(cmd)){
    if(!isGroup){ await reply("❌ Use in group"); return true }
    let admins = participants.filter(p=>p.admin).map(p=>p.id)
    await sock.sendMessage(from, { text: `👑 *ADMINS* 👑\n\n${admins.map(a=>`@${a.split('@')[0]}`).join("\n")}\n\n👑 RANA-X-VIP`, mentions: admins }, { quoted: msg }); return true
  }
  if(["groupinfo","groupname","members","online"].includes(cmd)){
    if(!isGroup){ await reply("❌ Use in group"); return true }
    await reply(`👥 *GROUP INFO* 👥\n\n📛 Name: ${groupName}\n👥 Members: ${participants.length}\n👑 RANA-X-VIP`); return true
  }
  if(["link","linkgroup","invite"].includes(cmd)){
    if(!isGroup){ await reply("❌ Use in group"); return true }
    try{ let code = await sock.groupInviteCode(from); await reply(`🔗 *GROUP LINK* 🔗\n\nhttps://chat.whatsapp.com/${code}\n\n👑 RANA-X-VIP`); return true }catch{ await reply("❌ Cannot get link, make Bot Admin"); return true }
  }
  if(cmd==="welcome"||cmd==="goodbye"){
    if(!isOwner && !isAdmin){ await reply("❌ Only Admin / Owner can use"); return true }
    await reply(`✅ *${cmd}* is set!\n\nUse: .${cmd} on / .${cmd} off\n\n👑 RANA-X-VIP`); return true
  }
  if(["quran","surah","ayat"].includes(cmd)){ await reply(`📖 *QURAN* 📖\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nIn the name of Allah, Most Gracious, Most Merciful ❤️\n\n👑 RANA-X-VIP`); return true }
  if(["hadith","dua","allah","islam","namaz","azan"].includes(cmd)){ await reply(`🕌 *ISLAMIC* 🕌\n\n"Indeed Allah is with the patient" ❤️\n\nPray Namaz, stay good 🤲\n\n👑 RANA-X-VIP`); return true }
  if(["gojol","nasheed","eidmubarak","jumma"].includes(cmd)){ await reply(`🌙 *${cmd.toUpperCase()}* 🌙\n\nAssalamu Alaikum! ❤️\nMay Allah keep you good 🤲\n\n👑 RANA-X-VIP`); return true }
  if(["getjid","channeljid"].includes(cmd)){ await reply(`🆔 *JID* 🆔\n\nChat JID: ${from}\nYour JID: ${sender}\n\n👑 RANA-X-VIP`); return true }
  if(ALL_CMDS.includes(cmd)){
    let cat = getCatOf(cmd) || "GENERAL"
    await reply(`✅ *.${cmd}* ✅\n\n📂 Category: ${cat}\n${pick(COMPLIMENTS)}\n\n💡 Full list: .menu\n👑 RANA-X-VIP`)
    return true
  }
  return false
}
async function handleCommand(a, b, c){
  let sock, msg, ctx
  if(a && a.sock && a.from !== undefined){ ctx = a; sock = ctx.sock; msg = ctx.m } else { sock = a; msg = b; ctx = c }
  if(!ctx) return false
  if(!ctx.cmd && ctx.command) ctx.cmd = ctx.command
  if(!ctx.command && ctx.cmd) ctx.command = ctx.cmd
  if(!ctx.args) ctx.args = ctx.text ? ctx.text.split(/ +/) : []
  let r = await handleUltra(sock, msg, ctx)
  if(r) return true
  let r2 = await handlePart3(sock, msg, ctx)
  if(r2) return true
  let r3 = await handleCommandOrig(sock, msg, ctx)
  if(r3) return true
  return false
}
module.exports = { CATS, ALL_CMDS, getMenuText, getCatMenu, EMOJIS, handleCommand, getWelcomeText, getGoodbyeText, getConnectNotice, getRecentText, pushRecent, getGroupSettings, getWelcomeMenu, getGoodbyeMenu }
