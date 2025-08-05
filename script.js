  const btn = document.getElementById('recompensaBtn');
    const mensagem = document.getElementById('mensagemFim');

    btn.addEventListener('click', () => {
      mensagem.style.display = 'block';
      btn.style.display = 'none';

      const duration = 10 * 1000;
      const end = Date.now() + duration;

      const confettiInterval = setInterval(() => {
        if (Date.now() > end) {
          clearInterval(confettiInterval);
          return;
        }

        confetti({
          particleCount: 80,
          startVelocity: 30,
          spread: 360,
          ticks: 60,
          origin: {
            x: Math.random(),
            y: Math.random() - 0.2
          }
        });
      }, 250);
    });

    const links = document.querySelectorAll('.menu a');
    const sections = document.querySelectorAll('.secao');

    links.forEach(link => {
      link.addEventListener('click', () => {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        sections.forEach(section => section.classList.remove('active-section'));
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.classList.add('active-section');
        }
      });
    });

    (function() {
      const rato = document.getElementById('rato');
      let posX = 0;
      let indoDireita = true;
      const velocidade = 2;

      function mover() {
        const larguraTela = window.innerWidth;
        if (indoDireita) {
          posX += velocidade;
          if (posX >= larguraTela - rato.offsetWidth) {
            indoDireita = false;
            rato.style.transform = 'scaleX(-1)'; // vira para esquerda
          }
        } else {
          posX -= velocidade;
          if (posX <= 0) {
            indoDireita = true;
            rato.style.transform = 'scaleX(1)'; // vira para direita
          }
        }
        rato.style.left = posX + 'px';
        requestAnimationFrame(mover);
      }

      mover();
    })();