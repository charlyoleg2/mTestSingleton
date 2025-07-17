// three.ts

import { mSing } from 'pkgA';

function threeAction() {
	mSing.addElem('white');
	mSing.addElem('dark white');
	mSing.listElem();
}

export { threeAction };
