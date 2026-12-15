

function sayMyName() {
console.log("M");
console.log("a");
console.log("n");
console.log("i");
console.log("s");
console.log("h");

}

// sayMyName()

// function addTwoNumbers(number1, number2){
//     console.log(number1 + number2);

// }

function addTwoNumbers(number1, number2){

    // let result = number1 + number2
    // return result
    return number1 + number2
}

const result = addTwoNumbers(3, 5)
// console.log("Result": result);

function loginUserMessage(username = "karan"){
    if(!username){
        console.log("Please enter a username");
        return
    }
   return `${username} just logged in`
}

//  console.log(loginUserMessage("Manish"))
// console.log(loginUserMessage())


//rest opertator
function calculateCartPrice(...num1){
    return num1

}
// console.log(calculateCartPrice(200, 400, 600))

const user = {
    username: "manish",
    price: 199
}
function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

// handleObject(user)
handleObject({
    username: "manish",
    price: 499
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));