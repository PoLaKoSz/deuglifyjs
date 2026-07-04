const deuglify = require('../lib/deuglify');

describe('deuglify', () => {
  test('should split variable declaration', () => {
    const source = `var a,b`

    const actual = deuglify.deuglify(source).code

    const expected =
`var a__q;
var b__w;`;
    expect(actual).toBe(expected)
  })

  test('should expand && logical expression into if statement', () => {
    const source = `(function(){})()&&(function(){})()`

    const actual = deuglify.deuglify(source).code

    const expected =
`if (function () {}()) {
  (function () {})();
}`;
    expect(actual).toBe(expected)
  })

  test('should expand || logical expression into if statement', () => {
    const source = `(function(){})()||(function(){})()`

    const actual = deuglify.deuglify(source).code

    const expected =
`if (!function () {}()) {
  (function () {})();
}`;
    expect(actual).toBe(expected)
  })

  test('should expand conditional expression into if statement', () => {
    const source = `(function(){})()?function(){}():function(){}()`

    const actual = deuglify.deuglify(source).code

    const expected =
`if (function () {}()) {
  (function () {})();
} else {
  (function () {})();
}`;
    expect(actual).toBe(expected)
  })

  test('should transform !0 to true', () => {
    const source = `!0`

    const actual = deuglify.deuglify(source).code

    expect(actual).toBe('true;')
  })

  test('should transform !1 to false', () => {
    const source = `!1`

    const actual = deuglify.deuglify(source).code

    expect(actual).toBe('false;')
  })

  test('should expand expression in else statement into a seperate declaration', () => {
    const source = `if(0){}else(function(){})`

    const actual = deuglify.deuglify(source).code

    const expected =
`if (0) {} else {
  (function () {});
}`
    expect(actual).toBe(expected)
  })

  test('should expand expression in if statement into a seperate declaration', () => {
    const source = `if(0)(function(){})`

    const actual = deuglify.deuglify(source).code

    const expected =
`if (0) {
  (function () {});
}`
    expect(actual).toBe(expected)
  })

  test('should move irrelevant variable delcaration out of for statemet init expression', () => {
    const source = `for(var a=10,b,i=0;i<10;i++) {}`

    const actual = deuglify.deuglify(source).code

    const expected =
`var a__q = 10;
var b__w;

for (var i__e = 0; i__e < 10; i__e++) {}`
    expect(actual).toBe(expected)
  })

  test('should wrap while loop statment within curly braces', () => {
    const source = `while(true)continue`

    const actual = deuglify.deuglify(source).code

    const expected =
`while (true) {
  continue;
}`
    expect(actual).toBe(expected)
  })

  test('should wrap for in loop statment within curly braces', () => {
    const source = `for(var i in[])continue`

    const actual = deuglify.deuglify(source).code

    const expected =
`for (var i__q in []) {
  continue;
}`
    expect(actual).toBe(expected)
  })

  test('should wrap for of loop statment within curly braces', () => {
    const source = `for(var i of[])continue`

    const actual = deuglify.deuglify(source).code

    const expected =
`for (var i__q of []) {
  continue;
}`
    expect(actual).toBe(expected)
  })

  test('should break up sequence statement within return statement to multiple lines', () => {
    const source = `function a(){return a=1,i++;}`

    const actual = deuglify.deuglify(source).code

    const expected =
`function a__q() {
  a__q = 1;
  return i++;
}`
    expect(actual).toBe(expected)
  })

  test('should break up conditional statement within return statement to multiple if statements', () => {
    const source = `function a(){return a?true:false}`

    const actual = deuglify.deuglify(source).code

    const expected =
`function a__q() {
  if (a__q) {
    return true;
  }

  return false;
}`
    expect(actual).toBe(expected)
  })

  test('should break up logical expression within return statement to multiple if statements', () => {
    const source = `function a(){return a&&b}`

    const actual = deuglify.deuglify(source).code

    const expected =
`function a__q() {
  if (a__q) {
    return b;
  }

  return false;
}`
    expect(actual).toBe(expected)
  })

  test('should expand sequence expression into seperate statement', () => {
    const source = `i=0,i++`

    const actual = deuglify.deuglify(source).code

    const expected =
`i = 0;
i++;`
    expect(actual).toBe(expected)
  })
})
