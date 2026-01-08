// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"
const reversed=(s)=>{
    const size= s.length;
    var rev="";
    for( var i=size-1; i>=0; i-- )
    {
        rev+=s[i];
    }
    console.log(rev);
    return rev;
}
reversed('hello');


// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3
const vowelCount=(v)=>{
    const size= v.length;
    v=v.toLowerCase();
    var vowelCount=0;
    for (var i=0; i<size; i++){
        if(v[i]=='a'||v[i]=='e'|| v[i]=='i'|| v[i]=='o'||v[i]=='u')
        {
            vowelCount++;
        }
    
    }
    console.log(vowelCount);
    return vowelCount;
}

vowelCount("programming");
// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

const pallindrome_checker=(p)=>{
    var i=0,j= p.length-1;
    while(i<j)
    {
        if(p[i]!=p[j])return false;
        i++;
        j--;
    }
    return true;
}
console.log(pallindrome_checker("hello"));
// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9
const maxFinder=(a)=>{
    const size= a.length;
    console.log(size);
    var max=-1e9;
    for( var i=0; i<size; i++)
    {
        if(max<a[i])max=a[i];
    }
    return max;
}
console.log(maxFinder([1,23,34,4,15]));


// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]
const removeDuplicates=(s)=>{
    const size= s.length;
    const myMap= new Set();
    for (var i=0; i<size; i++){
        myMap.add(s[i]);
    }
    s.splice(0,size);
    for(let value of myMap)
    {
        s.push(value);
    }
    return s;
}

console.log(removeDuplicates([10, 2, 2, 3, 4, 4]))
// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

const sumArray=(s)=>{
    let size= s.length;
    let sum=0;
    for(let i=0; i<size; i++)
    {
        sum+=s[i];
    }
    return sum;
}

console.log(sumArray([1,2,3,4,23,13,54]));
// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

const evenNumber=(s)=>{
    return s.filter(n=>n%2==0);
}
console.log(evenNumber([1, 3, 5, 6] ))

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"
const capitalized=(s)=>{
    return s.split(" ").map(word=>word?word[0].toUpperCase()+word.slice(1):"").join(" ");
}
console.log(capitalized("hello world"));
// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

const factorial=(input)=>{
    let fact=1;
    for(let i=1; i<=parseInt(input);i++)
    {
        fact= fact* i;
    }
    return fact;
}
console.log(factorial(5));
// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

const pingpong=()=>{
    const result=[];
    for (let i=1; i<=20 ; i++)
    {
        if(!(i%3) && !(i%5))result.push("PingPong")
        else if(!(i%3))result.push("Ping");
        else if(!(i%5))result.push("Pong");
        else result.push(i);
    }
    console.log(result.join(", "));
}
pingpong();