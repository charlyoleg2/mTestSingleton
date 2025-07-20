#!/usr/bin/env node
// index.ts

import { rawAction, rawAction2 } from './index';

console.log('pkgA says Hello');
rawAction('one-1');
rawAction2('one-2');
console.log('pkgA says Bye');
