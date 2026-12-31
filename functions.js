function calculate_cart_price(...num1){
    return num1
}


console.log(calculate_cart_price(800,600,100,400))

/*
so basically "...num" (rest),  
collects multiple arguments into a single array.
even tho if only one variable is given
*/

const js_user= {
    username : "soban",
    price: 198
}

function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);   
}
// we use anyobject as perameter so we could access more than one object

// handleobject(js_user)

handleobject({   //another way to call an object
    username :"sam",
    price : 399
})

const my_new_array = [200,400,100,600]

//anoter way to call an array

function return_second_value(get_array){
    return get_array[1]
}

console.log(return_second_value(my_new_array))



