import type { Page } from "../data/types";
export function HomeFaq({onNavigate}: {onNavigate:(page:Page)=>void}) { return (<section className="section">
<div className="section-head"><div><h2>Perguntas frequentes</h2><p className="sub">Respostas diretas para dúvidas comuns.</p></div><button className="primary" onClick={() => onNavigate("perguntas")}>Ver todas</button></div>
<div className="faq-grid">
<details><summary>Qual é a diferença entre Executivo e Legislativo?</summary><p>O Executivo administra e coloca políticas públicas em prática. O Legislativo cria e debate leis, além de fiscalizar a atuação do Executivo.</p></details>
<details><summary>Vereador pode criar qualquer tipo de lei?</summary><p>Não. A atuação do vereador está ligada ao município e deve respeitar a Constituição e as competências dos demais entes e Poderes.</p></details>
<details><summary>Qual é a função de um prefeito?</summary><p>Administrar o município, executar políticas públicas locais e gerir serviços e recursos municipais, dentro da lei e do orçamento aprovado.</p></details>
<details><summary>O Judiciário cria leis?</summary><p>Em regra, não. Sua função principal é julgar conflitos e garantir a aplicação da Constituição e das leis. Há situações específicas em que decisões judiciais produzem efeitos gerais.</p></details>
</div>
</section>); }