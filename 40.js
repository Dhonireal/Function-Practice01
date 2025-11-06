function sumValues(obj){
    return Object.values(obj).reduce((a, b) => a + b, 0);

}
console.log(sumValues({a: 10, b: 20, c: 30}));