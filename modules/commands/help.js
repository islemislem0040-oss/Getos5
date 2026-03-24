module.exports.config = {
  name: "help",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "Anos",
  description: "Shows the list of all available commands in English",
  commandCategory: "General",
  usages: "help",
  cooldowns: 5
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  const menu = `
╔══════════════════════════╗
║   🤖 BOT COMMAND LIST   ║
╚══════════════════════════╝

👑 [ ADMIN COMMANDS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ بانكاي @user
  → Kicks & re-adds user repeatedly for 40s with image spam

▸ كاتش [name]
  → Sets nickname for ALL members + auto-protects bot nickname

▸ ملك [seconds]
  → Sends VERS auto-reply every X seconds
  → ملك وقف → Stop it

▸ سيتال [name] / سيتال ازالة
  → Set or remove nickname for all members

▸ طرد @user
  → Kick a user from the group

▸ اضافة [userID]
  → Add a user to the group

▸ تبليغ @user
  → Report a user

▸ قفل / فتح
  → Lock or unlock the group

▸ تدمير
  → Destroy mode (admin only)

━━━━━━━━━━━━━━━━━━━━━━
💬 [ GENERAL COMMANDS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ بوت [question]
  → AI chat assistant — ask anything

▸ help
  → Show this command list

━━━━━━━━━━━━━━━━━━━━━━
🔔 [ AUTO EVENTS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ Mention "غونزالو" or "gonzalo"
  → Bot replies automatically

▸ Anti-kick protection
  → Bot re-adds anyone who leaves

━━━━━━━━━━━━━━━━━━━━━━
🖤 BOT: الجوهر | By Anos
`.trim();

  return api.sendMessage(menu, threadID, messageID);
};
