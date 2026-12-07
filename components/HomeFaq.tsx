import { FaqList } from "./FaqList";
import type { Page } from "../data/types";

const homeQuestions = [
  ["Qual é a diferença entre Executivo e Legislativo?", "O Executivo administra e coloca políticas públicas em prática. O Legislativo cria e debate leis, além de fiscalizar a atuação do Executivo."],
  ["Vereador pode criar qualquer tipo de lei?", "Não. A atuação do vereador está ligada ao município e deve respeitar a Constituição e as competências dos demais entes e Poderes."],
  ["Qual é a função de um prefeito?", "Administrar o município, executar políticas públicas locais e gerir serviços e recursos municipais, dentro da lei e do orçamento aprovado."],
  ["O Judiciário cria leis?", "Em regra, não. Sua função principal é julgar conflitos e garantir a aplicação da Constituição e das leis. Há situações específicas em que decisões judiciais produzem efeitos gerais."],
] as const;

export function HomeFaq({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h2>Perguntas frequentes</h2>
          <p className="sub">Respostas diretas para dúvidas comuns.</p>
        </div>
        <button className="primary" onClick={() => onNavigate("perguntas")}>Ver todas</button>
      </div>
      <FaqList items={homeQuestions} />
    </section>
  );
}
