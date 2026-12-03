function bingo(ticket, win){
  let countWins = 0;
  for (let i = 0; i < ticket.length; i++) {
    let str = ticket[i][0];
    let num = ticket[i][1];
​
    for(let k = 0; k < str.length; k++) {
      if (str.charCodeAt(k) === num){
        countWins++;
        break;
      }
    }
  }
  
  if (countWins >= win) return 'Winner!';
  else return 'Loser!';
}