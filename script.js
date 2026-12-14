const userProvidedSongs = [
    {
        id: "yt-1",
        title: "G‘aybulla Tursunov – Yoring Bölay",
        artist: "August Records (Concert Version)",
        genre: "O'zbek",
        duration: "2:51",
        youtubeId: "TcXY8k3-ikI",
        youtubeUrl: "https://www.youtube.com/watch?v=TcXY8k3-ikI",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-2",
        title: "Miyagi & Jah Khalib – Говори мне",
        artist: "Miyagi & Jah Khalib",
        genre: "Jahon / Remix",
        duration: "5:22",
        youtubeId: "6aUieAyt1nw",
        youtubeUrl: "https://www.youtube.com/watch?v=6aUieAyt1nw",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-3",
        title: "Sherali Jo'rayev & Shohjahon Jo'rayev – Shaytanat",
        artist: "NevoMusic",
        genre: "O'zbek",
        duration: "5:30",
        youtubeId: "M8rAGJcNffA",
        youtubeUrl: "https://www.youtube.com/watch?v=M8rAGJcNffA",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-4",
        title: "MiyaGi & Эндшпиль ft. Amigo – Самая",
        artist: "ALIMJONOV ONE REMIX",
        genre: "Jahon / Remix",
        duration: "4:51",
        youtubeId: "9H3bn_O9o-k",
        youtubeUrl: "https://www.youtube.com/watch?v=9H3bn_O9o-k",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-5",
        title: "Rayhon – Yurak (Tomchi 2)",
        artist: "RizaNovaUZ",
        genre: "O'zbek",
        duration: "4:12",
        youtubeId: "2sBgjbVS2KA",
        youtubeUrl: "https://www.youtube.com/watch?v=2sBgjbVS2KA",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-6",
        title: "Shahlo Ahmedova – Avayla",
        artist: "Shahlo Ahmedova",
        genre: "O'zbek",
        duration: "2:58",
        youtubeId: "OlfM51vqI50",
        youtubeUrl: "https://www.youtube.com/watch?v=OlfM51vqI50",
        cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-7",
        title: "BLOK3 – SEBEBİ YAR (Live)",
        artist: "BLOK3",
        genre: "Jahon / Remix",
        duration: "3:11",
        youtubeId: "OFAbwbh_RSQ",
        youtubeUrl: "https://www.youtube.com/watch?v=OFAbwbh_RSQ",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-8",
        title: "50 Cent – In Da Club",
        artist: "50 Cent",
        genre: "Jahon / Remix",
        duration: "4:08",
        youtubeId: "5qm8PH4xAss",
        youtubeUrl: "https://www.youtube.com/watch?v=5qm8PH4xAss",
        cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"
    }
,
    {
        id: "yt-9",
        title: "Gulinur – Chpanda (Official Music Video 2026)",
        artist: "Gulinur",
        genre: "O'zbek",
        duration: "2:45",
        youtubeId: "HMfvvSEyiHc",
        youtubeUrl: "https://www.youtube.com/watch?v=HMfvvSEyiHc",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-10",
        title: "Shokhrullo Abdullaev feat. Xamdam Sobirov – Gal",
        artist: "Shokhrullo Abdullaev & Xamdam Sobirov",
        genre: "O'zbek",
        duration: "5:00",
        youtubeId: "NUv2uTtjBBk",
        youtubeUrl: "https://www.youtube.com/watch?v=NUv2uTtjBBk",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-11",
        title: "Munisa Rizayeva – Adolar etma",
        artist: "Munisa Rizayeva",
        genre: "O'zbek",
        duration: "3:42",
        youtubeId: "ybUmr9MI8hs",
        youtubeUrl: "https://www.youtube.com/watch?v=ybUmr9MI8hs",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-12",
        title: "Yulduz Usmonova & Xamdam Sobirov – Daryo Daryo",
        artist: "Yulduz Usmonova & Xamdam Sobirov",
        genre: "O'zbek",
        duration: "4:48",
        youtubeId: "sSepE8s3M2c",
        youtubeUrl: "https://www.youtube.com/watch?v=sSepE8s3M2c",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-13",
        title: "Xamdam Sobirov – Chupa Chupsim",
        artist: "Xamdam Sobirov",
        genre: "O'zbek",
        duration: "2:44",
        youtubeId: "lcaqeadPvOc",
        youtubeUrl: "https://www.youtube.com/watch?v=lcaqeadPvOc",
        cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-14",
        title: "Mumin Nur – SUV BAHONA",
        artist: "Mumin Nur",
        genre: "O'zbek",
        duration: "3:08",
        youtubeId: "vKl2vlGkzE0",
        youtubeUrl: "https://www.youtube.com/watch?v=vKl2vlGkzE0",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-15",
        title: "Xamdam Sobirov – Nilufar (Videoclip 2026)",
        artist: "Xamdam Sobirov",
        genre: "O'zbek",
        duration: "4:06",
        youtubeId: "XdY4Ix9_zAo",
        youtubeUrl: "https://www.youtube.com/watch?v=XdY4Ix9_zAo",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-16",
        title: "Sevinch Ismoilova & Alisher Bayniyazov – Million",
        artist: "Sevinch Ismoilova & Alisher Bayniyazov",
        genre: "O'zbek",
        duration: "2:55",
        youtubeId: "UTWnTT8xrhE",
        youtubeUrl: "https://www.youtube.com/watch?v=UTWnTT8xrhE",
        cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-17",
        title: "Jaloliddin Ahmadaliyev – Erkam",
        artist: "Jaloliddin Ahmadaliyev (NevoMusic)",
        genre: "O'zbek",
        duration: "5:02",
        youtubeId: "Hf4Ng5aror4",
        youtubeUrl: "https://www.youtube.com/watch?v=Hf4Ng5aror4",
        cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "yt-18",
        title: "Xamdam Sobirov, Mirjalol Nematov, Jamshid Ximmatov – Yilning Xit Kliplari",
        artist: "Muzalar",
        genre: "O'zbek",
        duration: "14:01",
        youtubeId: "ZTEtA00McOI",
        youtubeUrl: "https://www.youtube.com/watch?v=ZTEtA00McOI",
        cover: "https://images.unsplash.com/photo-1504898770365-14faca6a7320?auto=format&fit=crop&w=600&q=80"
    }
];

let allSongs = [...userProvidedSongs];
let currentIndex = 0;
let activeTab = "discover";
let activeGenre = "all";
let searchQuery = "";
let selectedSongForModal = null;

let favorites = JSON.parse(localStorage.getItem("navo_my_favs")) || ["yt-1", "yt-3", "yt-5"];
let playlists = JSON.parse(localStorage.getItem("navo_my_pls")) || [
    { id: "pl-uz", name: "🇺🇿 O'zbek Qo'shiqlar", songIds: ["yt-1", "yt-3", "yt-5", "yt-6"] },
    { id: "pl-mix", name: "🎧 Remix va Jahon", songIds: ["yt-2", "yt-4", "yt-7", "yt-8"] }
];

const localAudio = document.getElementById("localAudioPlayer");
const ytFrame = document.getElementById("ytPlayerFrame");

window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        if (typeof dismissIntroScreen === "function") dismissIntroScreen();
    }, 1700);

    updateBadges();
    renderSongs();
    renderSidebarPlaylists();
    renderPlaylistsSection();
    selectSong(0, false);
    setupListeners();
});

function selectSong(index, autoPlay = true) {
    if (!allSongs[index]) return;
    currentIndex = index;
    const song = allSongs[currentIndex];

    document.getElementById("heroSongTitle").textContent = song.title;
    document.getElementById("playerTitle").textContent = song.title;
    document.getElementById("playerArtist").textContent = `${song.artist} • ${song.duration}`;
    document.getElementById("playerCover").src = song.cover;
    document.getElementById("playerLikeBtn").textContent = favorites.includes(song.id) ? "❤️" : "🤍";

    const ytLink = song.youtubeUrl || `https://www.youtube.com/watch?v=${song.youtubeId || ""}`;
    document.getElementById("openOnYoutubeLink").href = ytLink;
    document.getElementById("bottomYoutubeLink").href = ytLink;

    if (song.audioUrl) {
        ytFrame.classList.add("local-audio-hidden");
        localAudio.classList.remove("local-audio-hidden");
        localAudio.style.display = "block";
        localAudio.style.width = "100%";
        localAudio.src = song.audioUrl;
        if (autoPlay) localAudio.play().catch(() => {});
    } else {
        localAudio.pause();
        localAudio.style.display = "none";
        ytFrame.classList.remove("local-audio-hidden");
        const ap = autoPlay ? 1 : 0;
        ytFrame.src = `https://www.youtube.com/embed/${song.youtubeId}?autoplay=${ap}&rel=0&modestbranding=1`;
    }

    renderSongs();
}

function getFilteredSongs() {
    let list = [...allSongs];

    if (activeTab === "favorites") {
        list = list.filter(s => favorites.includes(s.id));
    } else if (activeTab === "uploaded") {
        list = list.filter(s => s.isUploaded === true);
    }

    if (activeGenre !== "all") {
        list = list.filter(s => s.genre === activeGenre);
    }

    if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        list = list.filter(s =>
            s.title.toLowerCase().includes(q) ||
            s.artist.toLowerCase().includes(q) ||
            s.genre.toLowerCase().includes(q)
        );
    }

    return list;
}

function renderSongs() {
    const grid = document.getElementById("songsGrid");
    const list = getFilteredSongs();
    document.getElementById("showingCountText").textContent = `${list.length} ta qo'shiq ko'rsatilmoqda`;

    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;background:var(--bg-card);border-radius:18px;">Qo'shiq topilmadi.</div>`;
        return;
    }

    grid.innerHTML = list.map((song, idx) => {
        const realIdx = allSongs.findIndex(s => s.id === song.id);
        const isSelected = realIdx === currentIndex;
        const isFav = favorites.includes(song.id);

        return `
            <article class="song-card ${isSelected ? "playing-card" : ""}" onclick="selectSong(${realIdx}, true)" style="cursor:pointer;">
                <div class="card-image-wrapper">
                    <img src="${song.cover}" alt="${song.title}" loading="lazy">
                    <span class="trend-rank-badge">#${idx + 1}</span>
                    <span class="genre-tag">${song.genre}</span>
                </div>
                <div class="card-info">
                    <h4>${song.title}</h4>
                    <p>${song.artist}</p>
                </div>
                <div class="card-footer-actions" onclick="event.stopPropagation();">
                    <span class="duration-pill">▶ ${song.duration}</span>
                    <div class="card-btn-group">
                        <button class="mini-action-btn" onclick="toggleFavorite('${song.id}')" title="Sevimli">${isFav ? "❤️" : "🤍"}</button>
                        <button class="mini-action-btn" onclick="openAddToPlaylistModal('${song.id}')" title="Pleylistga qo'shish">➕</button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function toggleFavorite(songId) {
    const idx = favorites.indexOf(songId);
    if (idx > -1) {
        favorites.splice(idx, 1);
        showToast("💔 Sevimlilardan olib tashlandi");
    } else {
        favorites.push(songId);
        showToast("❤️ Sevimlilarga qo'shildi!");
    }
    localStorage.setItem("navo_my_favs", JSON.stringify(favorites));
    updateBadges();
    renderSongs();
    if (allSongs[currentIndex] && allSongs[currentIndex].id === songId) {
        document.getElementById("playerLikeBtn").textContent = favorites.includes(songId) ? "❤️" : "🤍";
    }
}

function createNewPlaylist() {
    const input = document.getElementById("newPlaylistName");
    const name = input.value.trim();
    if (!name) {
        showToast("⚠️ Pleylist nomini kiriting!");
        return;
    }
    playlists.unshift({
        id: "pl-" + Date.now(),
        name: "🎵 " + name,
        songIds: allSongs[currentIndex] ? [allSongs[currentIndex].id] : []
    });
    savePlaylists();
    input.value = "";
    showToast(`✅ "${name}" pleylisti yaratildi!`);
}

function savePlaylists() {
    localStorage.setItem("navo_my_pls", JSON.stringify(playlists));
    updateBadges();
    renderSidebarPlaylists();
    renderPlaylistsSection();
}

function renderSidebarPlaylists() {
    const ul = document.getElementById("sidebarPlaylistList");
    ul.innerHTML = playlists.map(pl => `
        <li class="playlist-quick-item" onclick="switchTab('playlists')">
            <span>${pl.name}</span>
            <small>${pl.songIds.length} ta</small>
        </li>
    `).join("");
}

function renderPlaylistsSection() {
    const container = document.getElementById("playlistsContainer");
    container.innerHTML = playlists.map(pl => {
        const items = pl.songIds.map(id => allSongs.find(s => s.id === id)).filter(Boolean);
        return `
            <div class="playlist-box-card">
                <div class="playlist-box-header">
                    <h4>${pl.name}</h4>
                    <button class="mini-action-btn" onclick="deletePlaylist('${pl.id}')">🗑️</button>
                </div>
                <ul class="playlist-song-list">
                    ${items.length === 0 ? `<li style="color:var(--text-muted);">Bo'sh</li>` : items.map(s => {
                        const rIdx = allSongs.findIndex(x => x.id === s.id);
                        return `
                            <li class="playlist-song-row">
                                <span style="cursor:pointer;" onclick="selectSong(${rIdx}, true)">▶ ${s.title}</span>
                                <button style="background:none;border:none;color:#ff4d6d;cursor:pointer;" onclick="removeFromPlaylist('${pl.id}', '${s.id}')">✕</button>
                            </li>
                        `;
                    }).join("")}
                </ul>
            </div>
        `;
    }).join("");
}

function deletePlaylist(plId) {
    playlists = playlists.filter(p => p.id !== plId);
    savePlaylists();
    showToast("🗑️ Pleylist o'chirildi");
}

function removeFromPlaylist(plId, songId) {
    const pl = playlists.find(p => p.id === plId);
    if (pl) {
        pl.songIds = pl.songIds.filter(id => id !== songId);
        savePlaylists();
    }
}

function openAddToPlaylistModal(songId) {
    selectedSongForModal = allSongs.find(s => s.id === songId);
    if (!selectedSongForModal) return;
    document.getElementById("modalSongName").textContent = selectedSongForModal.title;
    document.getElementById("modalPlaylistOptions").innerHTML = playlists.map(pl => `
        <button class="modal-pl-btn" onclick="addSongToPl('${pl.id}')">${pl.name} (${pl.songIds.length})</button>
    `).join("");
    document.getElementById("playlistModal").classList.remove("hidden");
}

function addSongToPl(plId) {
    const pl = playlists.find(p => p.id === plId);
    if (pl && selectedSongForModal && !pl.songIds.includes(selectedSongForModal.id)) {
        pl.songIds.push(selectedSongForModal.id);
        savePlaylists();
        showToast(`✅ "${selectedSongForModal.title}" qo'shildi!`);
    }
    document.getElementById("playlistModal").classList.add("hidden");
}

function handleAudioUpload(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    files.forEach((file, i) => {
        const url = URL.createObjectURL(file);
        allSongs.unshift({
            id: "up-" + Date.now() + "-" + i,
            title: file.name.replace(/\.[^/.]+$/, ""),
            artist: "Local MP3",
            genre: "O'zbek",
            duration: "MP3",
            audioUrl: url,
            isUploaded: true,
            cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80"
        });
    });
    updateBadges();
    switchTab("uploaded");
    selectSong(0, true);
    showToast(`☁️ ${files.length} ta MP3 qo'shildi!`);
}

function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    const tracksSec = document.getElementById("tracksSection");
    const plSec = document.getElementById("playlistsSection");
    const titleEl = document.getElementById("currentSectionTitle");

    if (tab === "playlists") {
        tracksSec.classList.add("hidden-section");
        plSec.classList.remove("hidden-section");
        renderPlaylistsSection();
    } else {
        plSec.classList.add("hidden-section");
        tracksSec.classList.remove("hidden-section");
        if (tab === "favorites") titleEl.textContent = "💖 Sevimli Qo'shiqlar";
        else if (tab === "uploaded") titleEl.textContent = "☁️ Yuklangan MP3 Qo'shiqlar";
        else titleEl.textContent = "🎵 Siz Yuborgan Qo'shiqlar";
        renderSongs();
    }
}

function updateBadges() {
    document.getElementById("totalSongsBadge").textContent = allSongs.length;
    document.getElementById("playlistCountBadge").textContent = playlists.length;
    document.getElementById("favCountBadge").textContent = favorites.length;
    document.getElementById("uploadCountBadge").textContent = allSongs.filter(s => s.isUploaded).length;
}

const themes = ["", "theme-sunset", "theme-emerald"];
let themeIdx = 0;

function showToast(msg) {
    const c = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast-msg";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 2800);
}

function setupListeners() {
    document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value; renderSongs(); });
    document.getElementById("clearSearchBtn").addEventListener("click", () => { document.getElementById("searchInput").value = ""; searchQuery = ""; renderSongs(); });

    document.querySelectorAll(".pill-btn").forEach(pill => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".pill-btn").forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            activeGenre = pill.dataset.genre;
            renderSongs();
        });
    });

    document.getElementById("createPlaylistBtn").addEventListener("click", createNewPlaylist);
    document.getElementById("audioUploadInput").addEventListener("change", handleAudioUpload);

    document.getElementById("playAllBtn").addEventListener("click", () => selectSong(0, true));
    document.getElementById("nextBtn").addEventListener("click", () => selectSong((currentIndex + 1) % allSongs.length, true));
    document.getElementById("prevBtn").addEventListener("click", () => selectSong((currentIndex - 1 + allSongs.length) % allSongs.length, true));
    document.getElementById("playPauseBtn").addEventListener("click", () => selectSong(currentIndex, true));

    document.getElementById("playerLikeBtn").addEventListener("click", () => {
        if (allSongs[currentIndex]) toggleFavorite(allSongs[currentIndex].id);
    });
    document.getElementById("playerAddToPlaylistBtn").addEventListener("click", () => {
        if (allSongs[currentIndex]) openAddToPlaylistModal(allSongs[currentIndex].id);
    });

    document.getElementById("surpriseBtn").addEventListener("click", () => {
        document.body.classList.remove(...themes.filter(Boolean));
        themeIdx = (themeIdx + 1) % themes.length;
        if (themes[themeIdx]) document.body.classList.add(themes[themeIdx]);
        showToast("✨ Rang mavzusi o'zgardi!");
    });

    document.getElementById("closeModalBtn").addEventListener("click", () => document.getElementById("playlistModal").classList.add("hidden"));
}
