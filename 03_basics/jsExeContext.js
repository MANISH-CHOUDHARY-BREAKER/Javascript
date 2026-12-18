// JAVASCRIPT EXECUTION CONTEXT

//{}  ->> GLOBAL EXECUTION CONTEXT
// this value will be window in broswer
// single thresded


//FUNCTION EXECUTION CONTEXT
//EVAL EXECUTION CONTEXT

// {}
// FIRST PHASE
// memory creation phases
// execution phase

// let val1 = 10
// let val2 = 5
// function addNum(num1, num2){
//     let total = num1 + num2
//     return total
// }
// let result1 = addNum(val1, val2)
// let result2 = addNum(10, 2)

// 1. Global execution -->> this
// 2. Memory phase
// val1 -> undefined
// val2 -> undefined
// addnum -> defination
// result 1 -> undefined
// result2 -> undefined
// 3. EXECUTION PHASE
// val1  <-- 10
// val2 <--5
// addNum  ----> new variable envirnoment + execution thread

// CALL STACK 
// LIFO 