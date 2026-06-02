
/* ================= MOBILE MENU ================= */

const menuBtn = document.querySelector(".menu-btn");

const navbar = document.querySelector(".navbar");

menuBtn.onclick = () =>{

    navbar.classList.toggle("active");

};

/* ================= STICKY HEADER ================= */

window.addEventListener("scroll",()=>{

    const header = document.querySelector(".header");

    if(window.scrollY > 50){

        header.style.background = "rgba(2,6,23,0.92)";

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.25)";

    }

    else{

        header.style.background =
        "rgba(2,6,23,0.75)";

        header.style.boxShadow = "none";

    }

});

/* ================= ACTIVE NAVBAR ================= */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link =>{

    link.addEventListener("click",()=>{

        navLinks.forEach(nav =>{

            nav.classList.remove("active");

        });

        link.classList.add("active");

    });

});

/* ================= HERO BUTTON EFFECT ================= */

const heroButtons =
document.querySelectorAll(".hero-buttons a");

heroButtons.forEach(btn =>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform =
        "translateY(-8px) scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform =
        "translateY(0px) scale(1)";

    });

});

/* ================= FORM SUBMIT ================= */

const contactForm =
document.querySelector(".modern-contact-form");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const button =
    contactForm.querySelector("button");

    button.innerHTML =
    "Submitting...";

    button.style.opacity = "0.8";

    setTimeout(()=>{

        button.innerHTML =
        "Inquiry Submitted ✓";

        button.style.background =
        "linear-gradient(135deg,#16a34a,#22c55e)";

    },1500);

    setTimeout(()=>{

        contactForm.reset();

        button.innerHTML =
        "Submit Inquiry";

        button.style.background =
        "linear-gradient(135deg,#2563eb,#1d4ed8)";

        button.style.opacity = "1";

    },3500);

});

/* ================= INPUT FOCUS EFFECT ================= */

const inputs =
document.querySelectorAll(
".modern-contact-form input,\
.modern-contact-form textarea"
);

inputs.forEach(input =>{

    input.addEventListener("focus",()=>{

        input.parentElement.style.transform =
        "translateY(-3px)";

    });

    input.addEventListener("blur",()=>{

        input.parentElement.style.transform =
        "translateY(0px)";

    });

});

/* ================= SCROLL REVEAL ================= */

const revealElements =
document.querySelectorAll(
".why-contact-card,\
.support-box,\
.contact-big-card,\
.consult-support-box"
);

window.addEventListener("scroll",()=>{

    revealElements.forEach(el =>{

        const windowHeight =
        window.innerHeight;

        const revealTop =
        el.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            el.classList.add("show");

        }

    });

});

/* ================= FLOATING GLOW EFFECT ================= */

const glow1 =
document.querySelector(".glow1");

const glow2 =
document.querySelector(".glow2");

window.addEventListener("mousemove",(e)=>{

    let x = e.clientX / 40;

    let y = e.clientY / 40;

    glow1.style.transform =
    `translate(${x}px,${y}px)`;

    glow2.style.transform =
    `translate(-${x}px,-${y}px)`;

});

/* ================= CARD HOVER ANIMATION ================= */

const cards =
document.querySelectorAll(
".why-contact-card,\
.support-box"
);

cards.forEach(card =>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform =
        "translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "translateY(0px)";

    });

});

/* ================= SMOOTH SCROLL ================= */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor =>{

    anchor.addEventListener("click",
    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* ================= MOBILE NAV CLOSE ================= */

navLinks.forEach(link =>{

    link.addEventListener("click",()=>{

        navbar.classList.remove("active");

    });

});

/* ================= PAGE LOAD ANIMATION ================= */

window.addEventListener("load",()=>{

    document.body.style.opacity = "1";

});

/* ================= WHATSAPP HOVER ================= */

const whatsappBtn =
document.querySelector(".whatsapp-btn");

whatsappBtn.addEventListener("mouseenter",()=>{

    whatsappBtn.style.transform =
    "scale(1.12) translateY(-6px)";

});

whatsappBtn.addEventListener("mouseleave",()=>{

    whatsappBtn.style.transform =
    "scale(1) translateY(0px)";

});
