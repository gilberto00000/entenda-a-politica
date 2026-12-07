import { Building2, Landmark, Scale } from "lucide-react";
export function PowerCards({onPower}: {onPower:(id:string)=>void}) { return (<section className="section">
<div className="section-head"><div><h2>Os três Poderes</h2><p className="sub">Cada Poder tem funções próprias e atua com autonomia e equilíbrio.</p></div><span className="chip">GUIA RÁPIDO</span></div>
<div className="cards">
<button className="power-card green" onClick={() => onPower("executivo")}><span className="icon"><Building2 size={24} aria-hidden="true" /></span><h3>Executivo</h3><p>Administra o Estado e executa políticas públicas.</p></button>
<button className="power-card blue" onClick={() => onPower("legislativo")}><span className="icon"><Landmark size={24} aria-hidden="true" /></span><h3>Legislativo</h3><p>Elabora leis, representa a população e fiscaliza o Executivo.</p></button>
<button className="power-card purple" onClick={() => onPower("judiciario")}><span className="icon"><Scale size={24} aria-hidden="true" /></span><h3>Judiciário</h3><p>Julga conflitos e aplica a lei aos casos concretos.</p></button>
</div>
</section>); }