import { ArrowRight } from "lucide-react";
import type { Page } from "../data/types";
export function Hero({onNavigate}: {onNavigate:(page:Page)=>void}) { return (<div className="hero">
<div className="hero-copy">
<p className="eyebrow">Cidadania sem complicação</p>
<h1>Entenda de forma simples quem faz o quê na política brasileira.</h1>
<p>Informações claras sobre os três Poderes, os cargos públicos e como as decisões afetam o seu dia a dia.</p>
<button className="primary hero-action" onClick={() => onNavigate("poderes")}>Conheça os três Poderes <ArrowRight size={18} aria-hidden="true" /></button>
</div>
<div aria-hidden="true" className="hero-art">
<div className="cloud c1"></div><div className="cloud c2"></div>
<div className="building"><div className="tower t1"></div><div className="tower t2"></div><div className="tower t3"></div><div className="base"></div><div className="ground"></div></div>
</div>
</div>); }