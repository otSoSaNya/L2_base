function hexStringToRGB(hexString) {
  let hexNumStr = hexString.replace('#', '');
  let r = parseInt(hexNumStr.slice(0, 2), 16);
  let g = parseInt(hexNumStr.slice(2, 4), 16);
  let b = parseInt(hexNumStr.slice(4, 6), 16);
  return { r, g, b };
}