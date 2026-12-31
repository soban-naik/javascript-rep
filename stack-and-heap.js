//memory : stack (primitive)
//       : heap (non primituve)


let my_youtube_name ="vlogs"

let another_name= my_youtube_name
another_name= "blumargins"

let user_one={
    email : "user@google.com",
    upi : "user@ybl"
}

/*

Stack is like a pile of plates. 
You put one on top and take from the top. 
It's small and fast, keeps simple things like a = 10, 
and cleans itself when a function finishes.

Heap is like a big storeroom.
Things can be kept anywhere,
 and you hold a slip with the address to find them.
It's bigger but slower, and keeps objects and arrays.

*/

let user_two= user_one

user_two.email= "sobannaik@gmail.com"

console.log(user_one)
console.log(user_two)

console.log(another_name)
