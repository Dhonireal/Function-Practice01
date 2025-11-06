function customFilter(arr, conditionFn) {
    const result = [];
    for (let item of arr ) if (conditionFn(item)) result.push(item);
    return result;
}

console.log(customFilter([10, 20, 33, 45, 50], n => n % 5 === 0));