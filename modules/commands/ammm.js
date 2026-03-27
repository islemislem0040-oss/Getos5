const Jimp = require("jimp");
const axios = require("axios");
const fs = require("fs");
const path = require("path");

const BASE_IMG = path.join(__dirname, "cache/ammm_base.jpg");
const CACHE_OUT = path.join(__dirname, "cache/ammm_out.jpg");

// وجه البنت (يسار) ووجه الولد (يمين)
const GIRL_X = 185, GIRL_Y = 195, GIRL_R = 88;
const BOY_X  = 470, BOY_Y  = 115, BOY_R  = 82;

module.exports.config = {
  name: "اممم",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "يضع صورة المرسِل على وجه الولد وصورة الشخص المردود عليه على وجه البنت",
  commandCategory: "ترفيه",
  usages: "اممم (رد على رسالة شخص)",
  cooldowns: 5
};

async function getAvatar(uid) {
  const url = `https://graph.facebook.com/${uid}/picture?width=400&height=400&type=large`;
  const res = await axios.get(url, { responseType: "arraybuffer", timeout: 10000 });
  return await Jimp.read(Buffer.from(res.data));
}

async function makeCircle(img, size) {
  const resized = img.clone().resize(size * 2, size * 2);
  const mask = new Jimp(size * 2, size * 2, 0x00000000);
  for (let x = 0; x < size * 2; x++) {
    for (let y = 0; y < size * 2; y++) {
      const dx = x - size, dy = y - size;
      if (dx * dx + dy * dy <= size * size) {
        mask.setPixelColor(0xffffffff, x, y);
      }
    }
  }
  resized.mask(mask, 0, 0);
  return resized;
}

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  if (!event.messageReply) {
    return api.sendMessage("💬 يجب الرد على رسالة شخص لاستخدام هذا الأمر", threadID, messageID);
  }

  const senderID  = String(event.senderID);
  const targetID  = String(event.messageReply.senderID);

  if (senderID === targetID) {
    return api.sendMessage("😅 لا يمكنك الرد على نفسك!", threadID, messageID);
  }

  try {
    api.sendMessage("⏳ جاري التجهيز...", threadID, messageID);

    const [base, boyAvatar, girlAvatar] = await Promise.all([
      Jimp.read(BASE_IMG),
      getAvatar(senderID),
      getAvatar(targetID)
    ]);

    const boyCircle  = await makeCircle(boyAvatar,  BOY_R);
    const girlCircle = await makeCircle(girlAvatar, GIRL_R);

    base.composite(girlCircle, GIRL_X - GIRL_R, GIRL_Y - GIRL_R, {
      mode: Jimp.BLEND_SOURCE_OVER, opacitySource: 1, opacityDest: 1
    });
    base.composite(boyCircle, BOY_X - BOY_R, BOY_Y - BOY_R, {
      mode: Jimp.BLEND_SOURCE_OVER, opacitySource: 1, opacityDest: 1
    });

    await base.quality(90).writeAsync(CACHE_OUT);

    await api.sendMessage(
      { body: "😍", attachment: fs.createReadStream(CACHE_OUT) },
      threadID,
      messageID
    );

  } catch (err) {
    console.error("ammm error:", err);
    return api.sendMessage("❌ حدث خطأ، حاول مرة أخرى", threadID, messageID);
  }
};
