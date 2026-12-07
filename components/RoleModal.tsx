import { Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Role } from "../data/types";

export function RoleModal({ role, onClose }: { role: Role; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" aria-labelledby="modalTitle"
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={event => {
        if (event.key === "Escape") onClose();
        if (event.key === "Tab") event.preventDefault();
      }}>
      <div className="modal">
        <div className="modal-head">
          <div className="role-avatar" style={{ background: role.color }} aria-hidden="true"><role.icon size={26} aria-hidden="true" /></div>
          <div>
            <h2 id="modalTitle">{role.name}</h2>
            <p>{role.power} · {role.sphere}</p>
          </div>
          <button ref={closeButton} type="button" className="close" aria-label="Fechar" onClick={onClose}><X size={24} aria-hidden="true" /></button>
        </div>
        <div className="modal-content">
          {role.example && <h3>O que faz</h3>}
          <p>{role.what}</p>
          <h3>{role.example ? "Principais responsabilidades" : "Vale saber"}</h3>
          <ul className="check-list">
            {role.situations.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
          {role.example && (
            <>
              <h3>Exemplo prático</h3>
              <p>{role.example}</p>
              <h3>Onde atua</h3>
              <p>{role.where}</p>
            </>
          )}
          <div className="info-box">
            <strong>{role.example ? "Limites do cargo" : "Observação"}</strong>
            <p>{role.limits}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
