import { createElement } from "../../createComponent.js";

export default function ContactPage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "contact";

	//FORM
	const form = createElement("form", { classList: "contact-form" });
	const headline = createElement("h1", { textContent: "Send a message" });

	//Full Name (Required)
	const nameDiv = createElement("div", { classList: "name-container" });
	// First Name
	const fnameDiv = createElement("div", { classList: "fname-container" });
	const fnameLabel = createElement("label", {
		textContent: "First Name*",
		for: "fname",
	});
	const fname = createElement("input", {
		id: "fname",
		name: "fname",
		type: "text",
		required: true,
		placeholder: "John",
		pattern: "[A-Za-z' \\-]{1,30}",
	});
	fnameDiv.append(fnameLabel, fname);
	// Last Name
	const lnameDiv = document.createElement("div");
	lnameDiv.classList = "lname-container";
	const lnameLabel = createElement("label", {
		textContent: "First Name*",
		for: "fname",
	});
	const lname = createElement("input", {
		id: "fname",
		name: "fname",
		type: "text",
		required: true,
		placeholder: "John",
		pattern: "[A-Za-z' \\-]{1,30}",
	});
	lnameDiv.append(lnameLabel, lname);
	nameDiv.append(fnameDiv, lnameDiv);

	// Contact Number (Required)
	const contactDiv = createElement("div", {
		classList: "contactNo-container",
	});
	const contactLabel = createElement("label", {
		textContent: "Contact Number*",
		for: "contactNumber",
	});
	const contact = createElement("input", {
		id: "contactNumber",
		type: "tel",
		pattern: "[0-9]{3}-[0-9]{3}-[0-9]{4}",
		required: true,
		placeholder: "012-345-6789",
		maxLength: 12,
	});
	contact.addEventListener("input", () => {
		const digits = contact.value.replace(/\D/g, "").slice(0, 10);
		contact.value = digits.replace(
			/(\d{3})(\d{0,3})(\d{0,4})/,
			(_, a, b, c) => [a, b, c].filter(Boolean).join("-"),
		);
	});
	contactDiv.append(contactLabel, contact);

	// Text area (OPTIONAL)
	const textDiv = createElement("div", { classList: "text-container" });
	const textLabel = createElement("label", {
		textContent: "Leave a message",
		for: "text",
	});
	const text = createElement("textarea", { id: "text" });
	textDiv.append(textLabel, text);

	// Submit
	const submit = createElement("button", {
		textContent: "Send Message",
		type: "submit",
	});

	form.append(nameDiv, contactDiv, textDiv, submit);
	contentDiv.append(headline, form);
}
