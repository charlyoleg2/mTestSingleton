#!/usr/bin/env node
// run.ts

import { fourAction } from 'pkgC';
import { oneAction, mSing } from 'pkgA';

console.log('pkgD-run says Hello');
//oneAction();
fourAction(mSing);
oneAction();
console.log('pkgD-run says Bye');
