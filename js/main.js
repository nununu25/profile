console.log("main.js を読み込みました");
function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = "(" + name + "さん、今貴方の脳内に直接語りかけています。至急、好きなうさぎを教えてください。)";
}

function answer() {
    const question = document.getElementById("question").value;
    let message = "「" + question + "」ですね。";
    if (question.includes("趣味") || question.includes("好きなこと") || question.includes("休みの日")) {
        message = "TRPGと読書です。";
    } else if (question.includes("食べ物") && question.includes("嫌い")) {
        message = "豆腐が苦手です。";
    } else if (question.includes("食べ物") || question.includes("お菓子")) {
        message = "三色団子です。";
    } else if (question.includes("出身")) {
        message = "愛知です。";
    } else if (question.includes("好き")) {
        message = "ねこが好きです。";
    } else {
        message = "その質問には、まだ答えられません。";
    }    
    document.getElementById("reply").textContent = message;
}