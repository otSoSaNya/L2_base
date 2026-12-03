function toWeirdCase(string){
  let result = "";
  let local_i = 0;
  
  for (let i = 0; i < string.length; i++){
    let c = string[i];
    if (c === " "){
      result += " ";
      local_i = -1;
    }
    else {
      if (local_i % 2 === 0) result += c.toUpperCase();
      else result += c.toLowerCase();
    }
    local_i++;
  }
  
  return result;
}