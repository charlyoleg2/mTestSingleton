// one.ts

import { mSing } from './mySingleton';

function oneAction() {
	mSing.addElem('yellow');
	mSing.addElem('orange');
	mSing.listElem();
}

export { oneAction };
