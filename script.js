var a=20;
console.log(a)
a=30
console.log(a)
let b=20
console.log(b)
b=90
console.log(b)


console.log(typeof(a))

//function
var global=10;
function test(){
    let local=80
    console.log(local)
    console.log(global)
console.log("hello")
}

test();
//in js the scope of local variable is not limited to the function only 

let n1=10
let n2=20
let n3=n1+n2
console.log(`the result is ${n3}`)



let num=27


function checkPrime(number){
let counter=0
for(let i=1;i<number;i++){
    if(number%i==0){
        counter++
    }
}
if(counter==2){
    console.log(`the number${number} is prime`)
}
else{
    console.log(`the number${number} is  not prime`)
}

}

const result=parseInt(prompt("enter num"))
checkPrime(result)
//palindrome
//armstrong
//countletters in word
//vowel count


function checkPalindrome(name){
    //convert string into char array
    let arr=name.split("")//['m','a','d','a','m'].
    //then do the reverse
    //- Reverses the array.
// - Result: ['m','a','d','a','m'].
    let rev=arr.reverse().join("")
    //join join("")
// - Converts the array back into a string.
// - Result: "madam".
    let answer=false;
    //store it in reverse order
    //check equality 
    //return  boolean 
    if(name==rev){
        answer= true;
    }
    return answer;
}

console.log(checkPalindrome("madam"))