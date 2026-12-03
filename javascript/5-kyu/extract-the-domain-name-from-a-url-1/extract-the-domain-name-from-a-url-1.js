function domainName(url){
  url = url.replace("http://", "");
  url = url.replace("https://", "");
  url = url.replace("www.", "");
  
  let arr = url.split('.');
  return arr[0];
}