if (!global.khamenGames) global.khamenGames = {};

module.exports.config = {
  name: "خمن",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "الجوهر",
  description: "لعبة تخمين الرقم — البوت اختار رقماً بين 1 و 50",
  commandCategory: "ألعاب",
  usages: "خمن [رقم] | خمن جديد",
  cooldowns: 2
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID, senderID } = event;
  const key = `${threadID}_${senderID}`;

  if (args[0] === "جديد" || !global.khamenGames[key]) {
    global.khamenGames[key] = {
      number: Math.floor(Math.random() * 50) + 1,
      tries: 0,
      max: 7
    };
    return api.sendMessage(
      "🔢 اخترت رقماً بين 1 و 50\nعندك 7 محاولات — خمّن!\nمثال: خمن 25",
      threadID, messageID
    );
  }

  const guess = parseInt(args[0]);
  if (isNaN(guess) || guess < 1 || guess > 50) {
    return api.sendMessage("❌ اكتب رقماً صحيحاً بين 1 و 50", threadID, messageID);
  }

  const game = global.khamenGames[key];
  game.tries++;

  if (guess === game.number) {
    delete global.khamenGames[key];
    return api.sendMessage(
      `🎉 صحيح! الرقم هو ${game.number}\nوجدته في ${game.tries} محاولة${game.tries === 1 ? "" : ""}!`,
      threadID, messageID
    );
  }

  const remaining = game.max - game.tries;
  if (remaining <= 0) {
    const secret = game.number;
    delete global.khamenGames[key];
    return api.sendMessage(
      `💀 انتهت المحاولات! الرقم كان ${secret}\nاكتب "خمن جديد" لتبدأ من جديد`,
      threadID, messageID
    );
  }

  const hint = guess < game.number ? "📈 أكبر من ذلك" : "📉 أصغر من ذلك";
  return api.sendMessage(
    `${hint}\nباقي لك ${remaining} محاولة`,
    threadID, messageID
  );
};
