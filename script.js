// 1. GESTÃO DE DADOS (Simulando um banco de dados)
const destaques = [
    { title: "Drible de Sola", desc: "A base do controle de bola no futsal." },
    { title: "Ala Explosivo", desc: "Velocidade e drible nas laterais da quadra." },
    { title: "Fixos de Ferro", desc: "A segurança defensiva que inicia o jogo." }
];

// 2. RENDERIZAÇÃO DINÂMICA (Visão Sistêmica: JS injetando no HTML)
function carregarGaleria() {
    const container = document.getElementById('gallery-container');
    container.innerHTML = destaques.map(item => `
        <article class="card">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </article>
    `).join('');
}

// 3. ACESSIBILIDADE: CONTROLE DE FONTE
let currentSize = 16;
const updateFontSize = (delta) => {
    currentSize += delta;
    document.documentElement.style.setProperty('--font-size-base', currentSize + 'px');
};

document.getElementById('font-up').addEventListener('click', () => updateFontSize(2));
document.getElementById('font-down').addEventListener('click', () => updateFontSize(-2));

// 4. ALTO CONTRASTE
document.getElementById('toggle-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
});

// 5. LÓGICA DE SCROLL REVEAL
const checkScroll = () => {
    const sections = document.querySelectorAll('.scroll-reveal');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.classList.add('active');
        }
    });
};

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
    carregarGaleria();
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Executa uma vez no início
});
