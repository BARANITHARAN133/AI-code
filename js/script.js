
//!primitive datatypes
//---------------------------------------------------------

//!String
// set of sequence or a single character consider as string in js
let str="raja"
console.log(str);

//it is a keyword in js.
//!typeof -- special operator(unary operator)
// it will shows the what datatype of an oprand we are using it..
// console.log(typeof str) 
// let str1="R"
// console.log(typeof str1)
// //! String in can be declared in js in 3 ways.
//>>>>single quotes('')
//>>>>double quotes("")
//>>>>backtrick is also called templete string

//let str2='raja'
//console.log(str2)//single quotes

//let str2="raja"
//console.log(str2)//double quotes

let str2= `this is my name,"raja"`//backtrick
console.log(str2) 

//when you want to convert single quotes into string will be using double quotes and to convert both string and double quotes into string will be using backtricks.
// backtricks is also called template string..

//!advantages of using template string
//>>> you can call expression inside it using ${}
//>>> no need to use + operator for concatination
//>>> no need to use regular expression for making values in next line.

let str3="in your laptop"

let str4="Raja said, do it well"
//console.log(str4 + " " +str3) //one way to concate the 2 string
// console.log(`${str4} ${str3}`) // way of backtricks

console.log(str4 + "\n" + str3)//next line command
console.log(`${str4}
${str3}`)   //next line command using backtricks

//!Numbers

//>> Numbers are consider as Number in js
//>> because we don't have any datatype in numbers
//>> but in numbers will be have some range
//>> range of number in 2^53-1 to -(2^53-1)
//>> consider as number in js.

console.log(2**53-1)
console.log(Number.MAX_SAFE_INTEGER)// sneak case
console.log(-(2**53-1))
console.log(Number.MIN_SAFE_INTEGER)// sneak case

//! biginteger
//when the range exceeded in js will be using a datatype called biginterger
// in the suffix of the number will be using integer 
// we shoukld not mix number and bigint

console.log(9007199254740991n + 3n)//add bigint number
let num=99
console.log(typeof num)// numbers are only in js as number
// as well as float also in js consider as number

let num1=9007199254740991;
console.log(num1.toString(3)) //conversion of bits

//!Null

// it is a keyword in js
// it has a value in js
// when the absence of the data will be using a called null.

let raja=99 ; let mark=null
console.log(typeof mark)

//typeof null in js consider as an object where it is an errror or bug in js..
// usage of null has been increased in the web when trying to fix it.
//!undefined
//>>it is a keyword in js
//>>it has value in js
//>>when a variable get declare in js, js engine implicityly assign a value called undefined.
//>>it is use only for variable declaration only not for function calling

let a;
console.log(a)

// a=10;//intialization
console.log(a)

//!not defined

//when a variable not declared in js and we are calling unknown member or expression will be getting not defined .
//not defined is an error in js (referrence error).

console.log(a)

//!boolean
//>>> true or false keyword consider as boolean datatype in js.
//>>> when you want to confirm the user or developer is trying to make a decision using decision making statement will be getting boolean datatype.

// let confirm1=confirm("please turn on your location")
// console.log(confirm1)
// console.log(typeof confirm1)
// let con=confirm(`enter value in js`)
// console.log(con)

//!non-primitive data type
//----------------------------------------------------------
//!object
//>>> any entity which is existing in the real world considered as object in js.
//>>> if it is an object it will have state and behaviour

//>>> state:: what object can have(property of an object)
//>>> behaviour:: what object can do(method of an object)

// js object, both state and behaviour consider as property of an object.
// property will be in the form of key and value which is enclosed inside {}
// js objects nothing but collectioned named value pairs.

let person={
    ename:"Raja",
    age:21,
    gender:"male",
    cricket:function(){
        console.log("he can very well to play cricket")
    }
}
////!types of object members
//member
console.log(person.ename)

//member function
person.cricket()
console.log(typeof person)

let n="5"
let bol=true
let res=n-bol
console.log(res)
console.log(typeof res)
console.log(5*100)

var a1=10;
console.log(window.a1)
