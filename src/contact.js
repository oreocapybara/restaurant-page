export default function ContactPage() {
	const contentDiv = document.querySelector("#content");
	contentDiv.classList = "contact";

	const form = document.createElement("form");
	form.classList = "contact-form";
	// form.action = "/contact-data"
	// form.method = "POST"
	// form.target = "_blank";

	const headline = document.createElement("h1");
	headline.textContent = "Send a message";

	const nameDiv = document.createElement("div");
	nameDiv.classList = "name-container";

	const fnameDiv = document.createElement("div");
	fnameDiv.classList = "fname-container";
	const fnameLabel = document.createElement("label");
	fnameLabel.setAttribute("for", "fname");
	fnameLabel.textContent = "First Name*";
	const fname = document.createElement("input");
	fname.name = "fname";
	fname.type = "text";
	fname.required = true;
	fname.placeholder = "John";
	fname.pattern = "[A-Za-z' \\-]{1,30}";
	fnameDiv.append(fnameLabel, fname);

	const lnameDiv = document.createElement("div");
	lnameDiv.classList = "lname-container";
	const lnameLabel = document.createElement("label");
	lnameLabel.setAttribute("for", "lname");
	lnameLabel.textContent = "Last Name*";
	const lname = document.createElement("input");
	lname.name = "lname";
	lname.type = "text";
	lname.required = true;
	lname.placeholder = "Doe";
	lname.pattern = "[A-Za-z' \\-]{1,30}";

	lnameDiv.append(lnameLabel, lname);

	nameDiv.append(fnameDiv, lnameDiv);

	const contactDiv = document.createElement("div");
	contactDiv.classList = "contactNo-container";
	const contactLabel = document.createElement("label");
	contactLabel.textContent = "Contact Number*";
	const contact = document.createElement("input");
	contact.type = "tel";
	contact.pattern = "[0-9]{3}-[0-9]{3}-[0-9]{4}";
	contact.required = true;
	contact.placeholder = "012-345-6789";
	contact.maxLength = 12;
	// ponytail: no cursor-position preservation on edit-in-middle, fine for a 10-digit field
	contact.addEventListener("input", () => {
		const digits = contact.value.replace(/\D/g, "").slice(0, 10);
		contact.value = digits.replace(
			/(\d{3})(\d{0,3})(\d{0,4})/,
			(_, a, b, c) => [a, b, c].filter(Boolean).join("-"),
		);
	});
	contactDiv.append(contactLabel, contact);

	const textDiv = document.createElement("div");
	textDiv.classList = "text-container";

	const textLabel = document.createElement("label");
	textLabel.textContent = "Leave a message";
	const text = document.createElement("textarea");
	textDiv.append(textLabel, text);

	const submit = document.createElement("button");
	submit.type = "submit";
	submit.textContent = "Send Message";

	form.append(nameDiv, contactDiv, textDiv, submit);
	contentDiv.append(headline, form);
}
