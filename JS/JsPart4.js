// Js object litrals--
const Student = {
    name : "Yuvraj Singh",
    age : 23,
    marks : 90,
    Address : "Moradabad"
};
console.log(Student);

console.log(Student["name"]) // acess single values
console.log(Student.age) // Get values

const item = {
    price : 100.99,
    discount : 50,
    color : ["red","blue"],
};
console.log(item);

const post = {
    username : "Shradha",
    content : "We are launching new devlopment batch",
    likes : 57,
    repost : 23,
    tags : ["@yuvrajsigh","@shivsanksr","Amitsingh"]
};
console.log(post);

const obj = {
    1 : "a",
    2 : "b",
    null : "c",
    true : "d",
    undefined : "e"
}; 
console.log(obj[1]);
console.log(obj.true); // get invidual value od obj litral

//Add Upadte Value--
const Stu = {
    name : "shadhra",
    age : 23,
    marks :94.4,
    city : "Delhi"
}
Stu.city = "Mumbai";
console.log(Stu.city);
Stu.gender = "female";
console.log(Stu.gender);
// delete value--
delete Stu.gender;
console.log(Stu);

// Object od object / nested obj--
const ClassInfo ={
    aman : {
        grade : "A+",
        City : "Dehli"
    },
    Yuvi : {
        grade : "A",
        City : "Moradabad"
    },
    Abhii : {
        Grade :"B",
        City : "Mumbai"
    }
}
console.log(ClassInfo);
console.log(ClassInfo.aman);// invidual Student
console.log(ClassInfo.aman.City); // invidual Student info
ClassInfo.aman.City // also we can change.

//Array of Araay of objects--
// const StuInfo = {
//     {
//         name : "Aman",
//         grade : "A+",
//         City : "Dehli"
//     },
//     {
//         name : "shradha",
//         grade : "A",
//         City : "Moradabad"
//     },
//     {
//         name : "Abhii",
//         Grade : "B",
//         City : "Mumbai"
//     }
// };
// console.log(StuInfo);

//Maths objects--
console.log(Math.PI);
console.log(Math.E);
console.log(Math.abs(-12));
console.log(Math.pow(2,3));
console.log(Math.floor(5.99));
console.log(Math.floor(-5.99));
console.log( Math.ceil(4.23))
console.log(Math.random());

//Random intergers--
let num = Math.random();
num = num*10;
num = Math.floor(num);
num = num +1;
console.log(num);

//Practice question--
let ran = Math.floor(Math.random()*1000) + 1;
console.log(ran);

let ran1 = Math.floor(Math.random()*5) + 1;
console.log(ran1);

//Guessing Game--
let max = prompt("Enter max number");
let random = Math.floor(Math.random()*max) + 1;
let guess = prompt("Guess the number");
while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }
    if(guess == random){
        console.log("You guess right, congrates!! / random no was : ",random);
        break;
    }
    else if(guess < random){
        guess = prompt("Hint: Your guess was too small. please try again");
    }
    else if(guess > random){
        guess = prompt("Hint: Your guess was too large. please try again");
    }
}
//practice Question--
console.log("Rolling a dice --")
let Roll = Math.floor(Math.random()*6)+1;
console.log("We got : ",Roll);

const cars = {
    name : "Creata",
    modal : 2024,
    color : ["Black","Blue","Red","White"]
};
console.log(cars.color);

const person = {
    name : "Golu",
    age : 20,
    city : "Moradabad"
};
person.city = "New York";
person.country = "United States";
console.log(person);

