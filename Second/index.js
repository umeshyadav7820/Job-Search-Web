// console.log("Hello World");
// console.log("5"+5);
// console.log("5"-2);
// console.log("15"*5);
// console.log("15"/5);
// console.log(5+true);
// console.log(5+false);
// console.log(5+null);
// console.log(5+undefined); //Not a Number
// console.log(Number("10"));
// console.log(parseInt("10.555"));
// console.log(parseFloat("10.555"));
// console.log(String(10));
// console.log(Number("Hello")); //Not a Number
// console.log("a".charCodeAt(0));
// console.log("a".charCode);
// console.log(String.fromCharCode(97,65,98,99));
// console.log(3/0);
// console.log(NaN==NaN);

//Wap TO find Greatest of 3 Numbers
let a = prompt("Enter First Number");
let b = prompt("Enter Second Number");
let c = prompt("Enter Third Number");
if(a>b && a>c){
    console.log("Greatest Number is: " + a);
}
else if(b>a && b>c){
    console.log("Greatest Number is: " + b);
}
else{
    console.log("Greatest Number is: " + c);
}