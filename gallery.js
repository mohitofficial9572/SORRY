(function () {
  const memories = window.MEMORIES || { photos: [], songs: [] };
  const photoGrid = document.getElementById("photo-grid");
  const songList = document.getElementById("song-list");

  if (!photoGrid || !songList) return;

  if (!memories.photos.length) {
    photoGrid.innerHTML = '<p class="empty">Add photos to assets/photos to show them here.</p>';
  } else {
    memories.photos.forEach(function (photo) {
      const figure = document.createElement("figure");
      figure.className = "photo-card";

      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.alt || "Memory photo";
      image.loading = "lazy";

      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption || photo.alt || "Memory";

      figure.appendChild(image);
      figure.appendChild(caption);
      photoGrid.appendChild(figure);
    });
  }

  if (!memories.songs.length) {
    songList.innerHTML = '<p class="empty">Add songs to assets/music to show them here.</p>';
  } else {
    memories.songs.forEach(function (song) {
      const card = document.createElement("div");
      card.className = "song-card";

      const title = document.createElement("h3");
      title.textContent = song.title || "Song";

      const audio = document.createElement("audio");
      audio.controls = true;
      audio.preload = "none";
      audio.src = song.src;

      card.appendChild(title);
      card.appendChild(audio);
      songList.appendChild(card);
    });
  }
})();
