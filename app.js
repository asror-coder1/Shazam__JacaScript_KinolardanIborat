  let search = document.querySelector(".search");
  let sort = document.querySelector(".sort");
  let list = document.querySelector(".list");

  function renderFilms(arr) {
    list.innerHTML = "";
    arr.forEach((film) => {
      list.insertAdjacentHTML(
        "beforeend",
        `
        <li onclick="openDetail(${film.id})">
          <img src="${film.poster}" alt="${film.title}">
          <div class="film-info">
            <h2>${film.title}</h2>
            <p>${film.lang} . ${film.genres.join(", ")}</p>
            <p>${film.rating}</p>
          </div>
        </li>
      `
      );
    });
  }

    function openDetail(id) {
      window.location.href = `detail.html?id=${id}`;
    }

  renderFilms(films);

  search.addEventListener("input", () => {
    let value = search.value.toLowerCase();
    let filtered = films.filter((f) => f.title.toLowerCase().includes(value));
    renderFilms(filtered);
  });

  sort.addEventListener("input", () => {
    let sorted = [...films];
    if (sort.value === "a-z") sorted.sort((a, b) => a.title.localeCompare(b.title));
    if (sort.value === "z-a") sorted.sort((a, b) => b.title.localeCompare(a.title));
    if (sort.value === "yangi") sorted.sort((a, b) => b.year - a.year);
    if (sort.value === "eski") sorted.sort((a, b) => a.year - b.year);
    renderFilms(sorted);
  });
