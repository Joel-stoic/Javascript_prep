const palidrome='radar'

function isPalindrome(name) {
    const reversed = name.split('').reverse().join('');
    return name === reversed ? "It is a Palindrome" : "It is not";
}


const checkPalindrom=isPalindrome(palidrome)
console.log(checkPalindrom)


