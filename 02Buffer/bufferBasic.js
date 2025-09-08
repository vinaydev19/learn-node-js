const { Buffer } = require("buffer");

// const buf = Buffer.alloc(4)

const buf = Buffer.from('vinay')
// console.log(buf);
// console.log(buf.toString());


const bufTwo = Buffer.allocUnsafe(10)
console.log(bufTwo);
