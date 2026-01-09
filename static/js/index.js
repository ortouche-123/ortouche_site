
const header1 = document.querySelector(".header1")
const header2 = document.querySelector(".header2")

const links = document.querySelectorAll(".links a");
const underline = document.querySelector(".souligner");
const menu = document.querySelector(".links ul");

const linls_container = document.querySelector(".contenue_lien")

const nos_services = document.querySelector(".nos_services");
const decouvrir = document.querySelector(".decouvrir");

const pdecourir = document.querySelector(".decouvrir p");
const pservice = document.querySelector(".nos_services p");


function garder_le_contenu(contenu) {
    contenu.addEventListener("mouseleave", () => {
        contenu.classList.remove("activation")
    })
    header1.addEventListener("mouseover", () => {
        contenu.classList.remove("activation")
    })

}

//Animation du soulignement + activation des sections
links.forEach(link => {
    link.addEventListener("mouseenter", e => {
        // Animation du soulignement
        const { left, width } = e.target.getBoundingClientRect();
        const menuLeft = menu.getBoundingClientRect().left;
        underline.style.left = (left - menuLeft) + "px";
        underline.style.width = width + "px";

    });
});

//Soulignement disparaît quand on quitte tout le menu 
menu.addEventListener("mouseleave", () => {
    underline.style.width = "0";
});



// carousel




const btn_menu = document.querySelector(".btn_menu");
btn_menu.addEventListener("mouseover", () => {
    header2.classList.toggle("active")
})
btn_menu.addEventListener("click", () => {
    header2.classList.toggle("active");
    header2.classList.toggle("desactiver");
})

// gsap

gsap.registerPlugin(ScrollTrigger);

const horizontal = document.querySelector(".horizontal-wrapper");

/* === SCROLL HORIZONTAL === */
const horizontalTween = gsap.to(horizontal, {
    xPercent: -300,
    ease: "none",
    scrollTrigger: {
        trigger: ".horizontal-section",
        start: "top top",
        end: () => "+=" + (horizontal.scrollWidth - window.innerWidth),
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        smoothTouch: true,
    }
});

/* === ANIMATION DES TRÈFLES === */
gsap.utils.toArray(".clover").forEach((clover, i) => { gsap.fromTo(clover, { opacity: 0, scale: 0.3, rotation: -180 }, { opacity: 1, scale: 1, rotation: 360, scrollTrigger: { trigger: ".horizontal-section", start: "top top", end: "bottom top", scrub: true }, ease: "none" }); });

// section3 plane

gsap.registerPlugin(ScrollTrigger);

const plane = document.getElementById("plane");
const text = document.getElementById("landingText");
const section = document.querySelector(".section3");

// Calcul EXACT du point de pose
function getLandingPoint() {
    const textRect = text.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();

    return {
        x: textRect.left + textRect.width / 2 - plane.offsetWidth / 2,
        y: textRect.top - sectionRect.top - plane.offsetHeight + 8
    };
}

// Position de départ (hors écran)
gsap.set(plane, {
    x: -150,
    y: -120,
    rotation: -30,
    opacity: 0
});

// Timeline scroll
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".section3",
        start: "top 70%",
        once: true
    }
});

// Apparition
tl.to(plane, {
    opacity: 1,
    duration: 0.3
});

// Approche aérienne
tl.to(plane, {
    duration: 3,
    x: window.innerWidth * 0.6,
    y: window.innerHeight * 0.3,
    rotation: 25,
    ease: "sine.inOut"
});

// Flottement feuille
tl.to(plane, {
    duration: 2,
    x: "+=70",
    y: "+=50",
    rotation: -20,
    ease: "sine.inOut"
});

// Atterrissage précis SUR le texte
tl.to(plane, {
    duration: 2.4,
    ...getLandingPoint(),
    rotation: 0,
    ease: "power3.out"
});

// Contact final (petit écrasement)
tl.to(plane, {
    duration: 0.4,
    scaleY: 0.95,
    yoyo: true,
    repeat: 1,
    ease: "power1.out"
});

// scrolleffect

gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(
    "#footer",
    {
        scaleY: 0.95
    },
    {
        scaleY: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.4)",
        scrollTrigger: {
            trigger: "#footer",
            start: "top 85%",
            once: true
        }
    }
);


// scroll


ScrollReveal().reveal('.sr-left', {
    distance: '60px',
    duration: 1000,
    origin: 'left',
    reset: true
});

ScrollReveal().reveal('.sr-right', {
    distance: '60px',
    duration: 1000,
    origin: 'right',
    reset: true
});
