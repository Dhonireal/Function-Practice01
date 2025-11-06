function processNumbers(arr) {
    return arr.filter(n => n % 2 === 0)
    .map(n => n * 2)
    .reduce((a, b) => a + b, 0);
}
console.log(processNumbers([1, 2, 3, 4, 5, 6]));