const sentence = "JavaScript makes websites interactive";

function countWords(text) {
    const trimmedText = text.trim();

    if (!trimmedText) {
        return 0;
    }

    return trimmedText.split(/\s+/).length;
}

console.log("Sentence:", sentence);
console.log("Word count:", countWords(sentence));
