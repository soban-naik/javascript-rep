function one(){
    const username ="soban"

    function two (){ //nested function
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

    //two()
}

one()


if (true) {                              // [OUTER BLOCK starts]
    const username = "hitesh"            // [outer block variable]

    if (username === "hitesh") {         // [INNER BLOCK starts]
        const website = " youtube"       // [inner block variable]
        console.log(username + website); // ✅ hitesh youtube
    }                                    // [INNER BLOCK ends]

    //console.log(website);                // ❌ ReferenceError: website is not defined
}                                        // [OUTER BLOCK ends]

//console.log(username);                   // ❌ never runs (would also be an error)

//+++++++++++++++++++++++++++++++

console.log(addone(5)); // with this it wont give an error

function addone(num){
    return num +1
}

add_two(5) // with this it will give an error

const add_two = function(num){   //add_two is an expression
    return num + 2
}

