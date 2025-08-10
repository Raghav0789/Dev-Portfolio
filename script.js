const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim(){
    var tl = gsap.timeline();

    tl.from("#nav", {
        y:'-10',
        opacity: 0,
        duration:1.5,
        ease: Expo.easeInOut
    })
    .to(".boundingelem",{
        y:0,
        duration:1.5,
        delay:-1,
        ease: Expo.easeInOut,
        stagger: .2
    })
    .from("#herofooter",{
        y: -10,
        opacity:0,
        duration:1.5,
        delay: -1,
        ease: Expo.easeInOut
    })
}

//jab mouse move ho to hum log skew kr paaye or maximaum and minimum skew define kr paye,jb mouse move ho to chapta .... SKIP CHAPTA BCOZ NO NEED OF THAT
function circleMouseFollower() {
    window.addEventListener("mousemove", function(dets){
        this.document.querySelector("#minicircle").style.transform =`translate(${dets.clientX}px, ${dets.clientY}px)`;
        console.log(dets);
    })
}

circleMouseFollower();
firstPageAnim();
//herofooter();

//teeno element ko select kro , uske baad teeno pr ek mouse move lagao, jb mouse move ho tb ye pta kro kimouse kha pr haijiska mtlb hai ki mouse ki X and Y position pta kro , ab mouse ki x y position k badle us image ko show kro or us image ko move kro move krte wakh rotate kro and jaise jaise mouse tez chale waise waise rotation bhi tez ho jaye

document.querySelectorAll(".elem").forEach(function(elem){
    var rotate = 0;
    var diffrot = 0;
    elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
       opacity: 0,
       ease: Power3,
       duration: 0.5,
    });
});
    elem.addEventListener("mousemove",function(dets){
        var diff = dets.clientY-elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;
        gsap.to(elem.querySelector("img"),{
            opacity: 1,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20,20 , diffrot * 0.4),
        });
    });
});