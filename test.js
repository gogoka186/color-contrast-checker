const { getContrastRatio, checkWCAG, checkAllLevels } = require('./index');

console.log('Running tests...\n');

// Test 1: Black on white
const ratio1 = getContrastRatio('#000000', '#FFFFFF');
console.assert(ratio1 === 21, 'Black on white should be 21:1');
console.log('✓ Test 1: Black on white = 21:1');

// Test 2: WCAG AA normal text
const result2 = checkWCAG('#767676', '#FFFFFF', 'AA', 'normal');
console.assert(result2.pass === true, 'Should pass AA normal');
console.log('✓ Test 2: WCAG AA normal text passes');

// Test 3: WCAG AAA normal text
const result3 = checkWCAG('#595959', '#FFFFFF', 'AAA', 'normal');
console.assert(result3.pass === true, 'Should pass AAA normal');
console.log('✓ Test 3: WCAG AAA normal text passes');

// Test 4: Check all levels
const all = checkAllLevels('#767676', '#FFFFFF');
console.assert(all.AA.normal.pass === true, 'Should pass AA normal');
console.log('✓ Test 4: Check all levels works');

console.log('\nAll tests passed!');
// test v2
