import { Link } from 'react-router';
import { usePlanStore } from '../../application/planStore';
import { useSessionStore } from '../../application/sessionStore';
import { catalog } from '../../infrastructure/catalog';
import { useViewLifecycle } from '../a11y/useViewLifecycle';

export function HomeView() {
  const student = useSessionStore((s) => s.student);
  const heading = useViewLifecycle('Inicio');
  const entries = usePlanStore((s) => s.entries);
  const credits = usePlanStore((s) => s.credits());
  const last = usePlanStore((s) => s.enrollments.filter((e) => e.studentCode === student?.code).at(-1));
  return (
    <>
      <section className="hero" aria-labelledby="t-main" data-scan-group="matricula" data-scan-label="Matrícula">
        <h1 id="t-main" ref={heading} tabIndex={-1}>Hola, {student?.firstName}</h1>
        <p>Matrícula {catalog.term} abierta hasta el {catalog.closingDate}.</p>
        {last ? (
          <p>Ya confirmaste tu matrícula. <Link to={`/comprobante/${last.id}`}>Ver constancia {last.id}</Link></p>
        ) : (
          <Link className="btn btn-lg" to="/cursos">Elegir mis cursos</Link>
        )}
      </section>
      <section className="card" aria-labelledby="t-resumen">
        <h2 id="t-resumen">Tu plan</h2>
        <p>{entries.length} cursos elegidos · {credits} de {catalog.maxCredits} créditos.</p>
        <Link to="/mi-plan">Ir a Mi plan</Link>
      </section>
    </>
  );
}
