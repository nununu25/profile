console.log("main.js を読み込みました");

const pictureWords = ["写真の犬", "犬の名前", "この犬"];
const TRPGWords = ["好きなTRPG", "好きなシナリオ", "TRPG","シナリオ"];
const foodWords = ["好きな食べ物", "好きなお菓子", "食べたい"];
const musicWords = ["好きな曲", "好きな音楽", "好きな歌"];
const singerWords = ["アイドル", "歌手"];
const bookWords = ["おすすめの本", "本"];
const gameWords = ["好きなゲーム", "ゲーム"];
const hobbyRule = { words: hobbyWords, reply: "ゲームと散歩です。" };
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

function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    let who = "bot";
    if (hasWord(question, hobbyRule.words)) {
        message = hobbyRule.reply;
    } else if (hasWord(question, pictureWords)) {
        message = "家で飼っている、ミニチュアダックスフンドの「くるみ」です。";
    } else if (hasWord(question, TRPGWords)) {
        message = "好きなTRPGシナリオはレプリカントの葬列です。";
    } else if (hasWord(question, foodWords)) {
        message = "三色団子です。";
    } else if (hasWord(question, musicWords)) {
        message = "「原因は自分にある。」の「美しい人」です。";
    } else if (hasWord(question, singerWords)) {
        message = "「原因は自分にある。」です。";
    } else if (hasWord(question, bookWords)) {
        message = "江戸川乱歩の「怪人二十面相」です";
    } else if (hasWord(question, gameWords)) {
        message = "最近は「ハートピアスローライフ」にハマっています";
    } else {
        message = "その質問には、まだ答えられません。";
        who = "bot unknown";
    }
    addMessage(question, "user");
    addMessage(message, who);
}