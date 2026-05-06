//if..else and ternary operator
function saleHotdogs(n){
  if (n < 5){
    return n * 100
  }
  
  else if(n >= 5 && n < 10){
    return n * 95
  }
  
  else {
    return n * 90
  }
}

//Conditional statement -- switch
function howManydays(month) {
  switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;

    case 4:
    case 6:
    case 9:
    case 11:
      return 30;

    case 2:
      return 28;
  }
}

//Loop statement -- while and do..while
function padIt(str, n) {
  let i = 0;

  while (i < n) {
    if (i % 2 === 0) {
      str = "*" + str;   // add to left on even turns
    } else {
      str = str + "*";   // add to right on odd turns
    }
    i++;
  }

  return str;
}