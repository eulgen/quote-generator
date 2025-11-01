const quoteContainer = document.getElementById("quote-container");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const twitterBtn = document.getElementById("twitter");
const newQuoteBtn = document.getElementById("new-quote");
const loader = document.getElementById("loader");
const mylogo = document.getElementById("mylogo");

let apiQuotes = [];

// Show loading
function loading() {
	loader.style.display = "grid";
	loader.hidden = false;
	quoteContainer.hidden = true;
	mylogo.hidden = true;
}

// Hide Loading
function complete() {
	if (!loader.hidden) {
		loader.style.display = "none";
		quoteContainer.hidden = false;
		loader.hidden = true;
		mylogo.hidden = false;
	}
}

// Show New Quote
function newQuote() {
	// Pick a random quote from apiQuotes array
	const { q, a } = apiQuotes[0];
	if (!a) {
		authorText.textContent = "Unknown";
	}
	if (q.length > 120) {
		quoteText.classList.add("long-quote");
	} else {
		quoteText.classList.remove("long-quote");
	}
	quoteText.textContent = q;
	authorText.textContent = a;
}

// Get Quotes from API
async function getQuotes() {
	loading();
	// Utilisation d'un proxy public pour contourner CORS
	const apiUrl = "https://zenquotes.io/api/random";
	const proxyUrl = "https://corsproxy.io/?" + encodeURIComponent(apiUrl);
	try {
		const response = await fetch(proxyUrl);
		const data = await response.json();
		apiQuotes = data;
		newQuote();
	} catch (error) {
		console.error("Error fetching quotes:", error);
	}
	complete();
}

//Tweet Quote
function tweetQuote() {
	const twitterUrl = `https://x.com/intent/post?text=${quoteText.textContent} - ${authorText.textContent}`;
	window.open(twitterUrl, "_blank");
}

// Event Listeners
newQuoteBtn.addEventListener("click", getQuotes);
twitterBtn.addEventListener("click", tweetQuote);

// On Load
getQuotes();
