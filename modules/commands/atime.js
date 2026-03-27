const axios = require("axios");
const fs = require("fs");
const path = require("path");

if (!global.atimeIntervals) global.atimeIntervals = {};

module.exports.config = {
  name: "اتايم",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "تكرار رسالة أو صورة تلقائياً كل X ثوان (رد على الرسالة)",
  commandCategory: "الملاك",
  usages: "اتايم [ثوان] | اتايم توقف",
  cooldowns: 0
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageReply } = event;
  const sub = args[0];

  if (sub === "توقف") {
    if (global.atimeIntervals[threadID]) {
      clearInterval(global.atimeIntervals[threadID]);
      delete global.atimeIntervals[threadID];
      return api.sendMessage("✅ تم إيقاف الإرسال التلقائي", threadID);
    }
    return api.sendMessage("لا يوجد إرسال تلقائي نشط!", threadID);
  }

  const seconds = parseInt(sub);
  if (isNaN(seconds) || seconds < 1) {
    return api.sendMessage("يرجى كتابة عدد الثواني بشكل صحيح! مثال: اتايم 10", threadID);
  }

  if (!messageReply) {
    return api.sendMessage("يرجى الرد على الرسالة أو الصورة التي تريد تكرارها!", threadID);
  }

  const msgBody = messageReply.body || "";
  const attachments = messageReply.attachments || [];

  if (!msgBody && attachments.length === 0) {
    return api.sendMessage("الرسالة المردود عليها فارغة!", threadID);
  }

  if (global.atimeIntervals[threadID]) {
    clearInterval(global.atimeIntervals[threadID]);
  }

  // تحميل الصور إذا وجدت وحفظها مؤقتاً
  const imageUrls = attachments
    .filter(a => a.type === "photo" || a.type === "sticker" || a.url)
    .map(a => a.url || a.previewUrl || a.largePreviewUrl);

  await api.sendMessage(
    `✅ سيتم تكرار ${msgBody ? "الرسالة" : "الصورة"} كل ${seconds} ثانية\nاكتب اتايم توقف لإيقافه`,
    threadID
  );

  global.atimeIntervals[threadID] = setInterval(async () => {
    try {
      if (imageUrls.length > 0) {
        const tempPaths = [];
        const streams = [];

        for (let i = 0; i < imageUrls.length; i++) {
          const tempPath = path.join(__dirname, `cache/atime_${threadID}_${i}.jpg`);
          try {
            const res = await axios.get(imageUrls[i], {
              responseType: "arraybuffer",
              timeout: 10000,
              maxRedirects: 5
            });
            fs.writeFileSync(tempPath, Buffer.from(res.data));
            tempPaths.push(tempPath);
            streams.push(fs.createReadStream(tempPath));
          } catch (e) {}
        }

        if (streams.length > 0) {
          await api.sendMessage(
            { body: msgBody || "", attachment: streams.length === 1 ? streams[0] : streams },
            threadID
          );
          tempPaths.forEach(p => { try { fs.unlinkSync(p); } catch (e) {} });
        } else if (msgBody) {
          api.sendMessage(msgBody, threadID);
        }
      } else {
        api.sendMessage(msgBody, threadID);
      }
    } catch (e) {
      console.error("atime interval error:", e.message);
    }
  }, seconds * 1000);
};
