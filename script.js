// Control de música
const btnMusica = document.getElementById('btn-musica');
const audio = document.getElementById('musica-fondo');
audio.volume = 0.5; // Volumen inicial al 50% para que sea agradable
let reproduciendo = false;

btnMusica.addEventListener('click', () => {
    if (reproduciendo) {
        audio.pause();
        btnMusica.textContent = '🎵 Reproducir música';
    } else {
        audio.play();
        btnMusica.textContent = '⏸️ Pausar música';
    }
    reproduciendo = !reproduciendo;
});

// Lógica del efecto Raspa y Gana para cada tarjeta
document.querySelectorAll('.polaroid').forEach((tarjeta) => {
    const canvas = tarjeta.querySelector('.capa-raspa');
    const dedicatoria = tarjeta.querySelector('.dedicatoria');
    const ctx = canvas.getContext('2d');
    
    canvas.width = 270;
    canvas.height = 270;

    // Pintar la capa plateada inicial
    const gradiente = ctx.createLinearGradient(0, 0, 270, 270);
    gradiente.addColorStop(0, '#bdc3c7');
    gradiente.addColorStop(0.5, '#ecf0f1');
    gradiente.addColorStop(1, '#95a5a6');
    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Texto indicador sobre la capa plateada
    ctx.fillStyle = '#555';
    ctx.font = '20px Poppins';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Raspa aquí ✨', canvas.width / 2, canvas.height / 2);

    let raspando = false;

    function raspar(x, y) {
        // Inicia la música automáticamente la primera vez que raspa
        if (!reproduciendo) {
            btnMusica.click();
        }
        
        // Revela el mensaje de esta tarjeta Polaroid
        if (!dedicatoria.classList.contains('revelada')) {
            dedicatoria.classList.add('revelada');
        }

        // Borra la capa plateada
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
    }

    function obtenerCoordenadas(e) {
        const rect = canvas.getBoundingClientRect();
        const clienteX = e.touches ? e.touches[0].clientX : e.clientX;
        const clienteY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clienteX - rect.left,
            y: clienteY - rect.top
        };
    }

    // Eventos para Mouse (PC)
    canvas.addEventListener('mousedown', (e) => { raspando = true; const pos = obtenerCoordenadas(e); raspar(pos.x, pos.y); });
    canvas.addEventListener('mousemove', (e) => { if (raspando) { const pos = obtenerCoordenadas(e); raspar(pos.x, pos.y); } });
    window.addEventListener('mouseup', () => { raspando = false; });

    // Eventos para Pantalla Táctil (Celular)
    canvas.addEventListener('touchstart', (e) => { raspando = true; const pos = obtenerCoordenadas(e); raspar(pos.x, pos.y); });
    canvas.addEventListener('touchmove', (e) => { if (raspando) { const pos = obtenerCoordenadas(e); raspar(pos.x, pos.y); } });
    window.addEventListener('touchend', () => { raspando = false; });
});