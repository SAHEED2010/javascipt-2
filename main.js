   
   
   //number 1
   function reverseString(str) {
    return str.split('').reverse().join('')
}
reverseString("Saheed");
console.log(reverseString("Saheed"));

//Number2

function countCharacters(str) {
    return str.length;
}
countCharacters("Saheed");
console.log(countCharacters("Saheed"));


//Number 3
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
capitalizeFirstLetter("gomycode");
console.log(capitalizeFirstLetter("gomycode"));

//Number 4
function maximumNumber(arr) {
    return Math.max(...arr)

}
maximumNumber([1, 2, 3, 4, 5]);
console.log(maximumNumber([1, 2, 3, 4, 5]));

//Number 4 ii

function minimumNumber(arr) {
    return Math.min(...arr)
}
minimumNumber([1, 2, 3, 4, 5]);
console.log(minimumNumber([1, 2, 3, 4, 5]));

//Number 5
function sumOfArray(arr) {
    return arr.reduce((a, b) => a + b, 0);          
}
sumOfArray( [4, 56, 78]);
console.log(sumOfArray([4, 56, 78]));

//Number 6
function filterArray(arr, num) {
    return arr.filter(n => n >num);
}
filterArray([1, 2, 3, 4, 5, 11, 12, 13], 10);
console.log(filterArray([1, 2, 3, 4, 5, 11, 12, 13], 10));

//Number 7
function factorial(n){
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n-1);
}

//Number 8
function checkPrime(num) {
    if (num % 1 === 0 && num % num === 0) {
        return "Prime Number";
    }
    return "Not a Prime Number";
}
checkPrime(7);
console.log(checkPrime(7));

//Number 9
function fibonacci(n) {
    let fib = [0, 1];    
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}
fibonacci(20);
console.log(fibonacci(20));

