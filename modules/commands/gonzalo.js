module.exports.config = {
  name: "غونزالو",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "رد على من يقول غونزالو",
  commandCategory: "الملاك",
  usages: "غونزالو",
  cooldowns: 3
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;
  await api.sendMessage("𝑮𝑶𝑵𝒁𝑨𝑳𝑶 𝑺𝑨𝑴𝑨 🖤 الزعيم غونزالو سامي كينغ لا أحد يساويه", threadID, messageID);
};
