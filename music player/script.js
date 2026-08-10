const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const sidebar = document.querySelector('.container .sidebar');

menuOpen.addEventListener('click', () => sidebar.style.left = '0');
menuClose.addEventListener('click', () => sidebar.style.left = '-100%');

// إضافة مشغل الصوت
const audioPlayer = new Audio();

// قائمة الأغاني
const songs = {
    "Blinding Lights": "songs/blinding_lights.mp3",
    "Kissland": "songs/kissland.mp3",
    "We Still Don't Trust You": "songs/we_still_dont_trust_you.mp3",
    "Timeless": "songs/timeless.mp3",
    "Wicked Games": "songs/wicked_games.mp3"
};

// دالة تشغيل الأغنية
function playSong(songTitle) {
    if (songs[songTitle]) {
        audioPlayer.src = songs[songTitle];
        audioPlayer.play();
    }
}

// ربط أزرار التشغيل في القائمة بوظيفة تشغيل الأغنية
const playButtons = document.querySelectorAll('.bxs-right-arrow');
const songTitles = document.querySelectorAll('.music-list .details h5');

playButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const songTitle = songTitles[index].innerText.trim();
        playSong(songTitle);
    });
});

// تشغيل الأغنية من المشغل الرئيسي
const mainPlayButton = document.querySelector('.music-player .play-button');
const mainSongTitle = document.querySelector('.music-player .description h3');

mainPlayButton.addEventListener('click', () => {
    const songTitle = mainSongTitle.innerText.trim();
    playSong(songTitle);
});

const audioElement = document.getElementById("kissland");
document.getElementById("kissland").addEventListener("click", () => {
  audioElement.play();
});
function playSong(kissland) {
    const audioElement = document.getElementById(kissland);
    // تشغيل الصوت عند النقر على الأيقونة
    audioElement.play();
  }
