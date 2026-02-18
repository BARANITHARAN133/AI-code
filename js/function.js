// !function
// >> first class citizen in js.(every inbuild method are done by using function)
// >> Block of Instruction
// >> to acheive code re-usability

// var a=10;
// function sum (a,b){
//     console.log(a+b)

// }
// console.log(sum(20,30))
// console.log(sum)
// console.log(a)

// console.log("start")
// function sub(){
//     var a=10;
//     var b=20;
//     console.log(a-b)
// }
// sub()
// var b=20;
// console.log(window.sub)
// console.log(this.sub)
// console.log(a)
// console.log("end")
// console.log(b)
// b();

//!function expression

// console.log("start")
// let a=function c(){
//     console.log("am a fire fun")
// }
// a()
// a=10;
// console.log(a)
// console.log(fire)
// console.log("end")

//!nested forloop
// console.log("start")
// for(i=0;i<2;i++){
//     for(j=0;j<2;j++){
//         if(i==j){
//             console.log("i&j are equal")
//         }
//     console.log("inner loop")
//     }
// console.log("outer loop")
// }
// console.log("end")

// !prime number

// let num=prompt("enter a number:");// it is the dynamic input
// let isprime=true;
// for(let i=2;i<=num/2;i++){
//     if(num%i==0){
//         isprime=false;
//         // break;
//     }
// }
// if(isprime==true){
//     console.log("num is prime number")
// }else{
//     console.log("num is not prime number")
// }


//!fizz, buzz, fizzbuzz

// let num=prompt("enter a number:")

//     if(num%3==0){
//         console.log("num is fiz")
//     }
//     if(num%7==0){
//         console.log("num is buzz")
//     }
//     if(num%3==0 && num%7==0){
//         console.log("num is fizzbuzz")
//     }
//     else{
//         console.log("num is not fizzbuzz")
//     }


//!palindrome program
// let temp=727;
// let num=727;
// let rev=0;
// while(num>0){
//     rev= rev*10+num % 10;
//     console.log(rev)
//     num=parseInt(num/10);
// }
// if(temp==rev){
//     console.log("num is palindrome")
// }else{
//     console.log("num is not palindrome")
// }

//!amstrong number
// let temp=153;
// let num=153;
// let rev=0;
// while(num>0){
//     rev= rev*10+num % 10;
//     console.log(rev)
//     num=parseInt(num/10);
// }
// ams=(num*3);
// if(ams==rev){
//     console.log("num is amstrong")
// }else{
//     console.log("num is not amstrong")
// }

