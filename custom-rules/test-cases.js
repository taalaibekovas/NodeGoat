"use strict";

// Test 1: Hardcoded password
const password = "DemoOnly-NotARealPassword";

// Test 2: Dangerous eval
/* jshint evil: true */
function processInput(userInput) {
    return eval(userInput);
}
