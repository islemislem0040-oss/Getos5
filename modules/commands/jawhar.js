module.exports.config = {
  name: "jawhar",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "Anos",
  description: "يرسل معرّف الكروب",
  commandCategory: "الجوهر",
  usages: "جوهر",
  cooldowns: 3
};

module.exports.run = async function ({ api, event }) {
  const { threadID } = event;
  return api.sendMessage(
    `💎 معرّف الكروب:\n👑 ${threadID}`,
    threadID
  );
};
