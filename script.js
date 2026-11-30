document.querySelectorAll('.proyecto-card').forEach(card => {
    const ytId = card.getAttribute('data-yt');
    const driveId = card.getAttribute('data-drive');
    const p = 'https:' + '//';

    if (ytId) {
        const ytUrl = p + 'www.' + 'youtube' + '.com/watch?v=' + ytId;
        card.querySelectorAll('.link-yt').forEach(link => link.href = ytUrl);
        
        const img = card.querySelector('.img-yt');
        if (img) {
            img.src = p + 'i.' + 'ytimg' + '.com/vi/' + ytId + '/hqdefault.jpg';
        }
    }

    if (driveId) {
        const driveUrl = p + 'drive.' + 'google' + '.com/drive/folders/' + driveId + '?usp=sharing';
        card.querySelectorAll('.link-drive').forEach(link => link.href = driveUrl);
    }
});



// 2. Animación de rayos rojos en el fondo
const canvas = document.getElementById('lienzo-rayos');
const ctx = canvas.getContext('2d');

function ajustarTamano() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', ajustarTamano);
ajustarTamano();

function dibujarRayo() {
    let x = Math.random() * canvas.width;
    let y = 0;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);

    ctx.strokeStyle = '#ff1e1e';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#ff0000';
    ctx.shadowBlur = 18;

    while (y < canvas.height) {
        x += (Math.random() - 0.5) * 60;
        y += Math.random() * 35 + 10;
        ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 0, 0, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function animar() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.035) {
        dibujarRayo();
    }

    requestAnimationFrame(animar);
}

animar();
