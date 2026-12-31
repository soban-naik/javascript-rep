const tinder_user = new Object()
const tinder_user1 =  {}

/* 
the result will be the same for both
the difference is that one is singleton another is non-singleton
*/

tinder_user.id = "123abc"
tinder_user.name = "soban"
tinder_user.is_logged_in = false

//NESTED OBJECT

const regular_user ={
    email: "sobannaik@gmail.com",
    full_name : {
        userfullname:{
                firstname : "soban",
                lastname  : "naik"
        }
    }
}

// console.log(regular_user.full_name.userfullname.firstname) // this is how to access nested objects

const obj1 = {1:"a", 2:"b"}
const obj2 = {3:"c", 4:"d"}

// const obj3 = Object.assign({}, obj1, obj2) //mergining two objects

const obj3 ={...obj1, ...obj2} // this is mainly how you merge two objects
console.log(obj3)

console.log(Object.keys(tinder_user));// gives all the keys and converts them in an array
console.log(Object.values(tinder_user))// gives all values;
console.log(Object.entries(tinder_user))// gives all key:value in an array

console.log(tinder_user.hasOwnProperty("is"));








