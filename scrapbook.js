(function () {
  const source = window.MEMORIES || { photos: [], songs: [] };
  const allPhotos = Array.isArray(source.photos) ? source.photos : (source.photos ? [source.photos] : []);
const photos = allPhotos.filter(function (_, index) { return index !== 23; });
  const songs = Array.isArray(source.songs) ? source.songs : (source.songs ? [source.songs] : []);

  const photoGrid = document.getElementById("photo-grid");
  const viewer = document.getElementById("photo-viewer");
  const viewerImage = document.getElementById("viewer-image");
  const viewerCaption = document.getElementById("viewer-caption");
  let currentPhoto = 0;

  function showPhoto(index) {
    if (!photos.length) return;
    currentPhoto = (index + photos.length) % photos.length;
    const photo = photos[currentPhoto];
    viewerImage.src = photo.src;
    viewerImage.alt = photo.caption || "Memory photo";
    viewerCaption.textContent = (photo.caption && photo.caption.trim() ? photo.caption.trim() + "  ·  " : "") + (currentPhoto + 1) + " / " + photos.length;
  }

  if (!photos.length) {
    photoGrid.innerHTML = '<p class="empty-message">No photos yet. Add photos to assets/photos, then run .\\build-gallery.ps1 in PowerShell.</p>';
  } else {
    photos.forEach(function (photo, index) {
      const card = document.createElement("figure");
      card.className = "memory-card";
      card.style.setProperty("--tilt", (index % 3 === 0 ? "-1.5" : index % 3 === 1 ? "1.2" : "-.6") + "deg");
      card.style.animationDelay = Math.min(index * 70, 700) + "ms";

      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "photo-open";
      openButton.dataset.index = index;
      openButton.setAttribute("aria-label", "Open photo " + (index + 1));

      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.caption || "Memory photo";
      image.loading = "lazy";
      openButton.appendChild(image);

      const caption = document.createElement("figcaption");
      caption.className = "memory-caption";
      if (photo.caption && photo.caption.trim()) caption.textContent = photo.caption.trim();

      const number = document.createElement("span");
      number.className = "memory-number";
      number.textContent = "Memory " + String(index + 1).padStart(2, "0");
      caption.appendChild(number);

      card.appendChild(openButton);
      card.appendChild(caption);
      photoGrid.appendChild(card);
    });
  }

  photoGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".photo-open");
    if (!button) return;
    showPhoto(Number(button.dataset.index));
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  });

  function closeViewer() {
    viewer.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("viewer-close").addEventListener("click", closeViewer);
  document.getElementById("viewer-previous").addEventListener("click", function () { showPhoto(currentPhoto - 1); });
  document.getElementById("viewer-next").addEventListener("click", function () { showPhoto(currentPhoto + 1); });

  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) closeViewer();
  });

  document.addEventListener("keydown", function (event) {
    if (viewer.hidden) return;
    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
  });

  const player = document.getElementById("audio-player");
  const trackList = document.getElementById("track-list");
  const nowPlaying = document.getElementById("now-playing");
  let currentSong = 0;

  function playSong(index, shouldPlay) {
    if (!songs.length) return;
    currentSong = (index + songs.length) % songs.length;
    const song = songs[currentSong];
    player.src = song.src;
    nowPlaying.textContent = "Now playing: " + (song.title || ("Song " + (currentSong + 1)));
    Array.from(trackList.querySelectorAll(".track-button")).forEach(function (button, i) {
      button.classList.toggle("active", i === currentSong);
    });
    if (shouldPlay) player.play().catch(function () {
      nowPlaying.textContent = "Press Play to listen: " + (song.title || "Song");
    });
  }

  if (!songs.length) {
    trackList.innerHTML = '<p class="empty-message">No songs yet. Add music files to assets/music, then run .\\build-gallery.ps1 in PowerShell.</p>';
    nowPlaying.textContent = "Add songs to your collection";
    player.hidden = true;
    document.getElementById("previous-song").hidden = true;
    document.getElementById("next-song").hidden = true;
  } else {
    songs.forEach(function (song, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "track-button";
      button.textContent = (index + 1) + ". " + (song.title || "Song");
      button.addEventListener("click", function () { playSong(index, true); });
      trackList.appendChild(button);
    });
    player.loop = true;
    playSong(0, true);
  }

  document.getElementById("previous-song").addEventListener("click", function () {
    if (songs.length) playSong(currentSong - 1, true);
  });
  document.getElementById("next-song").addEventListener("click", function () {
    if (songs.length) playSong(currentSong + 1, true);
  });
  player.addEventListener("ended", function () {
    if (songs.length > 1) playSong(currentSong + 1, true);
  });
})();


