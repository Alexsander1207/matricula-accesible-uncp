---
name: Especificación UML del Release 1
description: 9 diagramas UML (casos de uso, clases, secuencias, estados, despliegue) trazados a requisitos R1.
version: 0.2
estado: Decidido (etapa 3), ajustado a la implementación
fecha: 2026-12-15
---
# 03 · Especificación UML

La fuente de cada diagrama está en PlantUML (`diagramas/uml-0X-*.puml`) y su imagen en `figuras/UML_*.png`. Cada diagrama indica los requisitos del Release 1 que respalda.

| # | Diagrama | Fuente | Figura | Requisitos |
|---|---|---|---|---|
| U1 | Casos de uso | `uml-01-casos-uso.puml` | `UML_Casos_Uso.png` | 14 CU que cubren RF-AUT, CAT, MAT, VAL, CNF, AJU, BAR, DEM del R1 |
| U2 | Clases del dominio | `uml-02-clases-dominio.puml` | `UML_Clases_Dominio.png` | RF-VAL-01, 02, 04, 09, 10, RF-MAT-04, 05, RNF-ADE-02…04 |
| U3 | Clases de módulos (aplicación, puertos, adaptadores) | `uml-03-clases-modulos.puml` | `UML_Clases_Modulos.png` | RNF-MAN-04, RNF-FLE-02, RF-BOR-01, RF-AJU-10 |
| U4 | Secuencia: agregar con cruce usando el barrido | `uml-04-secuencia-cruce.puml` | `UML_Secuencia_Cruce.png` | RF-MAT-01, 06, RF-VAL-01, 02, 09, RF-BAR-37, RF-ERR-07, RF-BOR-01 |
| U5 | Secuencia: reserva con cuenta regresiva | `uml-05-secuencia-reserva.puml` | `UML_Secuencia_Reserva.png` | RF-MAT-08…11, RF-DEM-06, RNF-INT-26 |
| U6 | Secuencia: confirmar una sola vez | `uml-06-secuencia-confirmar.puml` | `UML_Secuencia_Confirmar.png` | RF-CNF-02, 03, 06, 07, 10, 12, RF-VAL-10, RNF-INT-31 |
| U7 | Estados del barrido | `uml-07-estados-barrido.puml` | `UML_Estados_Barrido.png` | RF-BAR-03, 05…07, 13, 22, 24, 25, 27, 31 |
| U8 | Estados de la reserva | `uml-08-estados-reserva.puml` | `UML_Estados_Reserva.png` | RF-MAT-08…11, RF-DEM-06 |
| U9 | Despliegue | `uml-09-despliegue.puml` | `UML_Despliegue.png` | RNF-SEG-01, RNF-FIA-04, RNF-COM-01, 02, 06 |

## Ajustes al implementar

El modelo aprobado no cambió en su estructura. Al programar se ajustaron tres diagramas para que coincidan con el código; el detalle y el motivo están en [`06-implementacion.md`](06-implementacion.md).

| Diagrama | Ajuste | Decisión |
|---|---|---|
| U1 | El acceso rápido con un estudiante de prueba solo aparece en modo presentador; la interfaz del estudiante no muestra avisos de demostración | D10, ADR-21 |
| U3 | Los almacenes Zustand viven en `application/stores`; se agregan los puertos `StudentRepository`, `ReservationRepository`, `IdGenerator` y `DemoEnvironment`, y el caso de uso `CatalogQueries` | D2, D3 |
| U9 | Service Worker propio en lugar de Workbox; Node 24 en lugar de 26 | D1, D9 |

Las figuras `UML_Clases_Modulos.png` y `UML_Despliegue.png` muestran todavía la versión aprobada; la fuente `.puml` ya tiene el ajuste y se regenera con el comando del [README](README.md).

## U1 · Casos de uso
| CU | Nombre | Actor | Precondición | Flujo principal (resumen) | Requisitos |
|---|---|---|---|---|---|
| CU-01 | Ingresar | Estudiante | Sin sesión | Código + contraseña; error sin vaciar el código. Acceso rápido solo en modo presentador | RF-AUT-01…04, 06, RF-DEM-04, RF-ERR-01, 02, 04, 05 |
| CU-02 | Cerrar sesión | Estudiante | Con sesión | «Cerrar sesión» en el encabezado | RF-AUT-08 |
| CU-03 | Consultar cursos | Estudiante | Con sesión | Sugeridos del ciclo o todos; 6 por página; cupo en texto | RF-CAT-01…03, 10, 11 |
| CU-04 | Ver detalle | Estudiante | — | Docente, sesiones, cupos, prerrequisitos en una columna | RF-CAT-09 |
| CU-05 | Agregar curso | Estudiante | Curso con cupo | Un control «Agregar»; anuncio; autoguardado; inicia o renueva reserva | RF-MAT-01, 06, RF-BOR-01 |
| CU-06 | Validar | Sistema (incluido) | — | Cruce, cupo, duplicado al agregar y al confirmar | RF-VAL-01, 02, 04, 09, 10 |
| CU-07 | Quitar y deshacer | Estudiante | Curso en plan | «Quitar» libera cupo; «Deshacer» disponible | RF-MAT-02, 03, 11 |
| CU-08 | Mantener reserva | Estudiante, Reloj | Reserva activa | Aviso a 60 s con foco; «Mantener» con una activación | RF-MAT-08…10 |
| CU-09 | Revisar y confirmar | Estudiante | Plan sin errores | Revisión con foco en el encabezado; confirmar idempotente | RF-CNF-01…04, 10, RF-MAT-12 |
| CU-10 | Comprobante | Sistema (incluido) | Matrícula registrada | Código único, cursos, horario, créditos; foco y anuncio | RF-CNF-06, 07, 12 |
| CU-11 | Ajustar accesibilidad | Estudiante | — | Letra, contraste, animaciones, velocidad; ≤ 300 ms; persistente | RF-AJU-01…03, 05, 06, 09, 10, 12 |
| CU-12 | Activar o salir del barrido | Estudiante | — | 3 pulsaciones en 3 s, interruptor, «Salir», Esc | RF-BAR-02, 03, 05, 06, 38 |
| CU-13 | Operar con un pulsador | Estudiante | Barrido activo | Grupos → elementos → activar; pausa y reanudar | RF-BAR-01, 07…31, 37 |
| CU-14 | Herramientas de demo | Presentador | Modo presentador | Restablecer datos; reserva de 90 s | RF-DEM-05, 06 |

El **Presentador** especializa al Estudiante (hereda sus casos). El **Reloj** dispara el aviso y el vencimiento de la reserva.

```plantuml
@startuml UML_Casos_Uso
left to right direction
skinparam packageStyle rectangle
title Casos de uso del Release 1
actor "Estudiante\n(P1 pulsador, P2 voz)" as Est
actor "Presentador\ndel equipo" as Pres
actor "Reloj del sistema" as Clock
Est <|-- Pres
rectangle "Portal de Matrícula Accesible" {
  usecase "CU-01 Ingresar\n(RF-AUT-01..06, RF-DEM-04)" as CU01
  usecase "CU-02 Cerrar sesión\n(RF-AUT-08)" as CU02
  usecase "CU-03 Consultar cursos\nsugeridos y todos\n(RF-CAT-01..03, 10, 11)" as CU03
  usecase "CU-04 Ver detalle de curso\n(RF-CAT-09)" as CU04
  usecase "CU-05 Agregar curso al plan\n(RF-MAT-01, 06, RF-BOR-01)" as CU05
  usecase "CU-06 Validar cruce, cupo\ny duplicado\n(RF-VAL-01, 02, 04, 09)" as CU06
  usecase "CU-07 Quitar curso y deshacer\n(RF-MAT-02, 03, 11)" as CU07
  usecase "CU-08 Mantener reserva de cupo\n(RF-MAT-08..10)" as CU08
  usecase "CU-09 Revisar y confirmar\nmatrícula\n(RF-CNF-01..04, 10, RF-VAL-10)" as CU09
  usecase "CU-10 Obtener comprobante\n(RF-CNF-06, 07, 12)" as CU10
  usecase "CU-11 Ajustar accesibilidad\n(RF-AJU-01..12)" as CU11
  usecase "CU-12 Activar o salir del\nmodo barrido\n(RF-BAR-02, 03, 05, 06)" as CU12
  usecase "CU-13 Operar con un solo\npulsador (barrido)\n(RF-BAR-01, 07..31, 37)" as CU13
  usecase "CU-14 Restablecer datos y\ntiempos de demo\n(RF-DEM-05, 06)" as CU14
}
Est --> CU01
Est --> CU02
Est --> CU03
Est --> CU04
Est --> CU05
Est --> CU07
Est --> CU08
Est --> CU09
Est --> CU11
Est --> CU12
Est --> CU13
Pres --> CU14
Clock --> CU08
CU05 ..> CU06 : <<include>>
CU09 ..> CU06 : <<include>>
CU09 ..> CU10 : <<include>>
CU08 ..> CU05 : <<extend>>\n(curso agregado)
CU11 ..> CU12 : <<extend>>
@enduml
```

## U2 · Clases del dominio
Decisiones de modelado: `Plan` es la raíz de agregado (toda modificación pasa por `EnrollmentRules`, que devuelve un plan nuevo: inmutabilidad, fácil de deshacer RF-MAT-03 y de probar). `Session.overlaps` define el cruce como intervalos semiabiertos `[inicio, fin)` el mismo día: 10:00–12:00 y 12:00–14:00 **no** se cruzan (caso de borde para RNF-ADE-02). `Reservation` pertenece al plan completo, no a cada curso (simplifica el aviso único; coherente con RF-MAT-08 «desde la última acción»).

```plantuml
@startuml UML_Clases_Dominio
title Modelo de dominio (domain/, TypeScript puro)
hide empty members
skinparam classAttributeIconSize 0
enum Weekday {
  LUN
  MAR
  MIE
  JUE
  VIE
  SAB
}
class Student <<entity>> {
  code: StudentCode
  fullName: string
  cycle: number
  approved: CourseCode[]
}
class Course <<entity>> {
  code: CourseCode
  name: string
  credits: number
  cycle: number
  prerequisites: CourseCode[]
}
class Section <<entity>> {
  id: SectionId
  teacher: string
  capacity: number
  taken: number
  + seatsLeft(): number
}
class Session <<value>> {
  day: Weekday
  start: TimeOfDay
  end: TimeOfDay
  room: string
  + overlaps(o: Session): boolean
}
class Plan <<aggregate root>> {
  studentCode: StudentCode
  items: PlanItem[]
  updatedAt: Instant
  + totalCredits(): number
  + schedule(): ScheduleEntry[]
}
class PlanItem <<value>> {
  courseCode: CourseCode
  sectionId: SectionId
  addedAt: Instant
}
class Reservation <<entity>> {
  studentCode: StudentCode
  expiresAt: Instant
  extensions: number
  status: Activa | Avisada | Vencida | Liberada
  + remaining(now): Duration
}
class Enrollment <<entity>> {
  id: ReceiptCode
  studentCode: StudentCode
  items: PlanItem[]
  totalCredits: number
  confirmedAt: Instant
}
class ValidationIssue <<value>> {
  kind: Cruce | SinCupo | Duplicado | Prerrequisito
  courses: CourseCode[]
  day?: Weekday
  range?: [TimeOfDay, TimeOfDay]
  + message(): string
}
class EnrollmentRules <<service>> {
  + canAdd(plan, section, catalog, student): Result<Plan, ValidationIssue[]>
  + findConflicts(plan, section, catalog): ValidationIssue[]
  + revalidate(plan, catalog): ValidationIssue[]
  + remove(plan, code): Plan
}
Course "1" *-- "1..*" Section
Section "1" *-- "1..*" Session
Session --> Weekday
Student "1" -- "0..1" Plan
Plan "1" *-- "0..*" PlanItem
PlanItem ..> Section : referencia
Plan "1" -- "0..1" Reservation
Student "1" -- "0..*" Enrollment
EnrollmentRules ..> Plan
EnrollmentRules ..> ValidationIssue : produce
note bottom of EnrollmentRules
  Funciones puras: sin fecha del sistema,
  sin almacenamiento, sin DOM.
  RF-VAL-01, 02, 04, 09, 10; RNF-ADE-02..04
end note
@enduml
```

## U3 · Clases de módulos
Las dependencias apuntan siempre hacia `application` (puertos); la infraestructura implementa. Los almacenes Zustand solo delegan en los casos de uso. La raíz de composición (`bootstrap.ts`) une puertos y adaptadores.

```plantuml
@startuml UML_Clases_Modulos
title Módulos de aplicación, puertos y adaptadores (ADR-01, ADR-10)
hide empty members
skinparam classAttributeIconSize 0
package "application/ports" {
  interface CatalogRepository {
    + get(): Catalog
    + findCourse(code): Course
  }
  interface StudentRepository {
    + findByCode(code): Student
    + demoStudent(): Student
  }
  interface PlanRepository {
    + load(student): PlanEntry[]
    + save(student, entries): void
  }
  interface ReservationRepository {
    + load(): Reservation
    + save(r | null): void
  }
  interface EnrollmentRepository {
    + list(): Enrollment[]
    + add(e): void
  }
  interface SettingsRepository {
    + load(): UserSettings
    + save(s): void
  }
  interface SessionGateway {
    + current(): Session
    + open(code): void
    + close(): void
  }
  interface Clock {
    + now(): number
  }
  interface IdGenerator {
    + enrollmentId(term): string
  }
  interface TtsPort {
    + speak(text): void
  }
  interface DemoEnvironment {
    + isPresenterMode(): boolean
    + clearAllData(): void
  }
}
package "application/use-cases" {
  class AuthService
  class CatalogQueries
  class PlanService {
    + add(code, section): Result
    + remove(code): void
    + undo(): void
  }
  class ReservationService {
    + start() / touch() / extend()
    + onWarn(fn) / onExpire(fn)
  }
  class EnrollmentService {
    + review(): Review
    + confirm(key): Result<Enrollment>
  }
  class DemoService {
    + reset(): void
  }
}
package "application/stores (Zustand)" {
  class sessionStore
  class planStore
  class reservationStore
  class settingsStore
}
package "infrastructure/adapters" {
  class LocalCatalogRepository
  class LocalStudentRepository
  class LocalPlanRepository
  class LocalReservationRepository
  class LocalEnrollmentRepository
  class LocalSettingsRepository
  class LocalSessionGateway
  class SystemClock
  class SequentialIdGenerator
  class NullTts
  class LocalDemoEnvironment
  class StorageAdapter {
    - ns = "uncp-matricula:v1"
    + get<T>(key, schema): T | null
    + set(key, value): void
  }
}
AuthService --> SessionGateway
AuthService --> StudentRepository
CatalogQueries --> CatalogRepository
PlanService --> CatalogRepository
PlanService --> PlanRepository
ReservationService --> Clock
ReservationService --> ReservationRepository
EnrollmentService --> EnrollmentRepository
EnrollmentService --> IdGenerator
DemoService --> DemoEnvironment
LocalCatalogRepository ..|> CatalogRepository
LocalStudentRepository ..|> StudentRepository
LocalPlanRepository ..|> PlanRepository
LocalReservationRepository ..|> ReservationRepository
LocalEnrollmentRepository ..|> EnrollmentRepository
LocalSettingsRepository ..|> SettingsRepository
LocalSessionGateway ..|> SessionGateway
SystemClock ..|> Clock
SequentialIdGenerator ..|> IdGenerator
NullTts ..|> TtsPort
LocalDemoEnvironment ..|> DemoEnvironment
LocalPlanRepository --> StorageAdapter
LocalReservationRepository --> StorageAdapter
LocalEnrollmentRepository --> StorageAdapter
LocalSettingsRepository --> StorageAdapter
sessionStore --> AuthService
planStore --> PlanService
reservationStore --> ReservationService
settingsStore --> SettingsRepository
@enduml
```

## U4 · Secuencia: agregar un curso con cruce usando el barrido
```plantuml
@startuml UML_Secuencia_Cruce
title Secuencia: agregar un curso con cruce de horario usando el barrido (RF-MAT-01, RF-VAL-01, 02, 09, RF-BAR-37, RF-ERR-07)
autonumber
actor "Estudiante (P1)" as U
participant "Motor de barrido" as SE
participant "Vista Cursos" as V
participant "planStore" as PS
participant "PlanService" as SVC
participant "EnrollmentRules\n(dominio)" as DOM
participant "LocalPlanRepository" as REPO
participant "ReservationService" as RES
participant "Announcer" as ANN
U -> SE : Espacio (keydown) con cursor en «Agregar Física II»
SE -> SE : filtro: antirrebote OK, preventDefault\nen keydown y keyup (sin doble acción)
SE -> V : button.click()
SE --> RES : scan:activity
V -> PS : add(codigo, seccion)
PS -> SVC : add(codigo, seccion)
SVC -> DOM : canAdd(plan, seccion, catalogo, estudiante)
DOM -> DOM : cupo > 0, no duplicado,\nsolape de sesiones
alt hay cruce
  DOM --> SVC : Error [Cruce: Física II y Cálculo II, MAR 10:00–12:00]
  SVC --> PS : Result.error(issues)
  PS --> V : issues
  V -> V : abre AlertDialog D01 (showModal)\ncon ambos cursos, día y franja
  V --> SE : scan:dialog-open (raíz = diálogo)
  V -> ANN : announce("Cruce de horario…", assertive)
  note right of V : El mensaje no se cierra por tiempo (RF-ERR-07);\nsalida con «Entendido» o Esc (RF-NAV-02)
else sin cruce
  DOM --> SVC : Ok(planNuevo)
  SVC -> REPO : save(planNuevo) \n(autoguardado RF-BOR-01)
  SVC -> RES : start() o touch()
  SVC --> PS : Ok(planNuevo)
  PS --> V : re-render («En tu plan»)
  V -> ANN : announce("Física II agregado. 3 cursos, 14 créditos", polite)
  SE -> SE : reposo 1 s; cursor al siguiente elemento (DP-03)
end
@enduml
```

## U5 · Secuencia: reserva con cuenta regresiva y extensión
```plantuml
@startuml UML_Secuencia_Reserva
title Secuencia: reserva con cuenta regresiva, aviso y extensión (RF-MAT-08..11, RF-DEM-06, RNF-INT-26)
autonumber
actor "Estudiante" as U
participant "SystemClock" as C
participant "ReservationService" as RES
participant "reservationStore" as RS
participant "AppShell" as SH
participant "Motor de barrido" as SE
participant "LocalReservationRepository" as REPO
RES -> RES : start(): expiresAt = now + duración\n(30 min; 90 s en modo presentador)
RES -> REPO : persistir expiresAt
loop cada 1 s mientras haya reserva
  C -> RES : tick
  RES -> RES : restante = expiresAt − now()
  RES -> RS : restante
end
== Sin actividad: restante ≤ 60 s ==
RES -> RS : estado = Avisada
RS -> SH : abrir AlertDialog D02 «Tu reserva vence en 1 min»\n(data-scan-urgent, foco en «Mantener mi reserva»)
SH --> SE : scan:dialog-open (sin pausa automática, DP-07)
alt el estudiante mantiene
  U -> SE : Espacio sobre «Mantener mi reserva»
  SE -> SH : click()
  SH -> RES : extend()
  RES -> RES : expiresAt = now + duración; extensions++
  RES -> REPO : persistir
  SH --> SE : scan:dialog-close (restaura contexto, DP-08)
else restante = 0
  C -> RES : tick
  RES -> RES : estado = Vencida; liberar cupos (RF-MAT-11)
  RES -> RS : vencida
  RS -> SH : reemplazar D02 por «Tu reserva venció»\n[Volver a agregar, Cerrar]
end
== Cualquier actividad renueva ==
SE --> RES : scan:activity / acción de la app
RES -> RES : touch(): expiresAt = now + duración
== Pestaña oculta y vuelve ==
SH -> RES : visibilitychange(visible)
RES -> RES : recalcular desde el reloj de pared (sin deriva)
@enduml
```

## U6 · Secuencia: confirmar matrícula una sola vez
La idempotencia (RF-CNF-10) se garantiza por dos vías: el botón pasa a `aria-disabled` en la primera activación y el servicio usa una clave derivada del plan; una segunda activación devuelve la misma matrícula.

```plantuml
@startuml UML_Secuencia_Confirmar
title Secuencia: confirmar matrícula una sola vez (RF-CNF-02, 03, 06, 07, 10, 12, RF-VAL-10, RNF-INT-31)
autonumber
actor "Estudiante" as U
participant "Vista Revisión" as V
participant "EnrollmentService" as ES
participant "EnrollmentRules" as DOM
participant "LocalEnrollmentRepository" as REPO
participant "Router + ViewLifecycle" as R
participant "Announcer" as ANN
V -> V : foco inicial en el h1 «Revisa tu matrícula» (no en Confirmar)
U -> V : activa «Confirmar matrícula»
V -> V : deshabilita el botón (aria-disabled), clave = hash(plan)
V -> ES : confirm(clave)
ES -> REPO : buscar matrícula con esa clave
alt ya existe (doble activación < 2 s)
  REPO --> ES : matrícula previa
  ES --> V : Ok(matrícula previa) \n(una sola matrícula)
else nueva
  ES -> DOM : revalidate(plan, catálogo)
  alt hay errores
    DOM --> ES : issues
    ES --> V : Error(issues) → resumen de errores, foco al resumen (RF-ERR-04)
  else válido
    ES -> REPO : add(matrícula con código único)
    ES --> V : Ok(matrícula)
  end
end
V -> R : navegar a /comprobante/:id
R -> R : título, foco al h1 del comprobante, scan:view
R -> ANN : announce("Matrícula registrada. Código …", polite)
@enduml
```

## U7 · Estados del barrido
Fiel a `02-diseno/03-especificacion-barrido.md` §4.1 (fuente normativa); aquí en notación UML. Parámetros: T = 0,5–6,0 s (2,0 por defecto), reposo D = 1 s, antirrebote 300 ms, pausa tras 3 ciclos, gesto triple en 3 s.

```plantuml
@startuml UML_Estados_Barrido
title Máquina de estados del motor de barrido (spec 02-diseno/03 §4.1; RF-BAR-03, 05..07, 13, 22, 24, 25, 27, 31)
hide empty description
[*] --> Apagado
state Apagado {
  [*] --> Esperando
  Esperando --> Contando : PULSA_LIBRE [foco no interactivo] / n=1
  Contando --> Contando : PULSA_LIBRE [n<2 y dt<=3 s] / n++
  Contando --> Esperando : OTRA_TECLA o dt>3 s o foco en control / n=0
}
state Activo {
  state Reposo
  state Barriendo
  state Pausado
  state Manual
  state Suspendido
  Reposo --> Barriendo : FIN_REPOSO(1 s) / resaltar, programar TICK(T)
  Barriendo --> Barriendo : TICK [ciclos<3 o raíz urgente] / avanzar
  Barriendo --> Pausado : TICK [ciclos=3 y raíz no urgente]
  Barriendo --> Reposo : PULSA [grupo] / entrar
  Barriendo --> Reposo : PULSA [elemento] / activar, cursor=siguiente
  Barriendo --> Reposo : PULSA [Volver] / subir
  Pausado --> Reposo : PULSA / reanudar sin activar
  Barriendo --> Manual : TECLA_NAV
  Pausado --> Manual : TECLA_NAV
  Reposo --> Manual : TECLA_NAV
  Manual --> Reposo : PULSA_MANUAL / acción nativa
  Reposo --> Suspendido : OCULTO
  Barriendo --> Suspendido : OCULTO
  Pausado --> Suspendido : OCULTO
  Suspendido --> Reposo : VISIBLE / reconstruir árbol
}
Apagado --> Reposo : PULSA_LIBRE [n=2 y dt<=3 s] / abrir diálogo de activación
Apagado --> Reposo : TOGGLE_ON / construir árbol, cursor=G1
Activo --> Reposo : CAMBIO_VISTA / reconstruir, cursor=G1
Activo --> Reposo : DIALOGO_ABIERTO / apilar contexto
Activo --> Reposo : DIALOGO_CERRADO / desapilar o G1
Activo --> Apagado : SALIR o TOGGLE_OFF o ESC [sin diálogo] / foco=h1, anunciar
@enduml
```

## U8 · Estados de la reserva
```plantuml
@startuml UML_Estados_Reserva
title Estados de la reserva de cupo (RF-MAT-08..11, RF-DEM-06)
hide empty description
[*] --> SinReserva
SinReserva --> Activa : primer curso agregado / expiresAt = now + D
Activa --> Activa : actividad o extend() / expiresAt = now + D
Activa --> Avisada : restante <= 60 s / abrir diálogo urgente, foco en «Mantener»
Avisada --> Activa : «Mantener mi reserva» / expiresAt = now + D, extensions++
Avisada --> Vencida : restante = 0 / liberar cupos
Vencida --> Activa : «Volver a agregar» [hay cupo]
Vencida --> SinReserva : «Cerrar»
Activa --> SinReserva : plan vacío (quitar último) / liberar
Activa --> Confirmada : matrícula confirmada
Avisada --> Confirmada : matrícula confirmada
Confirmada --> [*]
note right of Activa
  D = 30 min (normal) o 90 s (modo presentador).
  Aviso a 60 s restantes (S-11).
end note
@enduml
```

## U9 · Despliegue
```plantuml
@startuml UML_Despliegue
title Diagrama de despliegue (Release 1 y ruta posterior de voz)
node "Laptop de la demo\n(Windows 10/11)" as laptop {
  node "Google Chrome (estable)" as chrome {
    artifact "SPA (index.html, JS, CSS,\nfuentes, JSON semilla)" as spa
    artifact "Service Worker propio\n(sw.js generado en el build)" as sw
    database "localStorage /\nsessionStorage" as ls
  }
  node "Tecnología de apoyo" as at {
    component "Pulsador USB → Espacio\n(simulado con teclado)" as sw1
    component "Windows Voice Access" as va
  }
}
cloud "Vercel" as vercel {
  node "CDN / Edge" as cdn {
    artifact "dist/ (vite build)\nvercel.json: rewrites + cabeceras" as dist
  }
  node "Vercel Functions (posterior)" as fn {
    artifact "/api/tts (Node 24)" as tts
  }
}
cloud "GitHub" as gh {
  artifact "Repo pública\nmatricula-accesible-uncp" as repo
  node "GitHub Actions" as ci
}
cloud "Sol AI (posterior)" as sol
repo --> ci : push
repo --> vercel : integración Git\n(producción en main)
cdn --> chrome : HTTPS
sw --> spa : precarga y\nsirve sin conexión
spa --> ls : Web Storage API
at --> chrome : eventos de teclado / clic
chrome ..> tts : HTTPS (posterior)
tts ..> sol : HTTPS + API key (servidor)
@enduml
```
