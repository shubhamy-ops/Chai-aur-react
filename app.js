let boxes= document.querySelectorAll(".box");
let resetbtn= document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;
let count=0;
const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetgame=()=>{
    turn0=true;
    count=0;
    enableboxes();
    msgContainer.classList.add("hide");

};

boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
       
        if(turn0){
            box.innerText="O";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true;
        count++;
        let iswinner=checkwinner();
        if(count===9 && !iswinner){
            gameDraw();
        }

    });
});
const gameDraw=()=>{
    msg.innerText="game was a draw.";
    msgContainer.classList.remove("hide");
    disableboxes();
};
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";

    }
};
const showWinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();


};
const checkwinner=()=>{
    for( let pattern of winPattern){
        // console.log(boxes[pattern[0]],[pattern[1]],[pattern[2]]);
        // console.log(boxes[pattern[0]].innerText,[pattern[1]].innerText,[pattern[2]].innerText)
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val !=""&& pos2val != "" && pos3val !=""){
            if(pos1val===pos2val && pos2val=== pos3val){
               
                showWinner(pos1val);
                return true;

            }
        }
    }
    return false;    

};
newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
 
