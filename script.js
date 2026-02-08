const quotes = [
  {
    quote: "stay hungry, stay foolish",
    author: "steve jobs",
  },
  {
    quote: "Three can keep a secret, if two of them are dead",
    author: "Benjamin Franklin",
  },
  {
    quote:
      "Whoever is careless with the truth in small matters cannot be trusted with important matters.",
    author: "Albert Einstein",
  },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "J.R.R. Tolkien",
  },
  {
    quote: "A room without books is like a body without a soul.",
    author: "Cicero",
  },
];

console.log(quotes);

const displayQuote = document.querySelector(".display-quote");
const displayAuthor = document.querySelector(".display-author");
const randomQuoteBtn = document.querySelector(".btn-generate-quote");
const quoteAddForm = document.querySelector("form");
const quoteInput = document.querySelector("#quote");
const authorNameInput = document.querySelector("#name");

// defaults
displayAuthor.innerText = quotes[0].author;
displayQuote.innerText = quotes[0].quote;

// random quote display
const randomIndex = (min = 0, max = quotes.length - 1) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

randomQuoteBtn.addEventListener("click", function () {
  console.log(randomIndex());
  const ranodmQuote = quotes[randomIndex()];

  displayAuthor.innerText = ranodmQuote.author;
  displayQuote.innerText = ranodmQuote.quote;
});

// add quote in database
quoteAddForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (quoteInput.value === null && quoteInput.value === null)
    alert("Pls inputs all required value");

  const newQuote = {
    quote: quoteInput.value,
    author: authorNameInput.value,
  };

  quotes.push(newQuote);
});
