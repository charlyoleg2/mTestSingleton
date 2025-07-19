// three.ts

import { mSing, rawAction } from 'pkgA';

function threeAction() {
	mSing.addElem('white');
	mSing.addElem('dark white');
	mSing.listElem();
}

function rawActionB(iWord: string) {
	rawAction(`pkgB: ${iWord}`);
}


export { threeAction, rawActionB };
