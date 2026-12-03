function solution(str){
 let result = [];
  if (str.length % 2 === 1){
    str += '_';
  }
  for(let i = 0; i < str.length - 1; i+= 2) {
    let couple = str[i] + str[i + 1];
    result.push(couple);
  }
  return result;
}