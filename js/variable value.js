// kinds of variable values
// ---------------------------------------------------


//!const(recommended to store non primitive datatype)
//!only declaration and initialization
const love1="marriage"
console.log(love1)

//!let (recommended to use variable declaration and function declaration is possible)
// let love; //declaration
// console.log(love)
// love="priya"  //initialization
// console.log(love)
// love="sharmila"  //re-initialization
// console.log(love)
// // let love="99" // not possible re-declaration and re-initialization
// let nlove="marriage" // dec and ini possible
// console.log(nlove)

// //! var()
// let love2; //declaration
// console.log(love)
// love="priya"  //initialization
// console.log(love)
// love="sharmila"  //re-initialization
// console.log(love)
// let love3="99" // re-declaration and re-initialization
// console.log(love3)
// let nlove1="marriage" // dec and ini possible
// console.log(nlove1)
// // ---------------------------------------------------------

// //!type coercion
// //the process of converting one datatype into another datatype is known as type coercion
// //!types
// //! >> implicit - this the process of converting one datatype into another datatype implicitly by js engine, when wrong datatype entered by developer or user.
// // >> explicit
// //! example

//+ operator will have 2 operation like addition and concatenation.
// if both side are number it will perform addition
// console.log(5+5)
// if one side operand which we are having string and one side is number, number datatype will be converted into string implicitly by js engine.
// //! in string values are converted into number
// let a=5;
// let b="2";
// let res=a+b;
// console.log(res)
// console.log(typeof res)//(addition)

// let a1=5;
// let b1="2";
// let res1=(a1-b1);
// console.log(res1)
// console.log(typeof res1)//string converted into number(subraction)

// let a2=5;
// let b2="2";
// let res2=(a1*b1);
// console.log(res2)
// console.log(typeof res2)//string converted into number(multiplication)

// let a3=5;// number
// let b3=true;// boolean
// let res3=(a3-b3);
// console.log(res3)
// console.log(typeof res3)//boolean converted into number

// let a4="6";// string
// let b4=true; //boolean
// let res4=(a4-b4);
// console.log(res4)
// console.log(typeof res4)// both are converted into number

// console.log("3raja"-1)// NaN

// NaN- (Not a Number)
// it is a keyword in javascript
// it is has a special value in js
// when we are converting proper character or string into number type will be getting NaN.
// type of NaN is also number type.

// let a5="6raja";// string
// let b5=1; //boolean
// let res5=(a5-b5);
// console.log(res5)
// console.log(typeof res5)

//! is NaN method
//! check the given value is NaN or Not using isNaN method
// console.log(isNaN("3raja")) //true
// console.log(isNaN("5"))  //false
// console.log(isNaN(5))  //false

// --------------------------------------------------------

//! >> explicit conversion

//! browser object model
// every browser provides an Api called window
// window considered as an object.
console.log(window)
// wondow is an application which is having many more sub application as an predefined members

//! object model
// those predefined members are also consider as object

//! popup's
// to alert the user with some information will be using popup's
// popup's are predefined member of window object
// in popup's will be having 3 types
//>>>> simple alert
//>>>> confirm alert
//>>>> prompt alert 

//! simple alert
// to alert the user with some information and it has no return type

let item=5;
// alert(item+"item has been added to cart")

// let res7=alert(`${item} item has been added to cart`)
// console.log(res7)
// console.log(typeof res7)


//!other data type into boolean
// list out the falsy value in js

// let bool=Boolean(25)
// console.log(bool)
// console.log(typeof bool)

// let bool1=Boolean(0)
// console.log(bool1)//false
// console.log(typeof bool1)


// let bool2=Boolean("")
// console.log(bool2)//false
// console.log(typeof bool2)

// let bool3=Boolean(null)
// console.log(bool3)//false
// console.log(typeof bool3)

// let bool4=Boolean(undefined)
// console.log(bool4)//false
// console.log(typeof bool4)
//! 0,null,"",false, NaN, undefined, these are the falsy value in js.

//!block
// the set of statement are enclosed with inside the curely brace is called block.

//! types of block
// >>> named block
// >>> unamed block

//!scope

// let b7=20;
// let a7=10;
// {
//     console.log(b)
//     console.log(a)
// }
// console.log(a)

// global scope
// var a8=20;
// console.log(a)
// if(true){
//     var a8=40;
//     console.log(a)
// }
// console.log(a)

// function scope
// var b8=80;
// function sum(){
//     var b=40;
//     console.log(b)
// }
// console.log(b)
// 29.05.2025

// var a=10;
// console.log(window.a)
// let b=20;
// console.log(window.b=40)

// console.log(a)
// console.log(b)


//!this

// it is a keyword in js
// this always points window object
// this in js can be used in 4 ways
// variable,function,object and class

// var a=50;
// console.log(window.a)
// console.log(this.a)
// {
//     let a=60;
//     console.log(a)
//     console.log(this.a)
// }

//!hoisting

// calling a member before declaration
// there are 2 type:
// variable hoisting
// function hoisting


// var a

//!tdz
// time gap between declaration and intilization
// let and const will belong to temporal deadzone

// console.log(a)
// let a;
// a=10;

// var a=10;
// console.log(a)
// {
//     console.log(a)
//     var a=50;
//      console.log(a)
// }
//  console.log(a)

// let gparent="declaration and initialization";
// {
//     var child="declaration and initialization";
//     {
//         gparent="re-initialize"
//     }
//         {
//             child="re-initialize"
//         }
//         {
//             console.log(gparent);
//             console.log(child);
//             console.log(window.gparent);
//             console.log(window.child);
//         }
// }