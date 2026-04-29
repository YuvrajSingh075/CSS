let todo = [];
let req = prompt("Please enter your request");
while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }
    if(req == "list"){
        console.log("-------------");
        for(task of todo){
            console.log(task);
        } 
        console.log("-------------");
    }
    else if(req == "add"){
        let task = prompt("Please enter the task you want to add");
        todo.pop(task);
        console.log("task is added");

        let req = prompt("Please enter your request");
    }
    else if(req == "delete"){
        todo.pop();
        console.log(todo);
    }
}