function show(screen){
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
    document.getElementById(screen).classList.add('active');
}

const canvas=document.getElementById("confettiCanvas");
const ctx=canvas.getContext("2d");
canvas.width=innerWidth;
canvas.height=innerHeight;

let confetti=[];
function addConfetti(){
    for(let i=0;i<10;i++){
        confetti.push({x:Math.random()*canvas.width,y:-10,size:5+Math.random()*8,speed:2+Math.random()*3});
    }
}
function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confetti.forEach(c=>{
        c.y+=c.speed;
        ctx.beginPath();
        ctx.arc(c.x,c.y,c.size,0,Math.PI*2);
        ctx.fillStyle="white";
        ctx.fill();
    });
}
addConfetti();
setInterval(addConfetti,400);
animate();

document.getElementById("startBtn").onclick=()=>{
    document.getElementById("bgMusic").play();
    show("countdownScreen");
    let c=5;
    let t=setInterval(()=>{
        c--;
        document.getElementById("countdownNumber").innerText=c;
        if(c==0){
            clearInterval(t);
            show("wishScreen");
            setTimeout(()=>show("envelopeScreen"),2000);
        }
    },1000);
};

let i=0;
const msgs=document.querySelectorAll(".message");
document.getElementById("envelopeContainer").onclick=()=>{
    document.getElementById("envelopeContainer").classList.add("open");
    if(i<msgs.length){
        msgs[i].style.display="block";
        i++;
    }else{
        show("photoScreen");
        showPhoto(1);
    }
};

function showPhoto(n){
    document.querySelectorAll(".photo,.photoMessage").forEach(e=>e.style.display="none");
    document.getElementById("photo"+n).style.display="block";
    document.getElementById("msg"+n).style.display="block";
    document.getElementById("photo"+n).onclick=()=>{
        if(n<4) showPhoto(n+1);
        else show("letterScreen");
    };
}

