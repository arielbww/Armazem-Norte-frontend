import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export function UserMenu() {
  const { user, openAuth, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!user) {
    return (
      <button type="button" className="btn btn-primario entrar-botao" onClick={() => openAuth("login")}>
        <UserRound size={17} aria-hidden="true" />
        Entrar
      </button>
    );
  }

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <div className="conta" ref={root}>
      <button
        type="button"
        className="conta-botao"
        aria-expanded={open}
        aria-controls="menu-conta"
        onClick={() => setOpen(!open)}
      >
        <span className="conta-avatar" aria-hidden="true">
          {initials || <UserRound size={15} />}
        </span>
        <span className="conta-texto">
          <span className="conta-apoio">Minha conta</span>
          <span className="conta-nome">{user.name}</span>
        </span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>

      {open && (
        <div className="conta-painel" id="menu-conta">
          <div className="conta-cabecalho">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <Link className="conta-acao" to="/conta" onClick={() => setOpen(false)}>
            <UserRound size={17} aria-hidden="true" />
            Meus dados
          </Link>
          <button
            type="button"
            className="conta-acao"
            onClick={() => {
              setOpen(false);
              void logout();
            }}
          >
            <LogOut size={17} aria-hidden="true" />
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
