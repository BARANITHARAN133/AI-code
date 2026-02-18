// in memeory management is classified into 2 types
// >>>> Stack area
// >>>> Reference area

// !new keyword
// >it is a keyword in js
// >it is an special operator in js(unary operator)
// >it will create a memory in reference are followed by constructor function
// >another name is "instanceof"
// > new followed by constructor function it will create an instance of an object.
// !constructor function 
// special methood initialize an object

// !Stack area 
let str="Raja"
console.log(str)
console.log(typeof str)
let str1=new String("Raja")
console.log(typeof str1)
console.log(str1 instanceof String )

// !primitive are nothing immutable in nature
let str2="raja"
let a = str[0]="z"
console.log(str2)
console.log(a)

// !non primitive are mutable in nature

let arr=[1,2,3,4,5]
console.log(arr)
console.log(arr[0]="Raja")
console.log(arr)


// !data's classified into 2 types
// >>>>> call by value
// >>>>> call by reference
// !call by value (data connot be modified)
// it is nothing but the primitive data
// when the pointer point the different address of the object.
// it will create the copy of the object.

let ram="java"
let raja=ram;
console.log(ram)
console.log(raja)
raja="web"
console.log(ram)
console.log(raja)

// !call by reference (data can be modified)
// it is nothing but the non primitive data
// when the pointer point the same address of the object

let ram1={
    laptop:"good"
}
let raja1=ram1;
console.log(ram1)
console.log(raja1)
// console.log(typeof raja1)
raja1.laptop="bad"
console.log(ram1)
console.log(raja1)


// !relational operator
// it is classified into 2 types
// ! types
// 1.>>>>> ==(equals)(check for values)
// >>>>> ===(strictly equals)(check for value and datatype)
// !possibility
// >> both are primitive datatype(primitive==primitive)
// >> primitive and non-primitive (primitive == non primitive)

//! >> if you change the primitive datatype into non primitive use the .valueof()  


// 2.>>>>> ===(strictly equals)(check for value and datatype)
// !possibility
// only primitive === primitive
console.log(10=="10")// true
console.log(10==="10")// false