// fourth.ts

import type { MySingleton } from 'pkgA';
import { subFourAction, mSing } from 'pkgA';

function fourAction(iSing: MySingleton) {
	//iSing.addElem('sun');
	//iSing.addElem('sea');
	//iSing.listElem();
	subFourAction('sand', iSing);
}

function fourAction2() {
	fourAction(mSing);
}

function rawActionC(iWord: string) {
	rawAction(`pkgC: ${iWord}`);
}

export { fourAction, fourAction2, rawActionC };
