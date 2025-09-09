
// Form validation + console output
document.getElementById("userfrom").addEventListener("submit",function(e){
e.preventDefault();

const name=document.getElementById("name").value
const emai=doeument.getElementById("email").value


console.log(`[Form Submission] Name: ${name}, Email: ${email}`);
})

// i-frame Loaded
document.querySelector("iframe").addEventListener("load",function (){
    console.log("[i-frame loaded]")
})

// Audio Played
document.getElementById("audioplayer").addEventListener("play",function(){
    console.log("[Audio]palyed:song.mp3 |Duration:"+ this.duration+"s")
})

// Video Played
document.getElementById("videoplayer").addEventListener("play",function(){
    console.log("[video]played:video.mp4 | resolution:720")
})

// Responsive Layout
window.addEventListener("ressize",function(){
    if(window.innerWidth <=768){
        console.log("[layout]colums collapsed on mobile breakpoint")
    }
})