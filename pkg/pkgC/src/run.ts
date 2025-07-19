#!/usr/bin/env node
// run.ts

import { rawAction } from 'pkgA';
import { rawActionB } from 'pkgB';
import { rawActionC } from './index';

console.log('pkgC-run says Hello');
rawAction('one');
rawActionB('two');
rawActionC('three');
console.log('two is missing in the list: this is the singleton issue with 3 packages');
console.log('pkgC-run says Bye');
