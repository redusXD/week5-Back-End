const user = {name: 'Alice', age: 30, isAdmin: true};

const admin = user;

console.log(admin.name); // Output: Alice

admin.name = 'Bob';

conslole.log(user.name); // Output: Bob
