let count=0;

let number=document.getElementById("digit");
const decrease=document.getElementById("-")
const increase=document.getElementById("+")
const reset=document.getElementById("0")

decrease.addEventListener('click',()=>{
count--
number.textContent=count;
localStorage.setItem(count);
})

increase.addEventListener('click',()=>{
count++
number.textContent=count;
localStorage.setItem(count);
})
reset.addEventListener('click',()=>{
number.textContent=0;
localStorage.setItem( count);
})

number.textContent=localStorage.getItem("count");

