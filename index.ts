// function print(num:number):void{
//     for(let i = 1; i< num; i++){
//         console.log(`${i} I love you`)
//     }
// }

// print(100);



// function main() {
//     console.log('this is main function');
//     const mainVar = 'main';
//     const timer1 = setTimeout(() => {
//         console.log(mainVar);
//     }, 1000);
//     console.log(timer1);
//     function second() {
//         console.log("this is second function");
//         clearTimeout(timer1);
//         const secondVar = 'secondary';
//         const timer2 = setTimeout(() => {
//             console.log(secondVar);
//         }, 900);
//         console.log(timer2)
//         function third() {
//             console.log('this is third function');
//             clearTimeout(timer2);
//             const thirdVar = 'third';
//             const timer3 = setTimeout(() => {
//                 console.log(thirdVar);
//             }, 800);
//             console.log(timer3);
//             function fourth() {
//                 console.log('this is fourth function');
//                 clearTimeout(timer3);
//                 const fourthVar = 'fourth';
//                 const timer4 = setTimeout(() => {
//                     console.log(fourthVar);
//                 }, 700);
//                 console.log(timer4);
//                 clearTimeout(timer4)
//             }
//             fourth();
//         }
//         third();
//     }
//     second();
// }

// main();





class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet(): string {
        return `Hello I'm ${this.name}, I'm ${this.age} years  old.`
    };

    threat():string{
        return `I am not liking you ${this.name}. Please leave.`
    }

}

const person = new Person('Mysterio',25);
console.log(person.greet());
console.log(person.threat());