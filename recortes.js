// Links por recorte: #institucional e #impacto adaptam a página; #inicio volta à visão geral.
{
  const ordem = {
    geral: ['pesquisa', 'advocacy', 'gestao', 'projetos'],
    institucional: ['advocacy', 'pesquisa', 'projetos', 'gestao'],
    impacto: ['projetos', 'gestao', 'advocacy', 'pesquisa'],
  };
  const primeiroProjeto = { geral: 'trilhas', institucional: 'conexao', impacto: 'trilhas' };
  const el = id => document.getElementById(id);

  const aplicar = inicial => {
    const alvo = location.hash.slice(1);
    if (!['institucional', 'impacto', 'inicio'].includes(alvo)) return;
    const recorte = alvo === 'inicio' ? 'geral' : alvo;
    document.documentElement.dataset.recorte = recorte;
    el('blocos').append(...ordem[recorte].map(el));
    document.querySelector('.projetos').prepend(el('projeto-' + primeiroProjeto[recorte]));
    if (inicial) return;
    scrollTo({ top: 0, behavior: 'instant' });
    el('conteudo').focus({ preventScroll: true });
  };
  aplicar(true);
  addEventListener('hashchange', () => aplicar(false));
}
