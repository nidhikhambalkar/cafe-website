/* LOADER */

window.addEventListener("load", function(){
document.getElementById("loader").style.display="none"
})


/* CART SYSTEM */

let cartItems=[]

function addToCart(item){

cartItems.push(item)

document.getElementById("cart-count").innerText=cartItems.length
document.getElementById("cart-total").innerText=cartItems.length

let list=document.getElementById("cart-items")

let li=document.createElement("li")

li.innerText=item

list.appendChild(li)

}


document.querySelector(".cart").onclick=function(){

document.getElementById("cart-popup").classList.add("active")

}

function closeCart(){

document.getElementById("cart-popup").classList.remove("active")

}


/* SEARCH MENU */

let search=document.getElementById("searchBar")

search.addEventListener("keyup",function(){

let filter=search.value.toLowerCase()

let items=document.querySelectorAll(".menu-item")

items.forEach(item=>{

let title=item.querySelector("h3").innerText.toLowerCase()

if(title.includes(filter)){
item.style.display="block"
}

else{
item.style.display="none"
}

})

})


/* DARK MODE */

document.getElementById("darkMode").onclick=function(){

document.body.classList.toggle("dark")

}


/* SCROLL ANIMATION */

window.addEventListener("scroll",reveal)

function reveal(){

let reveals=document.querySelectorAll(".reveal")

reveals.forEach(section=>{

let windowHeight=window.innerHeight
let revealTop=section.getBoundingClientRect().top

if(revealTop < windowHeight-100){
section.classList.add("active")
}

})

}