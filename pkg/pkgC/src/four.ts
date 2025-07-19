// fourth.ts

import type { MySingleton } from 'pkgA';
import { subFourAction } from 'pkgA';

function fourAction(iSing: MySingleton) {
	//iSing.addElem('sun');
	//iSing.addElem('sea');
	//iSing.listElem();
	subFourAction('sand', iSing);
}

export { fourAction };
