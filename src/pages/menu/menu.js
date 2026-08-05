import { createElement } from "../../createComponent.js";
import items from "./items.js";

export default function MenuPage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "menu";

	const headline = document.createElement("h1");
	headline.textContent = "Menu";

	const { junkfood, sachet, goods, drinks } = items;

	junkfood.forEach((item) => {
		const itemDiv = createItem(
			item.name,
			item.price,
			item.details,
			item.imgSrc,
		);
		itemDiv.classList.add("junkfood");
		contentDiv.append(itemDiv);
	});
}

function createItem(name, price, details, imgSrc) {
	const itemDiv = document.createElement("div");
	itemDiv.classList.add("item-container");

	const itemImage = createElement("img", { src: imgSrc });

	const detailContainer = document.createElement("div");

	//ITEM NAME
	const itemNameDiv = createElement("div", { classList: "name-price" });
	const itemName = createElement("h2", { textContent: name });

	//PRICE
	const itemPrice = createElement("h2", {
		textContent: `₱${price}`,
	});

	itemNameDiv.append(itemPrice, itemName);

	const itemDetails = createElement("p", { textContent: details });

	detailContainer.append(itemNameDiv, itemDetails);
	itemDiv.append(itemImage, detailContainer);

	return itemDiv;
}
