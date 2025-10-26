// Basic test alert (only runs when called)
function showAlert() {
    alert("Hello, world!");
}

// Make text bigger
function makeBigger() {
    const textArea = document.getElementById("myText");
    textArea.style.fontSize = "24pt";
}

// Apply styles based on radio buttons
function applyStyle() {
    const textArea = document.getElementById("myText");
    const fancy = document.getElementById("fancyBtn").checked;
    const boring = document.getElementById("boringBtn").checked;

    if (fancy) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else if (boring) {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

// Convert text to uppercase and add "-Moo" to last word of each sentence
function mooText() {
    const textArea = document.getElementById("myText");
    let text = textArea.value;

    // Convert to uppercase
    text = text.toUpperCase();

    // Split into sentences
    let sentences = text.split(".");
    for (let i = 0; i < sentences.length; i++) {
        let sentence = sentences[i].trim();
        if (sentence.length > 0) {
            let words = sentence.split(" ");
            words[words.length - 1] += "-MOO";
            sentences[i] = words.join(" ");
        }
    }

    // Join sentences back
    textArea.value = sentences.join(". ") + (text.endsWith(".") ? "." : "");
}
