import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

type Tone = "ok" | "erro" | "info";
interface Toast {
  id: number;
  tone: Tone;
  text: string;
}

interface ToastApi {
  notify: (tone: Tone, text: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (tone: Tone, text: string) => {
      const id = nextId.current++;
      setToasts((current) => [...current.slice(-2), { id, tone, text }]);
      window.setTimeout(() => dismiss(id), tone === "erro" ? 6500 : 4000);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="avisos" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`aviso aviso-${toast.tone}`} role={toast.tone === "erro" ? "alert" : "status"}>
            <span>{toast.text}</span>
            <button type="button" className="aviso-fechar" onClick={() => dismiss(toast.id)} aria-label="Dispensar aviso">
              Fechar
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast precisa estar dentro de ToastProvider");
  return context;
}
