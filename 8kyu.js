//In JavaScript, there is a special case where strict comparison of the same variable returns false! Try to find out what must be done to get such result!
function findStrangeValue() {
  let x = NaN;
  x === x;
  return x;
}
