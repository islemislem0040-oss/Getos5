module.exports.config = {
  name: "كراش",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "يختار لك كراشك من أعضاء المجموعة",
  commandCategory: "ترفيه",
  usages: "كراش",
  cooldowns: 5
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID, senderID } = event;

  try {
    const threadInfo = await api.getThreadInfo(threadID);
    const members = threadInfo.participantIDs.filter(id => String(id) !== String(senderID) && String(id) !== String(api.getCurrentUserID()));

    if (members.length === 0) {
      return api.sendMessage("😅 لا يوجد أعضاء كافيين في المجموعة!", threadID, messageID);
    }

    const randomID = members[Math.floor(Math.random() * members.length)];

    return api.sendMessage(
      {
        body: `💘 كراشك هو @${randomID} 💘`,
        mentions: [{ tag: `@${randomID}`, id: randomID }]
      },
      threadID,
      messageID
    );
  } catch (err) {
    console.error("karash error:", err.message);
    return api.sendMessage("❌ حدث خطأ، حاول مرة أخرى", threadID, messageID);
  }
};
