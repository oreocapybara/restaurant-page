export default function HomePage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "home";

	//Headline
	const headline = document.createElement("h1");
	headline.textContent = "Tiyangge";
	headline.classList = "headline";

	//statement
	const statement = document.createElement("p");
	statement.textContent = "Your one-stop shop for your families' needs";
	statement.classList = "statement";

	//Details
	const details = document.createElement("p");
	details.textContent = "OPEN 6AM - 9PM";
	details.classList = "details";

	//Button
	const cta = document.createElement("button");
	cta.textContent = "Browse Goods";
	cta.classList = "cta";

	cta.addEventListener("click", () => {
		Menu;
	});

	//Combine and append
	contentDiv.append(headline, statement, details, cta);
}
