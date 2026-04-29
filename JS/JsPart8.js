// onClick Property--
// let btns = document.querySelectorAll('button')
// console.dir(btns);

// btn.onclick = function(){
//     console.log("Button was clicked");
// }

// for(btn of btns){
//     btn.onclick = sayHello;
// }

// function sayHello (){
//     alert("Hello!")
// }
//OnMouseEnter property--

// for(btn of btns){
//     btn.onmouseenter = function(){
//         console.log("You enter the button");
//     }
// };
//Event Listeners--
// function sayName(){
//     alert("Apna College");
// }
// for(btn of btns){
//     // btn.addEventListener("click",sayHello);
//     // btn.addEventListener("click",sayName);
//     btn.addEventListener("dblclick", function() {
//         console.log("you double clicked");
//     });
// }
// let p = document.querySelector("p");
// p.addEventListener("Click",function(){
//     console.log("Para Was clicked");
// });

// let box = document.querySelector(".box");
// box.addEventListener("mouseenter",function(){
//     console.log("mouse inside div");
// });

// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");
// let p = document.querySelector("p");

// function changeColor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor = "blue";
// }
// btn.addEventListener("click",function(){
//     console.dir (this.innerText);
//     this.style.backgroundColor = "blue";
// });

// h1.addEventListener("click",changeColor);
// p.addEventListener("click",changeColor);
// h3.addEventListener("click",changeColor);

let btn = document.querySelector("button");
let input = document.querySelector("input");
// btn.addEventListener("click",function(event){
//     console.dir(event);
//     console.log("btn clicked");
// });

// input.addEventListener("keydown",function(){
//     console.log("Key was preesed")
// });
// input.addEventListener("keyup",function(){
//     console.log("Key was released")
// });

// input.addEventListener("keydown",function(event){
//     console.dir(event.key);
//     if(event.code == "keyU"){
//         console.log("character moves forward");
//     }else if(event.code == "keyD"){
//         console.log("character moves backward");
//     }else if(event.code == "ArrowRight"){
//         console.log("character moves right");
//     }else if(event.code == "Arrowleft"){
//         console.log("character moves left");
//     }
// });

let form = document.querySelector("form");
// form.addEventListener("submit",function(event){
//     event.preventDefault();
//     console.log("Form submit");
//     alert("form submitted");
// });

//Extracting form data--
form.addEventListener("submit",function(event){
    event.preventDefault();
    // console.dir(form);

    // let inp = document.querySelector("input");
    // let user = document.querySelector("#user");
    // let pass = document.querySelector("#pass");
    // console.log(inp);
    // console.dir(inp);
    // console.log(inp.value);

    // let user = this.elements[0];
    // let pass = this.elements[1];
    // console.log(user.value);
    // console.log(pass.value);
    // alert(`hi ${user.value}, Your password is set to ${pass.value}`);
});
// change event--
let user = document.querySelector("#user");
user.addEventListener("change",function(){
    console.log("change event");
    console.log("final value = ",user.value);
});

// Input event--
user.addEventListener("input",function(){
    console.log("input event");
    console.log("final value = ",user.value);
});



