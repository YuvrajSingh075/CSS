// // Using Axios fetch the data--

// let btn = document.querySelector("button");

// btn.addEventListener("click",async ()=>{
//     let fact = await getFacts();
//     let p = document.querySelector("#result");
//     p.innerText = fact;
//     let link = await getImage();
//     let img = document.querySelector("#image");
//     img.setAttribute("src", link)
// });

// let url = "https://catfact.ninja/fact";

// async function getFacts(){
//     try {
//         let res = await axios.get(url);
//         return res.data.fact;
//     } catch(e){
//         console.log("error--",e)
//         return "no image found";
//     }

//     console.log("bye");
// } 
// let url1 = "https://dog.ceo/api/breeds/image/random";

// async function getImage(){
//     try {
//         let res = await axios.get(url1);
//         return res.data.message;
//     } catch(e){
//         console.log("error--",e)
//         return "No image found";
//     }
// } 

// // sending headers through async function-
// const url2 = "https://icanhazdadjoke.com/";

// async function getjokes() {
//     try{
//         const confgi = {headers: {Accept:"application/json"}};
//         let res = await axios.get(url2,confgi);
//         console.log(res.data);
//     } catch (err){
//         console.log(err);
//     }   
// }
// using Axios updating query strings--
let url3 = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");
btn.addEventListener("click",async () => {
    let country = document.querySelector("input").value;
    let colArr = await getColleges(country);
    Show(colArr);
})
function Show (colArr){
    let list = document.querySelector("#list");
    list.innerText = ""
    for(col of colArr){
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}
async function getColleges(country) {
    try{
        let res = await axios.get(url3 + country);
        return res.data;
    } catch (err){
        return [];
    }   
}
