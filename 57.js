function createCoounter(start = 0) {
    return {
        increament: () => ++start,
        decreament: () => --start,
        get: () => start
    };
}

const count = createCoounter(5);
console.log(count.increament());
console.log(count.decreament());
console.log(count.get());