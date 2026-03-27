const Jimp = require("jimp");
const axios = require("axios");
const fs = require("fs");
const path = require("path");

const BASE_IMG  = path.join(__dirname, "cache/ammm_base.jpg");
const CACHE_OUT = path.join(__dirname, "cache/ammm_out.jpg");

const GIRL_X = 185, GIRL_Y = 195, GIRL_R = 88;
const BOY_X  = 470, BOY_Y  = 115, BOY_R  = 82;

module.exports.config = {
  name: "اممم",
  version: "1.0.1",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "يضع صورتك على وجه الولد وصورة الشخص المردود عليه على وجه البنت",
  commandCategory: "ترفيه",
  usages: "اممم (رد على رسالة شخص)",
  cooldowns: 5
};

async function fetchAvatar(uid) {
  const res = await axios.get(
    `https://graph.facebook.com/${uid}/picture?type=large`,
    { responseType: "arraybuffer", maxRedirects: 10, timeout: 12000 }
  );
  return Jimp.read(Buffer.from(res.data));
}

function makeCircle(img, r) {
  const size = r * 2;
  const clone = img.clone().resize(size, size);
  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      const dx = x - r, dy = y - r;
      if (dx * dx + dy * dy > r * r) {
        clone.setPixelColor(0x00000000, x, y);
      }
    }
  }
  return clone;
}

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  if (!event.messageReply) {
    return api.sendMessage("💬 يجب الرد على رسالة شخص لاستخدام هذا الأمر", threadID, messageID);
  }

  const senderID = String(event.senderID);
  const targetID = String(event.messageReply.senderID);

  if (senderID === targetID) {
    return api.sendMessage("😅 لا يمكنك الرد على نفسك!", threadID, messageID);
  }

  try {
    const [base, boyAvt, girlAvt] = await Promise.all([
      Jimp.read(BASE_IMG),
      fetchAvatar(senderID),
      fetchAvatar(targetID)
    ]);

    const girlCircle = makeCircle(girlAvt, GIRL_R);
    const boyCircle  = makeCircle(boyAvt,  BOY_R);

    base.composite(girlCircle, GIRL_X - GIRL_R, GIRL_Y - GIRL_R);
    base.composite(boyCircle,  BOY_X  - BOY_R,  BOY_Y  - BOY_R);

    await base.quality(90).writeAsync(CACHE_OUT);

    return api.sendMessage(
      { body: "😍", attachment: fs.createReadStream(CACHE_OUT) },
      threadID,
      messageID
    );
  } catch (err) {
    console.error("ammm error:", err.message);
    return api.sendMessage("❌ حدث خطأ، حاول مرة أخرى", threadID, messageID);
  }
};
