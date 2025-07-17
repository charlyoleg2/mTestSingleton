// two.ts

import { mSing } from './mySingleton';

function twoAction() {
	mSing.addElem('green');
	mSing.addElem('black');
	mSing.listElem();
}

export { twoAction };
