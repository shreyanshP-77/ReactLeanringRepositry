let secondsElapsed=0;
let interval = null;
const time=document.getElementById("time");

//Maintains 00:00 formated
function padStart(value){
    return String(value).padStart(2,"0");
}
//Min:sec formate and set clock again and again
function setTime(){
    const min = Math.floor(secondsElapsed/60);
    const sec = secondsElapsed%60;
    time.innerHTML = `${padStart(min)}:${padStart(sec)}`;
}
function timer(){
    secondsElapsed++;
    setTime();
}

function startclock(){
    if (interval) stopclock();
    interval = setInterval(timer,1000);
}

function stopclock(){
    clearInterval(interval);
}

function resetclock(){
    stopclock();
    secondsElapsed=0;
    setTime();
}