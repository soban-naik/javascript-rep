//array
const my_array= [0,1,2,3,4,5]
const my_hereos=['superman','batmna']

const my_array2 = new Array(3,2,5,8)

console.log(my_array2); 
//arrays use shallow copy means same refernce point


// //array methods

my_array.push(6,7) //its appends
my_array.pop()// removes last number


my_array.unshift(8)// adds an element in the beginning
my_array.shift() // pops the first element in the array

console.log(my_array.includes(9))// does it include 9, returns in boolean
console.log(my_array.indexOf(3))// index of 3. if not there, returns -1

const new_arr= my_array.join()//changes the datatype array->string

console.log(my_array); 
console.log(new_arr ); 
console.log(typeof(new_arr));

// slice and splice 

console.log('a', my_array);

const myn1 = my_array.slice(1,3) // will go from [index 1-->2]
console.log(myn1);

console.log('b', my_array);

const myn2 = my_array.splice(1,3)// it will manipulate the array and change the array

console.log('c',my_array);
console.log(myn2);
