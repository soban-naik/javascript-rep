const name = "soban"
const repocount = 60

const fathers_name= new String("farooq") //another way of creating a string

// console.log(name + repocount);

//***********************************

console.log(`hello my name is ${name} ${fathers_name} and my repo count is ${repocount}`);
console.log(fathers_name.toUpperCase());
console.log(fathers_name.charAt(4));
console.log(fathers_name.indexOf("o"));


const new_string = fathers_name.substring(0,4)
console.log(new_string);

const another_string = fathers_name.slice(-6,4)
console.log(another_string);

//trim and replace
const new_string_one = "       soban            "
console.log(new_string_one);
console.log(new_string_one.trim()); // removes extra unwanted spaces

const url ="https://soban.com/soban%20naik"

console.log(url.replace("%20", "-")); //used for replacing
console.log(url.includes("%20", "-")); //used for checking





