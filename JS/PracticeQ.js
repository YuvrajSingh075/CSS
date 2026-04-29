let para = document.createElement("p");
para.innerText = "Hey I am red!";
document.querySelector("body").append(para);
para.classList.add("red");

let heading = document.createElement('h3');
heading.innerText = "I am blue h3!";
document.querySelector("body").append(heading);
heading.classList.add("blue");

let div = document.createElement('div');
div.classList.add("div");
let h2 = document.createElement('h2');
let para1 = document.createElement('p');
h2.innerText = "I am in a div";
para1 = "Me Too!"
div.append(h2);
div.append(para1);
document.querySelector("body").append(div);

//Question1--
let input = document.createElement("input");
let btn = document.createElement("button");
btn.innerText = "Click Me";

document.querySelector("body").append(input);
document.querySelector("body").append(btn);

btn.setAttribute("btn","id");
input.setAttribute("placeholder","username");

// let id = document.querySelector("#id");
// id.classList.add("#btnStyle");

let h1 = document.createElement('h1');
h1.innerText = "DOM Practice";
h1.classList.add('h1');
document.querySelector("body").append(h1);





