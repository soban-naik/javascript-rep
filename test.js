console.log("soban")

const accountId = 144553
//constant keeps a variable constant. the value isnt allowed to change

let accountEmail = 'sobanfarooqnaik@gamil.com'
//with 'let' we can change the value of the variable

var account_password= 'password'
//var is not recomment to use

accountCity= 'jaipur'
//we can declare a var without giving a data type infront, tho we shouldn't do it

let accountState;

/*
anything i write between
this is also a comment. so we'll use it as a comment

preffered not use var
because of issue in block scope and functional scope
*/

accountEmail= 'heh@heh.com'
account_password='12345678'
accountCity='srinagar'

console.log(accountId)

console.table([accountEmail, accountId, account_password, accountCity, accountState])