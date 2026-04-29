// for loops--
for(let i = 1; i<=5; i++){
    console.log(i);
}
for(let i = 5; i>=1; i--){
    console.log(i);
}
// print odd num(1 to 15)--
for (let i = 1; i<=15; i=i+2){
    console.log(i);
}
// print even num(1 to 15)--
for (let i = 2; i<=15; i=i+2){
    console.log(i);
}
// print multiplication table of 5--
for (let i = 1; i<=10; i++){
    console.log(5*i);
}
// let n = prompt("Enter your tablr number");
// for (let i = 1; i<=10; i++){
//     console.log(n*i);
// }

// Nested loop--
for (let i = 1; i<=3; i++){
    for(let j = 1; j<=3; j++){
        console.log(j);
    }
}
//While loop--
let i = 1;
while(i<=5){
    console.log(i);
    i++;
}
// Favorite Movie--
let favmovie = "Endgame";
let guess = prompt("Guess the movie name");
while( guess!=favmovie){
    if(guess=="quit"){
        console.log("You quit!");
        break;
    }
    guess = prompt("wrong guess. Please try again");
}
if(guess==favmovie){
console.log("Congrats!");
}

//Break Keyword--
let j = 1;
while(j<=5){
    if(j==3){
        break;
    }
    console.log(j);
    j++;
}
// Loops with arrays--
let fruits = ["mango", "apple" ,"litchi","banana","ornage"];
for(let i = 0; i<fruits.length; i++){
    console.log(i, fruits[i]);
}

//Nested loops with nested arrays--
let heroes = [
    ["ironman","spiderman","thor"],
    ["superman","wonder woman","flash"]
]
for (let i=0; i<heroes.length; i++){
    console.log(i,heroes[i]);
    for(let j = 0; j<heroes[i].length; j++){
        console.log(`j=${j}, ${heroes[i][j]}`);
    }
}
//for-of loop--
let fruit = ["mango","banana","apple","litchi"];
for(i of fruit){
    console.log(i);
}
for(char of "apnacollege"){
    console.log(char);
}
let hero = [
    ["ironman","spiderman","thor"],
    ["superman","wonder woman","flash"]
]
for(list of hero){
    for(name of hero){
        console.log(name);
    }
}
//Practice Question--
//Question 1--
let Arr = [1,2,3,4,5,6,2,3]
let num = 2;
for(let i = 0; i<=Arr.length; i++){
    if(Arr[i] == num){
        Arr.splice(i,1);
    }
}
console.log(Arr);

//Question 2--
let number = 287152;
let count = 0;
let copy = number;
let sum = 0
while(copy>0){
    count++;
    digit = copy % 10;
    sum += digit;
    copy = Math.floor(copy/10)
}
console.log(count);
console.log(sum);

//Question 3--
factorial = prompt("Enter the factorial no ");
fact = 0;
for(let i = 0; i<=factorial; i++){
    fact = fact*i;  
}
console.log(fact);

//Question 4--   

  

