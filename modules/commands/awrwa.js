const fs = require("fs-extra");
const path = require("path");
const statePath = path.join(__dirname, "data/malakState.json");

function getState() {
  try { return JSON.parse(fs.readFileSync(statePath, "utf-8")); }
  catch { return { locks: {}, botAdmins: {}, awrwa: {}, nicknameProtection: {} }; }
}
function saveState(s) {
  fs.writeFileSync(statePath, JSON.stringify(s, null, 2));
}

if (!global.awrwaIntervals) global.awrwaIntervals = {};

module.exports.config = {
  name: "اوروا",
  version: "2.0.0",
  hasPermssion: 1,
  credits: "سونغ",
  description: "يغير اسم الكروب ويمنع تغييره | يفعل حماية الكنيات",
  commandCategory: "الملاك",
  usages: "اوروا [اسم] | اوروا تفعيل | اوروا وقف",
  cooldowns: 3
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID } = event;
  const sub = args[0];
  const state = getState();
  if (!state.nicknameProtection) state.nicknameProtection = {};

  if (sub === "تفعيل") {
    state.nicknameProtection[threadID] = true;
    saveState(state);
    return api.sendMessage("🛡️ تم تفعيل حماية الكنيات\nأي شخص يغير كنية أحد سيتم التراجع عنها تلقائياً", threadID);
  }

  if (sub === "وقف") {
    if (global.awrwaIntervals[threadID]) {
      clearInterval(global.awrwaIntervals[threadID]);
      delete global.awrwaIntervals[threadID];
    }
    delete state.awrwa[threadID];
    delete state.nicknameProtection[threadID];
    saveState(state);
    return api.sendMessage("✅ تم إيقاف حماية الاسم وحماية الكنيات", threadID);
  }

  const newName = args.join(" ").trim();
  if (!newName) return api.sendMessage("يرجى كتابة اسم الكروب الجديد!\nأو استخدم: اوروا تفعيل — لحماية الكنيات", threadID);

  try {
    await api.setTitle(newName, threadID);
    state.awrwa[threadID] = newName;
    saveState(state);

    await api.sendMessage(`✅ تم تغيير اسم الكروب إلى: ${newName}\n🔒 الاسم محمي من التغيير`, threadID);

    if (global.awrwaIntervals[threadID]) clearInterval(global.awrwaIntervals[threadID]);

    global.awrwaIntervals[threadID] = setInterval(async () => {
      try {
        const info = await api.getThreadInfo(threadID);
        const st = getState();
        const protectedName = st.awrwa[threadID];
        if (protectedName && info.threadName !== protectedName) {
          await api.setTitle(protectedName, threadID);
        }
      } catch (e) {}
    }, 5000);

  } catch (e) {
    return api.sendMessage("❌ فشل في تغيير اسم الكروب: " + e.message, threadID);
  }
};
