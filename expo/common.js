import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export const url = "https://test.com";

export const x = () => {
  return ruppee * 0.9;
};

var y = 20;
var message2 = "I am exported";
// export default message2;
// let a;

// export default let a = 1;
// export default var a, b, c;
var a = 1;

// var b = 1;
// export default { b, a };
export var c = 1;
export var d = 1,
  e = 2,
  f = 3;
