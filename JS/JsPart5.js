// Functions--
function hello(){
    console.log("Hello");
}
hello();
function poem(){
    console.log("Twenkle Twenkle, little Star ");
    console.log("How I wounder what you are");
}
poem();

function dice(){
    console.log(Math.floor(Math.random()*6)+1);
}
dice();
// function with Arguements--
function printName(name , age){
    console.log(`${name}'s age is ${age}`);
}
printName("Shradha",23);
printName("Yuvi")

function Avg(a, b, c){
    let avg = (a+b+c)/3;
    console.log(avg);
}
Avg(2,5,7);

//Return function in functions--
function Sum(a, b){
    return a+b;
}
let s = Sum(2,3);
console.log(s);

function isAdult(age){
    if(age>=18){
        return "adult";
    }else{
        return "not adult";
    }
}

let adult = isAdult(18);
console.log(adult);

// practice question--
function sumOfdigit(n){
    let sum = 0;
    for(let i = 1; i<=n; i++){
        sum += i;
    }
    return sum;
}
console.log(sumOfdigit(5));

let str = ["Hi","Hello","Bye","!"]; // Global Scope
function concate(str){
    let res = "";      // function scope
    for(let i = 0; i<=str.length; i++){
        res = str[i];
    }
    return res;
}
console.log(concate(str));

// Block Scope--
{
    let a = 25; // only use inside the blocks
}
// lexical Scope--
function outFun(){
    let x = 5;
    let y = 6;
    function innerFun(){
        console.log(x,y);
    }
    innerFun();
}
outFun();
//Function Expression--
let Add = function(a,b){
    return a + b;
}
console.log(Add(2,5));

let Hello = function(){
    console.log("Hello");
}
console.log(Hello());

// Higher Order functions--
function multipleGreet(func , n){
    for(let i=1; i<=n; i++){
        func();
    }
}
let greet = function(){
    console.log("Hello Namste");
}
multipleGreet(greet, 4);

//Practice Questions--
let arr = [1,2,3,4,1,6,7];
let num = 3;
function Array(arr, n){
    for(let i = 0; i<arr.length; i++){
        if(arr[i]>n){
            console.log(arr[i]);
        }
    }
}
Array(arr,num);

//question 2--
let str1 = "abcdabcdefggh"
function String(arr){
    for(let i=0; i<arr.length; i++){
        for(let j=i+1; j<=arr.length; j++){
            if(arr[i]==arr[j]){
                console.log(arr[i]);
            }
        }
    }
}
String(str1);

//Question 2--
let Country = ["Australia","Germany","United States of America","India"];
function longest_con(arr){
    let idx = 0;
    for(let i = 0; i < arr.length; i++){
        let ansLen = arr[idx].length;
        let currLen = arr[i].length;
        if(ansLen < currLen){
            idx = i;
        }
    }
    return arr[idx];
}
console.log(longest_con(Country));

//Question 3--
let vowel = "abcdefghieklomnopu";
function get_vowel(vowel){
    let vol = ["a","e","i","o","u"];
    let count = 0;
    for(let i = 1; i <= vowel.length; i++){
        for(let j = 0; j <= vol.length; j++){
            if(vowel[i]==vol[j]){
                count++;
            }
        }
    }
    return count;
}
console.log(get_vowel(vowel));

