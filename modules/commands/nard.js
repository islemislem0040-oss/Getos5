if (!global.nardGames) global.nardGames = {};

module.exports.config = {
  name: "نرد",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "لعبة النرد — خمّن الرقم الذي سيظهر",
  commandCategory: "ألعاب",
  usages: "نرد [1-6]",
  cooldowns: 3
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID, senderID } = event;

  const guess = parseInt(args[0]);
  if (isNaN(guess) || guess < 1 || guess > 6) {
    return api.sendMessage(
      "🎲 اختر رقماً بين 1 و 6\nمثال: نرد 4",
      threadID, messageID
    );
  }

  const result = Math.floor(Math.random() * 6) + 1;
  const dice = ["", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣"];
  const won = guess === result;

  const msg = `🎲 رميت النرد...\n\nالنتيجة: ${dice[result]}\nتخمينك: ${dice[guess]}\n\n${won ? "🎉 أحسنت! خمنت صح!" : "❌ خسرت! حظاً أوفر 😅"}`;

  return api.sendMessage(msg, threadID, messageID);
};
