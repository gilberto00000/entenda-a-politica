"use client";
import { Info } from "lucide-react";
import { useState } from "react";
import { Header } from "../components/Header";
import { Navigation } from "../components/Navigation";
import { Hero } from "../components/Hero";
import { PowerCards } from "../components/PowerCards";
import { Scenarios } from "../components/Scenarios";
import { HomeFaq } from "../components/HomeFaq";
import { Powers } from "../components/Powers";
import { Roles } from "../components/Roles";
import { Faq } from "../components/Faq";
import { RoleModal } from "../components/RoleModal";
import { scenarios } from "../data/scenarios";
import type { Page, Role } from "../data/types";
export default function Home(){
const [page,setPage]=useState<Page>("inicio");const [menu,setMenu]=useState(false);const [query,setQuery]=useState("");const [sphere,setSphere]=useState("todas");const [power,setPower]=useState("todos");const [role,setRole]=useState<Role|null>(null);
function navigate(p:Page){setPage(p);setMenu(false);window.scrollTo({top:0,behavior:"smooth"})}
function openScenario(id:keyof typeof scenarios){const s=scenarios[id];setRole({name:s.title,power:s.power,sphere:s.sphere,icon:Info,color:"var(--blue)",what:s.body,where:`Esfera: ${s.sphere}.`,situations:s.tips,limits:"As atribuições podem variar conforme a legislação e o caso concreto."})}
return <><Header open={menu} onMenu={()=>setMenu(!menu)} onSearch={q=>{setQuery(q);setSphere("todas");setPower("todos");navigate("cargos")}}/><main className="shell"><Navigation page={page} onNavigate={navigate} open={menu}/>{page==="inicio"?<><Hero onNavigate={navigate}/><PowerCards onPower={id=>{navigate("poderes");requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"}))}}/><Scenarios onScenario={openScenario}/><HomeFaq onNavigate={navigate}/></>:page==="poderes"?<Powers/>:page==="cargos"?<Roles {...{query,setQuery,sphere,setSphere,power,setPower}} onRole={setRole}/>:<Faq/>}<footer className="footer">Protótipo educativo • Conteúdo introdutório, sujeito a revisão jurídica e pedagógica.</footer></main><Navigation mobile page={page} onNavigate={navigate}/>{role&&<RoleModal role={role} onClose={()=>setRole(null)}/>}</>}
