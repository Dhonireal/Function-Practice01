function memoizedsquare() {
    const cache = {};
    return function(n) {
        if (cache[n]) return cache[n];
        console.log("Calculating...");
        cache[n] = n * n;
        return cache[n];
    };
}

const sq = memoizedsquare();
console.log(sq(5));
console.log(sq(5));