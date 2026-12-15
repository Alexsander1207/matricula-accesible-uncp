import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Accessibility, CalendarCheck, CircleX, Eye, EyeOff, GraduationCap, Keyboard, Lock, Settings, Sparkles, User } from 'lucide-react';
import { usePlanStore, useSessionStore } from '../../application/stores';
import { validateLogin, type LoginErrors } from '../../domain/validation';
import { services } from '../../application/container';
import { focusManager } from '../a11y/focusManager';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { btn } from '../components/button';
import { copy } from '../copy';
import { useUiStore } from '../uiStore';
import a from '../styles/modules/App.module.css';
import al from '../styles/modules/Alert.module.css';
import f from '../styles/modules/Field.module.css';

const catalog = services().catalog.catalog();
const demoStudent = services().auth.demoAccount();

export function LoginView() {
  const t = copy.login;
  const heading = useViewLifecycle(t.title);
  const [code, setCode] = useState(demoStudent.code);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const summaryRef = useRef<HTMLDivElement>(null);
  const signIn = useSessionStore((s) => s.signIn);
  const loadPlan = usePlanStore((s) => s.load);
  const openSettings = useUiStore((s) => s.openSettings);
  const openWelcome = useUiStore((s) => s.setWelcomeOpen);
  const navigate = useNavigate();
  const presenter = services().demo.isPresenterMode();

  const enter = (studentCode: string) => {
    signIn(studentCode);
    loadPlan(studentCode.trim().toUpperCase());
    navigate('/inicio');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateLogin(code, password);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusManager.focusWhenRendered(() => summaryRef.current);
      return;
    }
    enter(code);
  };

  const errorList = Object.entries(errors) as [keyof LoginErrors, string][];
  return (
    <div className={a.auth}>
      <div className={a.authBrand}>
        <p style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, color: 'inherit' }}>
          <GraduationCap aria-hidden="true" size={32} />Matrícula UNCP
        </p>
        <div className="stack">
          <p style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1.15, color: 'inherit' }}>Tu matrícula, paso a paso y sin barreras.</p>
          <p>Periodo {catalog.term}. Cierra el {catalog.closingDate}.</p>
        </div>
        <ul className={a.authList}>
          <li><Sparkles aria-hidden="true" size={22} />Cursos sugeridos para tu ciclo</li>
          <li><CalendarCheck aria-hidden="true" size={22} />Te avisamos si un horario se cruza</li>
          <li><Keyboard aria-hidden="true" size={22} />Funciona con teclado, lector y un solo pulsador</li>
        </ul>
      </div>
      <div className={a.authMain}>
        <div className={a.authCard} data-scan-group="ingreso" data-scan-label="Ingreso">
          <div className={a.authTop}>
            <p className={a.eyebrow}>Matrícula {catalog.term} abierta</p>
            <button type="button" className={btn('ghost', 'compact')} onClick={openSettings}>
              <Settings aria-hidden="true" size={18} />Ajustes
            </button>
          </div>
          <div>
            <h1 ref={heading} tabIndex={-1}>{t.title}</h1>
            <p className="muted">{t.intro}</p>
          </div>

          {errorList.length > 0 && (
            <div className={`${al.alert} ${al.error}`} role="alert" tabIndex={-1} ref={summaryRef}>
              <CircleX className={al.icon} aria-hidden="true" size={24} />
              <div>
                <p className={al.title}>{t.errorSummary}</p>
                <ul className={al.text}>
                  {errorList.map(([k, m]) => <li key={k}><a href={k === 'code' ? '#codigo' : '#clave'}>{m}</a></li>)}
                </ul>
              </div>
            </div>
          )}

          {presenter && (
            <button type="button" className={btn('soft', 'large', 'block')} onClick={() => enter(demoStudent.code)}>
              <Sparkles aria-hidden="true" size={20} />{t.quick}
            </button>
          )}

          <button type="button" className={btn('secondary', 'block')} onClick={() => openWelcome(true)}>
            <Accessibility aria-hidden="true" size={20} />{copy.welcome.reopen}
          </button>

          <form onSubmit={onSubmit} noValidate className="stack">
            <div className={f.field}>
              <label className={f.label} htmlFor="codigo">{t.code}</label>
              <div className={f.control}>
                <User className={f.icon} aria-hidden="true" size={20} />
                <input
                  className={f.input}
                  id="codigo"
                  name="codigo"
                  autoComplete="username"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  aria-describedby={errors.code ? 'codigo-h codigo-err' : 'codigo-h'}
                  aria-invalid={errors.code ? true : undefined}
                />
              </div>
              <span className={f.help} id="codigo-h">{t.codeHint}</span>
              {errors.code && <p className={f.error} id="codigo-err"><CircleX aria-hidden="true" size={16} />{errors.code}</p>}
            </div>
            <div className={f.field}>
              <label className={f.label} htmlFor="clave">{t.password}</label>
              <div className={f.control}>
                <Lock className={f.icon} aria-hidden="true" size={20} />
                <input
                  className={f.input}
                  id="clave"
                  name="clave"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-describedby={errors.password ? 'clave-err' : undefined}
                  aria-invalid={errors.password ? true : undefined}
                />
                <button
                  type="button"
                  className={f.trailing}
                  aria-label={showPassword ? `${t.hide} contraseña` : `${t.show} contraseña`}
                  aria-pressed={showPassword}
                  aria-controls="clave"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff aria-hidden="true" size={20} /> : <Eye aria-hidden="true" size={20} />}
                </button>
              </div>
              {errors.password && <p className={f.error} id="clave-err"><CircleX aria-hidden="true" size={16} />{errors.password}</p>}
            </div>
            <button type="submit" className={btn('primary', 'large', 'block')}>{t.submit}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
