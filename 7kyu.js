//Tidy Number 
function tidyNumber(n){
    if ( n === undefined || n === null){
      return true;
    }
    var num = Array.from(n.toString());
    for ( var i = 0; i < num.length; i++){
     if ( Number(num[i]) > Number(num[i+1])){
      return false;
     } 
    }
    return true;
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
//Simple Sequence Validator
function validateSequence(x) { 
  var difference = x[1] - x[0];
  var valid = true;
  x.forEach(function(item, index, array){
    if ( index < array.length -1){
      if ( array[index +1] - item !== difference){
        valid = false;
     }
    }
  
  });
  return valid;
}
//Redacted!
function redacted(doc1, doc2) {
  var result = true;

    if (doc1.length !== doc2.length) {
        return false;
    }

    for (var i = 0; i < doc2.length; i++) {
        if (doc1[i] === 'X') {
            continue;
        }

        if (doc1[i] !== doc2[i]) {
            result = false;
            break;
        }
    }

    return result;
}
