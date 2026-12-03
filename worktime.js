

let startbtn = document.getElementById("start");
let stopbtn = document.getElementById("end");
let timer = document.getElementById("timer");
let resetbtn = document.getElementById("reset");
//event listener
startbtn.addEventListener("click", start);
stopbtn.addEventListener("click", stop);
resetbtn.addEventListener("click", reset);
function reset()
 {
  MARKERS[0].remove();
  MARKERS[1].remove();
  MARKERS = [];
  DRIVES = [];
  timer.innerText = "00:00";
  MYMAP.removeLayer(ROUTE);
}
function start() {
  console.log("start");
  STARTTIME = Date.now();
  ID = setInterval(changetimer, 1000);
  startbtn.disabled = true;
  stopbtn.disabled = false;
}
function changetimer() {
  console.log("end");
  let ENDTIME = Date.now();
  let totaltime = ENDTIME - STARTTIME;
  console.log(totaltime);
  let seconds = (totaltime / 1000) % 60;
  let minutes = totaltime / 60000;
  console.log(`Total time: ${minutes} minutes and ${seconds} seconds`);
  timer.innerText = Math.floor(minutes) + ":" + Math.floor(seconds);
}
function stop() {
    console.log("stop");
  clearInterval(ID);
  stopbtn.disabled = true;
  startbtn.disabled = false;
}
