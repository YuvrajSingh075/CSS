// Async function - they returns the promises to function
async function greet(){
    throw "404 page not found"; // throw is a keyword used for thow or fund the error.
    return "Hello!";
}
greet()
.then((result)=>{
    console.log("promises was resolved");
    console.log("result was : ",result);
})
.catch((err)=>{
    console.log("Promises was rejected with error :",err);
})

//Arrow Function as Async funch such as-
// let demo = async () =>{
//     return "Arrow function as async func";
// }

function getNum (){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let num = Math.floor(Math.random()*10)+1;
            console.log(num);
            resolve();
        },1000);
    });
}

let h1 = document.querySelector("h1");
function colorChange(color,delay,){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            let num = Math.floor(Math.random()*10)+1;
            if(num > 3){
                reject("promise rejected!")
            }
            h1.style.color = color;
            resolve("color changed");
        },delay);
    })
}

async function demo(){
    await getNum(); // await keyword used to wait or pause of asymc function until promise settle.
    await getNum();
    await getNum();
    getNum();
    try{
        await colorChange("red",1000);
        await colorChange("green",1000);
        await colorChange("yellow",1000);
    } catch{
        console.log("error caugth");
        console.log(err);
    }
    let a = 5;
    console.log(a);
    console.log("new number = ",a+3);
}

//Accessing data from json--
//JSON.parse(data)Method- jsondata convert into js object .
let jsonRes =
 '{"fact":"Cats have 32 muscles that control the outer ear (humans have only 6). A cat can independently rotate its ears 180 degrees.","length":122}'

let validRes = JSON.parse(jsonRes);
console.log(validRes.fact);

//JSON.parse(data)Method- js object convert into json data.
let student = {
    name : "yuvi",
    marks : 95
}; 
let jsondata = JSON.stringify(student);
console.log(jsondata)

let url = "https://catfact.ninja/fact";
fetch(url)
    .then((res) => {
        return res.json()
    })
    .then((data) => {
         console.log(data);     
        return fetch(url);
    })
    .then((res) => {
        return res.json();
    })
    .then((data2) => {
        console.log(data2.fact);
    })
    .catch((err) => {
        console.log("Error",err);
    })

console.log("I am happy");   

//Using Fetch with async-await_2
let url1 = "https://catfact.ninja/fact";
async function getFacts(){
    try {
        let res = await fetch(url1);
        let data = await res.json();
        console.log(data.fact); 

        let res1 = await fetch(url1);
        let data1 = await res1.json();
        console.log(data1.fact);
    } catch(e){
        console.log("error--",e)
    }

    console.log("bye");
}
