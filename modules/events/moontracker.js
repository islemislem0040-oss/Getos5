if (!global.moonTracker) global.moonTracker = {};

module.exports.config = {
    name: "moontracker",
    version: "1.0.0",
    credits: "Anos",
    description: "Tracks moonmui606 absence and sends a message after 10 messages without them",
    eventType: ["message"]
};

const TARGET_NAME = "moonmui606";
const ABSENCE_LIMIT = 10;
const TRIGGER_MSG = "امينة مزتي";

module.exports.run = async function({ api, event, Users }) {
    const { threadID, senderID, type } = event;
    if (type !== "message") return;

    if (!global.moonTracker[threadID]) {
        global.moonTracker[threadID] = { absenceCount: 0, targetID: null };
    }

    const tracker = global.moonTracker[threadID];

    // Try to get the sender's name
    let senderName = "";
    try {
        if (global.data && global.data.userName) {
            senderName = global.data.userName.get(senderID) || "";
        }
        if (!senderName && Users) {
            senderName = await Users.getNameUser(senderID) || "";
        }
    } catch (e) {}

    const isTarget = senderName.toLowerCase().includes(TARGET_NAME.toLowerCase());

    // Cache the target's ID once we see them
    if (isTarget) tracker.targetID = senderID;

    // Check by cached ID as well
    const isTargetByID = tracker.targetID && senderID === tracker.targetID;

    if (isTarget || isTargetByID) {
        if (tracker.absenceCount >= ABSENCE_LIMIT) {
            await api.sendMessage(TRIGGER_MSG, threadID);
        }
        tracker.absenceCount = 0;
    } else {
        tracker.absenceCount++;
    }
};
