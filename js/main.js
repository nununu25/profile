console.log("main.js を読み込みました");

const pictureWords = ["写真の犬", "犬の名前", "この犬"];
const TRPGWords = ["好きなTRPG", "好きなシナリオ", "TRPG","シナリオ"];
const foodWords = ["好きな食べ物", "好きなお菓子", "食べたい"];
const musicWords = ["好きな曲", "好きな音楽", "好きな歌"];
const singerWords = ["アイドル", "歌手"];
const bookWords = ["おすすめの本", "本"];
const gameWords = ["好きなゲーム", "ゲーム"];
const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "豆腐が苦手です。" },
    { words: hobbyWords, reply: "読書です。" },
    { words: foodWords, reply: "三色団子です。" },
    { words: hometownWords, reply: "愛知です。" },
    { words: ["誕生日"], reply: "７月です。" },
    { words: ["好き"], reply: "うさぎが好きです。" }
];
console.log(hobbyRule);
console.log(hobbyRule.reply);
console.log(hobbyRule.words);

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = "(" + name + "さん、今貴方の脳内に直接語りかけています。至急、好きなうさぎを教えてください。)";
}

function hasWord(question, words) {
    for (const word of words) {
        console.log(word);
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

// 吹き出しの部品を作る
function addMessage(text, who) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    document.getElementById("log").appendChild(bubble);
}

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");
    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}

// 天気の API の返事から、使う値だけを写した（仮のデータ）
const weather = {
    daily: {
        time: ["2026-12-07", "2026-12-08"],
        temperature_2m_max: [16.1, 19.9],
        temperature_2m_min: [12.6, 13]
    }
};
console.log(weather.daily.temperature_2m_max[0]);