// Activity 4: Element Inspector
// Build the profile card using only JavaScript DOM methods.
//
// Allowed methods:
//   document.createElement(tagName)
//   element.appendChild(child)
//   element.textContent = "..."
//   element.classList.add("className")
//   element.setAttribute("attr", "value")
//   document.getElementById("output")
//
// Do NOT use innerHTML or document.write().

const container = document.getElementById("output");

const body = document.createElement("div");
body.classList.add("card-body");

const card = document.createElement("div");
card.classList.add("profile-card");

const banner = document.createElement("div");
banner.classList.add("card-banner");


const avatar = document.createElement("div");
avatar.classList.add("avatar");
avatar.textContent = "RJ";

const myName = document.createElement("div");
myName.classList.add("name");
myName.textContent = "Roi Jomari U. Pasumala";

const role = document.createElement("div");
role.classList.add("role");
role.textContent = "Act-Sd 1st year student";

const bio = document.createElement("p");
bio.classList.add("bio");
bio.textContent = "An average student wants to learn JavaScript, web development, and problem solving. Wanting to  code and building interactive websites.";

const tags = document.createElement("span");
tags.classList.add("tags");

const tag1 = document.createElement("span");
tag1.classList.add("tag");
tag1.textContent = "Ako";

const tag2 = document.createElement("span");
tag2.classList.add("tag");
tag2.textContent = "Si";

const tag3 = document.createElement("span");
tag3.classList.add("tag");
tag3.textContent = "Roi";

const button = document.createElement("button");
button.classList.add("follow-btn");
button.textContent = "follow";

tags.appendChild(tag1);
tags.appendChild(tag2);
tags.appendChild(tag3);

body.appendChild(avatar);
body.appendChild(myName);
body.appendChild(role);
body.appendChild(bio);
body.appendChild(tags);
body.appendChild(button);

card.appendChild(banner);
card.appendChild(body);

container.appendChild(card);