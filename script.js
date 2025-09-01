function factorial(n) {
  if (n < 1 || n > 12) {
    throw new RangeError("out of range n must be between 1 and 12");
  } else {
    let result = 1;
    for (let i = 1; i <= n; i++) {
      result = result * i;
    }
    return result;
  }
}

console.log(factorial(10));
