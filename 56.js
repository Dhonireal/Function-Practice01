function printValues(obj) {
  for (let key in obj) {
    if (typeof obj[key] === "object") printValues(obj[key]);
    else console.log(obj[key]);
  }
}

printValues({a: 1, b: {c: 2, d: {e: 3}}});
