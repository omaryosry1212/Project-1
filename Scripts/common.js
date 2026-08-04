new WOW().init();
const openTl = gsap.timeline({ paused: true });

openTl
.set(".search-overlay", {
    pointerEvents: "auto"
})

.to(".layer1", {
    clipPath: "circle(150% at 50% 100%)",
    duration: 1,
    ease: "power4.inOut"
})

.to(".layer2", {
    clipPath: "circle(150% at 50% 100%)",
    duration: 1,
    ease: "power4.inOut"
}, "-=0.45")

.fromTo(".search-box",
{
    opacity:0,
    y:30
},
{
    opacity:1,
    y:0,
    duration:0.5,
    ease:"power3.out"
});



const closeTl = gsap.timeline({ paused: true });

closeTl

.to(".search-box",{
    opacity:0,
    y:-30,
    duration:0.3
})
.to(".layer2",{
    clipPath:"circle(0% at 50% 0%)",
    duration:1,
    ease:"power4.inOut"
})
.to(".layer1",{
    clipPath:"circle(0% at 50% 0%)",
    duration:1,
    ease:"power4.inOut"
},"-=0.45")

.set(".search-overlay",{
    pointerEvents:"none"
});



document.querySelector(".search1").onclick = () => {
    openTl.restart();
};


$(".search-overlay").click(function(e){
    if (e.target === this) {
        closeTl.restart();
    }
});

$(window).on("load",function(){
    setTimeout(function(){
        $(".loader").fadeOut(800);
    },1000)
});