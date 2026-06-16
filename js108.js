const fruti1 = 'apple,cherry';
const fruti2 = 'banana,mango';


const allFruits = fruti1.split(',').concat(fruti2.split(','));
const updateuser = {...user, active: true, name: 'Bob'};

console.log(allFruits); 

console.log(`Original User Object`, user); // Output: {name: 'Alice', age: 30, isAdmin: true}
console.log(`Update User Object`, updateuser); // Output: {name: 'Bob', age: 30, isAdmin: true, active: true}
