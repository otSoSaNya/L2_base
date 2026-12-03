function findMissing(list) {  
  const d = (list[list.length - 1] - list[0]) / list.length;
  for (let i = 1; i < list.length; i++) {
    if (list[i] - list[i-1] !== d)
      return list[i-1] + d;
  }
}