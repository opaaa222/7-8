// 1
// let clothingItem = {
// let clothes = {

//   brand: "Nike",
//   gender: "Female",
//   style: "Sport",
  

//   price: 150.50,
//   discount: 20,
  

//   inStock: true,
//   isWaterproof: false,
  

//   sizes: ["S", "M", "L", "XL"],
//   colors: ["Red", "White", "Black"],
  
  
//   ageGroups: [
//     { minAge: 6, maxAge: 12 },
//     { minAge: 13, maxAge: 80 }
//   ],

 
//   printInfo() {
//     console.log(`ბრენდი: ${this.brand}, სტილი: ${this.style}`);
//     console.log(`ფასი: ${this.price}₾, მარაგშია: ${this.inStock}`);
//     console.log(`ხელმისაწვდომი ზომები: ${this.sizes.join(", ")}`);
//   }
// };


// clothes.printInfo();

// 2

// let printTitle = (obj) => {
//   if (obj.title !== undefined) {
//     console.log(`ობიექტის სათაურია: ${obj.title}`);
//   } else {
//     console.log("ამ ობიექტს არ აქვს title მახასიათებელი.");
//   }
// };


// let productObj = {
//   id: 1,
//   title: "Fjallraven - Foldsack No. 1 Backpack",
//   price: 109.95
// };

// let userObj = {
//   name: "John",
//   age: 50
// };


// printTitle(productObj); 
// printTitle(userObj);    

// 3 
// let sortNumbers = (arr, direction) => {

//   let clonedArr = [...arr]; 

//   if (direction === "asc") {
//     return clonedArr.sort((a, b) => a - b);
//   } else if (direction === "desc") {
//     return clonedArr.sort((a, b) => b - a);
//   } else {
//     return "გთხოვთ, მიუთითოთ სწორი პარამეტრი: 'asc' ან 'desc'";
//   }
// };

// let myNumbers = [15, 500, 32, 8, 100];


// console.log("ორიგინალი მასივი:", myNumbers);
// console.log("ზრდადობით:", sortNumbers(myNumbers, "asc"));
// console.log("კლებადობით:", sortNumbers(myNumbers, "desc"));