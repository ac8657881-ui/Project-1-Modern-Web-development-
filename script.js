const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    lerp: 0.08
});

function firstpageAnim() {
    const tl = gsap.timeline();

    tl.from("#nav", {
        y: -20,
        opacity: 0,
        duration: 1.5,
        ease: "expo.inOut"
    })

    .to(".boundingelem", {
        y: 0,
        duration: 2,
        delay: -1,
        stagger: 0.2,
        ease: "expo.inOut"
    })

    .from("#herofooter", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: "expo.inOut"
    });
}

function circleChaptaKaro(){
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;
    window.addEventListener("mousemove", function(dets){
        xscale = gsap.utils.clamp(.8,1.2,dets.clientX - xprev);
        yscale = gsap.utils.clamp(.8,1.2,dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;
        
        
    });
}

circleChaptaKaro();

function circleMouseFollower() {
    const minicircle = document.querySelector("#minicircle");

    gsap.set(minicircle, {
        xPercent: -50,
        yPercent: -50
    });

    const xTo = gsap.quickTo(minicircle, "x", {
        duration: 0.5,
        ease: "power3.out"
    });

    const yTo = gsap.quickTo(minicircle, "y", {
        duration: 0.5,
        ease: "power3.out"
    });

    window.addEventListener("mousemove", function (e) {
        xTo(e.clientX);
        yTo(e.clientY);
    });
}

function imageHover() {
    document.querySelectorAll(".elem").forEach(function (elem) {
        const image = elem.querySelector("img");

        elem.addEventListener("mousemove", function (e) {
            const rect = elem.getBoundingClientRect();

            gsap.to(image, {
                opacity: 1,
                left: e.clientX - rect.left,
                top: e.clientY - rect.top,
                duration: 0.3,
                ease: "power3.out"
            });
        });

        elem.addEventListener("mouseleave", function () {
            gsap.to(image, {
                opacity: 0,
                duration: 0.3
            });
        });
    });
}

function updateTime() {
    const timeElement = document.querySelector("#time");

    function update() {
        const now = new Date();

        timeElement.textContent = now.toLocaleTimeString("en-US", {
            timeZone: "America/Toronto",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    }

    update();
    setInterval(update, 1000);
}

circleMouseFollower();
firstpageAnim();
imageHover();
updateTime();
