//mouseEvent--
let h1 = document.querySelector("h1");
h1.addEventListener("mouseenter",function(){
    console.log("mouse moves on hi heading");
});

//key press event--
let inp = document.querySelector("input");
inp.addEventListener("keypress",function(event){
    console.log("key preesed");
    console.log(event.key);
});

//Scrool event--
let p = document.querySelector("p");
window.addEventListener("wheel",function(event){
    console.log("Scrolling...");
    if(event.deltaY < 0){
        console.log("Scrolling up..");
    } else if(event.deltaY > 0){ 
        console.log("scrolling down..");
    }
});
// Question2--
let btn = document.querySelector("button");
btn.addEventListener("click",function(event){
    console.dir(this.innerText);
    this.style.color = "blue";
});

//Question3--
let h2 = document.querySelector("h2");
inp.addEventListener("input",function(event){
    console.log(inp.value);
    h2.innerText = inp.value;
    
})
// Event Bubling--
let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click",function(){
    console.log("div was clicked");
});

ul.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("ul was clicked");
});

for(li of lis){
    li.addEventListener("click",function(event){
        event.stopPropagation();
        console.log("li was clicked");
    });
}





