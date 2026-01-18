function getanime() {
  const container = document.getElementById("animecontainer");
  container.textContent = "";

  // Fetch untuk API
  fetch("https://api.jikan.moe/v4/anime?q=naruto")
    .then((response) => response.json())
    .then((hasil) => {
      const anime = hasil.data;

      // const contencontainer = document.createElement("div");
      // contencontainer.className = "content";

      const judul = document.createElement("h1");
      judul.textContent = anime.title;

      // const image = document.createElement("img");
      // image.src = anime.images.jpg.image_url;
      // image.alt = anime.title;

      // const sinopsis = document.createElement("p");
      // sinopsis.textContent = anime.synopsis;

      // const episode = document.createElement("p");
      // episode.textContent = anime.episodes;

      // const score = document.createElement("p");
      // score.textContent = anime.score;

      // contencontainer.appendChild(judul);
      // contencontainer.appendChild(image);
      // contencontainer.appendChild(sinopsis);
      // contencontainer.appendChild(episode);
      // contencontainer.appendChild(score);


      // menggunakan perulangan
       anime.map((a) => {
        const contencontainer = document.createElement("div");
        contencontainer.className = "content";

        const image = document.createElement("img");
        image.src = a.images.jpg.image_url;

        const judul = document.createElement("h1");
        judul.textContent = a.title;

        const link = document.createElement("a")
        link.href = a.trailer.url
        link.target = "_blank"
        link.textContent = a.titles[0].title

        contencontainer.appendChild(image);
        contencontainer.appendChild(judul);
        contencontainer.appendChild(link)

        container.appendChild(contencontainer);
      });

    });
}
