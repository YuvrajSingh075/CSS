//Thks keyword--
const stu = {
    name : "shradha",
    age : 23,
    eng : 95,
    phy : 93,
    Math : 97,
    getAvg(){
        let avg = (this.eng + this.phy + this.Math)/3;
        console.log(`${this.name} got avg marks is : ${avg}`)
    }
}
stu.getAvg();
//Try & Catch Block--
console.log("Hello");
try{
    console.log(a);
} catch{
    console.log("Caught an error, a is not define");
}
console.log("Hello");

//Miscellaneous topics--
//Arrow function--
const sum = (a,b) => {
    console.log(a+b);
};
sum(2,5);
const cube = (n) =>{
    return n*n*n;
}
console.log(cube(5));
const pow =(a,b) =>{
    return a**b;
}
console.log(pow(2,3))
//Implicit retrun--
const mul = (a,b) => (
    a*b
)
console.log(mul(2,3));
// Set TimeOut--
console.log("hi there!");
setTimeout(()=>{
    console.log("Apna College");
},4000);
console.log("Welcome to")

//Set Interval--
let id = setInterval(()=>{
    console.log("Apna College");
},2000);
console.log(id);
clearInterval(id); // to stop the set interval function.

// This keyword with arrow function--
const student = {
    name : "aman",
    marks : 95,
    prop : this, //global scope
    getName : function(){
        console.log(this);
        return this.name;
    },
    getMarks: () => {
        console.log(this); //parent's scope -> window
        return this.marks;
    },
    getInfo1: function(){
        setTimeout( () => {
            console.log(this);
        },2000);
    },
    getInfo2: function(){
        setTimeout( function() {
            console.log(this);
        },2000);
    }
}
console.log(student.getName());
console.log(student.getMarks());

//Practice Question--
const sqr = (a) => {
    return a*a;
}
console.log(sqr(5));

let print = setInterval(() => {
    console.log("Hello World");
},2000);
setTimeout(() => {
    clearInterval(print);
    console.log("clear interval");
},10000);

let arr = [1,2,3,4,5,6,7];
const arrayAverge = (arr) => {
    let total = 0;
    for(let number of arr){
        total += number;
    }
    return total/arr.length;
};
console.log(arrayAverge(arr));

// let num = prompt("Enter a num : ");
// const Even = (num) =>{
//     if (num%2==0){
//         return "Even Number";
//     }else{
//         return "Not Even";
//     }
// }
// console.log(Even(num)); 

// JavaScript Part 7--
//Array Methods--
//ForEach Method--
let arr1 = [1,2,3,4,5];
let prints = function (el){
    console.log(el);
}

arr.forEach(prints);

let obj = [{
    name : "aman",
    marks : 95
},
{
    name : "Yuvi",
    marks : 85
},
{
    name : "chavi",
    marks : 82  
}];
obj.forEach((student) => {
    console.log(student.marks);
});

// Map Method--
let arr2 = [1,2,3,4];
let double = arr2.map((el) =>{
    return el*2;
})
console.log(double);

let student1 = [{
    name : "aman",
    marks : 95
},
{
    name : "Yuvi",
    marks : 85
},
{
    name : "chavi",
    marks : 82  
}];
let gpa = student1.map((el) => {
    return el.marks/10;
});

//Filter Method--
let nums = [2,4,1,5,6,2,7,8,9];
let ans = nums.filter((el) => {
    return el % 2 == 0;// even true, odd flase;
})

//Every method--
let array = [1,2,3,4].every((el) => (el%2==0));
let array1 = [2,4,6,8].every((el) => (el%2==0));

//Reduce Method--
let num1 = [1,2,3,4];
let finalVal = num1.reduce((res,el) => (res,el));
console.log(num1);

let num2 = [1,2,4,7,6,8,9,5,1,2];
let result = num2.reduce((max, el) => {
    if(el>max){
        return el;
    }else{
       return max;
    }
});
console.log(result);

// Practice Question--
let arrs = [10,20,50,40,80,100].every((el) => {
    if(el%10==0){
        console.log("yes Multiple");
    }else{
        console.log("Not Multiple");
    }
});
console.log(arrs);

// function getmin(min) {
//     min.reduce((min,el) => {
//     if(min < el){
//         return min
//     }else{
//         return el
//     }
// })};
// console.log(getmin(arrs));

function sum1(a,b=2){
    return a + b;
} 
//spread--
let arr3 = [1,2,3,5,8];
let newarr = [...arr3];
console.log(newarr);

let char = [..."hello"];
console.log(char);

let odd = [1,3,5,7,9];
let even = [2,4,6,8];

let newarr1 = [...odd, ...even];
console.log(newarr1);

const data = {
    email : "yuvrajsingh@gamil.com",
    password : "YuvarjSingh",
    key : 12345678,
};

const dataCopy = {...data, id: 123, country: "India"};
console.log(dataCopy);

let arrr = [1,3,5,8,4];
let obj1 = {...arrr};
console.log(obj1);

//Rest method -- 
function GetSum(...args){
    //arguments
    for(let i = 0; i < args.length; i++){
        console.log("You gave us : ",args[i]);
    }
    
}
function Minimum(){
    console.log(arguments);
    console.log(arguments.length);
}
function GetAdd(...args){        //Rest method- it takes infinte no of argu by function without defining any array.
    return args.reduce((sum,el) => (sum+el));
}

//Destructing Values--
let names = ["tony","bruce","steve","peter","kamal","flame","stieve"];
let [winner,runnerup,secondRunnerup,...others] = names; // destructing the varibles

const student2 ={
    name: "Karan",
    age : 14,
    class : 9,
    subjects : ["hindi","English","Math","Science"],
    username : "Karan@123",
    password : 1234,
    city : "pune",
};

let {username,password, city:place = "Mumbai"} = student2; //Destructing by obj.

//practice Question--
let arr4 = [1,2,3,4,5];
let getSqr = arr4.map((el) => (el+el));
console.log(getSqr)
let getSum = arr4.reduce((sum,el) => (sum+el));
let Ag = getSum/arr4.length;
console.log(Ag);

//Question2--
let newarr2 = arr4.map((el) => (el+5));
console.log(newarr2);

//Question3--
let atr = ["adam","ball","chudail","down"];
let Upper = atr.map((el) => (el.toUpperCase()));
console.log(Upper);

//Question4--
const doubleAndReturn = (arr,...args) => [
    ...arr,
    ...args.map((v) => v*2)
];
doubleAndReturn([1,,2,3],4,5,7);
console.log(doubleAndReturn([2],4,5,7));

//Question5--
const mergeObjecct = (obj2,obj3) => ({...abj1,...obj2});
mergeObjecct ({a:1,b:2},{c:3,d:4});
console.log(mergeObjecct);