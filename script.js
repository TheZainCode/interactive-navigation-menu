// // PROJECT #8 — Interactive Navigation Menu
const navbar=document.querySelector(".navbar");
const burgerBtn=document.querySelector(".burgerBtn");
const links=document.querySelector(".links");
const heroSection=document.querySelector(".hero-section");
const para=document.querySelector(".para");
const btn=document.querySelector(".btn");
links.classList.add("hidden");
burgerBtn.addEventListener("click",()=>{
    if(navbar.classList.contains("active")){
        navbar.classList.remove("active");
        links.classList.add("hidden");
        burgerBtn.textContent="☰";
    }else{
        navbar.classList.add("active");
        links.classList.remove("hidden");
        burgerBtn.textContent="✖";
    };
});
const allLinks=document.querySelectorAll(".singleLink");
allLinks.forEach(link=>{
    link.addEventListener("click",(e)=>{
       e.preventDefault();
       navbar.classList.remove("active");
       links.classList.add("hidden");
       burgerBtn.textContent="☰";
    });
});