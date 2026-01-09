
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


const btn_menu = document.querySelector(".btn_menu");
btn_menu.addEventListener("mouseover", () => {
    header2.classList.toggle("active")
})
btn_menu.addEventListener("click", () => {
    header2.classList.toggle("active");
    header2.classList.toggle("desactiver");
})



gsap.to(".contact-container", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power4.out"
});

gsap.from(".contact-text > *", {
    opacity: 0,
    x: -50,
    stagger: 0.18,
    duration: 0.9,
    delay: 0.3,
    ease: "power3.out"
});

gsap.from(".contact-form .input-group, .btn-send", {
    opacity: 0,
    x: 0,
    stagger: 0.15,
    duration: 0.9,
    delay: 0.5,
    ease: "power3.out"
});