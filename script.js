let body = document.body;
body.style.margin = "0";

let clock = document.createElement("div");
clock.style.width = "300px";
clock.style.padding = "25px";
clock.style.borderRadius = "18px";
clock.style.textAlign = "center";
clock.style.fontSize = "36px";
clock.style.margin = "60px auto";
clock.style.fontFamily = "Arial, sans-serif";

document.body.appendChild(clock);


function updateTime() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, "0");
    let mins = String(now.getMinutes()).padStart(2, "0");
    let secs = String(now.getSeconds()).padStart(2, "0");

    clock.innerHTML = `${hours}:${mins}:${secs}`;


if (hours >= 17 || hours < 6) {
    body.style.backgroundColor = "#22364bff";
    clock.style.background = "linear-gradient(135deg, #1b2264ff, #004e92)";
    clock.style.color = "white";
} else if (hours >= 10 && hours < 17) { 
    body.style.backgroundColor = "#63d0ffff";
    clock.style.background = "linear-gradient(135deg, #41bedaff, #4dffc1ff)";
    clock.style.color = "black";
} else { 
    body.style.backgroundColor = "#0e3d6fff";
    clock.style.background = "linear-gradient(135deg, #348a9dff, #56c79fff)";
    clock.style.color = "black";
}
}



setInterval(updateTime, 1000);