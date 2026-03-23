module.exports.config = {
    name: "gonzalo",
    version: "1.0.0",
    credits: "Anos",
    description: "الرد عند ذكر غونزالو",
    eventType: ["message"]
};

const GONZALO_REPLY = `آلَزٍعٌيَمً غُوٌنِزٍآلَوٌ عٌمًکْ مًهّمًآ طِآلَ آلَزٍمًنِ وٌوٌلَآبًدٍ عٌمًکْ بًکْلَ وٌقُتٌ وٌلَحًضةّ يَآطِفُلَةّ يَآقُحً سِيَفُتٌحً آمًکْ لَلَمًوٌتٌ يَآفُآشُلَ آلَکْيَنِجّ غُوٌنِزٍآلَوٌ سِآمًآ شُخِصّيَآ
𝑮𝑶𝑵𝒁𝑨𝑳𝑶 𝑺𝑨𝑴𝑨 𝑿-𝑲𝑰𝑵𝑮`;

module.exports.run = async function({ api, event }) {
    const { threadID, body } = event;
    if (!body) return;

    const text = body.toLowerCase();
    if (text.includes("غونزالو") || text.includes("gonzalo")) {
        return api.sendMessage(GONZALO_REPLY, threadID);
    }
};
