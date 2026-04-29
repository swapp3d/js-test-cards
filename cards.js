// ─── 1) DATA OBJECTS ────────────────────────────────────────────────────────

// array of card objects — each one represents a card on the page
const cards = [
  {
    id: "1",
    title: "Learn JavaScript",
    description: "Understand the basics of JavaScript and how it works in the browser.",
    imageUrl: "https://placehold.co/600x400/f7df1e/000?text=JavaScript",
    link: "https://javascript.info",
  },
  {
    id: "2",
    title: "DOM Manipulation",
    description: "Learn how to create, change, and remove elements using JavaScript.",
    imageUrl: "https://placehold.co/600x400/4a90e2/fff?text=DOM",
    link: "https://javascript.info/document",
  },
  {
    id: "3",
    title: "Array Methods",
    description: "Practice map, filter, reduce, and sort on real JavaScript arrays.",
    imageUrl: "https://placehold.co/600x400/7ed321/fff?text=Arrays",
    link: "https://javascript.info/array-methods",
  },
  {
    id: "4",
    title: "Browser Events",
    description: "Handle user interactions like click, input, and submit events.",
    imageUrl: "https://placehold.co/600x400/e24a4a/fff?text=Events",
    link: "https://javascript.info/events",
  },
  {
    id: "5",
    title: "Callback Functions",
    description: "Understand what callbacks are and how JavaScript uses them everywhere.",
    imageUrl: "https://placehold.co/600x400/9b59b6/fff?text=Callbacks",
    link: "https://javascript.info/callbacks",
  },
  {
    id: "6",
    title: "Build a Project",
    description: "Put everything together and build a small JavaScript project from scratch.",
    imageUrl: "https://placehold.co/600x400/e67e22/fff?text=Project",
    link: "https://javascript.info",
  },
];

// log the full array so we can inspect it in the console
console.log("cards array:", cards);


// ─── 2) RENDER CARDS DYNAMICALLY ────────────────────────────────────────────

// grab the container div where cards will live
const container = document.getElementById("card-container");

// renders the given array of card objects into the container
function renderCards(cardArray) {
  // clear existing cards before re-rendering
  container.innerHTML = "";

  // loop over every card object and build its html
  cardArray.forEach(function (cardData) {
    // outer card wrapper
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", cardData.id);

    // image
    const img = document.createElement("img");
    img.src = cardData.imageUrl;
    img.alt = cardData.title;

    // title
    const title = document.createElement("h3");
    title.textContent = cardData.title;

    // description
    const desc = document.createElement("p");
    desc.textContent = cardData.description;

    // link button — only add it if the card has a link
    const link = document.createElement("a");
    link.href = cardData.link || "#";
    link.textContent = "Open";
    link.target = "_blank";

    // stop click on link from also triggering the card's click handler
    link.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    // ─── 3) EVENT LISTENERS ─────────────────────────────────────────────────

    // clicking a card toggles highlight and logs which card was clicked
    card.addEventListener("click", function () {
      // toggle the highlighted class on this card
      card.classList.toggle("highlighted");
      console.log("clicked card id:", cardData.id, "| title:", cardData.title);
      alert("You clicked: " + cardData.title);
    });

    // append all child elements into the card div
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(link);

    // finally add the finished card into the page container
    container.appendChild(card);
  });
}

// initial render — show all cards on page load
renderCards(cards);


// ─── 4) ARRAY METHODS ───────────────────────────────────────────────────────

// 🛠 reduce — count total characters across all card titles
const totalTitleChars = cards.reduce(function (total, card) {
  // add current card's title length to the running total
  return total + card.title.length;
}, 0);
console.log("total characters in all titles:", totalTitleChars);


// 🛠 sort — sort cards alphabetically by title (doesn't mutate original)
const sortedCards = [...cards].sort(function (a, b) {
  // compare the two titles alphabetically
  if (a.title < b.title) return -1;
  if (a.title > b.title) return 1;
  return 0;
});
console.log("cards sorted by title:", sortedCards);


// 🛠 filter — keep only cards whose description contains "JavaScript"
const jsCards = cards.filter(function (card) {
  // check if the description includes the word we care about
  return card.description.includes("JavaScript");
});
console.log('cards with "JavaScript" in description:', jsCards);


// 🛠 map — extract just the titles into a new array
const titles = cards.map(function (card) {
  // return only the title field from each object
  return card.title;
});
console.log("all card titles:", titles);


// ─── BONUS: live filter input ────────────────────────────────────────────────

// grab the search input
const filterInput = document.getElementById("filterInput");

// re-render cards that match what the user types
filterInput.addEventListener("input", function () {
  const keyword = filterInput.value.toLowerCase();

  // keep cards where title or description includes the typed keyword
  const filtered = cards.filter(function (card) {
    return (
      card.title.toLowerCase().includes(keyword) ||
      card.description.toLowerCase().includes(keyword)
    );
  });

  renderCards(filtered);
});
