document.getElementById("newsForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const keyword = document.getElementById("keyword").value;
  const date = document.getElementById("date").value;
  const language = document.getElementById("language").value;
  const domain = document.getElementById("domain").value;

  const results = document.getElementById("newsResults");
  results.innerHTML = "<p>Loading news...</p>";

  const response = await fetch(
    `/news?q=${keyword}&from=${date}&language=${language}&domain=${domain}`
  );

  const data = await response.json();
  results.innerHTML = "";

  data.articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "card";

    const image = article.urlToImage 
      ? article.urlToImage 
      : "https://via.placeholder.com/400x200?text=No+Image";

    card.innerHTML = `
      <img src="${image}" alt="News Image">
      <div class="card-content">
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <a href="${article.url}" target="_blank">Read More →</a>
      </div>
    `;

    results.appendChild(card);
  });
});
