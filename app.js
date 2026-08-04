let gameSeq = [];
let userSeq = [];

let btns =['red', 'yellow', 'green','purple'];
let started = false;
let level = 0;

let high = 0;

let h2 = document.querySelector('h2');
let h3 = document.querySelector('h3');

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("Game Started");
        started = true;
        levelup();
    }
})
function gameFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    },250)
}
function userFlash(btn){
    btn.classList.add('userflash');
    setTimeout(function(){
        btn.classList.remove('userflash');
    },250)
}
function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    //console.log("Current level : ", level);
    if(gameSeq[idx] == userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelup(),1000);
        }
    }else{
        if(level > high){
            high = level;
        }
        h3.innerHTML = `Your Highest Score = ${high}`;
        h2.innerHTML = `Game Over! Your Current Score was <b>${level}</b> <br>Press any key to start again.`;
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = "bisque";
        }, 250);

        reset();
    }
}
function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click', btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq= [];
    level = 0;
}