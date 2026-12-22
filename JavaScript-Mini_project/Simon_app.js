let gameSeq = [];
let userSeq = [];
let highestScore = 0;

let started = false;
let level = 0;

let boxes = ["red", "blue", "yellow", "green"];

let h3 = document.querySelector('h3');

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("key was pressed");
        started = true;
    }

    levelup();
});

function gameFlash(box) {
    box.classList.add('white');
    setTimeout(function(){
        box.classList.remove('white');
    }, 1000);
}

function userFlash(box) {
    box.classList.add('black');
    setTimeout(function(){
        box.classList.remove('black');
    }, 150);
}


function levelup(){
    userSeq = [];

    level++;
    h3.innerText = `level ${level}`;
    
    let ranIdx = Math.floor(Math.random()*4);
    let ranBox = boxes[ranIdx];
    let box = document.querySelector(`.${ranBox}`);

    gameFlash(box);
    gameSeq.push(ranBox)
    console.log(gameSeq);
}

function checkSeq(){
    let idx = userSeq.length -1;
    
    if(gameSeq[idx] == userSeq[idx]){
        if(gameSeq.length == userSeq.length){
            console.log("Sequence match");
            setTimeout(levelup, 1000);
        }        
    }
    else{
        document.querySelector('body').style.backgroundColor = 'red';
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = 'grey';
        }, 1000);
        
        highestScore = Math.max(highestScore, level);

        h3.innerHTML = `Game over! <i>Your Score is <u>'${level}'</u></i> Try again. Press any key.<br>
                                <i>Your Highest Score was <u>'${highestScore}</u>'</i>`;
        reset();
    }
}

function btnPress(){
    console.log(`box ${this.innerText}`);
    userFlash(this);

    let userPress = this.getAttribute('id');
    userSeq.push(userPress);
    console.log(userSeq);

    checkSeq();
}

let btns = document.querySelectorAll(".btn");
for(btn of btns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;   
}