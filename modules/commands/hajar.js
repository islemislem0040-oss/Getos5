module.exports.config = {
  name: "حجر",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "لعبة حجر ورق مقص",
  commandCategory: "ألعاب",
  usages: "حجر | ورق | مقص",
  cooldowns: 3
};

const CHOICES = ["حجر", "ورق", "مقص"];
const EMOJIS = { "حجر": "🪨", "ورق": "📄", "مقص": "✂️" };

function getResult(player, bot) {
  if (player === bot) return "تعادل";
  if (
    (player === "حجر" && bot === "مقص") ||
    (player === "ورق" && bot === "حجر") ||
    (player === "مقص" && bot === "ورق")
  ) return "فوز";
  return "خسارة";
}

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID } = event;

  const player = args[0];
  if (!CHOICES.includes(player)) {
    return api.sendMessage(
      "🪨📄✂️ اختر: حجر | ورق | مقص\nمثال: حجر",
      threadID, messageID
    );
  }

  const bot = CHOICES[Math.floor(Math.random() * 3)];
  const result = getResult(player, bot);

  const msgs = {
    "فوز":    "🎉 فزت! أنت الأقوى 💪",
    "خسارة": "😂 خسرت! أنا أذكى منك",
    "تعادل":  "🤝 تعادل! حاول مجدداً"
  };

  return api.sendMessage(
    `${EMOJIS[player]} اخترت: ${player}\n${EMOJIS[bot]} البوت اختار: ${bot}\n\n${msgs[result]}`,
    threadID, messageID
  );
};
