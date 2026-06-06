//1.Variables, Comparison, Logical, Ternary
/*
let marks = 75;

let result = marks >= 35 ? "Pass" : "Fail";

let grade =
    marks >= 90 ? "Grade A" :
    marks >= 75 ? "Grade B" :
    marks >= 60 ? "Grade C" :
    "No Grade";

console.log(result);
console.log(grade);
*/


//2.Concepts: Arithmetic, Assignment Operators
/*let salary = 25000;
//bonus
let bonus = salary * 10 / 100;
let finalsalary = salary + bonus ;
 console.log("Original Salary :",salary);
 console.log("Bonus :",bonus);
 console.log("Final Salary :",finalsalary);
 */


 //3.User Login Validation
/*let email = "admin@gmail.com";
let password = "12345";
let results = 
(email ==="admin@gmail.com" && password === "12345")
? "Login Successful"
: "Login Failed";
console.log(results);
*/


//4.Product Discount Calculator
/*
Concepts: Arithmetic, Ternary
let price = 2000;
Requirements
If price > 1000
Give 20% discount
Print final amount
let price = 2000;

let finalAmount = price > 1000 ? price - (price * 0.20) : price;
console.log("Final Amount :", finalAmount);
*/


//5.Array
/*
let products = ["Laptop", "Mobile", "Mouse", "Keyboard"];
console.log("First Product :", products[0]);
console.log("Last Product :", products[products.length - 1]);
console.log("Total Products :", products.length);
*/


//6.Employee Object
/*
let employee = {
    name: "Srinandhini",
    department: "FullStack Developer",
    salary: 30000
};
console.log("Employee Details :", employee);
console.log("Employee Name :", employee.name);
console.log("Salary :", employee.salary);
*/


//7.E-Commerce Cart Total
/*
let shirt = 500;
let pant = 1000;
let shoe = 1500;
let totalBill = shirt + pant + shoe;
let discount = totalBill * 0.10;
let finalAmount = totalBill - discount;
console.log("Total Bill :", totalBill);
console.log("Discount :", discount);
console.log("Final Amount :", finalAmount);
*/


//8: Age Eligibility Checker
/*
let age = 19;
let result = age >= 18
    ? "Eligible for Voting" : "Not Eligible";
console.log(result);
*/


// 9.Increment Decrement Practice
/*
let a = 10;
console.log("Initial Value :", a);
a++;
console.log("After a++ :", a);
++a;
console.log("After ++a :", a);
a--;
console.log("After a-- :", a);
--a;
console.log("After --a :", a);
*/


//10.Mini Employee Attendance System
/*
let isPresent = true;
let completedTask = true;

let result = (isPresent && completedTask)
    ? "Eligible for Salary" : "Not Eligible";
console.log(result);
*/


//Bonus task
/*
let employee = {
    id: 101,
    name: "Srinadhini",
    department: "FullStack Developer",
    salary: 35000,
    experience: 2
};

// Print Employee Details
console.log("Employee ID :", employee.id);
console.log("Employee Name :", employee.name);
console.log("Department :", employee.department);
console.log("Salary :", employee.salary);
console.log("Experience :", employee.experience, "Years");

let bonus = employee.salary * 0.10;
let finalSalary = employee.salary + bonus;

console.log("Bonus :", bonus);
console.log("Final Salary :", finalSalary);

let performanceStatus = employee.experience >= 2 ? "Good" : "Average";

console.log("Performance Status :", performanceStatus);
*/
/*
1.git init
2.git add .
3.git commit -m "first commit"
4.git branch -M main
5.git remote add origin (repository link)
6.git branch -M main
7.git push -u origin main*/
 git remote add origin https://github.com/username/repository.git