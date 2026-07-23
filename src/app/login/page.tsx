"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CreditCard, Eye, EyeOff, Scissors, ShieldCheck, User } from "lucide-react";
import { CUENTAS_DEMO, useDemoStore, type RolDemo } from "@/lib/demo-store";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4" aria-hidden>
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 384 512" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

const DESTINOS: Record<RolDemo, string> = {
  cliente: "/cuenta",
  barbero: "/dashboard/barbero",
  admin: "/dashboard/admin",
};

export default function LoginPage() {
  const router = useRouter();
  const { login } = useDemoStore();
  const [verClave, setVerClave] = useState(false);

  function entrar(rol: RolDemo) {
    login(rol);
    router.push(DESTINOS[rol]);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Demo: sin Supabase Auth conectado, el acceso con correo entra como cliente
    // —el flujo que en producción validaría credenciales y rol.
    entrar("cliente");
  }

  const cuentas: { rol: RolDemo; icon: React.ReactNode; desc: string }[] = [
    {
      rol: "cliente",
      icon: <User className="h-6 w-6" />,
      desc: "Consulta tus citas, agenda nuevas y revisa tu programa de recompensas.",
    },
    {
      rol: "barbero",
      icon: <Scissors className="h-6 w-6" />,
      desc: "Revisa tu agenda del día, atiende a domicilio y marca citas como asistidas.",
    },
    {
      rol: "admin",
      icon: <ShieldCheck className="h-6 w-6" />,
      desc: "Supervisa ingresos, equipo barbero y el programa de fidelización de la barbería.",
    },
  ];

  return (
    <main className="login-page">
      <div className="login-shell anim-in">
        {/* Panel de marca */}
        <section className="login-story">
          <Link href="/" className="login-brand">
            <span className="login-brand-mark">
              <Scissors className="h-4 w-4" />
            </span>
            <span>Hair<strong>cut</strong></span>
          </Link>
          <div className="login-story-copy">
            <p className="login-kicker">Barbershop</p>
            <h1>Bienvenido de vuelta.</h1>
            <p>Inicia sesión para continuar gestionando tus citas, tus pagos y tu estilo.</p>
          </div>
          <div className="login-flow" aria-label="Flujo conectado">
            <span><CalendarCheck className="h-4 w-4" /> Reserva</span>
            <span><CreditCard className="h-4 w-4" /> Pago</span>
            <span><ShieldCheck className="h-4 w-4" /> Seguimiento</span>
          </div>
          <p className="login-local-note"><span /> Datos locales · puedes reiniciar la demo cuando quieras</p>
        </section>

        {/* Panel de acceso */}
        <section className="login-access">
          <Link href="/" className="login-back">← Volver al inicio</Link>
          <header>
            <p className="login-kicker" style={{ color: "#e6c576" }}>Acceso</p>
            <h2>Iniciar sesión</h2>
            <p>Ingresa tus datos para entrar a tu cuenta.</p>
          </header>

          <form onSubmit={onSubmit}>
            <div className="login-field">
              <label htmlFor="email">Correo electrónico</label>
              <div className="login-input-wrap">
                <input id="email" type="email" placeholder="tu@email.com" autoComplete="email" />
              </div>
            </div>
            <div className="login-field">
              <label htmlFor="pass">Contraseña</label>
              <div className="login-input-wrap">
                <input
                  id="pass"
                  type={verClave ? "text" : "password"}
                  placeholder="••••••••••"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setVerClave((v) => !v)} aria-label="Mostrar u ocultar contraseña">
                  {verClave ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="login-remember">
                <input type="checkbox" defaultChecked /> Recordarme
              </label>
              <Link href="#" className="login-forgot">¿Olvidaste tu contraseña?</Link>
            </div>

            <button type="submit" className="btn-gold login-submit">Iniciar sesión</button>
          </form>

          <div className="login-divider"><span />o continúa con<span /></div>

          <div className="login-social">
            <button onClick={() => entrar("cliente")}>
              <GoogleIcon /> Google
            </button>
            <button onClick={() => entrar("cliente")}>
              <AppleIcon /> Apple
            </button>
          </div>

          <p className="login-register">
            ¿No tienes cuenta? <Link href="/reservar">Regístrate aquí</Link>
          </p>

          {/* Acceso rápido a los tres paneles de la demo */}
          <div className="login-divider"><span />o entra a la demo como<span /></div>
          <div className="login-role-list">
            {cuentas.map((c, i) => {
              const cuenta = CUENTAS_DEMO[c.rol];
              return (
                <button
                  key={c.rol}
                  onClick={() => entrar(c.rol)}
                  className={`login-role anim-in anim-d${i + 1}`}
                >
                  <span className={`login-role-icon role-${c.rol}`}>{c.icon}</span>
                  <span className="min-w-0 flex-1">
                    <strong>{cuenta.nombre}</strong>
                    <small>{cuenta.subtitulo}</small>
                    <span className="login-role-copy">{c.desc}</span>
                  </span>
                  <ArrowRight className="login-role-arrow" />
                </button>
              );
            })}
          </div>

          <p className="login-footnote">
            En producción, el acceso usa Supabase Auth, OAuth con Google/Apple y verificación por OTP.
          </p>
        </section>
      </div>
    </main>
  );
}
