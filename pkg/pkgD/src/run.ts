#!/usr/bin/env node
// run.ts

import { fourAction2 } from 'pkgC';
import { oneAction, mSing } from 'pkgA';

console.log('pkgD-run says Hello');
mSing.addElem('elem pkgD');
//oneAction();
//fourAction(mSing);
fourAction2(); // issue: 'sand' is added in another singleton
oneAction();
mSing.listElem();
console.log('pkgD-run says Bye');
