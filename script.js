/* ==========================================================================
   NEX TECH — SCRIPT INTERATIVO (ENGINE JS, PARALLAX 3D & CANVAS CYBER)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. INICIALIZAR ÍCONES LUCIDE
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. PARALLAX 3D NO TECLADO PRINCIPAL (TILT EFFECT AO MOVER O MOUSE)
    const keyboardCard = document.getElementById('hero-keyboard-card');
    if (keyboardCard) {
        document.addEventListener('mousemove', (e) => {
            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;

            // Calcula a posição do cursor relativa ao centro da tela (-0.5 a 0.5)
            const mouseX = (e.clientX / windowWidth) - 0.5;
            const mouseY = (e.clientY / windowHeight) - 0.5;

            // Rotação em eixos X e Y
            const rotateY = mouseX * 18; // Rotação máxima em Y
            const rotateX = -mouseY * 18; // Rotação máxima em X

            keyboardCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
        });

        // Reseta suavemente quando o cursor sai do viewport
        document.addEventListener('mouseleave', () => {
            keyboardCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    }

    // 3. CANVAS BACKGROUND: PARTÍCULAS INTERATIVAS ICE CYAN
    const canvas = document.getElementById('bg-glow-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = window.innerWidth < 768 ? 30 : 60;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Estrutura das Partículas
        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.4 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                    this.reset();
                }
            }

            draw() {
                ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }

    // 4. REVELAÇÃO SUAVE DURANTE A ROLAGEM (REVEAL ON SCROLL)
    const revealElements = document.querySelectorAll('.glass-card, .glass-card-interactive, section h2');

    revealElements.forEach(el => el.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => observer.observe(el));

    // 5. HEADER GLASS EFFECT NO SCROLL
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('shadow-[0_10px_30px_rgba(0,0,0,0.8)]', 'border-b', 'border-ice-400/30');
        } else {
            header.classList.remove('shadow-[0_10px_30px_rgba(0,0,0,0.8)]', 'border-b', 'border-ice-400/30');
        }
    });

    // 6. CHART.JS — GRÁFICO DOUGHNUT DE DISTRIBUIÇÃO DO LUCRO
    const profitChartElement = document.getElementById('profitChartCanvas');
    if (profitChartElement && typeof Chart !== 'undefined') {
        const ctxProfit = profitChartElement.getContext('2d');

        new Chart(ctxProfit, {
            type: 'doughnut',
            data: {
                labels: [
                    '% Custo do Produto (COGS)',
                    '% Custos Invisíveis Operacionais',
                    '% Margem Líquida Real (+40%)'
                ],
                datasets: [{
                    data: [135, 145, 219],
                    backgroundColor: [
                        '#3B82F6', // Azul Custo
                        '#F59E0B', // Amarelo Invisíveis
                        '#10B981'  // Verde Lucro Real
                    ],
                    borderColor: '#030508',
                    borderWidth: 4,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(8, 12, 20, 0.95)',
                        titleFont: { family: 'Orbitron', size: 11 },
                        bodyFont: { family: 'Inter', size: 12 },
                        borderColor: 'rgba(0, 240, 255, 0.4)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function (context) {
                                let value = context.raw;
                                let percentage = ((value / 499) * 100).toFixed(1);
                                return ` R$ ${value},00 (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '72%',
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1800
                }
            }
        });
    }

});

// LÓGICA DO MENU MOBILE (TOGGLE)
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('hidden');
        if (isOpen) {
            mobileMenu.classList.remove('hidden');
            menuIconOpen.classList.add('hidden');
            menuIconClose.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
        }
    });

    // Fechar menu mobile ao clicar em qualquer link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
        });
    });
}

// Botão Cyber Lab no Header
const openLabHeaderBtn = document.getElementById('open-lab-header-btn');
const openLabMobileBtn = document.getElementById('open-lab-mobile-btn');
const labModalHeader = document.getElementById('cyber-lab-modal');

[openLabHeaderBtn, openLabMobileBtn].forEach(btn => {
    if (btn && labModalHeader) {
        btn.addEventListener('click', () => {
            labModalHeader.classList.add('active');
            if (mobileMenu) mobileMenu.classList.add('hidden');
        });
    }
});




/*BEATTLE LAB*/

/* ==========================================================================
   INTERATIVIDADE DA ABA 1 — NEX ARENA // BATTLE LAB
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. CALCULADORA DE DPS & GANHO DE DESEMPENHO
    const gameSelect = document.getElementById('dps-game-select');
    const keyboardRange = document.getElementById('current-keyboard-range');
    const currentMsVal = document.getElementById('current-ms-val');
    const dpsMsSaved = document.getElementById('dps-ms-saved');
    const dpsFeedbackText = document.getElementById('dps-feedback-text');

    function updateDpsCalculation() {
        if (!keyboardRange || !dpsMsSaved) return;

        const currentDistance = parseFloat(keyboardRange.value);
        currentMsVal.textContent = `${currentDistance.toFixed(1)} mm (Mecânico)`;

        // Cálculo aproximado: cada 1mm a menos de distância economiza ~9.5ms de tempo mecânico
        const msDifference = ((currentDistance - 0.1) * 9.8).toFixed(1);
        dpsMsSaved.textContent = `+${msDifference} ms`;

        const selectedGame = gameSelect ? gameSelect.value : 'valorant';
        if (selectedGame === 'valorant' || selectedGame === 'cs2') {
            dpsFeedbackText.textContent = `Counter-strafing instantâneo: parada ${msDifference}ms mais rápida para tiro preciso.`;
        } else if (selectedGame === 'fortnite') {
            dpsFeedbackText.textContent = `Edição rápida: permite confirmação de parede ${msDifference}ms antes do oponente.`;
        } else {
            dpsFeedbackText.textContent = `Maior precisão em BPMs altos sem perda de registro de tecla.`;
        }
    }

    if (keyboardRange) keyboardRange.addEventListener('input', updateDpsCalculation);
    if (gameSelect) gameSelect.addEventListener('change', updateDpsCalculation);

    // 2. MATRIZ DE COMPARATIVO DINÂMICA
    const competitorSelect = document.getElementById('competitor-select');
    const compNameTh = document.getElementById('competitor-name-th');
    const compTech = document.getElementById('comp-tech');
    const compActuation = document.getElementById('comp-actuation');
    const compRapid = document.getElementById('comp-rapid');
    const compDurability = document.getElementById('comp-durability');
    const compPrice = document.getElementById('comp-price');

    const competitorData = {
        'brand-x': {
            name: 'Marca "X"',
            tech: 'Mecânico Tradicional',
            actuation: '2.0mm (Fixo)',
            rapid: 'Não Possui',
            durability: '50 Milhões de Cliques',
            price: 'R$ 1.299,00'
        },
        'brand-y': {
            name: 'Marca "Y"',
            tech: 'Óptico Primeira Geração',
            actuation: '1.5mm (Fixo)',
            rapid: 'Incompatível',
            durability: '80 Milhões de Cliques',
            price: 'R$ 1.099,00'
        }
    };

    if (competitorSelect) {
        competitorSelect.addEventListener('change', (e) => {
            const data = competitorData[e.target.value];
            if (data) {
                if (compNameTh) compNameTh.textContent = data.name;
                if (compTech) compTech.textContent = data.tech;
                if (compActuation) compActuation.textContent = data.actuation;
                if (compRapid) compRapid.textContent = data.rapid;
                if (compDurability) compDurability.textContent = data.durability;
                if (compPrice) compPrice.textContent = data.price;
            }
        });
    }

    // 3. ROLETA CYBER DE LOOT BOX
    const spinBtn = document.getElementById('spin-loot-btn');
    const track = document.getElementById('loot-roulette-track');
    const lootMsg = document.getElementById('loot-result-msg');
    const wonItemName = document.getElementById('won-item-name');

    const lootItems = [
        { name: 'Cabo Espiralado Coiled', icon: 'cable' },
        { name: 'Keycap Extra Acrílica', icon: 'square' },
        { name: 'Cupom R$ 50 OFF Extra', icon: 'tag' },
        { name: 'Mousepad Speed XL', icon: 'maximize-2' },
        { name: 'Lubrificante Switch Premium', icon: 'droplet' }
    ];

    // Popular a roleta repetindo os itens para gerar o efeito de rolagem
    if (track) {
        let itemsHTML = '';
        for (let i = 0; i < 8; i++) { // Repete a lista 8 vezes
            lootItems.forEach(item => {
                itemsHTML += `
                    <div class="loot-card">
                        <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                        <span>${item.name}</span>
                    </div>
                `;
            });
        }
        track.innerHTML = itemsHTML;
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    let isSpinning = false;
    if (spinBtn && track) {
        spinBtn.addEventListener('click', () => {
            if (isSpinning) return;
            isSpinning = true;
            spinBtn.disabled = true;
            spinBtn.style.opacity = '0.5';

            // Escolhe um prêmio aleatório
            const winningIndex = Math.floor(Math.random() * lootItems.length);
            const winningItem = lootItems[winningIndex];

            // Calcula o deslocamento da roleta em pixels
            const cardWidth = 146; // largura do card (130px + gap 16px)
            const targetPosition = (cardWidth * (lootItems.length * 5 + winningIndex)) - 120;

            track.style.transform = `translateX(-${targetPosition}px)`;

            setTimeout(() => {
                if (wonItemName) wonItemName.textContent = winningItem.name;
                if (lootMsg) lootMsg.classList.remove('hidden');
                spinBtn.style.display = 'none';
            }, 4100);
        });
    }

});
