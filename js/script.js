// ==========================================
// HOUSE OF GRACE CHURCH WEBSITE
// Main JavaScript
// ==========================================



// ==========================================
// SMOOTH SCROLLING
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",
                block:"start"

            });

        }

    });

});




// ==========================================
// STICKY HEADER
// ==========================================

const header = document.querySelector("header");

if(header){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 80){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });

}




// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {

    const page = link.getAttribute("href").split("/").pop();

    if(page === currentPage){

        link.classList.add("active");

    }

});




// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(

    ".hero-content, .welcome, .card, .verse, .section-title, .section-intro"

);

if(revealElements.length){

    const revealObserver = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:.15

    });

    revealElements.forEach(element=>{

        element.classList.add("hidden");

        revealObserver.observe(element);

    });

}




// ==========================================
// BACK TO TOP
// ==========================================

const backToTop = document.getElementById("backToTop");

if(backToTop){

    window.addEventListener("scroll",()=>{

        if(window.scrollY>400){

            backToTop.classList.add("show-top");

        }else{

            backToTop.classList.remove("show-top");

        }

    });

    backToTop.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}




// ==========================================
// MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.querySelector("nav ul");

if(menuToggle && navMenu){

    menuToggle.addEventListener("click",()=>{

        navMenu.classList.toggle("mobile-active");

        menuToggle.textContent =

            navMenu.classList.contains("mobile-active")

            ? "✕"

            : "☰";

    });

    document.querySelectorAll("nav ul li a").forEach(link=>{

        link.addEventListener("click",()=>{

            navMenu.classList.remove("mobile-active");

            menuToggle.textContent="☰";

        });

    });

}




// ==========================================
// PAGE LOADED
// ==========================================

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

