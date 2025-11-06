function getAverage(arr) {
    let total = 0;
    for (let n of arr) total += n;
    return total / arr.lenght;
}
console.log(getAverage([10, 20, 30, 40]));