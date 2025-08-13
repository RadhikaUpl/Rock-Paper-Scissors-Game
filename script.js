let choices=document.querySelectorAll(".choice");
let msg=document.querySelector(".msg");
let userscoreP=document.querySelector("#user-score");
let compscoreP=document.querySelector("#comp-score");
let userscore=0;
let compscore=0;
let newgame=document.querySelector(".newgame")
const GenCompChoice=()=>
{
    let arr=["rock","paper","scissors"];
    let idx=Math.floor(Math.random()*3);
    return arr[idx];
}
const GameDraw=()=>
{
    msg.innerText="Game Draw.Play again."
    msg.style.backgroundColor="#2c6e49";
}
const showWinner=(Winner , user , comp)=>
{
    if(Winner)
    {
        userscore++;
        userscoreP.innerText=userscore;
        msg.innerText=`You Win ! Your ${user} beats ${comp}`;
        msg.style.backgroundColor="green";
    }
    else
    {
        compscore++;
        compscoreP.innerText=compscore;
        msg.innerText=`You Lose. ${comp} beats your ${user}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>
{
    let compChoice=GenCompChoice();

    if(compChoice==userChoice)
    {
       GameDraw();
    }
    else
    {
        let userWin=true;
        if(userChoice==="rock")
        {
           userWin= compChoice==="paper" ?false:true;
        }
        else if(userChoice==="paper")
        {
           userWin= compChoice==="scissors"? false:true;
        }
        else
        {
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin , userChoice,compChoice);
    }
    
}
choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>
    {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice)
    });
});

newgame.addEventListener("click",()=>
{
    userscore=0;
    compscore=0;
    msg.innerText="Make Your Move.."
    msg.style.backgroundColor="#2c6e49";
    userscoreP.innerText="0";
    compscoreP.innerText="0";
})