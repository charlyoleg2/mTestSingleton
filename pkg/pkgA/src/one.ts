// one.ts

import { mSing } from './mySingleton';

function rawAction(iWord: string) {
	mSing.addElem(iWord);
	mSing.listElem();
}

export { rawAction };
