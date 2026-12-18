const user = {
    username: "manish",
    price: 999,


    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this)
    }


}

//this current context ko refer krta h

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()
// console.log(this)



// function chai() {
//     let username = "manish"
//     console.log(this.username);
// }  undefined output

// chai()

// const chai = function () {
//     let username = "manish"
//     console.log(this.username);
// }

//Arrow function
const chai =  () => {
    let username = "manish"
    console.log(this);
}
// chai()

//Basics Arrow Function
// const addTwo= (num1, num2) => {
//     return num1 + num2
// }


// implicit return  means writing without return statement
// if {} curly bracket is use then return words is used
// const addTwo= (num1, num2) =>  num1 + num2

// const addTwo= (num1, num2) =>  (num1 + num2)

const addTwo= (num1, num2) => ( {username: "Manish"})


console.log(addTwo(3, 4))

