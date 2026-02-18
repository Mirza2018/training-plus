function outer() {
  let count = 0;

  function inner() {
    console.log(count);
    
    count++;
    // console.log(count);
  }

  return inner;
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
