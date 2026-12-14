---
name: Estado del arte, web accesible de matrícula para discapacidad motora severa
fecha: 2026-12-14
---
# Investigación: web de matrícula accesible (motora severa en miembros superiores)

**Leyenda:** [L] = leído en la fuente (enlace) · [S] = solo vi resumen de buscador o fuente secundaria · [I] = inferencia mía · [NV] = no pude verificar.

## (a) Resumen ejecutivo
1. **Corrección importante:** el lineamiento peruano ya NO es borrador. Es la Resolución 001-2025-PCM/SGTD, fechada 24-jun-2025 y publicada el 26-jun-2025 [L]. Obliga a universidades públicas en 12 meses [L]. Desde cuándo se cuentan esos meses no lo dice el texto [L]; si cuentan desde la publicación, el plazo venció ~jun-2026 [I]. Si UNCP es pública (el nombre sugiere que sí) [I], le aplica.
2. El anexo técnico no pude leerlo. Una fuente secundaria dice que exige WCAG 2.2 como mínimo, sin nivel A/AA/AAA [S].
3. La Ley 29973 (art. 23.2 y 38.1) ya obliga a webs de instituciones de educación superior a tener sistemas de acceso y a hacer ajustes razonables en admisión [L].
4. No encontré ningún portal de matrícula universitario documentado como accesible por voz/pulsador/puntero facial que se pueda replicar [NV]. Es un hueco real y también una oportunidad de aporte.
5. Evidencia sobre barreras específica de tetraplejia + trámites universitarios: casi no existe. Lo que hay son estudios chicos (n=8 a 46) y la guía W3C [L]. Tu informe debe decir esto con honestidad.
6. Voice Access (Android) funciona con Chrome, activa por texto visible, números y cuadrícula, y soporta español [L]. Los requisitos HTML explícitos no están documentados; lo que sé es deducido de guías de prueba [I].
7. Switch Access de Android funciona por barrido sobre el árbol de accesibilidad, con 1 a 5 pulsadores [L]. La doc de Chromium que leí es de ChromeOS, no Android [L]. Qué exige exactamente a una web en Chrome Android: [NV].
8. Web Speech API: por defecto el navegador decide si manda el audio a un servidor; `processLocally = true` fuerza local, pero requiere paquete de idioma [L]. Tabla de soporte por navegador y disponibilidad de español local: [NV].
9. Project Gameface existe (Apache-2.0, Windows y Android) pero el repo está archivado desde 5-sep-2025 y no es librería web [L]. Lo reutilizable en web es MediaPipe Face Landmarker (JS, 52 blendshapes) [L].
10. Conclusión técnica: la forma más honesta de "soportar" voz, pulsador y puntero facial es ser 100% operable por teclado/foco y con nombres accesibles correctos; las tecnologías de apoyo del usuario hacen el resto. Voz/cámara propias dentro de la web son extras con riesgos altos (ver c) [I].

## 1. Barreras y preocupaciones de usuarios
- W3C WAI (barreras físicas) [L] https://www.w3.org/WAI/people-use-web/abilities-barriers/physical : teclado incompleto, tiempos límite cortos, objetivos pequeños, casillas que solo se activan en el cuadrado y no en la etiqueta, formularios sin instrucciones ni corrección de errores, nombres de botón en código distintos a la etiqueta visible (rompe voz), orientación fija de pantalla.
- WebAIM, encuesta motora 2013, n=46, no aleatoria [L] https://webaim.org/projects/motordisabilitysurvey : mouse especial 32,6%, reconocimiento de voz 30,4%; enlaces ocultos "saltar al contenido" inútiles para 85,7%; 41% de usuarios de mouse no sabía que la etiqueta enfoca el campo. Es antigua y chica.
- Caltenco et al. 2012, IJHCI 28(4), n=31 con tetraplejia, comparó interfaces comerciales (mirada, cabeza, voz, joystick de mentón, sip-and-puff); mayoría neutras a buenas [L] https://lup.lub.lu.se/record/2494935
- Lewis y Venkatasubramanian, CHI 2021, n=8 con deficiencia de extremidad superior [L] https://par.nsf.gov/servlets/purl/10296072 : contraseñas/PIN dominan; la biometría falla seguido; usan PIN cortos, comparten PIN con cuidadores o desactivan autenticación. CAPTCHA/2FA no se evalúan en ese texto.
- Li et al., ASSETS 2022, n=12 (4 con lesión medular) [L] https://franklin-li.com/multimodal.pdf : prefieren táctil y voz, y combinaciones; 6 de 12 mencionan que el ruido afecta a la voz; hablar en público es incómodo; voz mala para comandos de varios pasos; piden respaldo multimodal. Es sobre actividades de vida diaria, no portales.
- Rodríguez y Valenzuela 2019, Chile, n=8 [L] https://www.redalyc.org/journal/998/99862930002/99862930002.pdf : trámites de postulación difieren por universidad; falta de información en portales; el artículo NO trata barreras digitales.
- ADC 2023, 5 países (no incluye Perú) [L] https://adc.org.ar/wp-content/uploads/2023/07/ADC-Informe-Ponderacion-del-Grado-de-Accesibilidad-y-Usabilidad-de-Plataformas-Digitales-de-Educacion-Superior-a-Nivel-Regional-2023.pdf : de 67 páginas universitarias validadas automáticamente, ninguna alcanzó nivel A global (WCAG 2.0). Sus validadores usaban lector de pantalla, no pulsador ni voz.
- Contexto Perú, Censo 2017 [L] https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1675/resumen.pdf : 3 209 261 personas con discapacidad (10,3%); 485 211 (15,1% de ellas) con limitación para moverse o usar brazos y piernas.
- **No encontré** testimonios serios de tetrapléjicos sobre matrícula en línea [NV]. Lo que sigue es inferencia: fatiga por tareas largas, pérdida de sesión por timeout, miedo a errores irreversibles, dependencia de un tercero (cuidador) para credenciales [I, apoyado parcialmente en Lewis 2021].

## 2. Soluciones existentes
Ver tabla (b). Hallazgo central: hay buenas herramientas de **acceso al dispositivo** (las usa el estudiante), pero ninguna es un portal de matrícula listo para replicar [NV].

## 3. Estado del arte técnico
**Voice Access (Android).**
- Chrome es el navegador por defecto para pruebas; comandos en español, inglés, alemán, italiano, francés [L] https://bbc.github.io/accessibility-news-and-you/assistive-technology/testing-steps/voice-access-android.html
- Se activa por texto visible ("Tap X"), "Show numbers", "Show labels" o "Show grid"; cuadrícula y zoom requieren Android 7+ [L] https://support.google.com/accessibility/android/answer/6151854?hl=en
- Fallas típicas según la guía BBC: enlace/botón sin texto visible, elementos sin número, desplegables inactivables, no poder enviar texto sin errores de validación [L].
- Requisitos HTML [I]: nombre accesible que contenga el texto visible (WCAG 2.5.3 Label in Name, citado por BOIA [L] https://www.boia.org/blog/android-voice-access-an-overview), `<label>` visibles, controles nativos.

**Switch Access / Switch Control.**
- Android: auto-escaneo con 1 pulsador, escaneo por pasos con 2+, selección por grupos hasta 5; conexión USB/Bluetooth; oculta teclado virtual al conectar [L] https://support.google.com/accessibility/android/answer/6301490?hl=en-GB
- ChromeOS: agrupa nodos accionables por el árbol de accesibilidad y proximidad; sliders personalizados necesitan soporte especial [L] https://chromium.googlesource.com/chromium/src/+/HEAD/docs/accessibility/os/switch_access.md
- iOS: Switch Control con pulsador externo o cámara frontal (mover cabeza izq/der como 2 pulsadores) y Head Tracking [L] https://support.apple.com/en-nz/119835
- Consecuencia [I]: el barrido es lineal; cada tab-stop o control de más cuesta tiempo. Orden de foco lógico, pocos elementos por pantalla y atajos de salto son decisivos.

**Reconocimiento de voz en navegador.**
- El navegador decide dónde procesar; `processLocally=true` evita enviar audio ni transcripción a terceros pero requiere descargar paquete de idioma; sin paquete, error `service-not-allowed` [L] https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API
- Falla con términos de dominio y nombres propios (ejemplos del artículo en inglés); se mitiga con `phrases` y boost [L, misma página]. Un DNI, código de alumno o nombre de curso es justo ese caso [I].
- On-device fue revisado por el W3C TAG (cerrado 5-may-2025) con preocupación de fingerprinting [L] https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/1038
- Windows Voice Access: español disponible, funciona sin internet tras descargar idioma, requiere Windows 11 22H2+ [L] https://support.microsoft.com/en-US/accessibility/windows/voice-access/voice-access-frequently-asked-questions-faqs
- Español peruano, ruido de fondo y disartria: sin cifras verificadas [NV].

**Puntero facial / cabeza.**
- MediaPipe Face Landmarker para web: `@mediapipe/tasks-vision`, WASM, 52 blendshapes, ejemplos Apache-2.0; no documenta navegadores soportados [L] https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js
- Camera Mouse: estudio de caso 2023 (n=1); en trabajos previos de sus autores 10 de 15 usuarios con discapacidad motora lo usaron de forma confiable [L] https://pmc.ncbi.nlm.nih.gov/articles/PMC10927611 ; sensible a luz.

**Voz + LLM para navegar webs (investigación).** DexAssist: precisión acumulada ~26% inicial a ~62% tras una iteración, sin pruebas con usuarios con discapacidad, sobre e-commerce [L] https://arxiv.org/pdf/2411.12214 . No es base fiable para trámites con consecuencias.

**WCAG 2.2 aplicables** (páginas Understanding del W3C):
- 2.1.1 Teclado y 2.1.2 Sin trampa de teclado [2.1.2: L] https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html (trampas típicas: modales, iframes, widgets personalizados)
- 2.4.7 Foco visible [L] https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
- 2.5.1 Gestos de puntero: todo gesto de trayectoria necesita alternativa de un solo puntero; teclado solo no basta [L] https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html
- 2.5.8 Tamaño mínimo 24x24 CSS px con excepciones; 44x44 (2.5.5) recomendable [L] https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- Extras muy relevantes para matrícula: 2.2.1 Tiempo ajustable (desactivar, ajustar x10 o extender con aviso de 20 s) [L] https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html ; 3.3.8 Autenticación accesible: no exigir transcribir/recordar sin alternativa, no bloquear pegado [L] https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html ; 2.5.3 Label in Name [S/BOIA]. 2.5.7 Arrastre, 3.3.7 Entrada redundante, 2.4.11 Foco no oculto: [NV, no leí las páginas].
- Patentes y papers de arquitectura de web con voz+barrido: no hice búsqueda de patentes [NV].

## 4. Normativa
| Norma | Qué dice | Estado | Fuente |
|---|---|---|---|
| Ley 29973, art. 23.2 | Webs de entidades públicas/privadas e instituciones de educación superior deben tener sistemas de acceso | Vigente [L] | https://www3.congreso.gob.pe/Docs/DefensoriaMujer/files/normas-legales/ley_29973_-ley_gral_de_la_persona_con_discapacidad.pdf |
| Ley 29973, art. 38.1 | Ajustes razonables en acceso y permanencia, incluye procesos de admisión; 5% de vacantes | Vigente [L] | idem |
| RS 001-2025-PCM/SGTD | Lineamiento de servicios digitales accesibles; universidades públicas 12 meses; guías complementarias en 180 días hábiles | Aprobada 24-jun-2025, publicada 26-jun-2025 [L] | https://busquedas.elperuano.pe/dispositivo/NL/2412980-1 |
| RM 126-2009-PCM | Norma anterior | Derogada por RM 100-2025-PCM (13-may-2025) [L, vía resumen de El Peruano] | idem |
| Sello de Accesibilidad Digital | Reconocimiento voluntario, creado feb-2024 | [S] https://kom.pe/accesibilidad-web-peru-wordpress/ |
| Sunedu | Licenciamiento: memoria de accesibilidad física (Norma A.120); portales deben tener opciones de acceso | Nota de prensa 16-oct-2024 [L] https://andina.pe/agencia/noticia-sunedu-universidades-nuevas-deben-ser-accesibles-para-personas-discapacidad-1004180.aspx |
| DS 001-2026-MIMP | Modifica reglamento de Ley 29973 (braille, educación, empleo); no trata accesibilidad digital como eje | Publicado 8-abr-2026 [L] https://www3.congreso.gob.pe/Docs/DGP/DIDP/files/ds_001-2026-mimp.pdf |
| Argentina Ley 26.653 | Accesibilidad web, WCAG 2.0 | [L] https://www.w3.org/WAI/Policy |
| Colombia lineamientos 2020 | WCAG 2.1 | [L] idem |
| Brasil eMAG | Derivado de WCAG 2.0 | [L] idem |
| Chile Decreto 1/2015 y México | No verificados en esta pasada | [NV] |

Nota: el "proyecto en borrador" que tenía el equipo está superado. Citar la resolución, no el borrador.

## (b) Soluciones existentes
| Solución | Qué es | Enlace | ¿Replicable/reutilizable? |
|---|---|---|---|
| Voice Access (Android) | Control de voz del sistema, español | https://support.google.com/accessibility/android/answer/6151854 | No se replica; **se prueba contra ella**. Es la tecnología objetivo |
| Switch Access (Android) | Barrido 1 a 5 pulsadores | https://support.google.com/accessibility/android/answer/6301490 | Idem |
| Switch Access (ChromeOS) | Barrido sobre árbol de accesibilidad | https://chromium.googlesource.com/chromium/src/+/HEAD/docs/accessibility/os/switch_access.md | Idem; útil para entender el modelo |
| Switch Control + Head Tracking (iOS) | Pulsador, cámara como pulsador, puntero de cabeza | https://support.apple.com/en-nz/119835 | Idem |
| Windows Voice Access | Voz Windows 11, español, offline tras descarga | https://support.microsoft.com/en-US/accessibility/windows/voice-access/voice-access-frequently-asked-questions-faqs | Idem |
| Project Gameface | Mouse por cabeza/gestos, Apache-2.0, Windows/Android, repo archivado | https://github.com/google/project-gameface | Código reutilizable como referencia; no es web; sin mantenimiento |
| MediaPipe Face Landmarker (web) | Landmarks y blendshapes en JS | https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js | Sí, como base de un puntero facial opcional (riesgo alto, ver c) |
| Camera Mouse | Puntero por cabeza con webcam, gratuito | https://pmc.ncbi.nlm.nih.gov/articles/PMC10927611 | Es herramienta del usuario; no se replica |
| eViacam | Mouse por webcam, software libre | https://eviacam.crea-si.com/ (no logré leer la página) | [NV] licencia y estado actual |
| Web Speech API | STT/TTS del navegador | https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API | Sí, con riesgos de privacidad y soporte |
| DexAssist | Navegación web por voz con LLM, prototipo | https://arxiv.org/pdf/2411.12214 | Idea, no producto; sin validación con usuarios |
| Portal de matrícula accesible por voz/pulsador/puntero | Sistema completo | no encontrado | **No existe documentado** [NV] |

## (c) Riesgos técnicos principales
1. **Prometer "soporta voz, pulsador y puntero facial" sin pruebas reales con esas tecnologías.** El criterio de éxito es operar con Voice Access, Switch Access y teclado reales, no con demos propias.
2. **Voz propia dentro de la web**: privacidad (audio a servidores por defecto), soporte irregular entre navegadores, español local sin garantía, ruido, nombres propios/DNI/códigos mal reconocidos. Una matrícula equivocada por mal reconocimiento tiene costo real.
3. **Choque entre voz propia y voz del sistema**: dos escuchas activas compiten (micrófono, comandos duplicados) [I].
4. **Barrido lento**: demasiados tab-stops, tablas largas, menús profundos hacen inviable el trámite con 1 pulsador [I].
5. **Timeouts de sesión y autenticación** (SSO institucional, CAPTCHA, 2FA): incumplen 2.2.1 / 3.3.8 y son el punto donde más se abandona [I].
6. **Cámara/puntero facial propio**: luz, encuadre, fatiga cervical, privacidad biométrica, rendimiento en equipos modestos; Gameface archivado [L/I].
7. **Gestos y arrastre** (calendarios, carruseles, sliders): fallan 2.5.1 y no hay alternativa para pulsador.
8. **Nombres accesibles ≠ texto visible** o controles custom sin semántica: Voice Access y barrido fallan [I, guía BBC].
9. **Cumplimiento legal sobreprometido**: sin el anexo del lineamiento leído, no afirmar nivel de conformidad exigido.
10. **Evidencia de usuarios nula**: sin pruebas con tetrapléjicos reales, cualquier afirmación de "accesible" es hipótesis.

## (d) Preguntas abiertas para validar con usuarios reales
1. ¿Qué tecnología usan hoy para el computador: voz, pulsador, puntero de cabeza/boca, mirada, asistente humano? ¿En celular o PC?
2. ¿Qué parte de la matrícula abandonan o delegan hoy en un tercero, y qué les preocupa de eso (privacidad de credenciales, errores)?
3. ¿Cuánto tiempo tolera una persona con fatiga una sesión de matrícula? ¿Qué timeout les resulta inviable?
4. ¿Usan voz en español con buena precisión en su entorno real (ruido, familia, disartria)? ¿Aceptarían voz procesada en la nube?
5. ¿Prefieren una web que sea compatible con su herramienta, o una que traiga su propio control de voz/cámara?
6. ¿Cómo resuelven login, CAPTCHA y verificación en dos pasos hoy?
7. Para barrido: ¿cuántos elementos por pantalla y qué orden de foco consideran aceptable? ¿Prefieren atajos de salto?
8. ¿Qué dispositivos de pulsador tienen en realidad en Perú y cómo se conectan (USB, Bluetooth, teclado adaptado)?
9. Pregunta para el docente/universidad: ¿UNCP publica ya un plan para cumplir RS 001-2025-PCM/SGTD?
10. Hallazgos que habría que leer aún: anexo oficial del lineamiento, páginas de WCAG 2.5.7/3.3.7/2.4.11, tabla de soporte Web Speech por navegador, Chile/México, patentes.
