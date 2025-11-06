function fetchData(callback) {
    console.log("Fetching...");
    setTimeout(() => {
        callback("Data received");
    }, 1500);
}

fetchData((data) => console.log(data));