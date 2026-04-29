// let smallImages = document.getElementsByClassName("oldImg");

// for(let i = 0; i<=smallImages.length; i++){
//     console.dir(smallImages[i].src);
// }
console.dir(document.querySelector("h1"));
console.dir(document.querySelector("#description"));
console.dir(document.querySelector(".oldImg"));

console.dir(document.querySelectorAll("div a")); // All div element by querySelectorAll .

let links = document.querySelectorAll(".box a");
// for(let i=0; i<links.length; i++){
//     links[i].style.color = "red";
// }
for(link of links){
    link.style.color="purple";
}

