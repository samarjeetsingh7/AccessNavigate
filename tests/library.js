// Standalone test data. The extension does not access this page in M0.
const results = document.querySelector("#results");
const details = document.querySelector("#details");
const notice = document.querySelector("#notice");
const descriptions = {
  networks: "Topics include routing, network protocols and reliable communication.",
  databases: "Topics include relational databases, SQL and transactions."
};

document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const query = document.querySelector("#query").value.trim().toLowerCase();
  let count = 0;
  for (const book of results.children) {
    const heading = book.querySelector("h2");
    const text = heading.textContent + " " + descriptions[heading.id];
    book.hidden = !text.toLowerCase().includes(query);
    if (!book.hidden) count++;
  }
  details.hidden = true;
  notice.textContent = count === 1 ? "1 book" : count + " books";
});

results.addEventListener("click", event => {
  if (!event.target.closest("button")) return;
  const heading = event.target.closest("article").querySelector("h2");
  const title = document.querySelector("#title");
  title.textContent = heading.textContent + " — details";
  document.querySelector("#summary").textContent = descriptions[heading.id];
  details.hidden = false;
  title.focus();
});

document.querySelector("#reverse").addEventListener("click", () => {
  results.prepend(results.lastElementChild);
  details.hidden = true;
  notice.textContent = "Result order reversed.";
});

document.querySelector("#replace").addEventListener("click", () => {
  const first = results.querySelector("article:not([hidden]) button");
  if (!first) {
    notice.textContent = "No visible button to replace.";
    return;
  }
  first.replaceWith(first.cloneNode(true));
  notice.textContent = "First visible button replaced.";
});

document.querySelector("#reset").addEventListener("click", () => location.reload());
