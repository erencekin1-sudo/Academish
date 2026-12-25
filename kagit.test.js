// node kagit.test.js — silginin hangi çizgiye değdiği
const assert = require('assert');
const { yakin } = require('./kagit.js');

const cizgi = [0, 0, 100, 0, 100, 100];
assert(yakin(cizgi, 50, 10, 12), 'iki nokta arasındaki parçaya değer');
assert(yakin(cizgi, 100, 110, 12), 'uç noktaya değer');
assert(!yakin(cizgi, 50, 30, 12), 'uzaktaki çizgiye değmez');
assert(!yakin(cizgi, 150, 0, 12), 'parçanın uzantısı sayılmaz');
assert(yakin([5, 5], 10, 5, 12) && !yakin([5, 5], 30, 5, 12), 'tek nokta da silinir');
assert(!yakin([], 0, 0, 12));
console.log('kagit testleri geçti');
