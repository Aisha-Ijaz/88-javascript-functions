// 
function isEven(num){
    if(num%2 ==0){
        console.log("True");
    }else{
        console.log("False");
    }
}

isEven(7);

// vowel 
function countVowel(word){
vowels="aeiouAEIOU";
count=0;
for(let i=0; i<word.length; i++){
    if(vowels.includes(word[i])){
    count++;
}
}
console.log("Vowels found: " + count);
}
countVowel("Aisha");

// reverse string
function reverseString(word){
    return word.split("").reverse().join("");
}

console.log(reverseString("Hello"));

// find Max
function findMax(arr){
    let max = arr[0];
    for (let i=1; i<arr.length; i++){
    if(arr[i]> max){
        max = arr[i];
    }
}
return console.log(max)
}

findMax([1,2,3,4,5,9]);

// palindrome
function isPalindrome(str){
    string= str.split("").reverse().join("");
    if(str == string){
        console.log("Is palindrome.");
    }else{
        console.log("not palindrome");
    }
}

isPalindrome("wow");

// fibonacci
function fibonacci(n){
    let a = 0;
    let b = 1;

    if (n===0) return a;
    if (n===1) return b;

    let next;
    for(let i=2; i<=n; i++){
        next= a+b;
        a = b;
        b = next;
    }
    return b;
}

console.log(fibonacci(5));
console.log(fibonacci(10));


// factorial
function factorial(n){
    let result = 1;
    for(let i=1; i<=n; i++){
        result = result * i;
    }
    return console.log(`Factorial of ${n} is: ${result}`);
}

factorial(5);

// remove duplicate

function removeDuplicates(arr){
    let unique = [];
    for(let i = 0; i<arr.length; i++){
        if(!unique.includes(arr[i])){
            unique.push(arr[i]);
        }
    }
    return unique;
}

console.log(removeDuplicates([1,2,3,3,4,5,5]));

// sum array
function sumArray(arr){
    let sum = 0;
    for (let i=0; i< arr.length; i++){
        sum += arr[i]
    }
    return console.log("Sum of Array: "+ sum);
}

sumArray([10,5]);

// sort array
function sortArray(arr){
    return arr.sort();
}
console.log(sortArray([5,4,3,2,1]));

// string length
function stringLength(str){
    return console.log("length of the string: "+ str.length);
}
stringLength("Aisha");

// touppercase
function toUpperCase(str){
    return console.log(`Uppercase: ${str.toUpperCase()}`);
}
toUpperCase("Aisha");

// capitalizeFirstLetter
function capitalizeFirstLetter(str){
    let words = str.split(" ");

    for(let i=0; i<words.length;i++){
        words[i] =words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}

console.log("Capitalize firt letter: "+ capitalizeFirstLetter("i love javascript."));

// merge Array
function mergeArrays(arr1, arr2){
    return arr1.concat(arr2);
}
console.log(mergeArrays([1,2,3],[4,5,6]));

// is prime
function isPrime(num){
    if (num <= 1) {
        console.log("Is not prime number.");
        return;
    }
    for (let i=2; i<=Math.sqrt(num);i++){
    if(num % i ==0){
        console.log("Is not prime number.");
        return;
}
}
console.log("Is prime number.");

}

isPrime(8);

// count words
function countWords(str){
    let words = str.trim().split(/\s+/);
    return words.length;
}

console.log("Count words: "+countWords("I am Aisha Ijaz"));

// arrayContains
function arrayContains(arr, value){
    return arr.includes(value);
}

console.log(arrayContains([1,2,3,4,5], 7));

// unique element
function uniqueElements(arr){
    let unique=[];
    for(let i=0;i<arr.length;i++){
        if(!unique.includes(arr[i])){
            unique.push(arr[i]);
        }
    }
    return unique;
}

console.log("unique elements: "+ uniqueElements([2,3,1,3,4,3,2,1]));

// flattenArray
function flattenArray(arr){
    let result=[]
    for (let i of arr){
        if(Array.isArray(i)){
            result= result.concat(flattenArray(i));
        }else{
            result.push(i);
        }
    }
    return result;
}

console.log(flattenArray([1,[2],[3,4],5,[6,7]]));

// repeatString
function repeatString(str, num){
    let result ="";
    for(let i=1; i<=num; i++){
        result += str + " ";
    }
    return result;
}
console.log(repeatString("Aisha",5));

// get rendom int
function getRandomInt(max, min){
    return Math.floor(Math.random()* (max - min + 1) + min);
}
console.log(getRandomInt(10,1));

// average
function average(arr){
    let sum = 0;
    for(let i=0;i<arr.length; i++){
        sum += arr[i];
    }
    return sum/arr.length;
}
console.log("Average number: "+average([1,2,3,4,5]));

// removeSpaces
function removeSpaces(str){
    return str.replace(/\s+/g, "");
}

console.log(removeSpaces("   A is  ha  "));
// difference
function difference(arr){
    let largeNum = arr[0];
    let smallNum = arr[0];
    for(let i= 0; i<arr.length;i++){
        if(arr[i]> largeNum){
            largeNum = arr[i];
        }
        if(arr[i]<smallNum){
            smallNum = arr[i];
        }
    }
    return largeNum - smallNum;
}
console.log("Difference: "+difference([3, 7, 1, 9, 4]));

// shuffledArray

function shuffledArray(arr){
    let array = [...arr];
    for(let i = array.length-1;i>0;i--){
        let j= Math.floor(Math.random() * (i+1));

        [array[i], array[j]]= [array[j], array[i]];
    }
    return array;
}
console.log(shuffledArray(["Aisha", "Ali", "Sara", "Zara"]));

// longest word
function longestWord(str){
    let words = str.split(" ");
    let longest="";
    for(let i=0; i<words.length;i++){
        if(words[i].length>longest.length){
            longest= words[i];
        }
    }
    return longest;
}
console.log(longestWord("I love Javascript."));

// countDown
function countDown(num){
    for(let i=num;i>=0;i--){
        console.log(i);
    }
}
countDown(3);

// firstNonRepeatingChar
function firstNonRepeatingChar(str){
    let charCount={}
    for (let char of str) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    for(let char of str){
        if(charCount[char] ===1){
            return char;
        }
    }
    return null;
}

console.log(firstNonRepeatingChar("noony"));

// toTitleCase
function toTitleCase(str){
    return str.toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
console.log(toTitleCase("I love javascriPt."));

// removeElement
function removeElement(arr, element){
    return arr.filter(item => item !== element);
}
console.log(removeElement([1,2,3,4,5],5));

// swap
function swap(a,b){
    let temp;
    temp=a; 
    a=b;
    b=temp;
    console.log("Value of a: "+ a);
    console.log("value of b: "+b);
}

swap(10,5);

//countOccurrences
function countOccurrences(arr, value){
    let count = 0;
    for(let item of arr){
        if(item === value){
            count++;
        }
    }
    return count;
}

console.log("Value in array: "+ countOccurrences([1,1,2,3,1], 1));

// mostFrequent
function mostFrequent(arr){
    let freq={}
    let maxCount = 0;
    let mostFreqElement = null;
    for(let item of arr){
        freq[item] = (freq[item] || 0) + 1;
        if(freq[item]> maxCount){
            maxCount= freq[item];
            mostFreqElement = item;
        }
    }
    return mostFreqElement;
}
console.log("Most frequent Element: "+ mostFrequent([1,2,2,3,2,4,5,3,2,2]));

// combineStrings
function combineStrings(str1 , str2){
    return str1 + " " + str2;
}

console.log(combineStrings("Aisha","Ijaz"));

// randomColor
function randomColor(){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`
}

console.log(randomColor());

// sumOfDigits
function sumOfDigits(num){
    let sum = 0;
    let str = num.toString();
    for(let digit of str){
        sum += parseInt(digit);
    }
    return sum;
}
console.log(sumOfDigits(123));

// findIndex
function findIndex(arr, value){
    for(let i=0; i<=arr.length; i++){
        if(arr[i]=== value){
            return i;
        }
    }
    return value;
}
console.log(findIndex([1,4,45,56,7], 45));

// shuffleString
function shuffleString(str){
    let string = [...str];
    for(let i = string.length-1;i>0;i--){
        let j= Math.floor(Math.random() * (i+1));

        [string[i], string[j]]= [string[j], string[i]];
    }
    return string.join(" ");
}
console.log("Shuffle String: "+shuffleString("Aisha"));

// secondLargest
function secondLargest(arr){
    let largestNum = arr[0];
    let secondLargestNum=arr[0];
    for(let num of arr){
        if(num >largestNum){
            secondLargestNum = largestNum;
            largestNum = num;
        } else if (num > secondLargestNum && num < largestNum) {
            secondLargestNum = num;
        }
    }
    return secondLargestNum;
}
console.log("Second Largest Number: "+ secondLargest([1,2,3,4,5,45]));

// stringToArray
function stringToArray(str){
    return str.split(" ");
}
console.log("String to Array: ", stringToArray("I love programming."));

// mergeSortedArrays
function mergeSortedArrays(arr1,arr2){
    let mergeArr= arr1.concat(arr2);
    return mergeArr.sort((a, b) => a - b);
}

console.log("Merge & sorted Array: ", mergeSortedArrays([1,4,6],[2,3,5]));

// sumPositiveNumbers
function sumPositiveNumbers(arr){
    let sum= 0;
    for(let num of arr){
        if(num> 0){
            sum += num;
        }
    }
    return sum;
}
console.log("Sum of positve numbers: "+sumPositiveNumbers([-1,2,3,-6]));

// extractDomain
function extractDomain(url){
    let hostname = new URL(url).hostname;
    if(hostname.startsWith("www.")){
        hostname = hostname.slice(4);
    }
    return hostname;
}

console.log(extractDomain("https://www.google.com/search"));

// sumEvenNumbers
function sumEvenNumbers(arr){
    let sum = 0;
    for(let num of arr){
        if(num%2==0){
            sum += num;
        }
    }
    return sum;
}
console.log("Sum of Even Number: "+ sumEvenNumbers([2,3,4,6]));

// getDayOfWeek
function getDayOfWeek(dateS){
    let days = ["Saturday","Sunday","Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    let date = new Date(dateS);
    return days[date.getDay()];
}
console.log(getDayOfWeek(2025-10-1));

// largestEvenNumber
function largestEvenNumber(arr){
    let largestNum = arr[0];
    for(let num of arr){
        if(num%2==0 && num>largestNum){
            largestNum = num;
        }
    }
    return largestNum;
}
console.log("Largest even number: "+largestEvenNumber([2,3,4,6]));

// mergeObjects
function mergeObjects(obj1, obj2){
    return { ...obj1, ...obj2 };
}
console.log(mergeObjects(
    {
        name: "Aisha",
        fatherName: "Ijaz",
    },
    {
        course: "Web & App development",
    }));

// capitalizeFirstLetter
function capitalizeFirstLetter(str){
    return str.split("").map(word => word.charAt(0).toUpperCase() 
                    + word.slice(1).toLowerCase()).join("");
}
console.log(capitalizeFirstLetter("I love programming."));

// randomInteger
function randomInteger(max, min){
    let randomNum = Math.floor(Math.random() * (max - min+ 1))+min;
    return randomNum;
}
console.log("Random Integer number: " +randomInteger(10, 1));

// uniqueArray
function uniqueArray(arr) {
    let result = [];
    for (let num of arr) {
        if (!result.includes(num)) {
            result.push(num);
        }
    }
    return result;
}

console.log(uniqueArray([1, 2, 2, 3, 4, 4, 5]));

// isAnagram
function isAnagram(str1, str2){
    let s1 = str1.toLowerCase().split("").sort().join("");
    let s2 = str2.toLowerCase().split("").sort().join("");
    return s1 === s2;

}
console.log(isAnagram("listen","silent"));

// removeVowels
function removeVowels(str){
    return str.replace(/[aeiouAEIOU]/g, "");
}
console.log(removeVowels("Aisha"));

// getAge
function getAge(year){
    let currentYear= new Date().getFullYear();
    return currentYear-year;
}
console.log(getAge(2004));

// findMissingNumber
function findMissingNumber(arr){
    let n= arr.length + 1;
    let expectedSum = (n * (n + 1)) / 2;
    let actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}
console.log("Missing number in array: "+findMissingNumber([1,3,4,5]));

// countUppercase
function countUppercase(str){
    let count=0;
    for(let char of str){
        if(char>="A"&& char<="Z"){
        count++;
        }
    }
    return count;
}
console.log("Count uppercase: "+countUppercase("AiSha"));

// validateEmail
function validateEmail(email){
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}
console.log(validateEmail("aishaijaz@gmail.com"));

// toggleNavbar
function toggleNavbar(){
    let navbar = document.getElementById("navbar");
    navbar.classList.toggle("show"); 
}

// submitForm
function submitForm(){
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    if(email == "" && password== ""){
        alert("Please fill all the fields! ");
        return;
    }
    alert("Form submitted successfully!");
    document.getElementById("myForm").submit();
}

// addtocart
function addToCart(item){
    let cart = [];
    cart.push(item);
    document.getElementById("cartCount").innerText = cart.length;
    console.log("Cart Items:", cart);
}

// searchProducts
let products =["Apple", "Banana", "Orange", "Mango", "Grapes"];
    
function searchProducts(query){
    query = query.toLowerCase();
    return products.filter(product => product.toLowerCase().includes(query));
}
console.log(searchProducts("apple"));

// sortByPrice
let product = [
    { name: "Apple", price: 30 },
    { name: "Banana", price: 10 },
    { name: "Mango", price: 25 },
    { name: "Grapes", price: 20 }
];


function sortByPrice(arr) {
    return arr.sort((a, b) => a.price - b.price); 
}

console.log(sortByPrice(product));

// highlightText
function highlightText(keyword){
    let para = document.getElementById("text");
    let text = para.innerText;
    let regex = new RegExp(`(${keyword})`, "gi");
    para.innerHTML = text.replace(regex, '<span class="highlight">$1</span>');
}
highlightText("programming");

// validatePassword
function validatePassword(password) {
    let minLength = 8;
    let uppercase = /[A-Z]/;
    let lowercase = /[a-z]/;
    let number = /[0-9]/;
    let specialChar = /[!@#$%^&*(),.?":{}|<>]/;

    if(password.length < minLength){
        return "Password must be at least 8 characters long.";
    }
    if(!uppercase.test(password)){
        return "Password must contain at least one uppercase letter.";
    }
    if(!lowercase.test(password)){
        return "Password must contain at least one lowercase letter.";
    }
    if(!number.test(password)){
        return "Password must contain at least one number.";
    }
    if(!specialChar.test(password)){
        return "Password must contain at least one special character.";
    }

    return "Password is valid!";
}

console.log(validatePassword("Aisha123!"));  

// scrollToTop
function scrollToTop(){
    window.scrollTo({
        top: 0,
        behavior: "smooth" 
    });
}

// updateProfilePicture`
function updateProfilePicture() {
    let fileInput = document.getElementById("fileInput");
    let profilePic = document.getElementById("profilePic");

    if(fileInput.files && fileInput.files[0]) {
        let reader = new FileReader();

        reader.onload = function(e) {
            profilePic.src = e.target.result; 
        }

        reader.readAsDataURL(fileInput.files[0]); 
    } else {
        alert("Please select an image first!");
    }
}

// validatePhoneNumber
function validatePhoneNumber(number) {
    let pattern = /^[0-9]{11}$/;

    if(pattern.test(number)) {
        return "Phone number is valid!";
    } else {
        return "Invalid phone number! Must be 11 digits.";
    }
}

console.log(validatePhoneNumber("0300123457")); 

// getCurrentDateTime
function getCurrentDateTime(){
    let now = new Date();

    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, "0"); 
    let day = String(now.getDate()).padStart(2, "0");
    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}
console.log(getCurrentDateTime())

// generateRandomPassword
function generateRandomPassword(length = 8) {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let pass = "";
    for(let i=0; i<length; i++){
        pass += chars[Math.floor(Math.random() * chars.length)];
    }
    return pass;
}

console.log(generateRandomPassword(12));

// rotateArray
function rotateArray(arr, steps) {
    let n = arr.length;
    steps = steps % n; 
    return arr.slice(-steps).concat(arr.slice(0, n - steps));
}

console.log(rotateArray([1,2,3,4,5], 1)); 

// comparePasswords
function comparePasswords() {
    let pass = document.getElementById("password").value;
    let confirmPass = document.getElementById("confirmPassword").value;

    if(pass === "" || confirmPass === "") {
        alert("Please fill both password fields!");
        return false; // prevent form submission
    } else if(pass === confirmPass) {
        alert("Passwords match! Form submitted.");
        return true;  // allow form submission
    } else {
        alert("Passwords do not match! Please try again.");
        return false; // prevent form submission
    }
}

// isAdult
function isAdult(age){
    if(age>=18){
        return true;
    }else{
        return false;
    }
}
console.log(isAdult(18));

// concatStrings
function concatStrings(str1, str2){
    return str1 +" "+ str2;
}
console.log(concatStrings("Aisha", "Ijaz"));

// greetUser
function greetUser(name){
    return `Hello ${name}!`;
}
console.log(greetUser("Aisha"));

// squareNumber
function squareNumber(num){
    return num * num;
}
console.log(squareNumber(5));

// countChars
function countChars(str){
    let count = str.length;
    return count;
}
console.log(countChars("Aisha"));

// isString
function isString(input){
    return typeof input == "string";
}
console.log(isString(123));

// findMin
function findMin(arr){
    let min = arr[0];
    for(let i=0;i<arr.length; i++){
        if(arr[i]<min){
            min = arr[i];
        }
    }
    return min;
}
console.log("Min Number: "+ findMin([12,2,3,4]));

// splitString
function splitString(str){
    return str.split("");
}
console.log(splitString("Aisha"));

// removeLastElement
function removeLastElement(arr){
    return arr.slice(0, arr.length - 1);
}
console.log(removeLastElement(["Aisha","Ali","Huma"]));

// toggleCase
function toggleCase(str){
    let result = "";
    for(let char of str){
        if(char === char.toUpperCase()){
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    }
    return result;
}

console.log(toggleCase("Aisha"));

// countConsonants
function countConsonants(str){
    let consonants = "bcdefghjklmnpqrstvwxyzBCDEFGHJKLMNPQRTVWXYZ";
    let count = 0;
    for(let char of str){
        if(/[a-zA-Z]/.test(char) && consonants.includes(char)){
            count++;
        }
    }
    return count;
}
console.log("Number of Consonants in str: "+ countConsonants("Hello"));

// removeWhitespace
function removeWhitespace(str){
    return str.trim();
}
console.log(removeWhitespace("  Aisha   "));

// highlightSubstring
function highlightSubstring(str, subString){
    let regex = new RegExp(subString, "gi");
    return str.replace(regex, `<mark>${subString}</mark>`);
}
console.log(highlightSubstring("I love programming and i love coding.", "love"));

// formatCurrency
function formatCurrency(amount){
    return amount.toLocaleString("en-US", { 
        style: "currency", 
        currency: "PKR" 
    });
}
console.log(formatCurrency(2000));

// getElementById
function getElementById(id){
    return document.getElementById(id);

}
let element = getElementById("myPara");
console.log(element.innerText); 

// formatdate
function formatDate(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

let today = new Date();
console.log(formatDate(today)); 

// resizeElement
function resizeElement(elementId, width, height) {
    let element = document.getElementById(elementId);
    if (element) { 
        element.style.width = width + "px";
        element.style.height = height + "px";
    } else {
        console.log("Element not found!");
    }
}
resizeElement("myBox", 250, 150);

// flattenArray
function flattenArray(arr) {
    return arr.flat(Infinity);
}

console.log(flattenArray([1, [2, [3, [4]], 5]]));

