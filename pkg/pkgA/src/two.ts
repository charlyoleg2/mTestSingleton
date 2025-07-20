// two.ts

import { mSing } from './mySingleton';

function rawAction2(iWord: string) {
	mSing.addElem(iWord);
	mSing.listElem();
}

export { rawAction2 };
