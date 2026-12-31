// Três movimentos, todos ligados à rolagem e nenhum preso a ela:
// 1. textos e imagens surgem uma vez;
// 2. a página anoitece ao chegar nos trabalhos e clareia na volta;
// 3. a imagem do trabalho em foco aparece por cima da anterior.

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

const linhas = document.querySelectorAll<HTMLElement>('[data-trabalho]');
const quadros = document.querySelectorAll<HTMLElement>('[data-quadro]');
function focar(id: string) {
  linhas.forEach((el) => el.classList.toggle('em-foco', el.dataset.trabalho === id));
  quadros.forEach((el) => el.classList.toggle('visivel', el.dataset.quadro === id));
}
const foco = new IntersectionObserver((itens) => {
  for (const item of itens) if (item.isIntersecting) focar((item.target as HTMLElement).dataset.trabalho!);
}, linha);
linhas.forEach((el) => {
  foco.observe(el);
  el.addEventListener('focusin', () => focar(el.dataset.trabalho!));
});
if (linhas[0]) focar(linhas[0].dataset.trabalho!);
