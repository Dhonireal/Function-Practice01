function multiplier(factor) {
    return function(num) {
        return num * factor;
    };
}

const doubleNum = multiplier(2);
console.log(doubleNum(10));