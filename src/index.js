import "./global.css";
import "./home.css";
import "./contact.css";
import "./menu.css";

import HomePage from "./home.js";
import ContactPage from "./contact.js";
import MenuPage from "./menu.js";

(function pageController() {
	const contentDiv = document.querySelector("#content");
	const nav = document.querySelector("header>nav");
	nav.addEventListener("click", (e) => {
		if (!e.target.classList.contains("nav-button")) return;

		nav.querySelector(".active")?.classList.remove("active");

		e.target.classList.add("active");
	});

	//Create Event Listener to Replace screens on nav
	const home = replaceScreenListener("home", HomePage);
	const menu = replaceScreenListener("menu", MenuPage);
	const contact = replaceScreenListener("contact", ContactPage);

	function replaceScreenListener(name, page) {
		const newListener = document.querySelector(`#${name}`);
		newListener.addEventListener("click", () => {
			if (contentDiv.classList.value.includes(name)) return;
			replaceScreen(page);
		});
		return newListener;
	}

	function replaceScreen(renderTab) {
		contentDiv.replaceChildren(); //
		renderTab();
	}

	// Initial render
	home.classList.add("active");
	HomePage();
	// ContactPage()
	// MenuPage();
})();
