


// const data = require("./data")
// console.log(data.name)
// console.log(data.age)
// console.log(data.roll)

// console.log(data.todayDate)
// console.log(data.time)
// const todayDate = "10 jan 2500";
// const {todayDate:dates} = require("./data")  // name chage


// console.log(dates)
// console.log(todayDate)


// const {todayDate,time} = require("./data")

// console.log(todayDate)
// console.log(time)

// Array destructuring name same  order  magta 
// const [myname,rollno,subject ] = ["ak",25,"math"]

// console.log(myname)
// console.log(subject)
// console.log(rollno)

// object destructuring name same  order nhi magta 
// const {color,size,title} = {
//     color:"red",
//     title:"shirt",
//     size:30
// }
// console.log(color)
// console.log(title)
// console.log(size)

//  const x = require("./data")
//  console.table(x)





 const {getData}= require("./data")
 const x  = getData();
 console.log(x)
