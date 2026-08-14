import { createElement } from "../../createComponent.js";
import MenuPage from "../menu/menu.js";

export default function HomePage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "home";

	//Headline
	const headline = createElement("h1", {
		classList: "headline",
		textContent: "Tiyangge.",
	});

	//statement
	const statement = createElement("p", {
		classList: "statement",
		textContent: "Your one-stop shop for your families' needs",
	});

	//Details
	const details = createElement("p", {
		textContent: "OPEN 6AM - 9PM",
		classList: "details",
	});

	//Button
	const cta = createElement("button", {
		textContent: "Browse Goods",
		classList: "cta",
	});

	cta.addEventListener("click", () => {
		contentDiv.replaceChildren();
		const active = document.querySelector("header>nav");
		active.querySelector(".active")?.classList.remove("active");

		active.querySelector("#menu").classList.add("active");
		MenuPage();
	});

	//Combine and append
	contentDiv.append(headline, statement, details, cta);
}
