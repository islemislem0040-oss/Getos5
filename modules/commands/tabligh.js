module.exports.config = {
  name: "report",
  version: "3.0.0",
  hasPermssion: 0,
  credits: "سونغ",
  description: "يبلغ على رسالة عند الرد عليها بتصنيف إساءة",
  commandCategory: "الملاك",
  usages: "!report (رد على رسالة)",
  cooldowns: 5
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID, messageReply, senderID } = event;

  if (!messageReply) {
    return api.sendMessage(
      "⚠️ يجب الرد على رسالة لتبليغ عنها\nمثال: رد على رسالة واكتب !report",
      threadID,
      messageID
    );
  }

  const targetID = messageReply.senderID;
  const targetMsgID = messageReply.messageID;
  const targetBody = messageReply.body || "[رسالة بدون نص]";

  // لا تبلغ على البوت نفسه
  if (targetID === api.getCurrentUserID()) {
    return api.sendMessage("❌ لا يمكن التبليغ على البوت", threadID, messageID);
  }

  let targetName = targetID;
  let reporterName = senderID;

  try {
    const userInfo = await api.getUserInfo([targetID, senderID]);
    targetName = userInfo[targetID]?.name || targetID;
    reporterName = userInfo[senderID]?.name || senderID;
  } catch {}

  try {
    // حذف الرسالة المبلّغ عنها
    await api.unsendMessage(targetMsgID).catch(() => {});

    // محاولة التبليغ الفعلي على فيسبوك بتصنيف إساءة
    try {
      await api.httpPost("https://www.facebook.com/ajax/report/Social/report/", {
        content_type: "2",
        object_id: targetMsgID,
        violated_regulation: "13",
        description_text: "إساءة",
        source: "chat",
        ref: "chat"
      });
    } catch {}

    const alertMsg =
      `🚨 تبليغ إساءة 🚨\n` +
      `━━━━━━━━━━━━━━━━━\n` +
      `👤 المُبلَّغ عنه: ${targetName}\n` +
      `📢 المُبلِّغ: ${reporterName}\n` +
      `📝 نص الرسالة: ${targetBody.slice(0, 100)}\n` +
      `🏷️ السبب: إساءة\n` +
      `━━━━━━━━━━━━━━━━━\n` +
      `✅ تم حذف الرسالة`;

    // إرسال التنبيه لجميع أدمنية الكروب
    const threadInfo = await api.getThreadInfo(threadID);
    const admins = threadInfo.adminIDs.map(a => a.uid || a.id).filter(Boolean);
    for (const adminID of admins) {
      api.sendMessage(alertMsg, adminID).catch(() => {});
    }

    return api.sendMessage(
      `✅ تم التبليغ على ${targetName} بسبب إساءة وتم حذف رسالته`,
      threadID,
      messageID
    );
  } catch (err) {
    return api.sendMessage(
      "❌ فشل التبليغ، تأكد أن البوت أدمن في الكروب",
      threadID,
      messageID
    );
  }
};
