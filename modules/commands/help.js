module.exports.config = {
  name: "help",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "Anos",
  description: "Shows the list of all available commands",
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
PREFIX: !

👑 [ ADMIN COMMANDS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ !bankai @user
  → Kicks & re-adds user repeatedly for 40s with image spam

▸ !catch [name]
  → Sets nickname for ALL members + auto-protects bot nickname

▸ !king [seconds]
  → Sends VERS auto-reply every X seconds
  → !king stop → Stop it

▸ !kick @user
  → Kick a user from the group

▸ !add [userID]
  → Add a user to the group

▸ !report @user
  → Report a user

▸ !lock / !lock off
  → Lock or unlock the group

▸ !destroy
  → Destroy mode (admin only)

▸ !admin
  → Show bot admin info

━━━━━━━━━━━━━━━━━━━━━━
💬 [ GENERAL COMMANDS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ !bot [question]
  → AI chat assistant — ask anything

▸ !jawhar
  → Bot info

▸ !time
  → Show current time

▸ !crystal
  → Crystal command

▸ !angel
  → Angel command

▸ !nosa
  → Nosa command

▸ !rwa
  → Rwa command

▸ !exit
  → Exit command

▸ !delete
  → Delete a message

▸ !cmds
  → Show commands list

▸ !setall
  → Set something for all

▸ !help
  → Show this command list

━━━━━━━━━━━━━━━━━━━━━━
🔔 [ AUTO EVENTS ]
━━━━━━━━━━━━━━━━━━━━━━
▸ Mention "غونزالو" or "gonzalo"
  → Bot replies automatically

▸ moonmui606 returns after 10 messages absence
  → Bot sends a message automatically

▸ Anti-kick protection
  → Bot re-adds anyone who leaves

━━━━━━━━━━━━━━━━━━━━━━
🖤 BOT: الجوهر | By Anos
`.trim();

  return api.sendMessage(menu, threadID, messageID);
};
