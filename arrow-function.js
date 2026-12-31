const user={
     username :"soban",
     price:999,

    welcome_message: function(){
        console.log(`${this.username}, welcome to website`);
        //this only works inside an object
    }

}

user.welcome_message()

user.username= "sam"
user.welcome_message()

function chai(){
    console.log(this)
}

chai()