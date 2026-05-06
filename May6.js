// Loop statement -- for 

function pickIt(arr){
    let odd = [], even = [];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] % 2 === 0) {
        even.push(arr[i]);
      } else {
        odd.push(arr[i]);
      }
    }
    return [odd, even];
}

// Loop statement -- break, continue 
function grabDoll(dolls){
    var bag = [];
    for (i = 0; i < dolls.length; i++){
        if((dolls[i] === "Hello Kitty") || (dolls[i] === "Barbie doll")){
            bag.push(dolls[i]);
        }
        else{
            continue;
        }
        if(bag.length === 3){
            break;
        }
    }
    return bag;
}

