function wave(str){
  let result = [];
  
  for (let i = 0; i < str.length; i++){
    if (str[i] === ' ') continue;
    
    let c = str[i].toUpperCase();
    let new_stroke = str.slice(0, i) + c + str.slice(i+1, str.length);
    
    result.push(new_stroke);
  }
  
  return result;
}