import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { isPresenterMode } from '../../application/presenter';
import { usePlanStore } from '../../application/planStore';
import { useSessionStore } from '../../application/sessionStore';
import { validateLogin, type LoginErrors } from '../../domain/validation';
import { demoStudent } from '../../infrastructure/catalog';
import { useViewLifecycle } from '../a11y/useViewLifecycle';
import { copy } from '../copy';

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
  const navigate = useNavigate();
  const presenter = isPresenterMode();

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
      window.setTimeout(() => summaryRef.current?.focus(), 0);
      return;
    }
    enter(code);
  };

  const errorList = Object.values(errors);
  return (
    <div className="auth" data-scan-group="ingreso" data-scan-label="Ingreso">
      <p className="eyebrow">Matrícula 2027-I abierta</p>
      <h1 ref={heading} tabIndex={-1}>{t.title}</h1>
      <p className="muted">{t.intro}</p>

      {errorList.length > 0 && (
        <div className="alert alert-error" role="alert" tabIndex={-1} ref={summaryRef}>
          <p><strong>{t.errorSummary}</strong></p>
          <ul>{errorList.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      )}

      {presenter && (
        <button type="button" className="btn btn-ghost btn-block" onClick={() => enter(demoStudent.code)}>
          {t.quick}
        </button>
      )}

      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="codigo">{t.code}</label>
          <input
            id="codigo"
            name="codigo"
            autoComplete="username"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            aria-describedby={errors.code ? 'codigo-h codigo-err' : 'codigo-h'}
            aria-invalid={errors.code ? true : undefined}
          />
          <span className="hint" id="codigo-h">{t.codeHint}</span>
          {errors.code && <p className="err" id="codigo-err">{errors.code}</p>}
        </div>
        <div className="field">
          <div className="row">
            <label htmlFor="clave">{t.password}</label>
            <button type="button" className="btn btn-quiet" aria-pressed={showPassword} aria-controls="clave" onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? t.hide : t.show}
            </button>
          </div>
          <input
            id="clave"
            name="clave"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby={errors.password ? 'clave-err' : undefined}
            aria-invalid={errors.password ? true : undefined}
          />
          {errors.password && <p className="err" id="clave-err">{errors.password}</p>}
        </div>
        <button type="submit" className="btn btn-lg btn-block">{t.submit}</button>
      </form>
    </div>
  );
}
