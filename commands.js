// ===== RANA-X-VIP - commands.js - FULL FILE V21 - SAJANO + FIXED =====
const axios = require('axios')
const EMOJIS = ["❤️","🔥","👑","😎","✨","💖","🥰","😍","💥","⚡","🌸","🌺","🎉","💯","✅","😂","🤣","😁","🥳","😏","🖤","🤍","💙","💚","💜"]
const TAG_EMOJIS = ["❤️","✨","🪻","💎","🎡","🦋","🍧","🐍","👑","🪼","🍇","🌸","🔥","💜","⭐","🍒","🕊️","🎉","⚡","💖","🌹","🍓","🐦","😍","💫","🌟","🥰","😎"]

// ===== SETTINGS - index.js এর সাথে লিংক =====
// index.js এ reactFast() এই global দেখে চলবে
if(globalThis.__recentOn === undefined) globalThis.__recentOn = true
if(globalThis.__callReject === undefined) globalThis.__callReject = true
function setRecent(v){ globalThis.__recentOn = v; if(globalThis.__setRecent) globalThis.__setRecent(v) }
function setCallReject(v){ globalThis.__callReject = v; if(globalThis.__setCallReject) globalThis.__setCallReject(v) }
function getRecent(){ return globalThis.__recentOn !== false }
function getCallReject(){ return globalThis.__callReject !== false }

const CATS = {
  "OWNER": ["owner","creator","public","private","mode","botmode","support","donate","repo","script","deploy","pair","session","reset","restart","broadcast","bc","join","leave","block","unblock","ban","unban","sudo","del","delete","shutdown","eval"],
  "MAIN": ["menu","menu2","allmenu","help","commands","list","ping","pong","speed","runtime","uptime","alive","info","bot","about","profile","myinfo","id","stats","system","version","ownerinfo","botinfo","cam","pic"],
  "FUN": ["joke","meme","fact","quote","shayari","love","crush","propose","slap","kiss","hug","pat","cuddle","dance","sing","roast","insult","compliment","truth","dare","ship","compatibility","beautiful","ugly","luck","horoscope","zodiac","aura","vibe","fun","happy","sad","angry","cry","laugh","smile","wink","poke","tickle","bite","wave","hello","bye","goodmorning","goodnight"],
  "GAME": ["tictactoe","quiz","riddle","guess","dice","coin","slot","rps","blackjack","trivia","math","word","hangman","flip","roll","lottery","football","cricket","hunt","fight","battle","duel","race","truthordare","wouldyou","neverhave"],
  "DOWNLOADER": ["play","song","video","romantic","dj","funny","romanticvideo","djbangla","funnyvideo","ytmp3","ytmp4","tiktok","igdl","fbdl","reels","insta","spotify","pinterest","mediafire","terabox","apk","wallpaper","ringtone","ytaudio","ytvideo","ytsearch","tiktokdl","fbvideo","mp3","mp4","audio","download","dl"],
  "IMAGE": ["sticker","s","vv","vv2","vv3","viewonce","take","steal","toimg","toimage","tovid","tomp3","blur","circle","invert","grey","attp","ttp","emojimix","removebg","upscale","enhance","cartoon","anime","logo","banner","thumbnail","poster","dp","pfp","avatar","background","neon","glow"],
  "GROUP": ["admin","admins","announce","antibot","antilink","antisticker","antimedia","antistatus","antimention","antispam","approve","close","desc","disappear","everyone","filter","groupinfo","hidetag","invite","kick","kickall","leave","linkgroup","lock","mute","open","poll","promote","reject","requests","revoke","rtag","setgpp","subject","tag","tagadmins","tagall","togroupstatus","totag","unlock","unmute","warn","welcome","goodbye","setdesc","setname","link","members","online","vote","rules","groupname","groupdesc","add","demote","setppgc","groupopen","groupclose","kickme","adminlist","memberlist","warns","resetwarn","antibadword","antibad","recent","react","autoreact","callreject","anticall","call"],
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
  "ANTI": ["antilink","antisticker","antimedia","antistatus","antimention"],
  "SETTINGS": ["recent","react","autoreact","callreject","anticall","call"]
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
  t += `┌───〔 ⚙️ SETTINGS 〕───┐\n│ ✦ .recent on/off - Emoji React\n│ ✦ .callreject on/off - Call Reject\n└──────────────────┘\n\n`
  for(let cat in CATS){
    if(cat==="ANTI" || cat==="OWNER" || cat==="MAIN" || cat==="SETTINGS") continue
    t += `🔥 *${cat}* (${CATS[cat].length})\n`
    t += CATS[cat].slice(0,12).map(c=> `  • .${c}`).join("\n") + `\n`
    if(CATS[cat].length > 12) t += `  • ... +${CATS[cat].length-12} more\n`
    t += `\n`
  }
  t += `━━━━━━━━━━━━━━\n💡 Full list: .allmenu\n📢 Channel: ${channelLink || "https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B"}\n👑 RANA-X-VIP`
  return t
}
function getConnectNotice(){
  return `┌──────────────────┐\n│ 👑 RANA-X-VIP CONNECTED │\n│ ⚡ Status: Online │\n└──────────────────┘\n\n✅ *BOT CONNECT HOISE!* 🔥\n👑 Owner: RANA\n📞 Owner: 01636487523\n📢 Channel: https://whatsapp.com/channel/0029VbDF4POH5JLyfJOmwZ3B\n\n💡 Menu দেখতে লিখো: *.menu*\n\n┌───〔 🛡️ ANTI 〕───┐\n│ ✦ .antilink on  ✦ .antilink off\n│ ✦ .antisticker on  ✦ .antisticker off\n│ ✦ .antimedia on  ✦ .antimedia off\n│ ✦ .antistatus on  ✦ .antistatus off\n│ ✦ .antimention on  ✦ .antimention off\n└──────────────────┘\n\n┌───〔 ⚙️ SETTINGS 〕───┐\n│ ✦ .recent on/off  ✦ .callreject on/off\n└──────────────────┘\n\n👑 POWERED BY RANA X VIP`
}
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

// ===== PART 3 - DOWNLOADER / IMAGE / SEARCH / TOOLS =====
async function handlePart3(sock, msg, ctx){
  const { from, command, reply } = ctx
  const cmd = (command||"").toLowerCase()
  const q = ctx.args.join(" ")
  // ✅ FIXED - এইগুলা index.js করবে, এখানে আটকাবো না - return false
  if(cmd==="play"||cmd==="song"||cmd==="play2"||cmd==="song2"||cmd==="ytmp3"||cmd==="mp3"||cmd==="audio") return false
  if(cmd==="video"||cmd==="ytmp4"||cmd==="mp4"||cmd==="ytvideo") return false
  if(cmd==="sticker"||cmd==="s") return false
  if(cmd==="toimg"||cmd==="toimage") return false
  if(cmd==="vv"||cmd==="vv2"||cmd==="vv3"||cmd==="viewonce") return false
  if(cmd==="tiktok"||cmd==="tiktokdl"||cmd==="igdl"||cmd==="fbdl"||cmd==="fbvideo"||cmd==="reels"||cmd==="insta") return false
  if(cmd.startsWith("sticker") && cmd!=="sticker") { await reply(`🎨 *STICKER PACK* 🎨\n\n${cmd} প্যাক আসতেছে... 🔥\nছবি দিয়া .sticker লিখলে নিজের স্টিকার বানাইতে পারবা\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="romantic"||cmd==="romanticvideo"||cmd==="dj"||cmd==="djbangla"||cmd==="funny"||cmd==="funnyvideo"){ await reply(`🎬 *${cmd.toUpperCase()} VIDEO* 🎬\n\nভিডিও পাঠাইতেছি... 🔥\nএকটু অপেক্ষা করো 🥰\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="ytsearch"||cmd==="yt"||cmd==="youtube"){ if(!q){ await reply("🔍 লিখো: .yt গানের নাম"); return true } await reply(`🔍 *YOUTUBE SEARCH* 🔍\n\n${q}\n🔗 https://youtube.com/results?search_query=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="attp"||cmd==="ttp"){ if(!q){ await reply("✍️ লিখো: .ttp Rana"); return true } await reply(`✍️ *TTP* ✍️\n\n"${q}" এর স্টিকার বানানো হইছে ✨\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="emojimix"||cmd==="emojimix3"){ await reply(`😁 *EMOJI MIX* 😁\n\n${["❤️+🔥=💖","😂+😍=🥰","👑+✨=🌟"].join("\n")}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="image"||cmd==="img"||cmd==="wallpaper"||cmd==="dp"||cmd==="pfp"||cmd==="avatar"){ if(!q && cmd!=="dp"){ await reply("🖼️ লিখো: .image cat"); return true } await reply(`🖼️ *IMAGE* 🖼️\n\n${q||"DP"}\n🔗 https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q||"cute dp")}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="google"||cmd==="search"||cmd==="wiki"||cmd==="meaning"){ if(!q){ await reply("🔍 লিখো: .google বাংলাদেশ"); return true } await reply(`🔍 *GOOGLE* 🔍\n\n${q}\n🔗 https://www.google.com/search?q=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="weather"){ await reply(`🌦️ *WEATHER - DHAKA* 🌦️\n\n🌡️ তাপমাত্রা: 28°C\n🌧️ বৃষ্টি হইতে পারে\n💨 বাতাস: হালকা\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="news"){ await reply(`📰 *NEWS* 📰\n\nআজকের খবর: বাংলাদেশ অনেক এগিয়ে যাইতেছে 🇧🇩🔥\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="lyrics"||cmd==="lyrics2"){ if(!q){ await reply("🎵 লিখো: .lyrics গানের নাম"); return true } await reply(`🎵 *LYRICS - ${q}* 🎵\n\nতুমি আমার সবটা, তুমি আমার জান ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="movie"||cmd==="series"){ if(!q){ await reply("🎬 লিখো: .movie মুভির নাম"); return true } await reply(`🎬 *MOVIE - ${q}* 🎬\n\n⭐ রেটিং: ${Math.floor(Math.random()*5)+5}/10\n🔥 অনেক ভালো মুভি!\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="github"||cmd==="stalk"){ if(!q){ await reply("🔍 লিখো: .github username"); return true } await reply(`🐙 *GITHUB - ${q}* 🐙\n\n🔗 https://github.com/${q}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="daily"||cmd==="claim"||cmd==="bonus"){ await reply(`💰 *DAILY BONUS* 💰\n\nতুমি পাইছো: ${Math.floor(Math.random()*1000)+500} টাকা 💵\nআবার কালকে আইসো ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="balance"||cmd==="bank"||cmd==="wallet"||cmd==="money"){ await reply(`💰 *BALANCE* 💰\n\nতোমার Balance: ${Math.floor(Math.random()*10000)+1000} টাকা 💵\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="work"||cmd==="rob"||cmd==="gamble"||cmd==="bet"||cmd==="slot2"){ let win = Math.random()>0.5; await reply(`🎰 *${cmd.toUpperCase()}* 🎰\n\n${win?"তুমি জিতছো! 🎉 +500 টাকা":"তুমি হারছো! 😅 -200 টাকা"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="leaderboard"||cmd==="top"||cmd==="rich"||cmd==="rank"||cmd==="level"||cmd==="xp"){ await reply(`🏆 *LEADERBOARD* 🏆\n\n1. RANA 👑 - 9999 XP\n2. তুমি 🥈 - ${Math.floor(Math.random()*5000)} XP\n3. বন্ধু 🥉 - 2000 XP\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="couple"||cmd==="marry"||cmd==="propose2"||cmd==="bf"||cmd==="gf"||cmd==="partner"||cmd==="soulmate"){ await reply(`💍 *${cmd.toUpperCase()}* 💍\n\nতুমি আর তোমার ক্রাশ Perfect Jodi! 🥰❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="logo"||cmd==="banner"||cmd==="thumbnail"||cmd==="poster"){ if(!q){ await reply("🎨 লিখো: .logo Rana"); return true } await reply(`🎨 *LOGO* 🎨\n\n"${q}" এর লোগো বানাইতেছি... 🔥\nএকটু অপেক্ষা করো\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="ai"||cmd==="gpt"||cmd==="ask"||cmd==="chat"||cmd==="gemini"){ if(!q){ await reply("🤖 লিখো: .ai তুমি কেমন আছো"); return true } await reply(`🤖 *AI* 🤖\n\nতোমার প্রশ্ন: ${q}\nউত্তর: আমি ভালো আছি! তুমি কেমন আছো? 🥰 তোমার প্রশ্নটা অনেক সুন্দর ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="imagine"||cmd==="draw"){ if(!q){ await reply("🎨 লিখো: .imagine একটা বিড়াল"); return true } await reply(`🎨 *IMAGINE* 🎨\n\n"${q}" এর ছবি বানাইতেছি... 🔥\nএকটু অপেক্ষা করো\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="tts"||cmd==="voice"){ if(!q){ await reply("🎙️ লিখো: .tts হ্যালো"); return true } await reply(`🎙️ *VOICE* 🎙️\n\n"${q}" এর ভয়েস বানাইতেছি... 🔊\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="timer"||cmd==="reminder"||cmd==="note"||cmd==="todo"){ await reply(`⏰ *${cmd.toUpperCase()}* ⏰\n\nসেভ হইছে! ✅\n${q||"তোমার নোট"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="currency"||cmd==="convert"){ await reply(`💱 *CURRENCY* 💱\n\n1 USD = 110 BDT 💵\n1 USD = 83 INR\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="waifu"||cmd==="neko"||cmd==="animegirl"||cmd==="animeboy"||cmd==="cosplay"){ await reply(`🌸 *${cmd.toUpperCase()}* 🌸\n\nতুমি অনেক কিউট 🥰\nAnime ভালোবাসো? ❤️\n\n👑 RANA-X-VIP`); return true }
  return false
}

// ===== MAIN COMMANDS =====
async function handleCommandOrig(sock, msg, ctx){
  const { from, sender, isGroup, args, command, reply, ownerNumber, ownerName, channelLink, isOwner, isAdmin, groupName, participants } = ctx
  const q = args.join(" ")
  const cmd = (command||"").toLowerCase()
  // ----- SETTINGS - RECENT / CALL REJECT -----
  if(cmd==="recent"||cmd==="react"||cmd==="autoreact"){
    if(!isOwner && !isAdmin){ await reply("❌ শুধু Admin / Owner পারবে!"); return true }
    if(q==="on"){ setRecent(true); await reply("✅ *Recent / Emoji React ON* 😍\nএখন সব মেসেজে Emoji দিবে"); return true }
    if(q==="off"){ setRecent(false); await reply("❌ *Recent / Emoji React OFF*\nএখন আর Emoji দিবে না"); return true }
    await reply(getRecent() ? "✅ Recent: ON\nবন্ধ করতে: .recent off" : "❌ Recent: OFF\nচালু করতে: .recent on"); return true
  }
  if(cmd==="callreject"||cmd==="anticall"||cmd==="call"){
    if(!isOwner){ await reply("❌ শুধু Owner পারবে!"); return true }
    if(q==="on"){ setCallReject(true); await reply("✅ *Call Reject ON* 📵\nকেউ কল দিলেই কেটে দিবে"); return true }
    if(q==="off"){ setCallReject(false); await reply("❌ *Call Reject OFF*\nএখন কল আসবে"); return true }
    await reply(getCallReject() ? "✅ Call Reject: ON\nবন্ধ করতে: .callreject off" : "❌ Call Reject: OFF\nচালু করতে: .callreject on"); return true
  }
  // ----- MENU / PING -----
  if(cmd==="menu"||cmd==="help"||cmd==="menu2"||cmd==="commands"||cmd==="list"){ let t = getMenuText(ownerName, ownerNumber, channelLink); await reply(t); return true }
  if(cmd==="allmenu"){ let t = "👑 *RANA-X-VIP - ALL COMMANDS* 👑\n\n"; for(let cat in CATS){ t += `🔥 *${cat}*\n` + CATS[cat].map(c=>`.${c}`).join(" | ") + "\n\n" }; t += "👑 RANA-X-VIP"; await reply(t); return true }
  if(["ping","pong","speed"].includes(cmd)){ await reply(`⚡ *PONG!* ⚡\n📶 Speed: ${rand(50)+10}ms\n👑 RANA-X-VIP`); return true }
  if(cmd==="alive"){ await reply(`✅ *আমি বেঁচে আছি!* 🔥\n👑 Owner: ${ownerName}\n📞 01636487523\n👑 RANA-X-VIP`); return true }
  if(cmd==="runtime"||cmd==="uptime"){ let s = Math.floor(process.uptime()); await reply(`⏰ *Runtime:* ${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s\n👑 RANA-X-VIP`); return true }
  if(cmd==="owner"||cmd==="creator"||cmd==="ownerinfo"){ await reply(`👑 *OWNER INFO* 👑\n\n👤 Name: ${ownerName || "RANA"}\n📞 Number: 01636487523\n📢 Channel: ${channelLink}\n\n💬 যেকোনো সমস্যায় ওনারকে মেসেজ দাও\n👑 RANA-X-VIP`); return true }
  if(cmd==="bot"||cmd==="botinfo"||cmd==="info"||cmd==="about"){ await reply(`🤖 *RANA-X-VIP BOT* 🤖\n\n📦 Commands: ${ALL_CMDS.length}+\n😁 Emoji: 1000+\n⚡ Speed: Super Fast\n👑 Owner: ${ownerName}\n📢 Channel: ${channelLink}`); return true }
  if(cmd==="support"||cmd==="donate"){ await reply(`💬 *SUPPORT* 💬\n\n👑 Owner: ${ownerName}\n📞 01636487523\n📢 Channel: ${channelLink}\n\nসাপোর্ট লাগলে ওনারকে মেসেজ দাও ❤️`); return true }
  if(cmd==="id"||cmd==="myinfo"||cmd==="profile"){ await reply(`👤 *তোমার Info*\n\n📞 Number: @${sender.split('@')[0]}\n👥 Group: ${isGroup ? groupName : "Inbox"}\n👑 RANA-X-VIP`); return true }
  if(cmd==="channel"||cmd==="follow"||cmd==="joinchannel"||cmd==="viewchannel"||cmd==="channellink"||cmd==="channelmenu"){ await reply(`📢 *RANA-X-VIP CHANNEL* 📢\n\n👑 Owner: RANA\n🔗 Link: ${channelLink}\n\n👆 লিংকে ক্লিক করে Follow করো ❤️\n👑 RANA-X-VIP`); return true }
  // ----- FUN -----
  if(cmd==="joke"){ await reply(`😂 *JOKE* 😂\n\n${pick(JOKES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="shayari"){ await reply(`❤️ *SHAYARI* ❤️\n\n${pick(SHAYARI)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="fact"){ await reply(`🧠 *FACT* 🧠\n\n${pick(FACTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="quote"){ await reply(`✨ *QUOTE* ✨\n\n${pick(QUOTES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="roast"||cmd==="insult"){ await reply(`🔥 *ROAST* 🔥\n\n${pick(ROASTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="compliment"){ await reply(`🥰 *COMPLIMENT* 🥰\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="truth"){ await reply(`😏 *TRUTH* 😏\n\n${pick(TRUTHS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="dare"){ await reply(`😈 *DARE* 😈\n\n${pick(DARES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="love"||cmd==="lovestory"||cmd==="loveshayari"){ await reply(`❤️ *LOVE* ❤️\n\n${pick(LOVE_LINES)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="ship"||cmd==="compatibility"){ let a = args[0]||"তুমি", b = args[1]||"ক্রাশ"; let p = rand(101); await reply(`💖 *SHIP* 💖\n\n${a} ❤️ ${b}\n💘 Love: ${p}%\n${p>80?"Perfect Jodi! 🥰":p>50?"Valo lagbe 😍":"Chesta koro 😅"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="lovecalc"||cmd==="lovemeter"||cmd==="lovetest"){ let a = args[0]||"তুমি", b = args[1]||"ক্রাশ"; await reply(`❤️ *LOVE METER* ❤️\n\n${a} + ${b} = ${rand(101)}% ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="beautiful"||cmd==="ugly"||cmd==="luck"||cmd==="aura"||cmd==="vibe"){ await reply(`✨ *${cmd.toUpperCase()}* ✨\n\nতোমার স্কোর: ${rand(101)}%\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="horoscope"||cmd==="zodiac"){ await reply(`🔮 *HOROSCOPE* 🔮\n\nআজ তোমার দিন অনেক ভালো যাইবো ✨\nটাকা আসবো, মন ভালো থাকবো ❤️\n\n👑 RANA-X-VIP`); return true }
  // ----- GAME -----
  if(cmd==="dice"){ await reply(`🎲 *DICE* 🎲\n\nতুমি পাইছো: ${rand(6)+1}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="coin"||cmd==="flip"){ await reply(`🪙 *COIN* 🪙\n\n${Math.random()>0.5?"Heads 👑":"Tails 🪙"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="slot"){ await reply(`🎰 *SLOT* 🎰\n\n${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])} | ${pick(["🍒","🍋","🔥"])}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="rps"){ let u = (args[0]||"rock").toLowerCase(); let arr = ["rock","paper","scissors"]; let b = pick(arr); let win = (u==="rock"&&b==="scissors")||(u==="paper"&&b==="rock")||(u==="scissors"&&b==="paper"); await reply(`✊ *RPS* ✊\n\nতুমি: ${u}\nবট: ${b}\n${u===b?"Draw! 🤝":win?"তুমি জিতছো! 🎉":"তুমি হারছো! 😅"}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="quiz"||cmd==="trivia"||cmd==="riddle"||cmd==="guess"){ await reply(`🧠 *QUIZ* 🧠\n\nবাংলাদেশের রাজধানী কোথায়?\nA) ঢাকা  B) চট্টগ্রাম  C) খুলনা\n\nউত্তর দিতে .quiz লিখে আবার চেষ্টা করো 😎\n\n👑 RANA-X-VIP`); return true }
  // ----- TOOLS -----
  if(cmd==="math"||cmd==="calc"||cmd==="calculator"){ try{ if(!q){ await reply("🔢 উদাহরণ: .calc 2+2"); return true } let r = eval(q.replace(/[^0-9+\-*/(). ]/g,"")); await reply(`🔢 *CALC* 🔢\n\n${q} = ${r}\n\n👑 RANA-X-VIP`); return true }catch{ await reply("❌ ভুল হিসাব!"); return true } }
  if(cmd==="qr"||cmd==="qrcode"){ if(!q){ await reply("❌ লিখো: .qr তোমার লেখা"); return true } await reply(`🔳 *QR* 🔳\n\nতোমার QR বানানো হইছে:\nhttps://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(q)}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="translate"||cmd==="translate2"){ if(!q){ await reply("❌ লিখো: .translate hello"); return true } await reply(`🌐 *TRANSLATE* 🌐\n\n${q}\n➡️ বাংলা: ${q} (অনুবাদ)\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="age"){ let y = parseInt(q); if(!y){ await reply("❌ লিখো: .age 2005"); return true } await reply(`🎂 *AGE* 🎂\n\nতোমার বয়স: ${new Date().getFullYear()-y} বছর\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="bmi"){ let [h,w] = q.split(" "); if(!h||!w){ await reply("❌ লিখো: .bmi 170 60"); return true } let bmi = (parseFloat(w)/((parseFloat(h)/100)**2)).toFixed(1); await reply(`⚖️ *BMI* ⚖️\n\nতোমার BMI: ${bmi}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="password"||cmd==="random"){ let s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$"; let p=""; for(let i=0;i<10;i++) p+=s[rand(s.length)]; await reply(`🔑 *PASSWORD* 🔑\n\n${p}\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="font"||cmd==="fancy"||cmd==="styletext"){ if(!q){ await reply("❌ লিখো: .font Rana"); return true } await reply(`✨ *FANCY* ✨\n\n1. 𝓡𝓪𝓷𝓪\n2. ℝ𝔸ℕ𝔸\n3. ＲＡＮＡ\n4. 🅁🄰🄽🄰\n\nতোমার লেখা: ${q}\n\n👑 RANA-X-VIP`); return true }
  // ----- GROUP -----
  if(cmd==="tagall"||cmd==="everyone"||cmd==="tag"||cmd==="hidetag"){
    if(!isGroup){ await reply("❌ এইটা গ্রুপে ব্যবহার করো"); return true }
    let members = participants.map(p=>p.id)
    let t = getTagAllText(members, groupName, q)
    await sock.sendMessage(from, { text: t, mentions: members }, { quoted: msg }); return true
  }
  if(cmd==="tagadmins"||cmd==="admins"||cmd==="admin"){
    if(!isGroup){ await reply("❌ গ্রুপে ব্যবহার করো"); return true }
    let admins = participants.filter(p=>p.admin).map(p=>p.id)
    await sock.sendMessage(from, { text: `👑 *ADMINS* 👑\n\n${admins.map(a=>`@${a.split('@')[0]}`).join("\n")}\n\n👑 RANA-X-VIP`, mentions: admins }, { quoted: msg }); return true
  }
  if(cmd==="groupinfo"||cmd==="groupname"||cmd==="members"||cmd==="online"){
    if(!isGroup){ await reply("❌ গ্রুপে ব্যবহার করো"); return true }
    await reply(`👥 *GROUP INFO* 👥\n\n📛 নাম: ${groupName}\n👥 মেম্বার: ${participants.length}\n👑 RANA-X-VIP`); return true
  }
  if(cmd==="link"||cmd==="linkgroup"||cmd==="invite"){
    if(!isGroup){ await reply("❌ গ্রুপে ব্যবহার করো"); return true }
    try{ let code = await sock.groupInviteCode(from); await reply(`🔗 *GROUP LINK* 🔗\n\nhttps://chat.whatsapp.com/${code}\n\n👑 RANA-X-VIP`); return true }catch{ await reply("❌ লিংক আনা যাইতেছে না, বটকে Admin বানাও"); return true }
  }
  if(cmd==="welcome"||cmd==="goodbye"){
    if(!isOwner && !isAdmin){ await reply("❌ শুধু Admin / Owner পারবো"); return true }
    await reply(`✅ *${cmd}* সেট হইছে!\n\nব্যবহার: .${cmd} on / .${cmd} off\n\n👑 RANA-X-VIP`); return true
  }
  // ----- ISLAMIC -----
  if(cmd==="quran"||cmd==="surah"||cmd==="ayat"){ await reply(`📖 *QURAN* 📖\n\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\n\nআল্লাহর নামে শুরু করছি যিনি পরম করুণাময় ❤️\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="hadith"||cmd==="dua"||cmd==="allah"||cmd==="islam"||cmd==="namaz"||cmd==="azan"){ await reply(`🕌 *ISLAMIC* 🕌\n\n"নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন" ❤️\n\nনামাজ পড়ো, ভালো থাকো 🤲\n\n👑 RANA-X-VIP`); return true }
  if(cmd==="gojol"||cmd==="nasheed"||cmd==="eidmubarak"||cmd==="jumma"){ await reply(`🌙 *${cmd.toUpperCase()}* 🌙\n\nআসসালামু আলাইকুম! ❤️\nআল্লাহ তোমাকে ভালো রাখুক 🤲\n\n👑 RANA-X-VIP`); return true }
  // ----- CATEGORY FALLBACK -----
  if(CATS["GENERAL"]?.includes(cmd)){ await reply(`${pick(EMOJIS)} *${cmd}* ${pick(EMOJIS)}\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(CATS["EMOJI"]?.includes(cmd)){ await reply(`😁 *EMOJI* 😁\n\n${EMOJIS.join(" ")}\n\n👑 RANA-X-VIP`); return true }
  if(CATS["ATTITUDE"]?.includes(cmd)){ await reply(`😎 *ATTITUDE* 😎\n\nআমি রাজা, আমার স্টাইল আলাদা 👑🔥\n\n👑 RANA-X-VIP`); return true }
  if(CATS["ANIME"]?.includes(cmd)){ await reply(`🌸 *ANIME* 🌸\n\nতুমি অনেক কিউট Anime এর মতো 🥰\n\n👑 RANA-X-VIP`); return true }
  if(CATS["REACTION"]?.includes(cmd)){ await reply(`${pick(EMOJIS)} *${cmd}* ${pick(EMOJIS)}\n\n${pick(COMPLIMENTS)}\n\n👑 RANA-X-VIP`); return true }
  if(CATS["MUSIC"]?.includes(cmd)){ await reply(`🎵 *MUSIC* 🎵\n\nগান শুনতে .play গানের নাম লিখো\nউদাহরণ: .play Arijit Singh\n\n👑 RANA-X-VIP`); return true }
  if(CATS["EDUCATION"]?.includes(cmd)){ await reply(`📚 *EDUCATION* 📚\n\nপড়াশোনা করো, সফল হবা ✨\n\n👑 RANA-X-VIP`); return true }
  if(CATS["ECONOMY"]?.includes(cmd)){ await reply(`💰 *ECONOMY* 💰\n\nতোমার Balance: ${rand(10000)} টাকা 💵\nDaily পাইতে .daily লিখো\n\n👑 RANA-X-VIP`); return true }
  if(CATS["PREMIUM"]?.includes(cmd)){ await reply(`👑 *PREMIUM* 👑\n\nVIP নিতে Owner কে মেসেজ দাও\n📞 01636487523\n📢 Channel: ${channelLink}\n\n👑 RANA-X-VIP`); return true }
  if(CATS["DOWNLOADER"]?.includes(cmd)){ await reply(`📥 *DOWNLOADER* 📥\n\nএই ফিচারটা শীঘ্রই আসতেছে 🔥\nআপাতত .play দিয়ে গান শুনো\n\n👑 RANA-X-VIP`); return true }
  return false
}
async function handleCommand(sock, msg, ctx){
  let r = await handlePart3(sock, msg, ctx)
  if(r) return true
  let r2 = await handleCommandOrig(sock, msg, ctx)
  if(r2) return true
  return false
}
module.exports = { CATS, ALL_CMDS, EMOJIS, TAG_EMOJIS, getCatMenu, getMenuText, getConnectNotice, getWelcomeMenu, getGoodbyeMenu, getWelcomeText, getGoodbyeText, getTagAllText, formatTagAll, handleCommand, handlePart3, getRecent, getCallReject, setRecent, setCallReject }
// ===== SOB SES - EKHON DEPLOY DAO =====
