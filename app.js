let startTime, updateTime, diffrence;
let running = false, interval, laps=[];

function startStopwatch() {
    if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        interval = setInterval(updateTime, 10);
        running = true
    }
}

function stopStopwatch() {
    if (running) {
        clearInterval(interval);
        running - false;
        difference = new Date().getTime() - start;
    }
}

function resetStopwatch() {
    clearInterval(interval);
    running = false;
    document.getElementById("display").innerHTML = "00:00:00";
    document.getElementById("laplist").innerHTML = "";
    diffrence = 0;
    laps = [];
}

function recordlap() {
    if(running){
        laps.push(document.getElementById("display").innerText);
        updateLaps();
    }
}

function updateLaps() {
    let laplist = document.getElementById("laplist");
    laplist.innerHTML = "";
    laps.forEach((lap, index) => {
        let lapitem = document.createElement("div");
        lapitem.className = "lap-item";
        lapitem.innerText = `Lap ${index + 1}: ${lap}`;
        laplist.appendChild(lapitem);
    });
}

function updateTime() {
    updateTime = new Date().getTime() - startTime;
    let milliseconds = Math.floor((updateTime % 1000) / 10);
    let seconds = Math. floor((updateTime / 1000) % 60);
    let minutes = Math.floor((updateTime / (1000 *60)) %60)

    milliseconds = milliseconds < 10 ? "0" + milliseconds : milliseconds;
    seconds = seconds < 10 ? "0" +seconds : seconds;
    minutes = minutes < 10 ? "0" +minutes : minutes;

    document.getElementById("display").innerText = `${minutes}:${seconds}:${milliseconds}`;
}