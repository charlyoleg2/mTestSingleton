#!/usr/bin/env node
// run.ts

import { rawAction } from 'pkgA';
import { rawActionB } from 'pkgB';
import { rawActionC } from './index';

console.log('pkgC-run says Hello');
rawAction('one');
rawActionB('two');
rawActionC('three');
console.log('pkgC-run says Bye');
