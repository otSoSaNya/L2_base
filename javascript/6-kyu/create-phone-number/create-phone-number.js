function createPhoneNumber(numbers){
  let smth = numbers.join('');
  return `(${smth.slice(0,3)}) ${smth.slice(3,6)}-${smth.slice(6,)}`;
}