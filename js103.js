//2.let และ const
if (true) {
    let a = "hello";
    const b = "world";
    var c = "hi";
     console.log(a); // Output: hello
     console.log(b); // Output: world
}

function test() {
    let y = "hello";
}

console.log(a); // ReferenceError: a is not defined
console.log(b); // ReferenceError: b is not defined
console.log(c); // Output: hi
console.log(y); // ReferenceError: y is not defined