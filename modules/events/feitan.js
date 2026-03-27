const fs = require("fs");
const path = require("path");

const IMG_PATH = path.join(__dirname, "../commands/cache/feitan.jpg");

module.exports.config = {
  name: "feitan",
  version: "1.0.0",
  credits: "الجوهر",
  description: "يرسل صورة فيتان عند ذكره",
  eventType: ["message"]
};

module.exports.run = async function ({ api, event }) {
  const { threadID, body } = event;
  if (!body) return;

  if (body.includes("فيتان")) {
    if (!fs.existsSync(IMG_PATH)) return;
    return api.sendMessage(
      { body: "🖤 فيتان 🖤", attachment: fs.createReadStream(IMG_PATH) },
      threadID
    );
  }
};
