(function () {
  const data = window.MEMORIES || { photos: [], songs: [] };
  const photoGrid = document.getElementById("photo-grid");
  const songList = document.getElementById("song-list");
  const musicHint = document.getElementById("music-hint");

  if (!data.photos.length) {
    photoGrid.innerHTML = '<p class="hint">Add photos to assets/photos, then run build-gallery.ps1.</p>';
  } else {
    data.photos.forEach(function (photo) {
      const figure = document.createElement("figure");
      figure.className = "photo-card";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || "Memory photo";
      img.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption || "Memory";
      figure.appendChild(img);
      figure.appendChild(caption);
      photoGrid.appendChild(figure);
    });
  }

  if (!data.songs.length) {
    songList.innerHTML = '<p class="hint">Add songs to assets/music, then run build-gallery.ps1.</p>';
    musicHint.hidden = true;
    return;
  }

  data.songs.forEach(function (song, index) {
    const card = document.createElement("div");
    card.className = "song-card";
    const title = document.createElement("h3");
    title.textContent = song.title || "Song";
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = song.src;
    card.appendChild(title);
    card.appendChild(audio);
    songList.appendChild(card);

    if (index === 0) {
      audio.play().then(function () {
        musicHint.textContent = "Music is playing. You can pause it or choose another song.";
      }).catch(function () {
        musicHint.textContent = "Your browser blocked autoplay. Press Play on the song below.";
      });
    }
  });
})();
