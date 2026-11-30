import { scenarios } from "../data/scenarios";
export function Scenarios({onScenario}: {onScenario:(id:keyof typeof scenarios)=>void}) { return (<section className="section">
<div className="section-head"><div><h2>Política no dia a dia</h2><p className="sub">Escolha uma situação para descobrir quem costuma ser responsável.</p></div></div>
<div className="scenario-list">
<button className="scenario" onClick={() => onScenario("escola")}><span>Quem administra uma escola municipal?</span><span>›</span></button>
<button className="scenario" onClick={() => onScenario("lei")}><span>Quem debate e aprova uma lei?</span><span>›</span></button>
<button className="scenario" onClick={() => onScenario("fiscalizacao")}><span>Quem fiscaliza as ações do prefeito?</span><span>›</span></button>
<button className="scenario" onClick={() => onScenario("justica")}><span>Quem julga um conflito na Justiça?</span><span>›</span></button>
</div>
</section>); }