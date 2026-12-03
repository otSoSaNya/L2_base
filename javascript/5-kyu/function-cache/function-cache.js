function cache(func) {
  let storage = new Map();
  
  return function(...args){
    let key = JSON.stringify(args);
  
  if (storage.has(key)) return storage.get(key);
  
  const res = func.apply(this, args);
  storage.set(key, res);
  return res;
  }
}