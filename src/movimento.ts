// A rolagem desliza com a roda do mouse (no toque, continua a do aparelho) e
// dois movimentos a acompanham: textos que surgem uma vez e a página que
// anoitece nos trabalhos. O acender e apagar dos trabalhos fica no CSS.
import Lenis from 'lenis';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
}

const raiz = document.documentElement;

const surgir = new IntersectionObserver(
  (itens) => {
    for (const item of itens) {
      if (!item.isIntersecting) continue;
      item.target.classList.add('visto');
      surgir.unobserve(item.target);
    }
  },
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('.surge').forEach((el) => surgir.observe(el));

// Ao trocar de língua, continua na mesma seção
const lingua = document.querySelector<HTMLAnchorElement>('.lingua');
lingua?.addEventListener('click', () => {
  const meio = innerHeight / 2;
  const secao = [...document.querySelectorAll('main > section')].find((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top <= meio && bottom > meio;
  });
  if (secao && secao.id !== 'inicio') lingua.hash = secao.id;
});

// Uma linha imaginária no meio da tela decide o que está em foco
const linha = { rootMargin: '-50% 0px -50% 0px' };

const noites = new Set<Element>();
const anoitecer = new IntersectionObserver((itens) => {
  for (const item of itens) item.isIntersecting ? noites.add(item.target) : noites.delete(item.target);
  raiz.classList.toggle('noite', noites.size > 0);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', noites.size ? '#191b1c' : '#d6d7c6');
}, linha);
document.querySelectorAll('[data-noite]').forEach((el) => anoitecer.observe(el));
