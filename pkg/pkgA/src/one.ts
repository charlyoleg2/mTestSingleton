// one.ts

import { mSing } from './mySingleton';

function oneAction() {
	mSing.addElem('yellow');
	mSing.addElem('orange');
	mSing.listElem();
}

function rawAction(iWord: string) {
	mSing.addElem(iWord);
	mSing.listElem();
}

export { oneAction, rawAction };
