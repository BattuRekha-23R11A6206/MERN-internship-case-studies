let answer: any;

answer = 10;
answer = "Hello";
answer = true;

console.log(answer);

let allanswers: any[] = [];

allanswers.push(10);
allanswers.push("Hello");
allanswers.push(true);

for (let i = 0; i < allanswers.length; i++) {
    console.log(allanswers[i]); 
}