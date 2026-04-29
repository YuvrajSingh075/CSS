//Strings Methods--
//Trim method-:  It remove the spaces from string.
let msg = "   hello   ";
let trim =msg.trim();
console.log(trim);

let password = prompt("set your password");
console.log(password.trim()); 

//uppercase & lowercase method :-
let str = "Random String";
console.log(str.toUpperCase());
console.log(str.toLowerCase()); 

//Method Chaning--
let chain = msg.toUpperCase().trim();
console.log(chain);

//Slice Method--
let str1 = "ILoveCoding";
console.log(str1.slice(1,5));
console.log(str1.slice(5));
console.log(str1.slice(-2));

//Replace Method--
console.log(str1.replace("Love", "do"));
console.log(str1.replace("o", "x"));

//Repeat Method--
let str2 = "Mango";
console.log(str2.repeat(3));

//Arrays--
let Stu = ["Aman","Shradha", "Rajat"];
console.log(Stu);
let fruit = ["mango", "apple" ,"litchi"];
fruit[0] = "banana";   
fruit[10] = "pineapple"; 
console.log(fruit);

// Arrays Method--
let cars = ["Audi","BMW","Merceds","Mahendra"];
cars.push("Hunadi"); // push opertaion - insert at end;
console.log(cars);
cars.pop("Hunadi"); // pop opertion - delete at end
console.log(cars);

cars.unshift("Frerai"); // unshift opertaion - insert at start.
console.log(cars);
cars.shift("Frerai"); // unshift opertaion - delete at start.
console.log(cars);

cars.indexOf("BMW"); // (2)  indexOf method-- returns index number.
cars.indexOf("Thar"); // (-1)

cars.includes("Audi"); //(true) indexOf method-- returns ture/flase value.
cars.includes("Thar 1    "); // (false)  

// Practice Question--
let month = ["jaunary","july","march","august"];
month.shift();
month.unshift("Febauary");
console.log(month);   

// Concatation method - ,merge 2 arrys
let primary = ["red","yello","blue"];
let secondary = ["orange","green","violet"];
let res = primary.concat(secondary); // concat method - merge 2 array.
console.log(res);

primary.reverse(); // reverse method - it reverse original array.
console.log(primary);

let color = ["red","yello","blue","orange","green","violet"];
console.log(color.slice());
console.log(color.slice(2));  // slice method - returns value of given index.
console.log(color.slice(1,3));
console.log(color.slice(-2));

//Sort method-- To arrange the values into ascending or decending order;
let days = ["monday","saturday","friday","tuesday","sunday"]; 
console.log(days.sort());// works ascending character.
let sqr = [25,16,4,9,36]; // isn't work better on numbers.
console.log(sqr.sort());

//Practice Question--
let mnt = ["jaunar`y","july","march","august"];
mnt.splice(0,2, "july","june");
console.log(mnt);

let lang = ["c","c++","html","javascript","python","java","c#","sql"];
lang.reverse();
index = lang.indexOf("javascript");
console.log(index);

//Array Reference--
let arr = ['a','b'];
let arrCopy = arr;
console.log(arrCopy);
arr == arrCopy;

// Const Array--
const array = [1,2,3];
array.push(4);
array.pop();
console.log(array);

//nested array--
let nums = [[1,2],[2,5],[7,8]];
console.log(nums);
nums[0].length;

//Practice Questions
//Question 1-
let game = [["X",null,"O"],[null,"X",null],["O",null,"X"]];
console.log(game);
game[0][1] = "O";
console.log(game);

//Question 2-
let Arry = [1,2,3,4,5,7];
let n = 3;
let ans = arr.slice(0,3);
console.log(ans);

//Question 3-
let arry = [7,6,9,4,5];
let n1 = 3;
let ans1 = arry.slice(arry.length-n);
console.log(ans1);

//Question 4-
let strs = prompt("Enter a string");
if(strs.length==0){
    console.log("String is empty");
}
else{
    console.log("String is not empty");
}

//Question 5-
let str3 = prompt("Enter a character");
if(str3==str3.toLowerCase()){
    console.log("character is  lowerCase");
}else{
    console.log("character is not lowerCase");
}
//Question 6-
let Str4 = "    Apna   College   "
console.log(Str4.trim());

//Question 7-
let arr2 = prompt("Enter a array");
if(arr2.length==0){
    console.log("Array is empty");
}
else{
    console.log("Array is not empty");
}


