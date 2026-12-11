function openModal(src, caption) {
  var modalImg = document.getElementById('modalImg');
  var modalCaption = document.getElementById('modalCaption');
  var modal = document.getElementById('modal');
  if (modalImg) modalImg.src = src;
  if (modalCaption) modalCaption.textContent = caption;
  if (modal) modal.classList.add('active');
}

function closeModal() {
  var modal = document.getElementById('modal');
  if (modal) modal.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', function() {
  var modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });
});

var video = document.getElementById('mainVideo');
var playPauseBtn = document.getElementById('playPauseBtn');
var videoTimeEl = document.getElementById('video-time');

function videoRewind() {
  if (!video) return;
  video.currentTime = Math.max(0, video.currentTime - 5);
}

function videoForward() {
  if (!video) return;
  video.currentTime = Math.min(video.duration || video.currentTime, video.currentTime + 5);
}

function videoPlayPause() {
  if (!video) return;
  if (video.paused) {
    video.play().then(function() {
      if (playPauseBtn) playPauseBtn.textContent = '⏸ Пауза';
    }).catch(function(err) {
      console.log('Ошибка:', err);
    });
  } else {
    video.pause();
    if (playPauseBtn) playPauseBtn.textContent = '▶ Играть';
  }
}

function videoStop() {
  if (!video) return;
  video.pause();
  video.currentTime = 0;
  if (playPauseBtn) playPauseBtn.textContent = '▶ Играть';
}

if (video) {
  video.addEventListener('timeupdate', function() {
    if (videoTimeEl && !isNaN(video.duration)) {
      videoTimeEl.textContent = formatTime(video.currentTime) + ' / ' + formatTime(video.duration);
    }
  });
  video.addEventListener('ended', function() {
    if (playPauseBtn) playPauseBtn.textContent = '▶ Играть';
  });
}

var audio = document.getElementById('mainAudio');
var audioPlayPauseBtn = document.getElementById('audioPlayPauseBtn');
var audioTimeEl = document.getElementById('audio-time');

function audioRewind() {
  if (!audio) return;
  audio.currentTime = Math.max(0, audio.currentTime - 5);
}

function audioForward() {
  if (!audio) return;
  audio.currentTime = Math.min(audio.duration || audio.currentTime, audio.currentTime + 5);
}

function audioPlayPause() {
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(function() {
      if (audioPlayPauseBtn) audioPlayPauseBtn.textContent = '⏸ Пауза';
    }).catch(function(err) {
      console.log('Ошибка:', err);
    });
  } else {
    audio.pause();
    if (audioPlayPauseBtn) audioPlayPauseBtn.textContent = '▶ Слушать';
  }
}

function audioStop() {
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
  if (audioPlayPauseBtn) audioPlayPauseBtn.textContent = '▶ Слушать';
}

if (audio) {
  audio.addEventListener('timeupdate', function() {
    if (audioTimeEl && !isNaN(audio.duration)) {
      audioTimeEl.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration);
    }
  });
  audio.addEventListener('ended', function() {
    if (audioPlayPauseBtn) audioPlayPauseBtn.textContent = '▶ Слушать';
  });
}

function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  var m = Math.floor(seconds / 60);
  var s = Math.floor(seconds % 60);
  if (s < 10) s = '0' + s;
  return m + ':' + s;
}