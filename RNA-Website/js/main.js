// ================= MOBILE MENU =================

// ================= MOBILE MENU =================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if(menuBtn && navbar){

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

}

// ================= CLOSE MENU ON LINK CLICK =================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

// ================= STICKY NAVBAR =================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("sticky", window.scrollY > 50);

});

// ================= LOADER =================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader-wrapper");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

// ================= SCROLL TO TOP BUTTON =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "flex";

    } else{

        topBtn.style.display = "none";

    }

});

// ================= TOP BUTTON CLICK =================

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// ================= ACTIVE NAVBAR LINK =================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if(scrollY >= sectionTop - 200){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if(link.getAttribute("href").includes(current)){

            link.classList.add("active");

        }

    });

});

// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".counter-box h2");

const speed = 200;

counters.forEach((counter) => {

    const animate = () => {

        const value = +counter.innerText.replace("+", "");

        const data = +counter.getAttribute("data-count") || value;

        const time = data / speed;

        if(value < data){

            counter.innerText = Math.ceil(value + time) + "+";

            setTimeout(animate, 20);

        } else{

            counter.innerText = data + "+";

        }

    };

    animate();

});

// ================= SIMPLE TESTIMONIAL AUTO SLIDE =================

const testimonialCards = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

function showTestimonials(){

    testimonialCards.forEach((card, index) => {

        card.style.display = "none";

        if(index === testimonialIndex){

            card.style.display = "block";

        }

    });

    testimonialIndex++;

    if(testimonialIndex >= testimonialCards.length){

        testimonialIndex = 0;

    }

}

if(testimonialCards.length > 0){

    showTestimonials();

    setInterval(showTestimonials, 4000);

}

// ================= FAQ ACCORDION =================

const faqBoxes = document.querySelectorAll(".faq-box");

faqBoxes.forEach((faq) => {

    faq.addEventListener("click", () => {

        faq.classList.toggle("active");

    });

});

// ================= CONTACT FORM =================

const contactForm = document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}

// ================= HERO IMAGE FLOAT EFFECT =================

const heroImage = document.querySelector(".hero-right img");

window.addEventListener("mousemove", (e) => {

    if(heroImage){

        let x = (window.innerWidth / 2 - e.pageX) / 40;

        let y = (window.innerHeight / 2 - e.pageY) / 40;

        heroImage.style.transform = `translate(${x}px, ${y}px)`;

    }

});

// ================= REVEAL ANIMATION =================

const revealElements = document.querySelectorAll(
    ".service-card, .process-box, .counter-box, .testimonial-card"
);

window.addEventListener("scroll", () => {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("show");

        }

    });

});

// ================= PREVENT RIGHT CLICK (OPTIONAL) =================

// document.addEventListener("contextmenu", (e) => {
//     e.preventDefault();
// });

// ================= DISABLE INSPECT SHORTCUTS (OPTIONAL) =================

// document.addEventListener("keydown", (e) => {

//     if(e.key === "F12"){
//         e.preventDefault();
//     }

// });

// ================= END =================