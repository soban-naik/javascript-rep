
let city = "Delhi";          // global variable

function greet() {
  let name = "Ali";          // local variable
  console.log(name);         // Ali
  console.log(city);         // Delhi (global works inside)
}

greet();
console.log(city);           // Delhi
console.log(name);           // not the local one: it doesn't exist out here


// {} this curly bracket is called a scope

/*
global scope is made outside bracket 
but can be printed inside bracket as well

whereas local scope is made inside bracket 
and can be only called insdie
*/




