// primitive

/*
7 types : string
        : number (int+float)
        : boolean
        : null
        : undefined
        : symbol
        : BigInt
*/

// is JS dynamically typed language or statically
// dynamically TL guesses on its own the datatype of a value

const score = 100
const scorevalue = 100.6
const IsLoggedInn= false

const outside_temperature= null

let user_email; 

const id = Symbol("123")
const another_id = Symbol("123")
// makes the value highly unique

console.log(id===another_id);

const big_number= 546873648276297248n
console.log(big_number);


//reference or non-primitive

/*
    : Array
    : Objects
    : functions
*/

//array
const heros= ['superman', 'ironman', "batman"]

//objects
let my_obj={
    name:"soban",
    age: 22,
}

//functions

const my_function= function(){
    console.log("hello world");
}


console.log(typeof outside_temperature);


