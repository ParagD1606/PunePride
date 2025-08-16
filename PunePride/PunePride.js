// Time spent

let timer = 0;
let intervalId;
function runTimer(){
    const timerElement = document.querySelector('#timerVal');
    timerElement.textContent = formatTime(timer);
    intervalId = setInterval(function () {
        timer++;
        timerElement.textContent = formatTime(timer);
    }, 1000);
}
function formatTime(totalSeconds){
    const minutes = Math.floor(totalSeconds/60);
    const seconds = totalSeconds%60;
    return `${Time(minutes)}:${Time(seconds)}`;
}
function Time(num){
    return num<10?`0${num}`:num;
}
runTimer();

// Dark mode

let modeBtn = document.querySelector("#mode");
let body1 =document.querySelector(".box1");
let body2 =document.querySelector(".box2");
let body3 =document.querySelector(".box3");
let body4 =document.querySelector(".box4");
let body5 =document.querySelector(".box5");
let body6 =document.querySelector(".box6");
let body7 =document.querySelector(".box7");
let body8 =document.querySelector(".box8");
let body9 =document.querySelector(".hero-msg");
let body =document.querySelector("body");



let currMode="light";

modeBtn.addEventListener("click",()=>{
    if(currMode==="light"){
        currMode="dark";
        body1.classList.add("dark");
        body1.classList.remove("light");
        body2.classList.add("dark");
        body2.classList.remove("light");
        body3.classList.add("dark");
        body3.classList.remove("light");
        body4.classList.add("dark");
        body4.classList.remove("light");
        body5.classList.add("dark");
        body5.classList.remove("light");
        body6.classList.add("dark");
        body6.classList.remove("light");
        body7.classList.add("dark");
        body7.classList.remove("light");
        body8.classList.add("dark");
        body8.classList.remove("light");
        body9.classList.add("dark");
        body9.classList.remove("light");
        body.classList.add("dark");
        body.classList.remove("light");

    }else{
        currMode="light";
       body1.classList.add("light");
       body1.classList.remove("dark");
       body2.classList.add("light");
       body2.classList.remove("dark");
       body3.classList.add("light");
       body3.classList.remove("dark");
       body4.classList.add("light");
       body4.classList.remove("dark");
       body5.classList.add("light");
       body5.classList.remove("dark");
       body6.classList.add("light");
       body6.classList.remove("dark");
       body7.classList.add("light");
       body7.classList.remove("dark");
       body8.classList.add("light");
       body8.classList.remove("dark");
       body9.classList.add("light");
       body9.classList.remove("dark");
       body.classList.add("light");
       body.classList.remove("dark");


    }

    

    

    
    console.log(currMode);
});