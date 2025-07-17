#!/usr/bin/env node
// index.ts

//import { oneAction } from './one';
//import { twoAction } from './two';
import { oneAction, twoAction } from './index';

console.log('pkgA says Hello');
oneAction();
twoAction();
console.log('pkgA says Bye');
