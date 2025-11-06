function captaizeWords(str) {
    return str.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");

}
console.log(captaizeWords("javascript is awseome"))