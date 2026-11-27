import { useAuth } from "../state/AuthContext";
import { ClientForm, type ClientFormValues } from "./ClientForm";
import { Modal } from "./Modal";

export function AuthDialog() {
  const { authOpen, mode, setMode, closeAuth, login, register } = useAuth();
  const isLogin = mode === "login";

  return (
    <Modal open={authOpen} onClose={closeAuth} title={isLogin ? "Entrar" : "Criar minha conta"}>
      <div className="auth-abas" aria-label="Acesso à conta">
        <button
          type="button"
          className={`auth-aba${isLogin ? " ativa" : ""}`}
          aria-pressed={isLogin}
          onClick={() => setMode("login")}
        >
          Entrar
        </button>
        <button
          type="button"
          className={`auth-aba${isLogin ? "" : " ativa"}`}
          aria-pressed={!isLogin}
          onClick={() => setMode("register")}
        >
          Criar conta
        </button>
      </div>

      <p className="auth-intro">
        {isLogin
          ? "Entre para guardar produtos na sua lista de desejos e encontrar tudo de novo depois."
          : "Uma conta só sua para montar sua lista de desejos. É rápido e não pede mais nada além do essencial."}
      </p>

      <ClientForm
        key={mode}
        mode={isLogin ? "login" : "create"}
        submitLabel={isLogin ? "Entrar" : "Criar conta"}
        onSubmit={(values: ClientFormValues) => (isLogin ? login(values) : register(values))}
        onCancel={closeAuth}
      />
    </Modal>
  );
}
