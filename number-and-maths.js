const score= 400
console.log(score);
//here it will just give the result

const balance= new Number(100)
console.log(balance);
/*
the difference here is that 
it will it will convert it to a object
*/

console.log(balance.toString());
console.log(balance.toString().length);

console.log(balance.toFixed(2));
//will give 2 digit decimal with it like 100 -> 100.00

const other_number = 123.567

console.log(other_number.toPrecision(3));

/*
.toprecision basically roundsoff
the number of value we have given to it
if .toprecision(3)-> the value would go from 24.567 to 24.6
or if the value would be 123.76-> 124. 
so it will basically target the 3 digit of the number
and we have to use it with being mindful
like 1234 -> 1.23e+3
*/

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-IN'));
// puts commas in the value (,), ('en-IN') this will convert it to indian value



