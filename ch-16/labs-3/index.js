const assert = require("assert");
const store = require("./store");

assert.doesNotReject(store(Buffer.from("hello")));

assert.rejects(store("hello"), Error("input must be a buffer"));

// id should be 4 characters long
async function testIdLength() {
  const res = await store(Buffer.from("test"));
  assert.equal(res.id.length, 4);
}

testIdLength();
