const first = "listen";
const second = "silent";
const normalize = value => value.split("").sort().join("");
console.log(normalize(first) === normalize(second) ? "They are anagrams" : "They are not anagrams");
