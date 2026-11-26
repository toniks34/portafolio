const canvas = document.getElementById('lienzo-rayos');
const ctx = canvas.getContext('2d');

// Ajusta el tamaño del lienzo al tamaño de la ventana
function ajustarTamano() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', ajustarTamano);
ajustarTamano();

// Función que dibuja un rayo quebrado desde arriba hacia abajo
function dibujarRayo() {
    let x = Math.random() * canvas.width; // Posición horizontal aleatoria
    let y = 0; // Empieza arriba de todo

    ctx.beginPath();
    ctx.moveTo(x, y);

    // Configuración visual del rayo rojo neón
    ctx.strokeStyle = '#ff1e1e';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#ff0000';
    ctx.shadowBlur = 20;

    // Dibuja el zigzag del rayo hasta llegar abajo
    while (y < canvas.height) {
        x += (Math.random() - 0.5) * 60; // Desvío aleatorio a izquierda o derecha
        y += Math.random() * 35 + 10;    // Avance hacia abajo
        ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Efecto de destello rojo sutil en toda la pantalla cuando cae un rayo
    ctx.fillStyle = 'rgba(255, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Bucle de animación que va borrando suavemente los rayos anteriores
function animar() {
    // Pinta un velo negro semitransparente para que el rayo se desvanezca
    ctx.fillStyle = 'rgba(5, 5, 5, 0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Probabilidad de que caiga un rayo nuevo en este fotograma (ajustable)
    if (Math.random() < 0.04) {
        dibujarRayo();
    }

    requestAnimationFrame(animar);
}

// Inicia la animación
animar();
