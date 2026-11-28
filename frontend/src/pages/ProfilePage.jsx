import { useState } from "react";
import { Mail, ShieldCheck, Save, CheckCircle2 } from "lucide-react";
import { useResource } from "../hooks/useResource";
import { useAuth } from "../hooks/useAuth";
import { updateProfile } from "../services/UserService";
import { ErrorNotice, RemoteState } from "../components/RemoteState";
import { Avatar, Badge, PageHeading } from "../components/ui";

function ProfileForm({ profile }) {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(profile.nombre);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setSaved(false);
    if (!name.trim()) {
      setError("Escribe tu nombre.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const user = await updateProfile(name.trim());
      updateUser(user);
      setName(user.nombre);
      setSaved(true);
    } catch (error) {
      setError(error);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid gap-7 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm">
        <div className="mb-5 flex justify-center">
          <Avatar name={name || profile.nombre} />
        </div>
        <h2 className="mb-3 text-xl font-bold">{user.nombre}</h2>
        <Badge tone="indigo">
          {profile.rol === "instructor" ? "Instructor" : "Estudiante"}
        </Badge>
        <p className="mt-5 text-xs leading-6 text-slate-500">
          Miembro desde{" "}
          {new Date(profile.creado_en).toLocaleDateString("es-BO", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </aside>
      <form
        onSubmit={submit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
      >
        <h2 className="mb-2 text-lg font-bold">Tus datos personales</h2>
        <p className="mb-7 text-sm text-slate-500">
          Así te conocerán en MiniAula.
        </p>
        <ErrorNotice error={error} />
        {saved && (
          <p
            role="status"
            className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            <CheckCircle2 size={17} />
            Tu nombre se actualizó correctamente.
          </p>
        )}
        <label className="form-label" htmlFor="profile-name">
          Nombre
        </label>
        <input
          id="profile-name"
          className="form-control mb-6"
          required
          maxLength={120}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSaved(false);
          }}
          autoComplete="name"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            [Mail, "Correo", profile.email],
            [ShieldCheck, "Rol", profile.rol],
          ].map(([Icon, label, value]) => (
            <div key={label}>
              <p className="form-label">{label}</p>
              <p className="flex min-w-0 items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-500">
                <Icon size={16} className="shrink-0" />
                <span className="break-all">{value}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <button disabled={busy} className="btn btn-primary">
            <Save size={16} />
            {busy ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}
export default function ProfilePage() {
  const profile = useResource("/users/me");
  return (
    <>
      <PageHeading
        eyebrow="TU CUENTA"
        title="Mi perfil"
        description="Actualiza tu nombre y consulta los datos de tu cuenta."
      />
      <RemoteState resource={profile}>
        {profile.data && (
          <ProfileForm key={profile.data.id} profile={profile.data} />
        )}
      </RemoteState>
    </>
  );
}
