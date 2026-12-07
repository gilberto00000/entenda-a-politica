import { ChevronRight } from "lucide-react";
import { roles } from "../data/roles";
import type { Role } from "../data/types";

const spheres = [
  ["todas", "Todas as esferas"],
  ["municipal", "Municipal"],
  ["estadual", "Estadual"],
  ["federal", "Federal"],
];
const powers = ["Executivo", "Legislativo", "Judiciário"];

type RolesProps = {
  query: string;
  setQuery: (value: string) => void;
  sphere: string;
  setSphere: (value: string) => void;
  power: string;
  setPower: (value: string) => void;
  onRole: (role: Role) => void;
};

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{M}/gu, "");
}

export function Roles({ query, setQuery, sphere, setSphere, power, setPower, onRole }: RolesProps) {
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  const filtered = roles.filter(role => {
    const searchable = normalizeSearch([role.name, role.summary, role.power, role.sphere].join(" "));
    return (sphere === "todas" || role.sphere === sphere)
      && (power === "todos" || role.power === power)
      && terms.every(term => searchable.includes(term));
  });

  function clearFilters() {
    setQuery("");
    setSphere("todas");
    setPower("todos");
  }

  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">Quem ocupa cada função</p>
        <h1>Conheça os cargos públicos</h1>
        <p className="sub">Selecione um cargo para entender suas principais responsabilidades e limites.</p>
      </div>
      <div className="role-controls">
        <div className="role-field">
          <label htmlFor="role-query">Buscar cargo</label>
          <input id="role-query" type="search" placeholder="Ex.: deputado federal" value={query}
            onChange={event => setQuery(event.target.value)} />
        </div>
        <div className="role-field">
          <label htmlFor="role-sphere">Esfera de atuação</label>
          <select id="role-sphere" value={sphere} onChange={event => setSphere(event.target.value)}>
            {spheres.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="role-field">
          <label htmlFor="role-power">Poder</label>
          <select id="role-power" value={power} onChange={event => setPower(event.target.value)}>
            <option value="todos">Todos os Poderes</option>
            {powers.map(value => <option key={value}>{value}</option>)}
          </select>
        </div>
      </div>
      <div className="role-results">
        <p role="status">
          {filtered.length === 0 ? "Nenhum cargo encontrado" :
            filtered.length === 1 ? "1 cargo encontrado" : `${filtered.length} cargos encontrados`}
        </p>
        {(query || sphere !== "todas" || power !== "todos") &&
          <button type="button" onClick={clearFilters}>Limpar busca e filtros</button>}
      </div>
      {filtered.length === 0 ? (
        <p className="empty">Tente outro termo ou ajuste os filtros.</p>
      ) : (
        <div className="role-grid">
          {filtered.map(role => (
            <button key={role.id} type="button" className="role-card" onClick={() => onRole(role)}>
              <span className="role-avatar" style={{ background: role.color }} aria-hidden="true"><role.icon size={24} aria-hidden="true" /></span>
              <span>
                <strong>{role.name}</strong>
                <small>{role.power} · Esfera {role.sphere}</small>
                <span className="role-summary">{role.summary}</span>
              </span>
              <ChevronRight className="arrow" size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
