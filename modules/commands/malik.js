if (!global.malikIntervals) global.malikIntervals = {};

const ANOS_TEXT = `*Auto Reply:*

➨ 𝑫𝑬𝑽𝑰𝑳 ➬𝑽𝑬𝑹𝑺⭊🇦🇱⥵

🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛🐦‍⬛ ⃢🇦🇱 ⃢𝗩𖡧 ⃢🐦‍⬛ ⃢𖣐  ⃢𝗦  ⃢🇦🇱 ⃢𖣔 ⃢🐦‍⬛

🎴  𝑷𝑨𝑹𝑨𝑫𝑰𝑺𝑬▭𝑷𝑶𝑾𝑬𝑹 ♟️

➺ 〖 𝐶𝑅𝑂𝑊𝑆 〗๛〔 𝑮𝑶𝑨𝑻𝑺 𝑶𝑭 𝑭𝑨𝑪𝑬𝑩𝑶𝑶𝑲〕► 

𖥟 ┋ ❪𝑷𝑨𝑹𝑨𝑫𝑰𝑺𝑬 '𝑺 𝑬𝒏𝒕𝒊𝒕𝒚 - 𝑳𝑶𝑹𝑫 𝑽𝑬𝑹𝑺❫ ┋🇦🇱 

➨ 𝑽𝑬𝑹𝑺 ➬𝑲𝑶𝑼𝑪𝑯𝑴𝑨𝑹⭊🎴⥵`;

module.exports.config = {
  name: "king",
  version: "3.0.0",
  hasPermssion: 1,
  credits: "Anos",
  description: "Sends the VERS auto-reply message every X seconds",
  commandCategory: "Admin",
  usages: "ملك [seconds] | ملك وقف",
  cooldowns: 0
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID } = event;
  const sub = args[0];

  if (sub === "وقف") {
    if (global.malikIntervals[threadID]) {
      clearInterval(global.malikIntervals[threadID]);
      delete global.malikIntervals[threadID];
      return api.sendMessage("✅ Stopped successfully.", threadID);
    } else {
      return api.sendMessage("❌ Not active in this group!", threadID);
    }
  }

  const seconds = parseInt(sub);
  if (!seconds || isNaN(seconds) || seconds < 1) {
    return api.sendMessage("❌ Please specify the number of seconds!\nExample: ملك 10", threadID);
  }

  if (global.malikIntervals[threadID]) {
    return api.sendMessage("Already active! Type ملك وقف to stop.", threadID);
  }

  await api.sendMessage(`✅ Activated — sending every ${seconds} second(s)`, threadID);
  await api.sendMessage(ANOS_TEXT, threadID);

  global.malikIntervals[threadID] = setInterval(async () => {
    try {
      await api.sendMessage(ANOS_TEXT, threadID);
    } catch (e) {
      console.error("malik interval error:", e);
    }
  }, seconds * 1000);
};
