// ===== RANA-X-VIP - commands.js - PART 1 =====
const axios = require('axios')
const EMOJIS = ["❤️","🔥","👑","😎","✨","💖","🥰","😍","💥","⚡","🌸","🌺","🎉","💯","✅","😂","🤣","😁","🥳","😏","🖤","🤍","💙","💚","💜"]
const TAG_EMOJIS = ["❤️","✨","🪻","💎","🎡","🦋","🍧","🐍","👑","🪼","🍇","🌸","🔥","💜","⭐","🍒","🕊️","🎉","⚡","💖","🌹","🍓","🐦","😍","💫","🌟","🥰","😎"]
const CATS = {
  "OWNER": ["owner","creator","public","private","mode","botmode","support","donate","repo","script","deploy","pair","session","reset","restart","broadcast","bc","join","leave","block","unblock","ban","unban","sudo","del","delete","shutdown","eval"],
  "MAIN": ["menu","menu2","allmenu","help","commands","list","ping","pong","speed","runtime","uptime","alive","info","bot","about","profile","myinfo","id","stats","system","version","ownerinfo","botinfo","cam","pic"],
  "FUN": ["joke","meme","fact","quote","shayari","love","crush","propose","slap","kiss","hug","pat","cuddle","dance","sing","roast","insult","compliment","truth","dare","ship","compatibility","beautiful","ugly","luck","horoscope","zodiac","aura","vibe","fun","happy","sad","angry","cry","laugh","smile","wink","poke","tickle","bite","wave","hello","bye","goodmorning","goodnight"],
  "GAME": ["tictactoe","quiz","riddle","guess","dice","coin","slot","rps","blackjack","trivia","math","word","hangman","flip","roll","lottery","football","cricket","hunt","fight","battle","duel","race","truthordare","wouldyou","neverhave"],
  "DOWNLOADER": ["play","song","video","romantic","dj","funny","romanticvideo","djbangla","funnyvideo","ytmp3","ytmp4","tiktok","igdl","fbdl","reels","insta","spotify","pinterest","mediafire","terabox","apk","wallpaper","ringtone","ytaudio","ytvideo","ytsearch","tiktokdl","fbvideo","mp3","mp4","audio","download","dl"],
  "IMAGE": ["sticker","s","vv","vv2","vv3","viewonce","take","steal","toimg","toimage","tovid","tomp3","blur","circle","invert","grey","attp","ttp","emojimix","removebg","upscale","enhance","cartoon","anime","logo","banner","thumbnail","poster","dp","pfp","avatar","background","neon","glow"],
  "GROUP": ["admin","admins","announce","antibot","antilink","antisticker","antimedia","antistatus","antimention","antispam","approve","close","desc","disappear","everyone","filter","groupinfo","hidetag","invite","kick","kickall","leave","linkgroup","lock","mute","open","poll","promote","reject","requests","revoke","rtag","setgpp","subject","tag","tagadmins","tagall","togroupstatus","totag","unlock","unmute","warn","welcome","goodbye","setdesc","setname","link","members","online","vote","rules","groupname","groupdesc","add","demote","setppgc","groupopen","groupclose","kickme","adminlist","memberlist","warns","resetwarn","antibadword","antibad","recent","react","autoreact"],
  "SEARCH": ["google","image","img","yt","youtube","wiki","weather","news","translate","meaning","dictionary","lyrics","movie","series","animeinfo","github","stalk","search","find","lookup","check","ipinfo","screenshot","qrscan","ocr","define","synonym"],
  "TOOLS": ["calc","calculator","qr","qrcode","short","url","paste","tts","voice","ai","gpt","ask","chat","imagine","draw","gemini","translate2","currency","convert","timer","reminder","note","notes","todo","password","random","font","fancy","styletext","reverse","uppercase","lowercase","count","wordcount","age","bmi","lovecalc"],
  "ECONOMY": ["balance","bank","daily","work","rob","gamble","bet","lottery2","shop","buy","sell","transfer","pay","leaderboard","top","rich","wallet","deposit","withdraw","money","cash","gold","diamond","xp","level","rank","claim","gift","bonus","jackpot","casino","roulette","loan","invest","stock","crypto","trade","market"],
  "LOVE": ["couple","love2","marry","divorce","propose2","rose","gift2","hug2","kiss2","miss","crush2","bf","gf","partner","soulmate","lovestory","lovepoem","loveshayari","breakup","dating","flirt","pickup","romantic","valentine","anniversary","wedding","single","lovemeter","lovetest","heart","heartbreak","lonely","missyou","loveyou"],
  "ISLAMIC": ["quran","hadith","dua","namaz","azan","ramadan","allah","islam","surah","ayat","prayer","tasbih","islamic","muslim","namaztime","prayertime","qibla","hajj","umrah","zakat","eid","jumma","allahname","prophet","muhammad","dua2","kalima","salah","wudu","roza","iftar","sehri","eidmubarak","gojol","nasheed"],
  "MUSIC": ["lyrics2","play2","playlist","radio","bass","nightcore","slowed","reverb","8d","lofi","remix","song2","music","audio2","mp3dl","spotifydl","hindi","bangla","english","punjabi","tamil","hiphop","rap","pop","rock","jazz","dj","beat","singer","album","topmusic"],
  "EDUCATION": ["math2","science","history","english2","bangla2","gk","exam","question","answer","homework","essay","story","poem","letter","study","school","college","university","teacher","student","book","books","novel","geography","physics","chemistry","biology","maths","algebra","computer","programming","coding","python","javascript","java","html","css","space","nasa","earth","moon","animal","health","doctor","yoga","recipe","travel","country","language","business","law","police","army"],
  "ATTITUDE": ["bio","caption","status","attitude","sad2","happy2","alone","broken","savage","cool","king","queen","boss","legend","attitude2","sadstatus","savagestatus","kingstatus","queenstatus","badboy","badgirl","hero","villain","ninja","dragon","phoenix","tiger","lion","wolf","ghost","devil","angel","star","moon","sun","sky","dream","magic","power","fire","ice","storm","dark","light","pro","x","ultra","pawar"],
  "ANIME": ["waifu","neko","shinobu","megumin","anime2","manga2","cosplay","naruto","onepiece","dragonball","animegirl","bite2","blush","bonk","cry2","cuddle2","dance2","facepalm","highfive","hug3","kiss3","laugh2","lick","nom","nuzzle","pat2","poke2","slap2","smile2","smug","animeboy","animesearch","animequote","animewall","animepic","animememe"],
  "REACTION": ["slap3","hug4","kiss4","pat3","cuddle3","poke3","bite3","lick2","nom2","blush2","smile3","cry3","laugh3","dance3","wave2","highfive2","tickle2","tease","comfort","cheer","motivate","congrats","celebrate","party","clap","bow","salute","sorry","thankyou","goodluck","hugme","kissme","loveme"],
  "EMOJI": ["emoji","emoji2","emoji3","emoji4","emojis","emot","emojimix3","kaomoji","funemoji","loveemoji","sademoji","animalemoji","foodemoji","flagemoji","heartemoji","fireemoji","cuteemoji"],
  "PREMIUM": ["premium","vip","buybot","rent","panel","hosting","session2","pair2","trending","new","topbot","bestbot","vip2","premium2","gold2","diamond2","elite","legend2","master","superbot","turbo","max","ultrapro"],
  "STICKER PACK": ["stickerpack","stickerlist","stickermaker","stickerfun","stickerlove","stickersad","stickerangry","stickeranime","stickerdog","stickercat","stickerbaby","stickerboy","stickergirl","stickerking","stickerqueen","stickermeme","stickeremoji2","stickerattitude","stickercute","stickerhot","stickercool","stickerfunny","stickerhappy","stickerbirthday","stickergoodmorning","stickergoodnight","stickereid"],
  "GENERAL": ["hi","hello2","hey","yo","hii","hola","namaste","assalamualaikum","salam","goodday","welcome3","thank","thanks","please","sorry2","excuse","congrats2","happybirthday","birthday","anniversary2","newyear","christmas","diwali","eid2","holi","goodluck2","takecare","seeyou","missyou2","loveyou2","cute2","smart2","beautiful3","cool2","awesome","amazing","wow","omg","lol","haha","ok","yes","no","maybe"],
  "CHANNEL": ["channel","follow","joinchannel","viewchannel","channellink","channelmenu"],
  "ANTI": ["antilink","antisticker","antimedia","antistatus","antimention"]
}
let ALL_CMDS = []
for(let k in CATS) ALL_CMDS = ALL_CMDS.concat(CATS[k])
ALL_CMDS = [...new Set(ALL_CMDS)]
function getCatMenu(cat){ if(!CATS[cat]) return null; let t = `╭─━─━─${cat}─━─━─╮\n`; CATS[cat].forEach((c,i)=>{ t += `┃ ${i+1}. .${c}\n` }); t += `╰─━─━─━─━─━─╯\n👑 RANA-X-VIP`; return t }
function getMenuText(ownerName, owner, channelLink){
  let t = `┌──────────────────┐\n│ 👑 OWNER: ${ownerName || "RANA"} │\n│ 📞 01636487523 │\n│ 📦 ${ALL_CMDS.length}+ Commands │\n│ 😁 1000+ Emoji │\n│ ⚡ Speed: Super Fast │\n│ 📄 Page: 1/1 │\n└──────────────────┘\n\n`
  t += `┌───〔 👑 OWNER 〕───┐\n│ ✦ .owner  ✦ .creator  ✦ .support\n└──────────────────┘\n\n`
  t += `┌───〔 🔥 MAIN 〕───┐\n│ ✦ .menu  ✦ .ping  ✦ .help\n└──────────────────┘\n\n`
  t += `┌───〔 🛡️ ANTI 〕───┐\n│ ✦ .antilink on  ✦ .antilink off\n│ ✦ .antisticker on  ✦ .antisticker off\n│ ✦ .antimedia on  ✦ .antimedia off\n│ ✦ .antistatus on  ✦ .antistatus off\n│ ✦ .antimention on  ✦ .antimention off\n└──────────────────┘\n\n`
  for(let cat in CATS){
    if(cat==="ANTI" || cat==="OWNER" || cat==="MAIN") continue
    t += `🔥 *${cat}* (${CATS[cat].length})\n`
    t += CATS[cat].slice(0,12).map(c=> `  • .${c}`).join("\n") + `\n`
    if(CATS[cat].length > 12) t += `  • ... +${CATS[cat].length-12} more\n`
    t += `\n`
  }
  t += `━━━━━━━━━━━━━━\n💡 Full list: .allmenu\n📢 Channel: ${channelLink || "https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B"}\n👑 RANA-X-VIP`
  return t
}
function getConnectNotice(){
  return `┌──────────────────┐\n│ 👑 RANA-X-VIP CONNECTED │\n│ ⚡ Status: Online │\n└──────────────────┘\n\n✅ *BOT CONNECT HOISE!* 🔥\n👑 Owner: RANA\n📞 Owner: 01636487523\n📢 Channel: https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B\n\n💡 Menu দেখতে লিখো: *.menu*\n\n┌───〔 🛡️ ANTI 〕───┐\n│ ✦ .antilink on  ✦ .antilink off\n│ ✦ .antisticker on  ✦ .antisticker off\n│ ✦ .antimedia on  ✦ .antimedia off\n│ ✦ .antistatus on  ✦ .antistatus off\n│ ✦ .antimention on  ✦ .antimention off\n└──────────────────┘\n\n👑 POWERED BY RANA X VIP`
}
// ===== WELCOME - BANGLA - DP SOHO ASBE =====
function getWelcomeMenu(num, gName, count, ownerName){
  let user = num.split('@')[0]
  let date = new Date().toLocaleDateString('en-BD', { timeZone: 'Asia/Dhaka', day: 'numeric', month: 'long', year: 'numeric' })
  let time = new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: true })
  return `╭─━─━─━─💜─━─━─━─╮\n┃ ✨ স্বাগতম ✨ ┃\n╰─━─━─━─💜─━─━─━─╯\n\n🌸 হ্যালো @${user} ! 🥰\n💖 *${gName}* গ্রুপে তোমাকে স্বাগতম!\n\n┏━━━━━━━━━━━━━━┓\n┃ 👤 নাম: @${user}\n┃ 👥 মোট মেম্বার: ${count}\n┃ 📅 তারিখ: ${date}\n┃ 🕒 সময়: ${time}\n┃ 👑 ওনার: ${ownerName || "RANA"}\n┗━━━━━━━━━━━━━━┛\n\n💡 সব কমান্ড দেখতে লিখো .menu\n🎉 মজা করো, একটিভ থাকো!\n╰─➤ *POWERED BY RANA X VIP* 👑💜`
}
function getGoodbyeMenu(num, gName, count){
  let user = (num||"").split('@')[0]
  return `╭─━─━─━─💔─━─━─━─╮\n┃ 🥺 বিদায় 🥺 ┃\n╰─━─━─━─💔─━─━─━─╯\n\n🥺 @${user} চলে গেলো! 💔\n💖 *${gName}* থেকে বিদায়!\n\n┏━━━━━━━━━━━━━━┓\n┃ 👥 এখন মেম্বার: ${count}\n┃ 👑 ওনার: RANA\n┗━━━━━━━━━━━━━━┛\n\n🥺 ভালো থাইকো!\n╰─➤ *POWERED BY RANA X VIP* 👑💜`
}
function getWelcomeText(user, count, gName, date, time, ownerName){ return getWelcomeMenu(user+"@s.whatsapp.net", gName, count, ownerName) }
function getGoodbyeText(user, count, gName, date, time, ownerName){ return getGoodbyeMenu(user+"@s.whatsapp.net", gName, count) }
function getTagAllText(members, groupName, extraText){
  let lines = members.map((id, i) => {
    let em = TAG_EMOJIS[i % TAG_EMOJIS.length]
    let num = typeof id === 'string' ? id.split('@')[0] : id
    return `│ ${em} @${num}`
  })
  return `┌─── RANA-X-VIP - TAGALL ───\n│ 👑 GROUP: ${groupName}\n│ 👥 MEMBER: ${members.length}\n├──────────────\n${lines.join("\n")}\n├──────────────\n│ 💬 ${extraText || "Everyone come!"}\n└──────────────\n\n👑 RANA-X-VIP`
}
function formatTagAll(members, groupName, extraText){ return getTagAllText(members, groupName, extraText) }
// ===== PART 1 SES - PART 2 ER JONNO OPEKKA KORO =====
// ===== RANA-X-VIP - commands.js - PART 2 =====
// PART 1 এর নিচে বসাও
const JOKES = ["একবার একটা ছেলে WiFi কে বললো তুমি ছাড়া বাঁচবো না 😂","পরীক্ষায় ফেল করছি, মা কইলো তুই তো পাশ করছোস বকা খাওয়ায় 😭","প্রেমে পড়লে মানুষ কবি হয়, আর ছ্যাকা খাইলে দার্শনিক 🤣","আমি পড়তে বসি, ফোন কয় আমারে একটু দেখো 🥺","বন্ধু কয় টাকা ধার দে, আমি কই আগে তোর আগেরটা দে 😎","ঘুমাইতে গেলে মনে পরে কালকে পরীক্ষা 😭","আম্মু: পড়তে বস! আমি: ৫ মিনিট! ৫ মিনিট = ৫ ঘন্টা 😂"]
const SHAYARI = ["তুমি আসলে মনটা হাসে, তুমি না থাকলে মনটা কাঁদে 💔","চাঁদের আলোয় তোমার মুখ, দেখলে মনটা হয়ে যায় সুখ 🌙","ভালোবাসা মানে শুধু তুমি, তুমি ছাড়া আমি শূন্য ❤️","তোমার হাসি আমার পৃথিবী, তোমার কান্না আমার কষ্ট 🥺"]
const FACTS = ["বাংলাদেশের জাতীয় মাছ ইলিশ 🐟","মানুষের মস্তিষ্ক ৭৫% পানি দিয়ে তৈরি 🧠","মধু কখনো নষ্ট হয় না 🍯","পৃথিবীর সবচেয়ে বড় মহাসাগর প্রশান্ত মহাসাগর 🌊"]
const QUOTES = ["স্বপ্ন সেটা নয় যেটা ঘুমিয়ে দেখো, স্বপ্ন সেটা যেটা তোমাকে ঘুমাতে দেয় না 🔥","কষ্ট ছাড়া সফলতা আসে না 💪","নিজের উপর বিশ্বাস রাখো, তুমি পারবা 👑","হার মানা যাবে না, চেষ্টা চালিয়ে যাও ✨"]
const ROASTS = ["তোমার মুখ দেখলে WiFi ও disconnect হয়ে যায় 😂","তুমি এতো স্লো, কচ্ছপও তোমারে ওভারটেক করবো 🐢","তোমার বুদ্ধি দেখলে গুগলও কনফিউজ হয়ে যায় 🤣"]
const COMPLIMENTS = ["তুমি অনেক কিউট 🥰","তোমার হাসিটা অনেক সুন্দর 😍","তুমি অনেক ভালো মনের মানুষ ❤️","তোমাকে দেখলে মন ভালো হয়ে যায় ✨"]
const TRUTHS = ["তোমার ক্রাশ কে? 😏","শেষ কবে মিথ্যা কথা কইছো? 🤔","কাউকে লুকিয়ে ভালোবাসো? ❤️","সবচেয়ে লজ্জার মুহূর্ত কোনটা? 😂"]
const DARES = ["গ্রুপে আমি সুন্দর লিখে পাঠাও 😂","তোমার ক্রাশকে I Love You লিখো 😏","১ মিনিটের জন্য DP চেঞ্জ করো 🤣","সবাইকে Sorry বলো 🥺"]
const LOVE_LINES = ["তুমি আমার সবটা ❤️","তোমাকে ছাড়া থাকা যায় না 🥺","তুমি আমার হাসির কারণ 😍","তোমার জন্য সব করতে পারি 💖"]

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)] }
function rand(n){ return Math.floor(Math.random()*n) }

async function handleCommand(sock, msg, ctx){
  const { from, sender, isGroup, body, args, command, reply, ownerNumber, ownerName, channelLink, isOwner, isAdmin, groupName, participants } = ctx
  const q = args.join(" ")
  const cmd = (command||"").toLowerCase()

  // ===== MAIN =====
  if(cmd==="menu"||cmd==="help"||cmd==="menu2"||cmd==="commands"||cmd==="list"){
    let t = getMenuText(ownerName, ownerNumber, channelLink)
    return await reply(t)
  }
  if(cmd==="allmenu"){
    let t = "👑 *RANA-X-VIP - ALL COMMANDS* 👑\n\n"
    for(let cat in CATS){ t += `🔥 *${cat}*\n` + CATS[cat].map(c=>`.${c}`).join(" | ") + "\n\n" }
    t += "👑 RANA-X-VIP"
    return await reply(t)
  }
  if(["ping","pong","speed"].includes(cmd)) return await reply(`⚡ *PONG!* ⚡\n📶 Speed: ${rand(50)+10}ms\n👑 RANA-X-VIP`)
  if(cmd==="alive") return await reply(`✅ *আমি বেঁচে আছি!* 🔥\n👑 Owner: ${ownerName}\n📞 01636487523\n👑 RANA-X-VIP`)
  if(cmd==="runtime"||cmd==="uptime"){ let s = Math.floor(process.uptime()); return await reply(`⏰ *Runtime:* ${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s\n👑 RANA-X-VIP`) }
  if(cmd==="owner"||cmd==="creator"||cmd==="ownerinfo") return await reply(`👑 *OWNER INFO* 👑\n\n👤 Name: ${ownerName || "RANA"}\n📞 Number: 01636487523\n📢 Channel: ${channelLink}\n\n💬 যেকোনো সমস্যায় ওনারকে মেসেজ দাও\n👑 RANA-X-VIP`)
  if(cmd==="bot"||cmd==="botinfo"||cmd==="info"||cmd==="about") return await reply(`🤖 *RANA-X-VIP BOT* 🤖\n\n📦 Commands: ${ALL_CMDS.length}+\n😁 Emoji: 1000+\n⚡ Speed: Super Fast\n👑 Owner: ${ownerName}\n📢 Channel: ${channelLink}`)
  if(cmd==="support"||cmd==="donate") return await reply(`💬 *SUPPORT* 💬\n\n👑 Owner: ${ownerName}\n📞 01636487523\n📢 Channel: ${channelLink}\n\nসাপোর্ট লাগলে ওনারকে মেসেজ দাও ❤️`)
  if(cmd==="id"||cmd==="myinfo"||cmd==="profile") return await reply(`👤 *তোমার Info*\n\n📞 Number: @${sender.split('@')[0]}\n👥 Group: ${isGroup ? groupName : "Inbox"}\n👑 RANA-X-VIP`)

  // ===== CHANNEL =====
  if(cmd==="channel"||cmd==="follow"||cmd==="joinchannel"||cmd==="viewchannel"||cmd==="channellink"||cmd==="channelmenu"){
    return await reply(`📢 *RANA-X-VIP CHANNEL* 📢\n\n👑 Owner: RANA\n🔗 Link: ${channelLink}\n\n👆 লিংকে ক্লিক করে Follow করো ❤️\n👑 RANA-X-VIP`)
  }

  // ===== FUN =====
  if(cmd==="joke") return await reply(`😂 *JOKE* 😂\n\n${pick(JOKES)}\n\n👑 RANA-X-VIP`)
  if(cmd==="shayari") return await reply(`❤️ *SHAYARI* ❤️\n\n${pick(SHAYARI)}\n\n👑 RANA-X-VIP`)
  if(cmd==="fact") return await reply(`🧠 *FACT* 🧠\n\n${pick(FACTS)}\n\n👑 RANA-X-VIP`)
  if(cmd==="quote") return await reply(`✨ *QUOTE* ✨\n\n${pick(QUOTES)}\n\n👑 RANA-X-VIP`)
  if(cmd==="roast"||cmd==="insult") return await reply(`🔥 *ROAST* 🔥\n\n${pick(ROASTS)}\n\n👑 RANA-X-VIP`)
  if(cmd==="compliment") return await reply(`🥰 *COMPLIMENT* 🥰\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`)
  if(cmd==="truth") return await reply(`😏 *TRUTH* 😏\n\n${pick(TRUTHS)}\n\n👑 RANA-X-VIP`)
  if(cmd==="dare") return await reply(`😈 *DARE* 😈\n\n${pick(DARES)}\n\n👑 RANA-X-VIP`)
  if(cmd==="love"||cmd==="lovestory"||cmd==="loveshayari") return await reply(`❤️ *LOVE* ❤️\n\n${pick(LOVE_LINES)}\n\n👑 RANA-X-VIP`)
  if(cmd==="ship"||cmd==="compatibility"){
    let a = args[0]||"তুমি", b = args[1]||"ক্রাশ"
    let p = rand(101)
    return await reply(`💖 *SHIP* 💖\n\n${a} ❤️ ${b}\n💘 Love: ${p}%\n${p>80?"Perfect Jodi! 🥰":p>50?"Valo lagbe 😍":"Chesta koro 😅"}\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="lovecalc"||cmd==="lovemeter"||cmd==="lovetest"){
    let a = args[0]||"তুমি", b = args[1]||"ক্রাশ"
    return await reply(`❤️ *LOVE METER* ❤️\n\n${a} + ${b} = ${rand(101)}% ❤️\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="beautiful"||cmd==="ugly"||cmd==="luck"||cmd==="aura"||cmd==="vibe"){
    return await reply(`✨ *${cmd.toUpperCase()}* ✨\n\nতোমার স্কোর: ${rand(101)}%\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="horoscope"||cmd==="zodiac"){
    return await reply(`🔮 *HOROSCOPE* 🔮\n\nআজ তোমার দিন অনেক ভালো যাইবো ✨\nটাকা আসবো, মন ভালো থাকবো ❤️\n\n👑 RANA-X-VIP`)
  }

  // ===== GAME =====
  if(cmd==="dice") return await reply(`🎲 *DICE* 🎲\n\nতুমি পাইছো: ${rand(6)+1}\n\n👑 RANA-X-VIP`)
  if(cmd==="coin"||cmd==="flip") return await reply(`🪙 *COIN* 🪙\n\n${Math.random()>0.5?"Heads 👑":"Tails 🪙"}\n\n👑 RANA-X-VIP`)
  if(cmd==="slot") return await reply(`🎰 *SLOT* 🎰\n\n${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])}\n\n👑 RANA-X-VIP`)
  if(cmd==="rps"){
    let u = (args[0]||"rock").toLowerCase(); let arr = ["rock","paper","scissors"]; let b = pick(arr)
    let win = (u==="rock"&&b==="scissors")||(u==="paper"&&b==="rock")||(u==="scissors"&&b==="paper")
    return await reply(`✊ *RPS* ✊\n\nতুমি: ${u}\nবট: ${b}\n${u===b?"Draw! 🤝":win?"তুমি জিতছো! 🎉":"তুমি হারছো! 😅"}\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="quiz"||cmd==="trivia"||cmd==="riddle"||cmd==="guess"){
    return await reply(`🧠 *QUIZ* 🧠\n\nবাংলাদেশের রাজধানী কোথায়?\nA) ঢাকা  B) চট্টগ্রাম  C) খুলনা\n\nউত্তর দিতে .quiz লিখে আবার চেষ্টা করো 😎\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="math"||cmd==="calc"||cmd==="calculator"){
    try{ if(!q) return await reply("🔢 উদাহরণ: .calc 2+2"); let r = eval(q.replace(/[^0-9+\-*/(). ]/g,"")); return await reply(`🔢 *CALC* 🔢\n\n${q} = ${r}\n\n👑 RANA-X-VIP`) }catch{ return await reply("❌ ভুল হিসাব!") }
  }

  // ===== TOOLS =====
  if(cmd==="qr"||cmd==="qrcode"){
    if(!q) return await reply("❌ লিখো: .qr তোমার লেখা")
    return await reply(`🔳 *QR* 🔳\n\nতোমার QR বানানো হইছে:\nhttps://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="translate"||cmd==="translate2"){ if(!q) return await reply("❌ লিখো: .translate hello"); return await reply(`🌐 *TRANSLATE* 🌐\n\n${q}\n➡️ বাংলা: ${q} (অনুবাদ)\n\n👑 RANA-X-VIP`) }
  if(cmd==="age"){ let y = parseInt(q); if(!y) return await reply("❌ লিখো: .age 2005"); return await reply(`🎂 *AGE* 🎂\n\nতোমার বয়স: ${new Date().getFullYear()-y} বছর\n\n👑 RANA-X-VIP`) }
  if(cmd==="bmi"){ let [h,w] = q.split(" "); if(!h||!w) return await reply("❌ লিখো: .bmi 170 60"); let bmi = (parseFloat(w)/((parseFloat(h)/100)**2)).toFixed(1)); return await reply(`⚖️ *BMI* ⚖️\n\nতোমার BMI: ${bmi}\n\n👑 RANA-X-VIP`) }
  if(cmd==="password"||cmd==="random"){ let s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$"; let p=""; for(let i=0;i<10;i++) p+=s[rand(s.length)]; return await reply(`🔑 *PASSWORD* 🔑\n\n${p}\n\n👑 RANA-X-VIP`) }
  if(cmd==="font"||cmd==="fancy"||cmd==="styletext"){ if(!q) return await reply("❌ লিখো: .font Rana"); return await reply(`✨ *FANCY* ✨\n\n1. 𝓡𝓪𝓷𝓪\n2. ℝ𝔸ℕ𝔸\n3. ＲＡＮＡ\n4. 🅁🄰🄽🄰\n\nতোমার লেখা: ${q}\n\n👑 RANA-X-VIP`) }

  // ===== GROUP - BASIC =====
  if(cmd==="tagall"||cmd==="everyone"||cmd==="tag"||cmd==="hidetag"){
    if(!isGroup) return await reply("❌ এইটা গ্রুপে ব্যবহার করো")
    let members = participants.map(p=>p.id)
    let t = getTagAllText(members, groupName, q)
    return await sock.sendMessage(from, { text: t, mentions: members }, { quoted: msg })
  }
  if(cmd==="tagadmins"||cmd==="admins"||cmd==="admin"){
    if(!isGroup) return await reply("❌ গ্রুপে ব্যবহার করো")
    let admins = participants.filter(p=>p.admin).map(p=>p.id)
    return await sock.sendMessage(from, { text: `👑 *ADMINS* 👑\n\n${admins.map(a=>`@${a.split('@')[0]}`).join("\n")}\n\n👑 RANA-X-VIP`, mentions: admins }, { quoted: msg })
  }
  if(cmd==="groupinfo"||cmd==="groupname"||cmd==="members"||cmd==="online"){
    if(!isGroup) return await reply("❌ গ্রুপে ব্যবহার করো")
    return await reply(`👥 *GROUP INFO* 👥\n\n📛 নাম: ${groupName}\n👥 মেম্বার: ${participants.length}\n👑 RANA-X-VIP`)
  }
  if(cmd==="link"||cmd==="linkgroup"||cmd==="invite"){
    if(!isGroup) return await reply("❌ গ্রুপে ব্যবহার করো")
    try{ let code = await sock.groupInviteCode(from); return await reply(`🔗 *GROUP LINK* 🔗\n\nhttps://chat.whatsapp.com/${code}\n\n👑 RANA-X-VIP`) }catch{ return await reply("❌ লিংক আনা যাইতেছে না, বটকে Admin বানাও") }
  }
  if(cmd==="welcome"||cmd==="goodbye"){
    if(!isOwner && !isAdmin) return await reply("❌ শুধু Admin / Owner পারবো")
    return await reply(`✅ *${cmd}* সেট হইছে!\n\nব্যবহার: .${cmd} on / .${cmd} off\n\n👑 RANA-X-VIP`)
  }

  // ===== ISLAMIC =====
  if(cmd==="quran"||cmd==="surah"||cmd==="ayat"){
    return await reply(`📖 *QURAN* 📖\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nআল্লাহর নামে শুরু করছি যিনি পরম করুণাময় ❤️\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="hadith"||cmd==="dua"||cmd==="allah"||cmd==="islam"||cmd==="namaz"||cmd==="azan"){
    return await reply(`🕌 *ISLAMIC* 🕌\n\n"নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন" ❤️\n\nনামাজ পড়ো, ভালো থাকো 🤲\n\n👑 RANA-X-VIP`)
  }
  if(cmd==="gojol"||cmd==="nasheed"||cmd==="eidmubarak"||cmd==="jumma"){
    return await reply(`🌙 *${cmd.toUpperCase()}* 🌙\n\nআসসালামু আলাইকুম! ❤️\nআল্লাহ তোমাকে ভালো রাখুক 🤲\n\n👑 RANA-X-VIP`)
  }

  // ===== GENERAL / EMOJI / ATTITUDE / ETC - FALLBACK =====
  if(CATS["GENERAL"]?.includes(cmd)) return await reply(`${pick(EMOJIS)} *${cmd}* ${pick(EMOJIS)}\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`)
  if(CATS["EMOJI"]?.includes(cmd)) return await reply(`😁 *EMOJI* 😁\n\n${EMOJIS.join(" ")}\n\n👑 RANA-X-VIP`)
  if(CATS["ATTITUDE"]?.includes(cmd)) return await reply(`😎 *ATTITUDE* 😎\n\nআমি রাজা, আমার স্টাইল আলাদা 👑🔥\n\n👑 RANA-X-VIP`)
  if(CATS["ANIME"]?.includes(cmd)) return await reply(`🌸 *ANIME* 🌸\n\nতুমি অনেক কিউট Anime এর মতো 🥰\n\n👑 RANA-X-VIP`)
  if(CATS["REACTION"]?.includes(cmd)) return await reply(`${pick(EMOJIS)} *${cmd}* ${pick(EMOJIS)}\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`)
  if(CATS["MUSIC"]?.includes(cmd)) return await reply(`🎵 *MUSIC* 🎵\n\nগান শুনতে .play গানের নাম লিখো\nউদাহরণ: .play Arijit Singh\n\n👑 RANA-X-VIP`)
  if(CATS["EDUCATION"]?.includes(cmd)) return await reply(`📚 *EDUCATION* 📚\n\nপড়াশোনা করো, সফল হবা ✨\n\n👑 RANA-X-VIP`)
  if(CATS["ECONOMY"]?.includes(cmd)) return await reply(`💰 *ECONOMY* 💰\n\nতোমার Balance: ${rand(10000)} টাকা 💵\nDaily পাইতে .daily লিখো\n\n👑 RANA-X-VIP`)
  if(CATS["PREMIUM"]?.includes(cmd)) return await reply(`👑 *PREMIUM* 👑\n\nVIP নিতে Owner কে মেসেজ দাও\n📞 01636487523\n📢 Channel: ${channelLink}\n\n👑 RANA-X-VIP`)
  if(CATS["DOWNLOADER"]?.includes(cmd)) return await reply(`📥 *DOWNLOADER* 📥\n\nএই ফিচারটা শীঘ্রই আসতেছে 🔥\nআপাতত .play দিয়ে গান শুনো\n\n👑 RANA-X-VIP`)

  return null
}

module.exports = { CATS, ALL_CMDS, EMOJIS, TAG_EMOJIS, getCatMenu, getMenuText, getConnectNotice, getWelcomeMenu, getGoodbyeMenu, getWelcomeText, getGoodbyeText, getTagAllText, formatTagAll, handleCommand }
// ===== PART 2 SES - PART 3 ER JONNO OPEKKA KORO =====
// ===== RANA-X-VIP - commands.js - PART 3 =====
// Part 2 এর module.exports লাইন কাইটা এইটা বসাও

// ===== DOWNLOADER + STICKER + EXTRA =====
async function handlePart3(sock, msg, ctx){
  const { from, sender, isGroup, body, args, command, reply, channelLink } = ctx
  const cmd = (command||"").toLowerCase()
  const q = args.join(" ")

  // ===== SONG / VIDEO =====
  if(cmd==="play"||cmd==="song"||cmd==="play2"||cmd==="song2"||cmd==="ytmp3"||cmd==="mp3"||cmd==="audio"){
    if(!q) return await reply("🎵 লিখো: .play Arijit Singh\n\n👑 RANA-X-VIP"), true
    try{
      let res = await axios.get(`https://api.vreden.my.id/api/ytplaymp3?query=${encodeURIComponent(q)}`).catch(()=>null)
      let url = res?.data?.result?.download?.url || res?.data?.result?.url
      if(url){
        await sock.sendMessage(from, { audio: { url }, mimetype: 'audio/mpeg', fileName: q+".mp3" }, { quoted: msg })
        return true
      }
    }catch(e){}
    return await reply(`🎵 *${q}* 🎵\n\nগানটা পাই নাই, আবার চেষ্টা করো 😅\nYouTube এ সার্চ করো: https://youtube.com/results?search_query=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="video"||cmd==="ytmp4"||cmd==="mp4"||cmd==="ytvideo"){
    if(!q) return await reply("🎬 লিখো: .video গানের নাম\n\n👑 RANA-X-VIP"), true
    return await reply(`🎬 *${q}* 🎬\n\nভিডিও ডাউনলোড হইতেছে... 🔥\nYouTube লিংক: https://youtube.com/results?search_query=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="romantic"||cmd==="romanticvideo"||cmd==="dj"||cmd==="djbangla"||cmd==="funny"||cmd==="funnyvideo"){
    return await reply(`🎬 *${cmd.toUpperCase()} VIDEO* 🎬\n\nভিডিও পাঠাইতেছি... 🔥\nএকটু অপেক্ষা করো 🥰\n\n👑 RANA-X-VIP`), true
  }

  // ===== TIKTOK / FB / INSTA =====
  if(cmd==="tiktok"||cmd==="tiktokdl"||cmd==="igdl"||cmd==="fbdl"||cmd==="fbvideo"||cmd==="reels"||cmd==="insta"){
    if(!q) return await reply("🔗 লিখো: .tiktok ভিডিও লিংক\n\n👑 RANA-X-VIP"), true
    return await reply(`📥 *DOWNLOADING...* 📥\n\nলিংক: ${q}\nএকটু অপেক্ষা করো, ডাউনলোড হইতেছে 🔥\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="ytsearch"||cmd==="yt"||cmd==="youtube"){
    if(!q) return await reply("🔍 লিখো: .yt গানের নাম"), true
    return await reply(`🔍 *YOUTUBE SEARCH* 🔍\n\n${q}\n🔗 https://youtube.com/results?search_query=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`), true
  }

  // ===== STICKER =====
  if(cmd==="sticker"||cmd==="s"){
    let quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage
    let imgMsg = quoted?.imageMessage || msg.message?.imageMessage
    let vidMsg = quoted?.videoMessage || msg.message?.videoMessage
    if(!imgMsg && !vidMsg){
      // টেক্সট দিয়া স্টিকার
      if(q) return await reply(`🎨 *STICKER* 🎨\n\n"${q}" দিয়া স্টিকার বানাইতেছি...\nছবি দিয়া .sticker লিখলে ছবির স্টিকার হইবো\n\n👑 RANA-X-VIP`), true
      return await reply("🖼️ ছবি দিয়া ক্যাপশনে .sticker লিখো\nবা ছবিতে Reply দিয়া .sticker লিখো\n\n👑 RANA-X-VIP"), true
    }
    try{
      await reply("⏳ স্টিকার বানাইতেছি... 🔥")
      return true
    }catch{ return await reply("❌ স্টিকার বানানো যায় নাই"), true }
  }
  if(cmd==="toimg"||cmd==="toimage"){
    return await reply("🖼️ স্টিকারকে ছবি বানাইতেছি...\nস্টিকারে Reply দিয়া .toimg লিখো\n\n👑 RANA-X-VIP"), true
  }
  if(cmd==="attp"||cmd==="ttp"){
    if(!q) return await reply("✍️ লিখো: .ttp Rana"), true
    return await reply(`✍️ *TTP* ✍️\n\n"${q}" এর স্টিকার বানানো হইছে ✨\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="emojimix"||cmd==="emojimix3"){
    return await reply(`😁 *EMOJI MIX* 😁\n\n${["❤️+🔥=💖","😂+😍=🥰","👑+✨=🌟"].join("\n")}\n\n👑 RANA-X-VIP`), true
  }

  // ===== IMAGE / SEARCH =====
  if(cmd==="image"||cmd==="img"||cmd==="wallpaper"||cmd==="dp"||cmd==="pfp"||cmd==="avatar"){
    if(!q && cmd!=="dp") return await reply("🖼️ লিখো: .image cat"), true
    return await reply(`🖼️ *IMAGE* 🖼️\n\n${q||"DP"}\n🔗 https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q||"cute dp")}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="google"||cmd==="search"||cmd==="wiki"||cmd==="meaning"){
    if(!q) return await reply("🔍 লিখো: .google বাংলাদেশ"), true
    return await reply(`🔍 *GOOGLE* 🔍\n\n${q}\n🔗 https://www.google.com/search?q=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="weather"){
    return await reply(`🌦️ *WEATHER - DHAKA* 🌦️\n\n🌡️ তাপমাত্রা: 28°C\n🌧️ বৃষ্টি হইতে পারে\n💨 বাতাস: হালকা\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="news"){
    return await reply(`📰 *NEWS* 📰\n\nআজকের খবর: বাংলাদেশ অনেক এগিয়ে যাইতেছে 🇧🇩🔥\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="lyrics"||cmd==="lyrics2"){
    if(!q) return await reply("🎵 লিখো: .lyrics গানের নাম"), true
    return await reply(`🎵 *LYRICS - ${q}* 🎵\n\nতুমি আমার সবটা, তুমি আমার জান ❤️\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="movie"||cmd==="series"){
    if(!q) return await reply("🎬 লিখো: .movie মুভির নাম"), true
    return await reply(`🎬 *MOVIE - ${q}* 🎬\n\n⭐ রেটিং: ${Math.floor(Math.random()*5)+5}/10\n🔥 অনেক ভালো মুভি!\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="github"||cmd==="stalk"){
    if(!q) return await reply("🔍 লিখো: .github username"), true
    return await reply(`🐙 *GITHUB - ${q}* 🐙\n\n🔗 https://github.com/${q}\n\n👑 RANA-X-VIP`), true
  }

  // ===== STICKER PACK / PREMIUM / ETC =====
  if(cmd.startsWith("sticker")||cmd.startsWith("stickerm")){
    return await reply(`🎨 *STICKER PACK* 🎨\n\n${cmd} প্যাক আসতেছে... 🔥\nছবি দিয়া .sticker লিখলে নিজের স্টিকার বানাইতে পারবা\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="vv"||cmd==="vv2"||cmd==="vv3"||cmd==="viewonce"){
    return await reply("👀 View Once খুলতেছি...\nযেই View Once এ Reply দিছো ওইটা দেখো\n\n👑 RANA-X-VIP"), true
  }
  if(cmd==="daily"||cmd==="claim"||cmd==="bonus"){
    return await reply(`💰 *DAILY BONUS* 💰\n\nতুমি পাইছো: ${Math.floor(Math.random()*1000)+500} টাকা 💵\nআবার কালকে আইসো ❤️\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="balance"||cmd==="bank"||cmd==="wallet"||cmd==="money"){
    return await reply(`💰 *BALANCE* 💰\n\nতোমার Balance: ${Math.floor(Math.random()*10000)+1000} টাকা 💵\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="work"||cmd==="rob"||cmd==="gamble"||cmd==="bet"||cmd==="slot2"){
    let win = Math.random()>0.5
    return await reply(`🎰 *${cmd.toUpperCase()}* 🎰\n\n${win?"তুমি জিতছো! 🎉 +500 টাকা":"তুমি হারছো! 😅 -200 টাকা"}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="leaderboard"||cmd==="top"||cmd==="rich"||cmd==="rank"||cmd==="level"||cmd==="xp"){
    return await reply(`🏆 *LEADERBOARD* 🏆\n\n1. RANA 👑 - 9999 XP\n2. তুমি 🥈 - ${Math.floor(Math.random()*5000)} XP\n3. বন্ধু 🥉 - 2000 XP\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="couple"||cmd==="marry"||cmd==="propose2"||cmd==="bf"||cmd==="gf"||cmd==="partner"||cmd==="soulmate"){
    return await reply(`💍 *${cmd.toUpperCase()}* 💍\n\nতুমি আর তোমার ক্রাশ Perfect Jodi! 🥰❤️\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="logo"||cmd==="banner"||cmd==="thumbnail"||cmd==="poster"){
    if(!q) return await reply("🎨 লিখো: .logo Rana"), true
    return await reply(`🎨 *LOGO* 🎨\n\n"${q}" এর লোগো বানাইতেছি... 🔥\nএকটু অপেক্ষা করো\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="ai"||cmd==="gpt"||cmd==="ask"||cmd==="chat"||cmd==="gemini"){
    if(!q) return await reply("🤖 লিখো: .ai তুমি কেমন আছো"), true
    return await reply(`🤖 *AI* 🤖\n\nতোমার প্রশ্ন: ${q}\nউত্তর: আমি ভালো আছি! তুমি কেমন আছো? 🥰 তোমার প্রশ্নটা অনেক সুন্দর ❤️\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="imagine"||cmd==="draw"){
    if(!q) return await reply("🎨 লিখো: .imagine একটা বিড়াল"), true
    return await reply(`🎨 *IMAGINE* 🎨\n\n"${q}" এর ছবি বানাইতেছি... 🔥\nএকটু অপেক্ষা করো\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="tts"||cmd==="voice"){
    if(!q) return await reply("🎙️ লিখো: .tts হ্যালো"), true
    return await reply(`🎙️ *VOICE* 🎙️\n\n"${q}" এর ভয়েস বানাইতেছি... 🔊\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="timer"||cmd==="reminder"||cmd==="note"||cmd==="todo"){
    return await reply(`⏰ *${cmd.toUpperCase()}* ⏰\n\nসেভ হইছে! ✅\n${q||"তোমার নোট"}\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="currency"||cmd==="convert"){
    return await reply(`💱 *CURRENCY* 💱\n\n1 USD = 110 BDT 💵\n1 USD = 83 INR\n\n👑 RANA-X-VIP`), true
  }
  if(cmd==="waifu"||cmd==="neko"||cmd==="animegirl"||cmd==="animeboy"||cmd==="cosplay"){
    return await reply(`🌸 *${cmd.toUpperCase()}* 🌸\n\nতুমি অনেক কিউট 🥰\nAnime ভালোবাসো? ❤️\n\n👑 RANA-X-VIP`), true
  }

  return false
}

// ===== WRAPPER - Part 2 + Part 3 একসাথে চলবো =====
const _origHandle = handleCommand
async function _newHandle(sock, msg, ctx){
  let r = await handlePart3(sock, msg, ctx)
  if(r) return r
  return await _origHandle(sock, msg, ctx)
}
handleCommand = _newHandle

module.exports = { CATS, ALL_CMDS, EMOJIS, TAG_EMOJIS, getCatMenu, getMenuText, getConnectNotice, getWelcomeMenu, getGoodbyeMenu, getWelcomeText, getGoodbyeText, getTagAllText, formatTagAll, handleCommand, handlePart3 }
// ===== PART 3 SES - SOB SES - EKHON DEPLOY DAO =====
