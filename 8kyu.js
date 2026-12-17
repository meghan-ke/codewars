//In JavaScript, there is a special case where strict comparison of the same variable returns false! Try to find out what must be done to get such result!
function findStrangeValue() {
  let x = NaN;
  x === x;
  return x;
}

//Sum without highest and lowest number(Kata 2)
function sumArray(array) {
  if ( array === null || array === undefined || array.length < 3){
    return 0;
  }
  else {
    var list = array.toSorted((a, b) =>  a - b );
    var sum = 0;
    for ( var i = 1; i < list.length - 1; i++){
     sum += list[i];
    }
  }
 return sum;
}

// Flick Switch
function flickSwitch(arr){
  var newArray = [];
  var state = true;
  for ( i = 0; i < arr.length; i++){
    if (arr[i] === "flick"){
      state = !state;
  }
    newArray.push(state);
 }
  return newArray;
  
}

//Is the string uppercase?
String.prototype.isUpperCase = function() {
  // your code here
  return String(this) === this.toUpperCase() 
}

// Convert a Boolean to a String
function booleanToString(b){
  //your code here
  return b.toString();
}

// Sum The Strings
function sumStr(a,b) {
  var nonNumber = "";
  if (a && b){
    var sum = Number(a) + Number(b);
    return String(sum);
  }
  else if ( a === nonNumber && b){
    return b;
  }
  else if ( a && b === nonNumber){
    return a;
  }
  else {
    return 0;
  }

}

//101 Dalmatians - squash the bugs, not the dogs!
function howManyDalmatians(number) {
  var dogs = ["Hardly any", "More than a handful!", "Woah that's a lot of dogs!", "101 DALMATIANS!!!"];
  
  var respond = number <= 10 ? dogs[0] : number <= 50 ? dogs[1] : number === 101 ? dogs[3] : dogs[2];
  
  return respond;
} 

// Do I get a bonus?
function bonusTime(salary, bonus) {
  if (bonus){
    salary = salary * 10;
    return "£" + String(salary);
  } else{
    return "£" + String(salary);
  }
}

//Price of Mangoes
function mango(quantity, price){
  var free = 0;
  for ( i = 1; i <= quantity; i++){
    if ( i % 3 === 0){
       free += 1;
    }
  }
  var paid = quantity - free;
  var total = paid * price;
  return total;
}

//The 'if' function
function _if(bool, func1, func2) {
  // ...
  if (bool){
    func1();
  } else{
    func2();
  } 
}

//Find numbers which are divisible by given number
function divisibleBy(numbers, divisor){
var newArray = [];
  numbers.forEach(function(num){
    if(num % divisor === 0){
      return newArray.push(num);
    }
  }) ?? 0;
  return newArray;
}

//Beginner Series #1 School Paperwork
function paperwork(n, m) {
  let total ;
  if ( n <= 0 || m <= 0){
    return 0;
  } else {
    total = n * m;
  }
  return total;
}

//A Needle in the Haystack
function findNeedle(haystack) {
  var result;
  haystack.forEach(function(item, index){
    if ( item === "needle"){
       result = `found the needle at position ${index}`;
    }
  });
  return result;
}

//Reversed Words
function reverseWords(str){
  let newStr = str.split(" ");
  let str2 = [];
  for ( i = newStr.length -1; i >= 0; i--){
    str2.push(newStr[i]);
  }
  
  return str2.join(" ");
}

//Exclusive "or" (xor) Logical Operator
function xor(a, b) {
  return ( a === true && b === false) ? true : 
  ( a === false && b === true) ? true : false;
}
//MakeUpperCase
function makeUpperCase(str) {
  return str.toUpperCase();
}

//Online RPG: player to qualifying stage?
function playerRankUp (points) {
  if ( points >= 100){
    return "Well done! You have advanced to the qualifying stage. Win 2 out of your next 3 games to rank up.";
  } else {
    return false;
  }
}
//Will there be enough space?
function enough(cap, on, wait) {
  var left ;
  left = cap - on ;
  if ( left === 0){
    return wait;
  } else if ( left >= wait){
    return 0;
  } else {
    return Math.abs(left - wait);
  }
}
//Swap Values
function swapValues(arguments) {
//     const args = [...arguments];
    const temp = arguments[0];
    arguments[0] = arguments[1];
    arguments[1] = temp;
  return arguments;
}
//Well of Ideas - Easy Version
function well(x){
  let Good = x.filter(function(word) {
    return word === 'good';
  });
  return (Good.length === 0) ? 'Fail!' : 
  (Good.length <= 2) ? 'Publish!' : 'I smell a series!';
}
//Rock Paper Scissors!
const rps = (p1, p2) => {
  if ( p1 === p2){
    return "Draw!";
  }
 if (
   ( p1 === "rock" && p2 === "scissors") ||
   ( p1 === "scissors" && p2 === "paper") ||
   ( p1 === "paper" && p2 === "rock")
 ) {
   return "Player 1 won!";
 } else {
   return "Player 2 won!";
 }
  
};
//Is he gonna survive?
function hero(bullets, dragons){
  if ( bullets >= 2 * dragons){
    return true;
  } else {
    return false;
  }
}
//Who ate the cookie?
function cookie(x){
  if ( typeof(x) === "string"){
    return 'Who ate the last cookie? It was Zach!';
  } else if ( typeof(x) === "number"){
    return 'Who ate the last cookie? It was Monica!';
  } else {
    return 'Who ate the last cookie? It was the dog!';
  }
}
//Return the day
function whatday(num) { 

  switch (num){
      case 1:
        return 'Sunday';
        break;
      case 2:
        return 'Monday';
        break;
      case 3:
        return 'Tuesday';
        break;
      case 4:
        return 'Wednesday';
        break;
      case 5:
        return 'Thursday';
        break;
      case 6: 
        return 'Friday';
        break;
      case 7: 
        return 'Saturday';
        break;
      default:
        return 'Wrong, please enter a number between 1 and 7';
  }

}
//Evil or Odious
function evil(n) {
    var binary = n.toString(2);
  
    var ones = Array.from(binary).reduce((acc, currentItem) => {
      return acc + Number(currentItem);
      }, 0);
  if ( ones % 2 === 0){
    return "It's Evil!";
  } else {
    return "It's Odious!";
  }
}
//Rock Off!
function solve(a, b) {

var aliceBand = 0;
var bobBand = 0;
  a.forEach(function(alice, index, array){
    if (array[index] > b[index]){
      aliceBand += 1;
    } else if (array[index] < b[index]){
      bobBand += 1;
    } 
  });
  
  
  if (aliceBand > bobBand){
    return `${aliceBand}, ${bobBand}: Alice made "Kurt" proud!`;
  } else if ( aliceBand < bobBand){
    return `${aliceBand}, ${bobBand}: Bob made "Jeff" proud!`;
  } else {
    return `${aliceBand}, ${bobBand}: that looks like a "draw"! Rock on!`;
  }

}
