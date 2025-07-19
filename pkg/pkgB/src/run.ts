#!/usr/bin/env node
// run.ts

import { rawAction } from 'pkgA';
import { rawActionB } from './index';

console.log('pkgB-run says Hello');
rawAction('one');
rawActionB('two');
console.log('pkgB-run says Bye');
