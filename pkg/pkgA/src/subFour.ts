// fourth.ts

import type { MySingleton } from './mySingleton';

function subFourAction(word: string, iSing: MySingleton) {
	iSing.addElem(word);
	iSing.listElem();
}

export { subFourAction };
