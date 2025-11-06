function printObject(obj) {
    for (let key in obj) {
        console.log(key + ": " + obj[key]);

    }
}
printObject({name: "Dhoni", age: 22, course: "CSE"});