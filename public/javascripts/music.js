// Creates a function that retrieves songs based on the selected mood

async function getSongs(mood) {

    const response = await fetch(`/songs/${mood}`);

    if (!response.ok) {
        console.error("Could not retrieve songs");
        return;
    }

    const songs = await response.json();

    document.getElementById("playlist-title").innerText =
        mood.toUpperCase() + " PLAYLIST";

    const songList = document.getElementById("song-list");

    songList.innerHTML = "";

    songs.forEach(function(song) {

        const songDiv = document.createElement("div");

        songDiv.className = "song";

        songDiv.innerHTML = `
            <img class="album-cover"
                 src="/images/${song.album_cover.trim().replace(/'/g, '')}"
                 alt="Album cover">

            <div class="song-info">
                <h3>${song.title}</h3>
                <p>Artist: ${song.artist}</p>
                <p>Genre: ${song.genre}</p>
            </div>

            <button class="play-button"
                    data-spotify-id="${song.spotify_id}">
                <i class="fa-solid fa-play"></i>
            </button>
        `;

        songList.appendChild(songDiv);

    });

}

// Handle clicks on song Play buttons
document.getElementById("song-list").addEventListener("click", function(event) {

    const button = event.target.closest(".play-button");

    if (!button) return;

    const spotifyId = button.dataset.spotifyId;

    if (!spotifyId) {
        alert("Spotify ID not found for this song.");
        return;
    }

    playSong(spotifyId);

});

// Display the Spotify player for the selected song
function playSong(spotifyId) {

    const player = document.getElementById("spotify-player");

    player.innerHTML = `
        <iframe
            src="https://open.spotify.com/embed/track/${encodeURIComponent(spotifyId)}"
            width="100%"
            height="152"
            frameborder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy">
        </iframe>
    `;

}
