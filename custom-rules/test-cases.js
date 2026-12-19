// Test 1: Hardcoded password
const password = "DemoOnly-NotARealPassword";

// Test 2: Dangerous eval
function processInput(userInput) {
    return eval(userInput);
}
