let btn = document.querySelector("button");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");
btn.addEventListener("click",function(){
    let item = document.createElement("li");
    console.log(inp.value);
    item.innerText = inp.value;
    ul.appendChild(item);
    inp.value = " "; // for to empty the input from placeholder
    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");
    item.appendChild(delbtn);

});
ul.addEventListener("click",function(event){
    if (event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("Deleted");
    }
});

// let dels = document.querySelectorAll(".delete");
// for(del of dels){
//     del.addEventListener("click",function(){
//         let par = del.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }