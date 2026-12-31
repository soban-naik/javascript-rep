const marvel_heroes =['thor','spiderman', 'ironman']
const dc_heroes= ['superman', 'flash', 'batman']

// marvel_heroes.push(dc_heroes)// it puts array in array
// also this not a good way to merge

// console.log(marvel_heroes);
// console.log(marvel_heroes[3][1]);

const heroes=marvel_heroes.concat(dc_heroes) // this puts one array in another and creates a new one
console.log(heroes);

const all_new_heroes = [...marvel_heroes, ...dc_heroes]// same as concat, merges arrays
console.log(all_new_heroes);

const another_array= [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array = another_array.flat(Infinity)

console.log(real_another_array);


console.log(Array.isArray("soban")); //checks is it array
console.log(Array.from("soban")); //converts to array
console.log(Array.from({name:"soban"})); //converts to array

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));
//creates an array
