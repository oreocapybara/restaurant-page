export function createElement(elementType, { classList, ...props } = {}) {
	const newElement = document.createElement(elementType);
	Object.assign(newElement, props);

	if (classList) {
		newElement.classList.add(...[].concat(classList));
	}

	return newElement;
}
