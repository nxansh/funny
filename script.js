/* Cursor */

const cursor = document.querySelector(".cursor");
const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursor2.style.left = e.clientX + "px";
    cursor2.style.top = e.clientY + "px";

});

/* Magic Button */

function showMagic(index){

    let messages = document.querySelectorAll(".message");

    if(messages[index].style.display === "block"){

        messages[index].style.display = "none";

    }else{

        messages[index].style.display = "block";

    }
}

/* Random Floating Emojis */

const emojis = ["😂","👑","✨","💖","🌸","💅","😌"];

setInterval(()=>{

    let emoji = document.createElement("div");

    emoji.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    emoji.style.position = "fixed";
    emoji.style.left = Math.random()*100 + "vw";
    emoji.style.top = "100vh";
    emoji.style.fontSize = "35px";
    emoji.style.pointerEvents = "none";
    emoji.style.animation = "floatUp 8s linear forwards";

    document.body.appendChild(emoji);

    setTimeout(()=>{
        emoji.remove();
    },8000);

},700);