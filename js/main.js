console.log("main.js を読み込みました");

const hobbyWords = ["趣味", "好きなこと", "休みの日"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];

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

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";
    if (hasWord(question, hobbyWords)) {
        message = "TRPGと読書です。";
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "豆腐が苦手です。";
    } else if (hasWord(question, foodWords)) {
        message = "三色団子です。";
    } else if (hasWord(question, hometownWords)) {
        message = "愛知です。";
    } else if (question.includes("好き")) {
        message = "うさぎが好きです。";
    } else {
        message = "その質問には、まだ答えられません。";
        //replyBox.classList.add("unknown");
    }
    replyBox.textContent = message;
}