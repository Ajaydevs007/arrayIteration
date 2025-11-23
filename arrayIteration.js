// const users = [
//   { name: "Ajay", age: 22 },
//   { name: "Neha", age: 28 },
//   { name: "Rahul", age: 25 }
// ];
// // Task: Return an array of names in uppercase.



// const result=users.map((item)=>
// (item.name.toUpperCase()))
// console.log(result);




// const prices = [120, 450, 230, 999];
// // Add 18% GST to each price.

// const result=prices.map((item)=>((item*18)/100 + item))
// console.log(result);


// const emails = [
//   "ajay@gmail.com",
//   "user@yahoo.com",
//   "test@outlook.com"
// ];
// // Extract only the domain names.

// emails.filter((item)=>{
//     console.log(item.split("@")[0]);
    
// })

// const nums = [4, 16, 20, 25, 30, 49];
// // Return only perfect squares.

// const result=nums.map((item)=>(
//     item*item
// ))
// console.log(result);


const employees = [
  { name: "Akhil", salary: 30000 },
  { name: "Sneha", salary: 45000 },
  { name: "John", salary: 60000 }
];
// Return employees earning above 40,000.


// const result=employees.filter((item)=>(item.salary>40000))
// console.log(result);


// employees.filter((item)=>(item.salary>40000)).filter((item)=>{console.log(item.name);
// })


const products = [
  { name: "Laptop", stock: 5 },
  { name: "Mouse", stock: 50 },
  { name: "Keyboard", stock: 3 }
];
// Return products with stock ≥ 10.

// const result=products.filter((item)=>(item.stock>=10))
// console.log(result);



const salaries = [25000, 30000, 45000, 50000];
// Find the total salary.

// const result=salaries.reduce((prev,sal)=>(prev+sal),0)
// console.log(result);



const cart = [
  { price: 500, qty: 2 },
  { price: 1500, qty: 1 },
  { price: 200, qty: 4 }
];
// Find the total bill amount.

// const result=cart.reduce((prev,bill)=>(prev+=bill.price),0)
// console.log(result);



const words = ["Learning", "JavaScript", "is", "fun"];
// Combine these words into a single sentence.
var newsen=""
words.forEach((sen)=>{
newsen+=sen
})
// console.log(newsen);



const productsList = [
  { name: "Phone", rating: 4.2 },
  { name: "Laptop", rating: 4.8 },
  { name: "Headset", rating: 4.4 }
];
// Return the first product with rating above 4.5.

// const result=productsList.find((item)=>(item.rating>4.5))
// console.log(result);



const userList = [
  { username: "user123" },
  { username: "admin001" },
  { username: "guest90" }
];
// Return the user whose username starts with "admin".

// const result=userList.filter((item)=>(
//     item.username.startsWith("admin")
// ))

// console.log(result);



const marks = [65, 72, 88, 91, 54];
// Check if any student scored above 90.
// const result=marks.some((mar)=>(mar>90))
// console.log(result);



const cartItems = [
  { item: "Pen", inStock: true },
  { item: "Book", inStock: true },
  { item: "Bag", inStock: false }
];
// Check if all items are in stock.

// const result=cartItems.every((item)=>(item.inStock===true))
// console.log(result);




const emailList = [
  "test@gmail.com",
  "hello@yahoo.com",
  "info@company.com"
];
// Check if at least one email is Gmail.

// const result=emailList.some((item)=>(item.includes("gmail")))
// console.log(result);




const people = [
  { name: "Anu", age: 30 },
  { name: "Bala", age: 22 },
  { name: "Chris", age: 27 }
];
// Sort this list by age (ascending).

// const result=people.sort((a,b)=>a.age-b.age)
// console.log(result);


const items = [
  { product: "Monitor", price: 12000 },
  { product: "CPU", price: 30000 },
  { product: "Mouse", price: 500 }
];
// Sort this list by price (descending).

// const result=items.sort((a,b)=>b.price-a.price)
// console.log(result);




const strings = ["apple", "kiwi", "banana", "grape"];
// Sort the strings by length.

// const result= strings.sort((a,b)=>(a.length-b.length))
// console.log(result);



const numbers = [2, 5, 7, 8, 10, 12];
// Return the even numbers → square them → return only squares greater than 50.

// const result=numbers.filter((num)=>(
//     num%2==0)).map((num)=>num*num).filter((num)=>num>50)
// console.log(result);


const orders = [
  { id: 1, amount: 500, status: "completed" },
  { id: 2, amount: 200, status: "pending" },
  { id: 3, amount: 700, status: "completed" }
];
// Return the completed orders → find total amount → sort them by amount.
// const result = orders
//   .filter(item => item.status === "completed")
//   .sort((a, b) => a.amount - b.amount);

// const totalAmount = result.reduce((sum, order) => sum + order.amount, 0);

// console.log("Sorted Completed Orders:", result);
// console.log("Total:", totalAmount);




const movies = [
  { name: "Inception", rating: 8.8, year: 2010 },
  { name: "Interstellar", rating: 8.6, year: 2014 },
  { name: "Avatar", rating: 7.9, year: 2009 }
];
// Return movies after 2010 with rating above 8 → return only names.

// movies.filter((mov)=>(mov.year>2010 && mov.rating>8)).forEach((mov)=>{
//     console.log(mov.name);
// })


const nameList = ["ajay", "rahul", "ajay", "neha", "rahul"];
// Remove duplicates → sort alphabetically → convert to uppercase.

// const result=nameList.filter((item,index)=>nameList.indexOf(item)===index).sort().map((i)=>(i.toUpperCase()))
// console.log(result);





const students = [
  { name: "Aju", marks: 45 },
  { name: "Vinu", marks: 82 },
  { name: "Meera", marks: 67 }
];
// Return passed students (marks ≥ 50) → sort them by marks → return only names.

// const results=students.filter((s)=>(s.marks>=50)).sort((a,b)=>a.marks-b.marks)
// console.log(results);

// results.forEach((t)=>{console.log(t.name);
// })



const transactions = [
  { type: "credit", amount: 1000 },
  { type: "debit", amount: 500 },
  { type: "credit", amount: 1500 }
];
// Return only the total credit amount.

// const result=transactions.filter((traan)=>(traan.type==="credit")).reduce((prev,amt)=>(prev+=amt.amount),0)
// console.log(result);



const comments = [
  { text: "Nice!", likes: 10 },
  { text: "Awesome work", likes: 25 },
  { text: "Cool", likes: 18 }
];
// Return the comment with the most likes.

// const result=comments.reduce((prev,l)=>prev.likes>l.likes?prev:l)
// console.log(result);




const nested = [[1, 2], [3, 4], [5, 6]];
// Flatten this array.


const result = nested.flat();

console.log(result);