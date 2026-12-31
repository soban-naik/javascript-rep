//objects
// Object.create

// obejct literals 

//declaring an object

const my_sym = Symbol("key1") //symbol

const js_user= {
    name : "soban",
    age : 18,
    location: "japur",
    [my_sym]: "my_key1", //this is how we create a symbol [symbol]
    email : "sobannaik@gmail.com",
    is_logged_in :false,
    last_logged_in_days : ['monday','saturday']
}

//executing am object

// console.log(js_user.email);// 1 way but not much used
// console.log(js_user["email"]);// main way to access object
// console.log(js_user[my_sym]);


// Object.freeze(js_user)// this will not let you make changes in an object

js_user.email= "soban@gmail.com" // this is how you infletrate or change an value in object
console.log(js_user["email"]);

js_user.greeting = function(){
    console.log("hello js user");
    
}

js_user.greeting_two = function(){
    console.log(`hello js user, ${this.name}`);
    
}

console.log(js_user.greeting());
console.log(js_user.greeting_two());


