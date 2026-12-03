function hasTwoCubeSums(n) {
  let count = 0;
  let k = Math.round(Math.pow(n, 1.0/3.0)) + 1;
  for (let i = 1; i <= k; i++)
  {
    for (let j = i; j <= k; j++)
    {
      if (i**3 + j**3 === n)
      {
        count++;
        if (count == 2) return true;
      }
      else if(i**3 + j**3 > n) break;
    }
  }
  return false;
}