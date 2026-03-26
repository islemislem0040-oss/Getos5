const fs = require("fs");
const path = require("path");

const IMG_PATH = path.join(__dirname, "data/karolo.jpg");

module.exports.config = {
  name: "كرولو",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "يرسل صورة كرولو",
  commandCategory: "صور",
  usages: "كرولو",
  cooldowns: 3
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  if (!fs.existsSync(IMG_PATH)) {
    return api.sendMessage("❌ الصورة غير موجودة!", threadID, messageID);
  }

  return api.sendMessage(
    {
      body: "🖤 كرولو 🖤",
      attachment: fs.createReadStream(IMG_PATH)
    },
    threadID,
    messageID
  );
};
