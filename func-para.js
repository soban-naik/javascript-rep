function say_my_name(){
    console.log("s");
    console.log("o");
    console.log("b");
    console.log("a");
    console.log("n");
    
}

// say_my_name()

// ONE WAY OF WRITEING CODE ************************

function add_two_numbers(number1, number2) //these are parameters 
{ 
    console.log(number1 + number2);
    
}

add_two_numbers( 3 , 4) //these are arguments

// const result = add_two_numbers( 3 , 4) // it doesnt work like this

//SECOND WAY***********************************

function add_two_numbers(number1, number2)
{ 
    let result = number1 + number2
    return result
    console.log("soban");// this code will never execute because function doesnt do anything after return
  
}

const result = add_two_numbers(8,7)

//THIRD WAY***********************************************

function add_two_numbers (number1, number2){
    return number1+number2
}

console.log(add_two_numbers(4,7));


function login_user_message(username){
    if(!username){ // !username means if username is falsy, execute the code
        console.log("please enter a username");  
    }
    return `${username} just logged inn`
}

console.log(login_user_message())
