function double(x) {
    return x * 2;
}function triblePlusDouble(y) {
    return y * 3 + double(y);
}
console.log(triblePlusDouble(5));