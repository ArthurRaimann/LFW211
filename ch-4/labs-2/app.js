function f(n = 99) {
setTimeout(()=>{
  if (n === 0) throw Error();
debugger   
  f(n - 1);
},2000);
 
}
f();
