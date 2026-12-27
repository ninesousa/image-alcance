/* =========================================================
   CONTATO — o WhatsApp do site inteiro é definido SÓ AQUI.
   Todos os botões (topo, menu, contato, rodapé) e o número
   que aparece escrito usam estes valores.
   ========================================================= */
const WHATSAPP = {
  numero: '551100000000',            // DDI 55 + DDD + número, só os dígitos
  exibicao: '(11) 0000-0000',        // como o número aparece escrito no site
  mensagem: 'Olá! Vim pelo site e gostaria de enviar um exame.', // texto que já vem escrito na conversa
};

const linkWhatsapp = `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent(WHATSAPP.mensagem)}`;
document.querySelectorAll('[data-whatsapp]').forEach((link) => { link.href = linkWhatsapp; });
document.querySelectorAll('[data-whatsapp-numero]').forEach((el) => { el.textContent = WHATSAPP.exibicao; });

/* =========================================================
   Imagem Alcance · comportamento do site (sem bibliotecas)
   2. Menu do celular
   3. Régua e varredura ligadas à rolagem
   4. Entrada suave das seções
   ========================================================= */

const raiz = document.documentElement;
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 2. Menu do celular ---------- */
const menuBotao = document.querySelector('[data-menu-botao]');
const menuCelular = document.querySelector('[data-menu]');

function abrirMenu(abrir) {
  menuCelular.hidden = !abrir;
  menuBotao.setAttribute('aria-expanded', String(abrir));
  menuBotao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}
menuBotao?.addEventListener('click', () => abrirMenu(menuCelular.hidden));
menuCelular?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => abrirMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menuCelular.hidden) abrirMenu(false); });

/* ---------- 3. Efeitos ligados à rolagem ---------- */
const limitar = (v) => Math.min(1, Math.max(0, v));
const regua = document.querySelector('[data-regua]');
const como = document.querySelector('#como-funciona');
const varredura = document.querySelector('[data-varredura]');

function atualizarRolagem() {
  const alturaTela = window.innerHeight;

  // Régua de medida corre para o lado
  if (regua) regua.style.setProperty('--desloc', `${-window.scrollY * 0.3}px`);

  // Varredura atravessa a seção "Como funciona"
  if (como && varredura) {
    const caixa = como.getBoundingClientRect();
    const progresso = limitar((alturaTela * 0.7 - caixa.top) / (caixa.height + alturaTela * 0.4));
    varredura.style.transform = `translateX(${progresso * (caixa.width - 3)}px)`;
  }
}

if (!semMovimento) {
  let agendado = false;
  const aoRolar = () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { atualizarRolagem(); agendado = false; });
  };
  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  atualizarRolagem();
}

/* ---------- 4. Entrada suave das seções ---------- */
const itens = document.querySelectorAll('[data-revelar]');
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  itens.forEach((item) => observador.observe(item));
} else {
  itens.forEach((item) => item.classList.add('visivel'));
}

/* Ano atual no rodapé */
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = new Date().getFullYear(); });
