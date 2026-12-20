document.addEventListener('DOMContentLoaded', () => {

const artistsData = [
    {name: 'Kanye West', image: './img/album-kanye.jpg'},
    {name: 'Lana Del Rey', image: './img/album-lana.jpg'},
    {name: 'Melanie Martinez', image: './img/album-melanie.jpg'},
    {name: 'Pitbull', image: './img/album-pitbull.jpg'},
    {name: 'Pou', image: './img/album-pou.jpg'},
];




const albumsData = [
    {name: 'Fire', artist: '2NE1', image: './img/album-2ne1.jpg'},
    {name: 'Fireside', artist: 'Arctic Monkeys', image: './img/album-artic.jpg'},
    {name: 'Arirang', artist: 'BTS', image: './img/album-bts.png'},
    {name: 'Outside', artist: 'Calvin Harris', image: './img/album-calvis.jpg'},
    {name: 'HIT ME HARD AND SOFT', artist: 'Billie Eilish', image: './img/album-hit-me.jpg'}
];

const artistGrid = document.querySelector('.artists-grid')
const albumsGrid = document.querySelector('.albums-grid')


function renderArtists(items) {
    artistGrid.replaceChildren();

    if (!items.length) {
        artistGrid.innerHTML = '<p class="empty-state">Nenhum artista encontrado.</p>';
        return;
    }

    items.forEach(artist => {
        const card = document.createElement('article');
        card.className = 'artist-card';
        card.tabIndex = 0;
        card.innerHTML = `
            <img src="${artist.image}" alt="Foto de ${artist.name}">
            <div>
                <h3>${artist.name}</h3>
                <p>Artista</p>
            </div>
        `;
        card.addEventListener('click', () => selectCard(card, `${artist.name} selecionado`));
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectCard(card, `${artist.name} selecionado`);
            }
        });
        artistGrid.appendChild(card);
    });
}

function renderAlbums(items) {
    albumsGrid.replaceChildren();

    if (!items.length) {
        albumsGrid.innerHTML = '<p class="empty-state">Nenhum album encontrado.</p>';
        return;
    }

    items.forEach(album => {
        const card = document.createElement('article');
        card.className = 'album-card';
        card.tabIndex = 0;
        card.innerHTML = `
            <img src="${album.image}" alt="Capa do album ${album.name}">
            <div>
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
            </div>
        `;
        card.addEventListener('click', () => selectCard(card, `${album.name} selecionado`));
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectCard(card, `${album.name} selecionado`);
            }
        });
        albumsGrid.appendChild(card);
    });
}

const searchInput = document.querySelector('#search-input');
const clearSearch = document.querySelector('.clear-search');

function filterContent() {
    const query = searchInput.value.trim().toLowerCase();
    clearSearch.hidden = query.length === 0;

    renderArtists(artistsData.filter(artist =>
        artist.name.toLowerCase().includes(query)
    ));
    renderAlbums(albumsData.filter(album =>
        album.name.toLowerCase().includes(query) ||
        album.artist.toLowerCase().includes(query)
    ));
}

searchInput.addEventListener('input', filterContent);
clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    filterContent();
});

const toast = document.createElement('div');
toast.className = 'toast';
toast.setAttribute('role', 'status');
document.body.appendChild(toast);
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2200);
}

function selectCard(card, message) {
    document.querySelectorAll('.artist-card.selected, .album-card.selected')
        .forEach(selected => selected.classList.remove('selected'));
    card.classList.add('selected');
    showToast(message);
}

document.querySelectorAll('.nav-playlist button, .nav-podcast button').forEach(button => {
    button.addEventListener('click', () => showToast(button.textContent.trim()));
});

document.querySelector('.nav-lang-button').addEventListener('click', () => {
    showToast('Idioma: Português do Brasil');
});

document.querySelector('#premium-button').addEventListener('click', () => {
    showToast('Inscrição no Premium iniciada');
});

renderArtists(artistsData);
renderAlbums(albumsData);
})






