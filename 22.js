function countOdd(arr) {
    let count = 0;
    for (let n of arr) if (n % 2 !== 0) count++;
    return count;
}
console.log(countOdd([12, 11, 13, 16]));