//Nimra Hanif
// 7/8/2026


//Task 1

/*Create an object `book` with:
- `title` (string), `author` (string), `isbn` (number), `isAvailable` (boolean)
- `genres` (array of at least 3 strings)
- `rating` (object with keys `stars` (1â€“5) and `totalReviews` (number))

Write a function `bookSummary(book)` that prints:
1. Title, author, and ISBN.
2. All genres joined into a single readable sentence, e.g., `"Genres: Fiction, Thriller, Mystery"`.
3. `"Highly Rated"` if `stars >= 4` and `totalReviews > 100`, else `"Average or Low Rated"`.
*/


//working
console.log("Task 1")
let Book={
title:"Diary of wimpy kid",
author:"Jeff Kinny",
isbn:12345,
isAvailable:true,
genre:["Funny","goofy","teens"],
rating:{
    stars:4.7,
    totalReviews:100
}
};

function  bookSummary(book){
console.log(book.title);
console.log(book.author);
console.log(book.isbn);


}
bookSummary(Book);
let i=0;
let line=" ";
for(i;i<Book.genre.length;i++){
    line.concat(" ",Book.genre[i])
    
}
console.log(line);


if(Book.rating.stars>=4 && Book.rating.totalReviews>100){
    console.log("Highly Rated")

}
else{
    console.log("Average or Low Rated")
}
console.log("  ")

console.log("Task 2")

/*## Task 2: Electricity Bill Slabs (Operators, Conditionals, Functions)

Write a function `calculateElectricityBill(units)` using this slab system:

| Units | Rate per unit |
|---|---|
| 0-100 | Rs. 5 |
| 101-300 | Rs. 8 |
| 301-600 | Rs. 12 |
| 600+ | Rs. 18 |

The bill should be calculated slab-wise (i.e., first 100 units at Rs. 5, next units at their respective rates), not the whole amount at one flat rate.

Handle invalid input (negative or non-numeric units) by returning `"Invalid units"`.

Test with at least 5 cases across different slabs plus one invalid case.
 */


//working

console.log("bill: ")
function calculateElectricityBill(units){
    
    let price;
    if(0<=units && units<=100){
        price=5;

        console.log(price*units)

    }
    if(101<=units && units<=300){
        price=8;
       console.log(price*units)
        
    }
    if(301<=units && units<=600){
        price=12;

         console.log(price*units)
    }
    if(units>600){
        price=18;

        console.log(price*units)
    }
     if(units<0){
        console.log("error")
    }

}

calculateElectricityBill(5)
calculateElectricityBill(105)
calculateElectricityBill(5000)
calculateElectricityBill(350)
calculateElectricityBill(-1)


//task 3
/*Write these functions:
1. `findLongestWord(sentence)` â†’ returns the longest word in a sentence.
2. `isPangram(str)` â†’ returns `true` if the string contains every letter of the alphabet at least once.
3. `toggleCase(str)` â†’ swaps the case of every character (`"Hello World"` â†’ `"hELLO wORLD"`).
4. `countOccurrences(str, char)` â†’ counts how many times a specific character appears in a string.

Test each with at least 2 example inputs.
 */


console.log(" ")
console.log("Task 3")

function findLongestWord(sentencee){
    let count=0;
    let count1=0;
    let sentence=sentencee.split(" ");

    for(let i=0; i<sentence.length; i++){
        count1=sentence[i].length;

        if(count1>count){
            count=count1;
        }
    }

    for(let x=0; x<sentence.length; x++){
        if(count==sentence[x].length){
            console.log(sentence[x]);
        }
    }
}

let sentence1="returns the longest word in a sentence";
let sentence2="My name is Nimra";

findLongestWord(sentence1);
findLongestWord(sentence2);

//working
function  isPangram(str){
    
console.log(str.includes("a") && str.includes("b") && str.includes("c") && str.includes("d") && str.includes("e") && str.includes("f") && str.includes("g") && str.includes("h") && str.includes("i") && str.includes("j") && str.includes("k") && str.includes("l") && str.includes("m") && str.includes("n") && str.includes("o") && str.includes("p") && str.includes("q") && str.includes("r") && str.includes("s") && str.includes("t") && str.includes("u") && str.includes("v") && str.includes("w") && str.includes("x") && str.includes("y")&&str.includes("z") )
 }
let str1="abcdefghijklmnopqrstuvwxyz";
let str2="ajs"
isPangram(str1)
isPangram(str2)

function  toggleCase(str){
let g=0
let result="";
 for(g;g<str.length;g++){
   
if(str[g]==("a") || str[g]==("b") || str[g]==("c") || str[g]==("d") || str[g]==("e") || str[g]==("f") || str[g]==("g") || str[g]==("h") || str[g]==("i") || str[g]==("j") || str[g]==("k") || str[g]==("l") || str[g]==("m") || str[g]==("n") || str[g]==("o") || str[g]==("p") || str[g]==("q") || str[g]==("r") || str[g]==("s") || str[g]==("t") || str[g]==("u") || str[g]==("v") || str[g]==("w") || str[g]==("x") || str[g]==("y")||str[g]==("z") )
{ 
result=result+str[g].toUpperCase();
  
   
}
 else if(str[g]==("A") || str[g]==("B") || str[g]==("C") || str[g]==("D") || str[g]==("E") || str[g]==("F") || str[g]==("G") || str[g]==("H") || str[g]==("I") || str[g]==("J") || str[g]==("K") || str[g]==("L") || str[g]==("M") || str[g]==("N") || str[g]==("O") || str[g]==("P") || str[g]==("Q") || str[g]==("R") || str[g]==("S") || str[g]==("T") || str[g]==("U") || str[g]==("V") || str[g]==("W") || str[g]==("X") || str[g]==("Y")||str[g]==("Z") )
{  
    result=result+str[g].toLowerCase();
      
}
    }
 console.log(result);
}
let string2="Hello World";
let string3="Nimra Haniff";
toggleCase(string2)
toggleCase(string3)
// working 
function  countOccurrences(strr1, char){
    let counting=0;
    for(let p=0;p<strr1.length;p++){
        if(strr1[p]==char){
            counting++
        }
    }
    console.log(counting)
}
let strr2="how many times it is "
countOccurrences(strr2, "i")
let strr3="heyy"
countOccurrences(strr3, "x")




//task 4
/*## Task 4: Exam Scores Analytics (Arrays, Loops, Functions)

Given:
```javascript
const scores = [56, 78, 92, 45, 88, 63, 71, 39, 95, 82];
```

Write functions (using loops):
1. `highestScore(arr)` â†’ returns the highest score.
2. `lowestScore(arr)` â†’ returns the lowest score.
3. `passCount(arr, passMark)` â†’ returns how many scores are at or above the pass mark.
4. `findFailingScores(arr, passMark)` â†’ returns a new array of all scores below the pass mark.
5. `findMedian(arr)` â†’ returns the median value of the array (careful â€” sort it first, and handle both even and odd length arrays).
 */
// working 

console.log("  ")
console.log("Task 4")
const scores = [56, 78, 92, 45, 88, 63, 71, 39, 95, 82]
function highestScore(scores1){
    let max=0
    for(let m=0; m<scores1.length;m++){
        if(scores1[m]>max){
            max=scores1[m]
        }

    }
console.log("highest:",max)
}
function lowestScore(scores1){
 let min=scores[0]
    for(let m=0; m<scores1.length;m++){
        if(scores1[m]<min){
            min=scores1[m]
        }
          }
console.log("lowest:",min)
}
function passCount(scores1, passMark){

    let count=0;
    for(let m=0; m<scores1.length;m++){
        if(scores1[m]>=passMark){
            count++
        }
   
          }     console.log(count)

}
function findFailingScores(scores1, passMark){
 let count=0;
 let arr=[]
 let i=0;
    for(let m=0; m<scores1.length;m++){
        if(scores1[m]<=passMark){
            count=scores1[m]
            arr[i]=(count)
            i++;
        }
       
   
          } 
           console.log(arr)

}
function findMedian(scores1){
    let index;
    let index2;
    if(scores1.length%2==1){
        index=scores1.length+1/2
        console.log(scores1[index])
        

    }
     if(scores1.length%2==0){
        index=scores1.length/2
        index2=index-1;
        console.log((scores[index]+scores[index2])/2)
        

    }


}
let passMark=50

highestScore(scores)
lowestScore(scores)
passCount(scores, passMark)
findFailingScores(scores, passMark)
findMedian(scores)
// task 5
/* ## Task 5: Grocery Store Checkout (Objects, Arrays, Loops, Functions)

```javascript
const basket = [
  { item: "Rice", price: 180, qty: 2 },
  { item: "Milk", price: 120, qty: 3 },
  { item: "Eggs", price: 20, qty: 12 },
  { item: "Bread", price: 90, qty: 2 }
];
```

Write `generateInvoice(basket)` that:
1. Prints each item like: `Rice  x2  =  Rs. 360`
2. Calculates the subtotal.
3. If subtotal exceeds Rs. 1000, apply a flat Rs. 100 loyalty discount.
4. Adds a 2% packaging fee to whatever remains after the discount.
5. Prints the final payable amount clearly with a breakdown (subtotal, discount, fee, total).
*/
console.log(" ")
console.log("Task 5")
const basket = [
  { item: "Rice", price: 180, qty: 2 },
  { item: "Milk", price: 120, qty: 3 },
  { item: "Eggs", price: 20, qty: 12 },
  { item: "Bread", price: 90, qty: 2 }
];

function generateInvoice(basket){
for(let i=0;i<basket.length;i++){
    console.log(basket[i].item,'x',basket[i].qty,'=',basket[i].price*basket[i].qty)}
}
 generateInvoice(basket)
  let totalll=0
 for(let i=0;i<basket.length;i++){
  
    totalll=totalll+basket[i].price*basket[i].qty}
console.log(totalll)
if (totalll>1000){
    totalll=totalll-100
    console.log(totalll)
}
totalll=totalll*0.2+totalll
console.log(totalll)

/* ## Task 6: Number Patterns (Loops, Operators, Functions) â€” Bonus / Challenge

Write `isPerfectNumber(num)` â€” a number is "perfect" if the sum of its proper divisors (excluding itself) equals the number (e.g., 6 = 1+2+3).

Write `perfectNumbersInRange(start, end)` that returns all perfect numbers between `start` and `end`.

Finally, write `fibonacciUpTo(limit)` that returns an array of Fibonacci numbers up to (and not exceeding) `limit`.
*/

console.log(" ")
console.log("Task 6")
function isPerfectNumber(num){
    let i=1;
    let sum=0
    while(i<num){
    if(num%i==0){
        sum=sum+i}
        i++}
    if (sum==num){
        console.log(num,': perfNumber')
    }
}

function perfectNumbersInRange(start, end){
    for(let i=start;i<=end;i++){
        isPerfectNumber(i)
    }
}
function fibonacciUpTo(limit){
array=[0,1]
let index1=0;
let index2=1;
sum=index1+index2
let i=sum;
while(i<limit){
sum=index1+index2
array.push(sum)
 i=sum;
 index1++
 index2++
}
console.log(array)

}

isPerfectNumber(6)
perfectNumbersInRange(6,90)
fibonacciUpTo(100)