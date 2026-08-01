import "./global.css";
import "./home.css";
import "./contact.css"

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

	const home = document.querySelector("#home");
	home.addEventListener("click", () => {
		if (contentDiv.classList.value.includes("home")) return;
		replaceScreen(HomePage);
	});

	const menu = document.querySelector("#menu");
	menu.addEventListener("click", () => {
		if (contentDiv.classList.value.includes("menu")) return;
		replaceScreen(MenuPage)
	})
	
	const contact = document.querySelector("#contact");
	contact.addEventListener("click", () => {
		if (contentDiv.classList.value.includes("contact")) return;
		replaceScreen(ContactPage);
	});

	function replaceScreen(renderTab) {
		contentDiv.replaceChildren(); //
		renderTab();
	}

	// Initial render
	home.classList.add("active");
	HomePage();
	// ContactPage()
})();
