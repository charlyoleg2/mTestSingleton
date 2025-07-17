#!/usr/bin/env node
// run.ts

import { oneAction, twoAction } from 'pkgA';
import { threeAction } from './index';

console.log('pkgB-run says Hello');
oneAction();
twoAction();
threeAction();
console.log('pkgB-run says Bye');
