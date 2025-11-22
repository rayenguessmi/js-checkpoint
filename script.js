function reverseString2(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}


function countCharacters(str) {
    return str.length;
}


function capitalizeWords(sentence) {
    let result = '';
    let capitalizeNext = true;
    
    for (let i = 0; i < sentence.length; i++) {
        if (capitalizeNext && sentence[i] !== ' ') {
            result += sentence[i].toUpperCase();
            capitalizeNext = false;
        } else {
            result += sentence[i];
        }
        
        if (sentence[i] === ' ') {
            capitalizeNext = true;
        }
    }
    
    return result;
}


function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}



function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}




function filterArray(arr, condition) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (condition(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}


function filterArray(arr, condition) {
    let filtered = [];
    for (let i = 0; i < arr.length; i++) {
        if (condition(arr[i])) {
            filtered.push(arr[i]);
        }
    }
    return filtered;
}



function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}



function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}



function fibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    
    let sequence = [0, 1];
    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i-1] + sequence[i-2]);
    }
    return sequence;
}