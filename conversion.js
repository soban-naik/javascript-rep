let score = 33

console.log(typeof score)

let value_in_number= Number(score)
console.log(typeof value_in_number)
console.log(value_in_number)

/*
if score is '33abc' and we do Number(Score) on it. 
it will give NaN(not a number), if 33 then it will print it
if null is in score, it will give 0
if boolean true = 1, false =0
*/

/* "33"-> 33
    "33abc"-> NaN
    true->1, false ->0
    ""-> false, "str"-> true
*/

let is_logged_inn= 1

let boolean_is_logged_inn= Boolean(is_logged_inn)
console.log(boolean_is_logged_inn);



let string_number = String(score)
console.log(string_number)
console.log(typeof string_number)





