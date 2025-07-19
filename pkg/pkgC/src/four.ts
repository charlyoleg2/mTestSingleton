// fourth.ts

//import type { MySingleton } from 'pkgA';
import { rawAction } from 'pkgA';

function rawActionC(iWord: string) {
	rawAction(`pkgC: ${iWord}`);
}

export { rawActionC };
