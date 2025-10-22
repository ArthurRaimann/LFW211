"use strict";
const assert = require("assert");
const uppercase = require("./uppercase");

// Happy path
assert.equal(uppercase("abc"), "ABC", "should uppercase strings");

// Error case
assert.throws(() => uppercase(1), Error("input must be a string"));
