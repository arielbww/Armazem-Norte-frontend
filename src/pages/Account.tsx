import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError, api } from "../api";
import { ClientForm, type ClientFormValues } from "../components/ClientForm";
import { Modal } from "../components/Modal";
import { StatePanel } from "../components/StatePanel";
import { useAuth } from "../state/AuthContext";
import { useToast } from "../state/Toasts";
import type { Client } from "../types";

function formatDate(value: string): string {
  const date = new Date(`${value.replace(" ", "T")}Z`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("pt-BR", { dateStyle: "long" });
}

export function Account() {
  const { user, openAuth, logout } = useAuth();
  const { notify } = useToast();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (!user) {
    return (
      <main className="pagina pagina-estreita">
        <div className="pagina-cabecalho">
          <span className="rotulo">03 / Minha conta</span>
          <h1 className="titulo-pagina">Minha conta</h1>
        </div>
        <StatePanel title="Entre na sua conta">
          <p>Entre ou crie sua conta para ver seus dados e cuidar da sua lista de desejos.</p>
          <div className="estado-acoes">
            <button type="button" className="btn btn-primario" onClick={() => openAuth("login")}>
              Entrar
            </button>
            <button type="button" className="btn" onClick={() => openAuth("register")}>
              Criar conta
            </button>
          </div>
        </StatePanel>
      </main>
    );
  }

  async function save(values: ClientFormValues) {
    const updated = await api.updateMe({
      name: values.name,
      email: values.email,
      ...(values.password ? { password: values.password } : {}),
    });
    queryClient.setQueryData<Client>(["me"], updated);
    notify("ok", "Dados atualizados.");
  }

  async function remove() {
    setDeleting(true);
    setDeleteError(null);
    try {
      await api.deleteMe();
      queryClient.setQueryData(["me"], null);
      queryClient.removeQueries({ queryKey: ["favorites"] });
      setConfirming(false);
      notify("ok", "Sua conta e sua lista de desejos foram removidas.");
      navigate("/");
    } catch (error) {
      setDeleteError(error instanceof ApiError ? error.message : "Não foi possível excluir a conta.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="pagina pagina-estreita">
      <div className="pagina-cabecalho">
        <span className="rotulo">03 / Minha conta</span>
        <h1 className="titulo-pagina">Minha conta</h1>
        <p className="apoio">Cliente desde {formatDate(user.created_at)}.</p>
      </div>

      <ClientForm
        key={user.id}
        mode="edit"
        initial={{ name: user.name, email: user.email }}
        submitLabel="Salvar alterações"
        onSubmit={save}
      />

      <button type="button" className="btn btn-ghost conta-sair" onClick={() => void logout()}>
        Sair da conta
      </button>

      <section className="zona-perigo" aria-labelledby="excluir-titulo">
        <h2 id="excluir-titulo" className="zona-titulo">
          Excluir minha conta
        </h2>
        <p>Remove sua conta e toda a sua lista de desejos. Não dá para desfazer.</p>
        <button type="button" className="btn btn-perigo" onClick={() => setConfirming(true)}>
          Excluir minha conta
        </button>
      </section>

      <Modal open={confirming} onClose={() => setConfirming(false)} title="Excluir sua conta?">
        <div className="confirmacao">
          <p>
            Sua conta e todos os produtos da lista de desejos serão apagados. Você vai sair automaticamente.
          </p>
          {deleteError && (
            <p className="form-erro" role="alert">
              {deleteError}
            </p>
          )}
          <div className="formulario-acoes">
            <button type="button" className="btn btn-perigo" onClick={() => void remove()} disabled={deleting}>
              {deleting ? "Excluindo..." : "Excluir minha conta"}
            </button>
            <button type="button" className="btn" onClick={() => setConfirming(false)}>
              Manter minha conta
            </button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
