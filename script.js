let result = document.getElementById("result");
let minus = document.getElementById("btn1");
let reset = document.getElementById("btn2");
let plus = document.getElementById("btn3");

let count=0;
result.innerText=count;

plus.addEventListener("click",function() {
    count++
    result.innerText=count;
});
minus.addEventListener("click",function() {
    if (count > 0) {
        count--
        
    }
    result.innerText=count;
});

reset.addEventListener("click",function() {
        count=0;
        
    
    result.innerText=count;
});