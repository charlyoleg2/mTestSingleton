#!/usr/bin/env node
// index.ts

import { rawAction } from './index';

console.log('pkgA says Hello');
rawAction('one-1');
rawAction('one-2');
console.log('pkgA says Bye');
