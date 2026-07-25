[7/25, 10:25 AM] little star ⭐: /* =====================================
Best Product Deals v3.0
script.js
===================================== */

// ================================
// Live Product Search
// ================================

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value = this.value.toLowerCase();

const cards = document.querySelectorAll(".product-card");

cards.forEach(function(card){

const text = card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// ================================
// Back To Top Button
// ================================

const topButton=document.createElement("button");

topButton.id="topButton";

topButton.innerHTML="↑";

document.body.appendChild(topButton);

window.addEventListener("scroll",function(){

if(window.scrollY>400){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ================================
// Newsletter
// ================================

const newsletter=document.querySelector(".newsletter form");

if(newsletter){

newsletter.addEventListener("submit",function(e){

e.preventDefault();

const email=this.querySelector("input").value;

if(email===""){

alert("Please enter your email.");

return;

}

alert("Thank you for subscribing!");

this.reset();

});

}
[7/25, 10:26 AM] little star ⭐: /* =====================================
Dark Mode
===================================== */

const darkButton=document.createElement("button");

darkButton.innerHTML="🌙";

darkButton.id="darkMode";

document.body.appendChild(darkButton);

darkButton.style.position="fixed";
darkButton.style.left="20px";
darkButton.style.bottom="25px";
darkButton.style.width="50px";
darkButton.style.height="50px";
darkButton.style.border="none";
darkButton.style.borderRadius="50%";
darkButton.style.background="#232f3e";
darkButton.style.color="#fff";
darkButton.style.cursor="pointer";
darkButton.style.fontSize="20px";
darkButton.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";

darkButton.onclick=function(){

document.body.classList.toggle("dark-theme");

};

/* =====================================
Wishlist Counter (Demo UI)
===================================== */

let wishlistCount=0;

document.querySelectorAll(".details").forEach(function(button){

button.addEventListener("dblclick",function(){

wishlistCount++;

alert("❤️ Added to Wishlist\n\nTotal Items: "+wishlistCount);

});

});

/* =====================================
Cart Counter (Demo UI)
===================================== */

let cartCount=0;

document.querySelectorAll(".buy").forEach(function(button){

button.addEventListener("click",function(e){

e.preventDefault();

cartCount++;

alert("🛒 Product Added To Cart\n\nItems: "+cartCount);

});

});

/* =====================================
Fade Animation
===================================== */

const cards=document.querySelectorAll(".product-card");

const observer=new IntersectionObserver(function(entries){

entries.forEach(function(entry){

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(function(card){

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition="0.6s";

observer.observe(card);

});

/* =====================================
Current Year
===================================== */

const year=document.getElementById("year");

if(year){

year.innerHTML=new Date().getFullYear();

}

/* =====================================
Welcome Message
===================================== */

window.addEventListener("load",function(){

setTimeout(function(){

console.log("Welcome to Best Product Deals");

},1000);

});