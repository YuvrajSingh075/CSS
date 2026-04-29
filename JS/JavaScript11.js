function hello (){
    console.log("Inside in calling func...")
    console.log("Hello World")
}
function demo(){
    console.log("Calling Demo func...");
    hello();
}
console.log("Calling Demo func...");
demo();

//Visualizing the call Stack--
function one(){
    return 1;
}
function two(){
    return one() + one();
}
function three(){
    let ans = two() + one();
    console.log(ans);
}
three();

//JS is single threaded--
setTimeout(() => {
    console.log("apna college")
},2000);

setTimeout(() => {
    console.log("Hello World mmm ")
},2000);

console.log("Hello...");
//Asynchronous Problem in js--
//Callback hell--
let h1 = document.querySelector("h1");
function colorChange(color,delay,){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed");
        },delay);
    })
}
colorChange("red",1000)
    .then(()=>{
       console.log("red color wass printed");
       return colorChange("orange",1000); 
    })
    .then(()=>{
        console.log("orange color wass printed");
        return colorChange("green",1000); 
     })
     .then(()=>{
        console.log("green color wass printed");
        return colorChange("yellow",1000); 
     })
     .then(()=>{
        console.log("yellow color wass printed");
        return colorChange("blue",1000); 
     })

        
//CallBack hell-- to avoid this use promises, asyncfamily.
// colorChange("red",1000, () => {
//     colorChange("orange",1000, () => {
//         colorChange("blue",1000, () => {
//             colorChange("yellow",1000, () => {
//                 colorChange("pink",1000);
//             });
//         });
//     }); 
// });

//Promises--
// function SaveToData(data,success,failure){
//     let internetSpeed = Math.floor(Math.random()*10)+1;
//     if(internetSpeed > 4){
//         success();
//     }else{
//         failure();
//     }
// }

// SaveToData(
//     "apna College",
//     () => {
//         console.log("Success: your data was saved");
//         SaveToData("Hello World",
//             ()=>{
//                 console.log("Success2: data2 saved")
//                 SaveToData("Shradha",
//                     () =>{
//                         console.log("suucess3: data savedd")
//                     },
//                     () =>{
//                         console.log("failure3 : not saved")
//                     }
//                 )
//             },
//             () => {
//                 console.log("failure2 : weak connection, again nor saved")
//             }
//         )
//     },
//     () => {
//         console.log("Failure: Weak Connection, data not saved")
//     }
// )

// function SaveToData(data){
//     return new Promise  ((success, failure) => {
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if(internetSpeed > 4){
//             success("success: data was saved");
//         }else{
//             failure("failure: data not saved");
//         }
//     }
//     )
// }

// SaveToData("apnacollege")
//     .then( ()=>{
//         console.log("data1 saved, promise was resolved");
//         return SaveToData("helloWorld");
//     })   
//     .then( ()=>{
//         console.log("data2 saved, promise was resolved");
//         return SaveToData("sharadha");
//     })
//     .then(()=>{
//         console.log("data3 saved, Promises was resolved");
//     })
//     .catch(() => {
//         console.log("promise was rejected"); // single catch detected for all data set.
//     }); 


    // SaveToData("apnacollege")
    // .then( (result)=>{
    //     console.log("data1 saved, promise was resolved");
    //     console.log(result);
    //     return SaveToData("helloWorld");
    // })   
    // .then( ()=>{
    //     console.log("data2 saved, promise was resolved");
    //     console.log(result);
    //     return SaveToData("sharadha");
    // })
    // .then(()=>{
    //     console.log("data3 saved, Promises was resolved");
    //     console.log(result);
    // })
    // .catch(() => {
    //     console.log("promise was rejected"); // single catch detected for all data set.
    // }); 

