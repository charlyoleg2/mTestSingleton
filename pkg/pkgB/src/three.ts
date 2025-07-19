// three.ts

import { rawAction } from 'pkgA';

function rawActionB(iWord: string) {
	rawAction(`pkgB: ${iWord}`);
}

export { rawActionB };
