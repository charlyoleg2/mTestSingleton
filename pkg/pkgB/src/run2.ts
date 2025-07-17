#!/usr/bin/env node
// run2.ts

import { oneAction, twoAction } from 'pkgA';
import { threeAction } from './index';

console.log('pkgB-run2 says Hello');
threeAction();
oneAction();
twoAction();
console.log('pkgB-run2 says Bye');
