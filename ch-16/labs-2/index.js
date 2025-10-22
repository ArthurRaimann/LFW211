const assert = require("assert");
const store = require("./store");

store(Buffer.from("hello"), (err, res) => {
  assert.ifError(err);
  assert.strictEqual(typeof res.id, "string");
  assert.strictEqual(res.id.length, 4);
});
