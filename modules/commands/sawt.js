const axios = require("axios");
const fs = require("fs");
const path = require("path");

const CACHE_PATH = path.join(__dirname, "cache/sawt_temp.mp3");

module.exports.config = {
  name: "صوت",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "تحويل النص إلى صوت",
  commandCategory: "أدوات",
  usages: "صوت [الجملة]",
  cooldowns: 5
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID } = event;
  const text = args.join(" ").trim();

  if (!text) {
    return api.sendMessage("🎙️ اكتب الجملة بعد الأمر\nمثال: !صوت مرحبا كيف حالك", threadID, messageID);
  }

  try {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=ar&client=tw-ob`;

    const response = await axios.get(url, {
      responseType: "arraybuffer",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      timeout: 15000
    });

    fs.writeFileSync(CACHE_PATH, Buffer.from(response.data));

    await api.sendMessage(
      {
        body: `🎙️ "${text}"`,
        attachment: fs.createReadStream(CACHE_PATH)
      },
      threadID,
      messageID
    );

    fs.unlinkSync(CACHE_PATH);
  } catch (err) {
    return api.sendMessage("❌ فشل تحويل النص إلى صوت، حاول مرة أخرى", threadID, messageID);
  }
};
