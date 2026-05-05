// Register ONCE
gsap.registerPlugin(ScrollTrigger);

// ================= HERO ANIMATION =================
const tl = gsap.timeline({
  defaults: { duration: 0.8, ease: "power3.out" }
});

tl.from(".navbar", {
  y: -80,
  opacity: 0
})

.from(".nav-links a", {
  y: -20,
  opacity: 0,
  stagger: 0.1
}, "-=0.4")

.from("#title", {
  y: 40,
  opacity: 0,
  scale: 0.95
}, "-=0.3")

.from(".subtitle", {
  y: 30,
  opacity: 0
}, "-=0.5")

.from(".btns", {
  y: 20,
  opacity: 0,
  scale: 0.9,
  ease: "back.out(1.7)"
}, "-=0.4");


// ================= ABOUT SECTION =================
gsap.timeline({
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%",
    end: "bottom center",
    scrub: 1
  },
  defaults: { duration: 1, ease: "power2.out" }
})

.from(".left .tag, .left h2", {
  x: -80,
  opacity: 0,
  stagger: 0.2
})

.from(".left p", {
  x: -40,
  opacity: 0,
  stagger: 0.1
}, "-=0.6")

.from(".card", {
  y: 60,
  opacity: 0,
  scale: 0.95,
  stagger: 0.2
}, "-=0.5");


// Image Parallax (smooth)
gsap.to(".right img", {
  scale: 1.15,
  ease: "none",
  scrollTrigger: {
    trigger: ".right",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});



gsap.timeline({
  scrollTrigger: {
    trigger: ".service",
    start: "top 75%"
  },
  defaults: { duration: 0.8, ease: "power3.out" }
})

.from(".service-right span", {
  y: 20,
  opacity: 0
})

.from(".service-right h1", {
  y: 40,
  opacity: 0
}, "-=0.4")

.from(".service-left p", {
  y: 40,
  opacity: 0
}, "-=0.4")

.from(".service-box .box", {
  y: 80,
  opacity: 0,
  scale: 0.9,
  stagger: 0.15
}, "-=0.3");



ScrollTrigger.batch(".box span, .box h1, .box p", {
  start: "top 85%",
  onEnter: batch => {
    gsap.from(batch, {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6
    });
  }
});



let sections = gsap.utils.toArray(".work-item");

gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".work",
    pin: true,
    scrub: 1,
    snap: 1 / (sections.length - 1),
    end: () => "+=" + document.querySelector(".work").offsetWidth
  }
});


gsap.fromto(".progress",
  { width: "0%" },
  {
    width: (i, el) => el.dataset.width,
    duration: 1.2,

    ease: "power2.out",
    stagger: 0.2,
    scrollTrigger: {
      trigger: ".capabilities",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  }
);