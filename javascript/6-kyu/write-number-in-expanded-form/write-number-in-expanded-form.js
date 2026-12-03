function expandedForm(num) {
  let result = "";
  let str = String(num);
  for (let i = 0; i < str.length; i++){
    if (str[i] !== '0'){
      let piece = str[i];
      for(let j = 0; j < str.length - i - 1; j++){
        piece += '0';
      }
      if (result !== ""){
        result += " + ";
      }
      result += piece;
    }
  }
  
  return result;
}