import { createElement } from "../../createComponent.js";
import items from "./items.js";

export default function MenuPage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "menu";

	const headline = document.createElement("h1");
	headline.textContent = "Menu";

	const itemsContainer = createElement("div", { classList: "main-wrapper" });
	
	function renderItems(category) {
		itemsContainer.replaceChildren();

		const selected =
			category === "All" ? Object.values(items).flat() : items[category] ?? [];

		selected.forEach((item) => {
			itemsContainer.append(
				createItem(item.name, item.price, item.details, item.imgSrc),
			);
		});
	}

	// Categories
	const categoryContainer = createElement("div", {
		id: "category-container",
	});
	const indicator = createElement("div", { id: "indicator" });
	categoryContainer.addEventListener("click", (e) => {
		const btn = e.target;
		if (
			!btn.id.includes("category") ||
			btn.id.includes("category-container")
		)
			return;

		categoryContainer.querySelector(".active")?.classList.remove("active");

		btn.classList.add("active");
		renderItems(btn.textContent);
		moveIndicator(btn);
	});

	function moveIndicator(button) {
		indicator.style.height = `${button.offsetHeight}px`;
		indicator.style.transform = `translateY(${button.offsetTop - 16}px)`;
	}

	const categories = ["All", ...Object.keys(items)];

	categories.forEach((category) => {
		const button = createElement("button", {
			id: "category",
			textContent: `${category}`,
		});

		if (button.textContent === "All") {
			button.classList.add("active");
		}

		categoryContainer.append(button);
	});
	categoryContainer.append(indicator);
	contentDiv.append(categoryContainer, itemsContainer);

	const defaultActive = categoryContainer.querySelector(".active");
	if (defaultActive) moveIndicator(defaultActive);
	renderItems("All")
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
