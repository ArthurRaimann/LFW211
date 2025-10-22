import { promisify } from "util";
const print = (err, contents) => {
  if (err) console.error(err);
  else console.log(contents);
};
const opA = (cb) => {
  setTimeout(() => {
    cb(null, "A");
  }, 500);
};
const opB = (cb) => {
  setTimeout(() => {
    cb(null, "B");
  }, 250);
};
const opC = (cb) => {
  setTimeout(() => {
    cb(null, "C");
  }, 125);
};

const pOpA = promisify(opA);
const pOpB = promisify(opB);
const pOpC = promisify(opC);

// run async functions in sequence

(async () => {
  try {
    for (const pOp of [pOpA, pOpB, pOpC]) {
      const val = await pOp();
      print(null, val);
    }
  } catch (err) {
    print(err);
  }
})();
