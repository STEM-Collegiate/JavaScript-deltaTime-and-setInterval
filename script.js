$(document).ready(function () {
    // start update interval (will run roughly every 100 milliseconds)
    // setInterval(update, 100);
    clickUpdate();
});

// create initial time on load
let prevTime = new Date().getTime();
// variable for time passed between frames in seconds 
let delta;

// function where all of your things that need regular updating should go
function update() {
    // sets delta based on seconds passed since last update
    delta = deltaTime();
    // debug to console seconds since last update
    console.log(delta);
}

//helper function for calculating a delta
function deltaTime() {
    // absolute time in milliseconds 
    let time = new Date().getTime();
    // finds delta time (the difference between the current time and the last time prevTime was calculated) 
    let deltaTime = time - prevTime;
    // updates global previous time 
    prevTime = time;
    // returns the deltaTime in seconds (rather than milliseconds) 
    return deltaTime / 1000;
}


function clickUpdate() {
    $("#update").click(function () {
        update();
        $("#delta").text("Delta is: " + delta + "s");
    });
}