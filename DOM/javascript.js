//let headingE1=document.getElementById("heading");
let headingE1=document.querySelector("#heading")//# == id /( . == class)
//headingE1.style.color="red";
//background-color
//headingE1.style.backgroundColor="blue"


//headingE1.textContent="aloo"// element ka content change
//headingE1.innerHTML += "<h2>hello this new element</h2>"// new element is added  

let count=0;
let boxbtn=document.querySelector(".box")

let btnE1 = document.querySelector("#btn")
let btnE2 = document.querySelector("#btn1")
let btnE3 = document.querySelector("#btn2")
let fun=()=>{
    count++;
    headingE1.style.color="green"
    headingE1.textContent=count
}

let fun1=()=>{
    count--;
    headingE1.style.color="red"
    headingE1.textContent=count
}

let fun2=()=>{
    count=0;
    headingE1.style.color="black"
    headingE1.textContent=count
}
let box1=()=>{
    boxbtn.style.backgroundColor="red"

}
boxbtn.addEventListener("click",box1)
btnE3.addEventListener("click",fun2)
btnE2.addEventListener("click",fun1)
btnE1.addEventListener("click",fun)// callback function



console.log(headingE1)
console.log("hello")