//objects
//Literals

let emp={
    id:101,
    name:"JAVA",
    address:"Pune"
}
console.log(emp);
console.table(emp)

//Constructor function
let stu={
    id:111,
    name:"Chinmay",
    address:{
        s_street:"JM Road",
        s_area:"SNagar",
        s_city:"Pune"
    }
}
console.log(stu);
console.table(stu)

console.log(Object.keys(stu));
console.log(Object.values(stu));