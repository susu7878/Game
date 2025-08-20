
let secretNumber =Math.trunc(Math.random()*20+1);
let score=20;
let highScore=0;

document.querySelector('.check').addEventListener('click',function(){
    const guess =Number(document.querySelector('.guess').value);
    if (!guess){
        document.querySelector('.guess').textContent='⛔ No Number';
    }
    else if (guess === secretNumber){
        document.querySelector('.number').textContent=secretNumber;
        document.querySelector('.message').textContent=' 🎊 correct number ';
        document.querySelector('body').style.backgroundColor='rgb(128, 248, 128)';
        document.querySelector('.number').style.width='30rem';
        if (score>highScore){
            highScore=score;
            document.querySelector('.highscore').textContent=score;
        }
    }
    else if (guess > secretNumber){
        if(score>0){
            document.querySelector('.message').textContent=' 😕☝️ too high';
            score--;
            document.querySelector('.score').textContent=score;
        }
        else{
            document.querySelector('.message').textContent=' 😕 you loss ..';
        }
    }
    else if (guess < secretNumber){
        if(score>0){
            document.querySelector('.message').textContent=' 😕👇 too low';
            score--;
            document.querySelector('.score').textContent=score;
        }
        else{
            document.querySelector('.message').textContent=' 😕 you loss ..';
        }
    }
    
});

// document.querySelector('.again').addEventListener('click',function(){
//     window.location.reload();
// });

document.querySelector('.again').addEventListener('click',function(){
    score=20;
    let secretNumber = Math.trunc(Math.random()*20+1);
    document.querySelector('.message').textContent='guess number';
    document.querySelector('.score').textContent=score;
    document.querySelector('body').style.backgroundColor='#333'
    document.querySelector('.guess').value='';
    document.querySelector('.number').textContent='?';
    document.querySelector('.number').style.width='17rem';
})
