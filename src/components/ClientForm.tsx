import { useId, useState, type FormEvent } from "react";
import { ApiError } from "../api";

export interface ClientFormValues {
  name: string;
  email: string;
  password: string;
}

type FieldName = "name" | "email" | "password";
type Errors = Partial<Record<FieldName | "form", string>>;

interface ClientFormProps {
  mode: "login" | "create" | "edit";
  initial?: { name: string; email: string };
  submitLabel: string;
  onSubmit: (values: ClientFormValues) => Promise<void>;
  onCancel?: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: ClientFormValues, mode: ClientFormProps["mode"]): Errors {
  const errors: Errors = {};
  if (mode !== "login") {
    if (!values.name.trim()) errors.name = "Informe o nome.";
    else if (values.name.trim().length > 120) errors.name = "O nome deve ter no máximo 120 caracteres.";
  }

  if (!values.email.trim()) errors.email = "Informe o e-mail.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Informe um e-mail válido, como nome@exemplo.com.";

  if (mode !== "edit") {
    if (!values.password) errors.password = "Informe a senha.";
    else if (mode === "create" && values.password.length < 8) errors.password = "A senha deve ter pelo menos 8 caracteres.";
  }
  return errors;
}

export function ClientForm({ mode, initial, submitLabel, onSubmit, onCancel }: ClientFormProps) {
  const [values, setValues] = useState<ClientFormValues>({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    password: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const ids = { name: useId(), email: useId(), password: useId() };

  const change = (field: FieldName) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  };

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values, mode);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setPending(true);
    try {
      await onSubmit({ ...values, name: values.name.trim(), email: values.email.trim() });
      if (mode === "edit") setValues((current) => ({ ...current, password: "" }));
    } catch (error) {
      if (error instanceof ApiError) {
        const next: Errors = {};
        for (const issue of error.issues) {
          if (issue.field === "name" || issue.field === "email" || issue.field === "password") {
            next[issue.field] = issue.message;
          }
        }
        if (error.status === 409) next.email = error.message;
        if (Object.keys(next).length === 0) next.form = error.message;
        setErrors(next);
      } else {
        setErrors({ form: "Algo deu errado. Tente de novo em instantes." });
      }
    } finally {
      setPending(false);
    }
  }

  const field = (name: FieldName, label: string, type: string, autoComplete: string, hint?: string) => (
    <div className="campo">
      <label htmlFor={ids[name]}>{label}</label>
      <input
        id={ids[name]}
        type={type}
        value={values[name]}
        onChange={change(name)}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${ids[name]}-erro` : hint ? `${ids[name]}-dica` : undefined}
      />
      {errors[name] ? (
        <p className="campo-erro" id={`${ids[name]}-erro`}>
          {errors[name]}
        </p>
      ) : hint ? (
        <p className="campo-dica" id={`${ids[name]}-dica`}>
          {hint}
        </p>
      ) : null}
    </div>
  );

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      {mode !== "login" && field("name", "Nome", "text", "name")}
      {field("email", "E-mail", "email", "email")}
      {field(
        "password",
        mode === "edit" ? "Nova senha" : "Senha",
        "password",
        mode === "login" ? "current-password" : "new-password",
        mode === "edit" ? "Deixe em branco para manter a senha atual." : mode === "create" ? "Pelo menos 8 caracteres." : undefined,
      )}
      {errors.form && (
        <p className="form-erro" role="alert">
          {errors.form}
        </p>
      )}
      <div className="formulario-acoes">
        <button type="submit" className="btn btn-primario" disabled={pending}>
          {pending ? "Enviando..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
