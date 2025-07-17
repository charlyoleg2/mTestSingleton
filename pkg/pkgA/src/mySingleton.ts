// mySingleton.ts

class MySingleton {
	static instance: MySingleton;
	static oneList: string[];
	constructor() {
		if (MySingleton.instance) {
			return MySingleton.instance;
		}
		MySingleton.instance = this;
		MySingleton.oneList = [];
	}
	addElem(iWord: string) {
		MySingleton.oneList.push(iWord);
	}
	listElem() {
		console.log('MySingleton lists elements:');
		for (const [idx, elem] of MySingleton.oneList.entries()) {
			console.log(`${idx + 1} : ${elem}`);
		}
	}
}

function mySingleton(): MySingleton {
	const rInst = new MySingleton();
	return rInst;
}
const mSing = mySingleton();

export type { MySingleton };
export { mySingleton, mSing };
