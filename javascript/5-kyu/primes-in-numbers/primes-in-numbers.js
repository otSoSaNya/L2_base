function primeFactors(n){
  let result = "";
  let prime = 2;
  
  while (prime * prime <= n) {
    let count = 0;
    
    while  (n % prime === 0){
      n = n / prime;
      count++;
    }
    
    if (count === 1) {
      result += '(' + prime + ')'; 
    }
    else if (count > 1) {
      result += '(' + prime + "**" + count + ')';
    }
    prime++;
  }
  
  if (n > 1) {
    result += '(' + n + ')';
  }
  
  return result;
}