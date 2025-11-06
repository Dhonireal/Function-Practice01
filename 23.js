function getLargest(arr) {
    let max = arr[0];
    for (let num of arr) if (num > max) max = num;
    return max;
}
console.log(getLargest([5, 10, 25, 15]));