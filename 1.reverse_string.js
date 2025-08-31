const originalStringg='hello'

const resversed=originalString.split('').reverse().join('')


console.log(resversed)


const originalString='Hello'

function reverse(name){
    let reversal=''
    for(let i = name.length -1 ; i >=0 ;i--){
        reversal+=name[i]
    }
    return reversal
}

const reverseString=reverse(originalString)
console.log(reverseString)