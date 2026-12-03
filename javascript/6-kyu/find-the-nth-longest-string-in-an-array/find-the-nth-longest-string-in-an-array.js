function longest(arr, n) {
  let usedW = new Array(arr.length).fill(false);
  let result = "";
  
  for (let i = 0; i < n; i++){
    let w = -1;
    
    for (let j = 0; j < arr.length; j++) {
      if (usedW[j] === true) continue;
      if (w === -1 || arr[j].length > arr[w].length) {
        w = j;
      }
    }
    usedW[w] = true;
    result = arr[w];
  }
  return result;
}