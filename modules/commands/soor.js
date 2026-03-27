const axios = require("axios");
const fs = require("fs");
const path = require("path");

const CACHE_PATH = path.join(__dirname, "cache/soor_temp.jpg");

module.exports.config = {
  name: "صور",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "بحث عن صور في جوجل",
  commandCategory: "أدوات",
  usages: "صور [اسم الشخصية]",
  cooldowns: 5
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID } = event;
  const query = args.join(" ").trim();

  if (!query) {
    return api.sendMessage("🔍 اكتب اسم الشخصية بعد الأمر\nمثال: !صور ناروتو", threadID, messageID);
  }

  try {
    // الخطوة 1: الحصول على vqd token من DuckDuckGo
    const headers = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    };

    const initRes = await axios.get("https://duckduckgo.com/", {
      params: { q: query, ia: "images", iax: "images" },
      headers,
      timeout: 10000
    });

    const vqdMatch = initRes.data.match(/vqd=['"]?([\d-]+)['"]?/);
    if (!vqdMatch) throw new Error("فشل الحصول على رمز البحث");

    const vqd = vqdMatch[1];

    // الخطوة 2: جلب نتائج الصور
    const imgRes = await axios.get("https://duckduckgo.com/i.js", {
      params: { l: "wt-wt", o: "json", q: query, vqd, f: ",,,,,", p: "1" },
      headers: { ...headers, Referer: "https://duckduckgo.com/" },
      timeout: 10000
    });

    const results = imgRes.data.results;
    if (!results || results.length === 0) {
      return api.sendMessage("❌ لم يتم العثور على صور لـ: " + query, threadID, messageID);
    }

    // اختيار صورة عشوائية من أول 10 نتائج
    const randomIndex = Math.floor(Math.random() * Math.min(10, results.length));
    const imgUrl = results[randomIndex].image;

    // تحميل الصورة
    const imgData = await axios.get(imgUrl, {
      responseType: "arraybuffer",
      timeout: 15000,
      headers,
      maxRedirects: 5
    });

    fs.writeFileSync(CACHE_PATH, Buffer.from(imgData.data));

    await api.sendMessage(
      {
        body: `🖼️ ${query}`,
        attachment: fs.createReadStream(CACHE_PATH)
      },
      threadID,
      messageID
    );

    fs.unlinkSync(CACHE_PATH);
  } catch (err) {
    console.error("soor error:", err.message);
    return api.sendMessage("❌ فشل البحث عن الصور، حاول مرة أخرى", threadID, messageID);
  }
};
