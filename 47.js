function delayedMessage(msg, time) {
    setTimeout(() => console.log(msg), time);
}
delayedMessage("Hello after 2 seconds", 2000);