// fourth.ts

import type { MySingleton } from 'pkgA';

function fourAction(iSing: MySingleton) {
	iSing.addElem('sun');
	iSing.addElem('sea');
	iSing.listElem();
}

export { fourAction };
