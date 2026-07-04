//Arrays

let data1 = [10,5234.231, "hello", true]
let data2 = [100, 200, 300]
let newData = [11, ...data1, 30, ...data2]
console.log(newData);


//objects

let data = [
    {
        id: 101,
        name: "punita",
        age:20,
        techStack: ["python", "Django", "React"]
    },
    {
         id: 102,
        name: "shivani",
        age:22,
    },
    {
         id: 103,
        name: "pooja",
        age:24,
    }

]

console.log(data[0].techStack[0]);

