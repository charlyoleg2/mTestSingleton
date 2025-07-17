#!/usr/bin/env node
// index.ts

import { oneAction, twoAction } from 'pkgA';
import { threeAction } from './index';

console.log('pkgB says Hello');
oneAction();
twoAction();
threeAction();
console.log('pkgB says Bye');
