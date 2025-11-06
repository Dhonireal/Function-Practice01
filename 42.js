function greet(lang) {
  return function(name) {
    if (lang === "en") console.log("Hello, " + name);
    else if (lang === "hi") console.log("Namaste, " + name);
    else console.log("Unsupported language");
  };
}

const hiGreet = greet("hi");
hiGreet("Dhoni");
