const double = x => x * 2;
const square = x => x * x;

function compose(f, g, value) {
    return f(g(value));
}

console.log(compose(square, double, 5));