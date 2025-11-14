// storage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

/*
 Simple JSON-array storage for messages and comments.
 Each message: { id, sender, receiver, message, timestamp }
 Each comment: { id, user, text, timestamp }
*/

const MESSAGES_KEY = "APP_MESSAGES_v1";
const COMMENTS_KEY = "APP_COMMENTS_v1";

const genId = () => Date.now().toString() + Math.floor(Math.random()*1000);

export async function initStorage() {
  try {
    const m = await AsyncStorage.getItem(MESSAGES_KEY);
    const c = await AsyncStorage.getItem(COMMENTS_KEY);
    if (m === null) await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify([]));
    if (c === null) await AsyncStorage.setItem(COMMENTS_KEY, JSON.stringify([]));
  } catch (e) {
    console.warn("initStorage error", e);
  }
}

/* Messages */
export async function addMessage({ sender, receiver, message, timestamp }) {
  try {
    const raw = await AsyncStorage.getItem(MESSAGES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const obj = { id: genId(), sender, receiver, message, timestamp };
    arr.push(obj);
    await AsyncStorage.setItem(MESSAGES_KEY, JSON.stringify(arr));
    return obj;
  } catch (e) {
    console.warn("addMessage error", e);
    return null;
  }
}

export async function getMessagesBetween(userA, userB) {
  try {
    const raw = await AsyncStorage.getItem(MESSAGES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    // messages where sender/receiver pair matches either direction
    return arr.filter(
      (m) =>
        (m.sender === userA && m.receiver === userB) ||
        (m.sender === userB && m.receiver === userA)
    ).sort((a,b)=> a.id - b.id); // chronological by id/time
  } catch (e) {
    console.warn("getMessagesBetween error", e);
    return [];
  }
}

export async function getAllMessages() {
  try {
    const raw = await AsyncStorage.getItem(MESSAGES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("getAllMessages error", e);
    return [];
  }
}

/* Comments */
export async function addComment({ user, text, timestamp }) {
  try {
    const raw = await AsyncStorage.getItem(COMMENTS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const obj = { id: genId(), user, text, timestamp };
    arr.push(obj);
    await AsyncStorage.setItem(COMMENTS_KEY, JSON.stringify(arr));
    return obj;
  } catch (e) {
    console.warn("addComment error", e);
    return null;
  }
}

export async function getAllComments() {
  try {
    const raw = await AsyncStorage.getItem(COMMENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("getAllComments error", e);
    return [];
  }
}

/* Conversations summary: returns array of { id, userName, lastMessage, lastTime } */
export async function getConversations(currentUser = "me") {
  try {
    const messages = await getAllMessages();
    // Build map keyed by sorted pair to avoid duplicates
    const map = new Map();
    for (const m of messages) {
      const pair = [m.sender, m.receiver].sort().join("::");
      // keep latest by timestamp (we used ids as time seeds)
      if (!map.has(pair) || (m.timestamp && map.get(pair).lastTime < m.timestamp)) {
        map.set(pair, {
          pair,
          sender: m.sender,
          receiver: m.receiver,
          lastMessage: m.message,
          lastTime: m.timestamp,
        });
      }
    }
    // Convert to array and derive display userName (the other participant)
    const arr = [];
    let i = 0;
    for (const v of map.values()) {
      const other =
        v.sender === currentUser ? v.receiver : v.sender === currentUser ? v.receiver : (v.sender === "me" ? v.receiver : v.sender);
      const userName = other || (v.sender === currentUser ? v.receiver : v.sender);
      arr.push({
        id: i.toString(),
        userName,
        lastMessage: v.lastMessage,
        lastTime: v.lastTime,
      });
      i++;
    }
    // sort by lastTime desc (if present)
    arr.sort((a,b) => {
      const ta = a.lastTime ? new Date(a.lastTime).getTime() : 0;
      const tb = b.lastTime ? new Date(b.lastTime).getTime() : 0;
      return tb - ta;
    });
    return arr;
  } catch (e) {
    console.warn("getConversations error", e);
    return [];
  }
}
