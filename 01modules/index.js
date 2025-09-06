const fs = require("fs")

const content1 = fs.readFile('large_file.txt', "utf-8", (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File contents:', data);
});

const content = fs.readFile('notes.txt', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File contents:', data);
})

console.log(content1);
console.log(content);

