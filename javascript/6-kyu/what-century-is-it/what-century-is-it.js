function whatCentury(year)
{
  let rawCentury = Math.ceil(year / 100);
  let lastTwo = rawCentury % 100;
  let lastOne = lastTwo % 10;
  let ending = "th";
  if (11 <= lastTwo && lastTwo <= 13) ending = "th"; 
  else
    {
      if (lastOne === 1) ending = "st";
      else if (lastOne === 2) ending = "nd";
      else if (lastOne === 3) ending = "rd";
    }
return rawCentury + ending;
}