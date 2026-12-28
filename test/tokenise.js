var assert = require('assert')
var tokenise = require('../dev/jisp/tokenise')

function check(quote, count) {
  var slashes = new Array(count + 1).join('\\')
  var first = quote + 'a' + slashes + quote
  if (count % 2) first += ' b' + quote
  var second = quote + 'c' + quote
  assert.deepEqual(tokenise('(list ' + first + ' ' + second + ')'),
                   ['(', 'list', first, second, ')'])
}

for (var i = 0; i <= 6; i++) {
  check('"', i)
  check("'", i)
}
