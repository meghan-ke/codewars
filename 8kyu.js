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
