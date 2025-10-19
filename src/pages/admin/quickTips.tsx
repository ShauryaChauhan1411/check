function getRandomItem(arr:JSX.Element[]) {

    // get random index value
    const randomIndex = Math.floor(Math.random() * arr.length);

    // get random item
    const item = arr[randomIndex];

    return item;
}

export default function getTip() {
	return getRandomItem(tips)
}

export const tips = [
	<span>
		No new Notifications...
	</span>
]
