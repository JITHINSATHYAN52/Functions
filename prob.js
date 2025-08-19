// write a function to find largest of 3 numbers

const largestNum = (num1, num2, num3) => {
  if (num1 > num2 && num1 > num3) {
    console.log("num1 is greater");
  } else if (num2 > num1 && num2 > num3) {
    console.log(num2, "is largest");
  } else if (num3 > num1 && num3 > num2) {
    console.log(num3, "is largest");
  } else {
    console.log("invalid entry");
  }
};
largestNum(1, 2, 3);
