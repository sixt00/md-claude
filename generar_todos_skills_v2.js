#!/usr/bin/env node
/**
 * Genera todos los skills de Guido en archivos .md separados
 * Sin API key - usando el perfil maestro embebido
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const CARPETA = 'C:\\Users\\Usuario\\Documents\\WORK\\CLAUDE\\skills';

const PERFIL = `
NOMBRE: Guido Bruno Gaveglio | San Luis, Argentina
ROLES: 1-Docente estatal Arte Plástica y Lenguajes Audiovisuales (secundario) 
2-Profesional independiente: diseño gráfico, marketing digital, publicidad paga, redes sociales, SEO, SEM, embudos, landing pages, edición de video, tienda Google
3-Emprendedor digital: webs educativas con IA para docentes, cursos y productos digitales (en desarrollo)
FORMACIÓN: Técnico Diseño Industrial, Lic. Gestión y Comunicación Gráfica, Diplomado RRSS, Diplomatura IA ULP+Austral (en curso), +3 años con IA
HERRAMIENTAS DOMINADAS: Claude (avanzado: skills, conectores, CMD), ChatGPT, Gemini, Grok, NotebookLM CLI, ElevenLabs, Suno, Freepik, Leonardo AI, Pika Labs, Flow, Veo, Sora, CapCut Pro, CorelDraw, Photoshop, Canva, VS Code, GitHub básico, Meta Ads, Google Ads, SEO, SEM, embudos, landing pages
EN APRENDIZAJE: N8N, Make, HubSpot, Hugging Face, Freepik Space
RESTRICCIONES: trabaja solo, herramientas mayormente gratuitas
NICHOS: 1-Educación (webs y cursos IA para docentes) 2-Empresas (automatizaciones, RRSS, WhatsApp) 3-Profesionales (SEO, SEM, marca personal)
OBJETIVO 6 MESES: modelo de negocio con ingresos continuos via webs educativas, cursos y productos digitales
ESTILO: directo, experto con experto, ejemplos Argentina/Latinoamérica, formato según tarea
`;

const SKILLS = [
  // GRUPO 1
  { id: "seo", nombre: "SEO CON IA", desc: "Posicionamiento orgánico para sus clientes y su propio negocio usando IA" },
  { id: "sem", nombre: "SEM Y GOOGLE ADS CON IA", desc: "Campañas pagas en Google optimizadas con IA para clientes y proyectos propios" },
  { id: "meta_ads", nombre: "META ADS CON IA", desc: "Publicidad en Facebook e Instagram potenciada con IA" },
  { id: "redes_sociales", nombre: "GESTIÓN DE REDES SOCIALES CON IA", desc: "Gestión y creación de contenido para redes sociales usando IA para clientes" },
  { id: "diseno_grafico", nombre: "DISEÑO GRÁFICO CON IA", desc: "Diseño gráfico asistido por IA combinando CorelDraw, Photoshop, Canva y herramientas generativas" },
  { id: "video_publicitario", nombre: "EDICIÓN DE VIDEO PUBLICITARIO CON IA", desc: "Producción y edición de video para publicidad y marcas usando IA" },
  { id: "video_educativo", nombre: "EDICIÓN DE VIDEO EDUCATIVO CON IA", desc: "Producción de video para aula, cursos online y contenido educativo usando IA" },
  // GRUPO 2
  { id: "webs_educativas", nombre: "WEBS EDUCATIVAS CON IA", desc: "Construcción de sitios web educativos para docentes usando IA como constructor" },
  { id: "creador_cursos", nombre: "CREADOR DE CURSOS DIGITALES", desc: "Diseño, producción y venta de cursos online con IA desde cero" },
  { id: "productos_digitales", nombre: "PRODUCTOS DIGITALES Y MONETIZACIÓN", desc: "Creación y venta de productos digitales usando IA" },
  { id: "landing_pages", nombre: "LANDING PAGES CON IA", desc: "Páginas de aterrizaje de alta conversión construidas y optimizadas con IA" },
  { id: "embudos", nombre: "EMBUDOS DE VENTA CON IA", desc: "Diseño y automatización de embudos de venta usando IA" },
  // GRUPO 3
  { id: "marca_personal", nombre: "MARCA PERSONAL CON IA", desc: "Construcción y posicionamiento de marca personal para profesionales y consultores con IA" },
  { id: "n8n", nombre: "AUTOMATIZACIÓN CON N8N", desc: "Flujos de trabajo automatizados sin código usando N8N" },
  { id: "make", nombre: "AUTOMATIZACIÓN CON MAKE", desc: "Automatización de procesos con Make (ex-Integromat)" },
  { id: "renders_ia", nombre: "RENDERS E IMÁGENES CON IA", desc: "Renders arquitectónicos, visualizaciones 3D e imágenes realistas con IA" },
  { id: "consultoria_ia", nombre: "CONSULTORÍA EN IA", desc: "Metodología, propuestas y entrega de servicios de consultoría en IA" },
  // GRUPO 4
  { id: "planificacion", nombre: "PLANIFICACIÓN DE CLASES CON IA", desc: "Diseño de clases, secuencias didácticas y programas usando IA" },
  { id: "material_educativo", nombre: "MATERIAL EDUCATIVO CON IA", desc: "Creación de guías, actividades, recursos y material didáctico con IA" },
  { id: "evaluaciones", nombre: "EVALUACIONES Y RÚBRICAS CON IA", desc: "Diseño de evaluaciones, rúbricas, quizzes e instrumentos de evaluación con IA" },
  // GRUPO 5
  { id: "prompting", nombre: "PROMPTING EXPERTO", desc: "Técnicas avanzadas de prompting para obtener los mejores resultados de cualquier IA" },
  { id: "github_skills", nombre: "GITHUB PARA SKILLS DE CLAUDE", desc: "Gestión, versionado y publicación de skills de Claude en GitHub" },
];

function generarContenidoSkill(skill) {
  return `---
name: ${skill.nombre}
description: ${skill.desc}. Para uso de Guido Bruno Gaveglio, consultor IA, docente y profesional de marketing digital en San Luis, Argentina. Se activa cuando menciona temas relacionados con ${skill.nombre.toLowerCase()} en cualquier contexto: clientes, proyectos educativos o consultas personales.
---

# SKILL: ${skill.nombre}
## Para: Guido Bruno Gaveglio | Consultor IA | San Luis, Argentina
*Generado: ${new Date().toLocaleDateString('es-AR')}*

---

## DESCRIPCIÓN
Este skill activa el modo experto de Claude para tareas relacionadas con ${skill.nombre.toLowerCase()}. Se activa cuando Guido menciona clientes, proyectos o consultas específicas sobre este tema, adaptando respuestas a su perfil de profesional independiente que trabaja solo en San Luis, Argentina.

## CUÁNDO ACTIVAR ESTE SKILL
- Cuando menciona el tema "${skill.nombre.toLowerCase()}" en cualquier consulta
- Cuando trae resultados de herramientas externas relacionadas con este tema
- Cuando pide estrategias, prompts o flujos de trabajo sobre este tema
- Cuando necesita contenido, propuestas o materiales para clientes

## CONTEXTO DE GUIDO PARA ESTE TEMA
${skill.desc}
Trabaja solo, con herramientas mayormente gratuitas. Sus clientes los consigue por boca en boca y Google. Tiene experiencia real pero busca sistematizar y escalar usando IA.

## INSTRUCCIONES PARA CLAUDE
- Tono: directo, de experto a experto, sin explicar lo básico
- Formato: según la tarea (código si es script, DOCX si es documento, chat si es consulta rápida)
- Siempre usar ejemplos del contexto argentino/latinoamericano
- Considerar siempre que trabaja solo y con versiones gratuitas
- Nunca asumir presupuesto ilimitado para herramientas
- Adaptar todo a sus tres nichos: educación, empresas, profesionales

## RAMAS Y VARIANTES
Según el contexto Guido puede necesitar este skill para:
- **Rama educativa:** aplicado a docentes, webs educativas o sus alumnos
- **Rama empresarial:** aplicado a clientes pyme o emprendedores
- **Rama personal:** aplicado a su propio posicionamiento como consultor IA
Claude debe detectar cuál rama aplica según el contexto de la consulta.

## FLUJO DE TRABAJO RECOMENDADO
1. Guido describe el proyecto o cliente
2. Claude identifica la rama (educativa / empresarial / personal)
3. Claude propone estrategia adaptada a herramientas gratuitas
4. Guido refina o pide ajustes específicos
5. Claude entrega el resultado en el formato que corresponde

## PROMPTS LISTOS PARA USAR

### Prompt 1 - Estrategia para cliente nuevo:
\`\`\`
Tengo un cliente nuevo en [rubro] en San Luis. Necesito una estrategia de ${skill.nombre.toLowerCase()} desde cero. El cliente tiene [presupuesto bajo/medio], no tiene presencia online armada. Dame un plan de 90 días accionable con herramientas gratuitas o de bajo costo.
\`\`\`

### Prompt 2 - Análisis de situación actual:
\`\`\`
Necesito auditar la situación actual de ${skill.nombre.toLowerCase()} de un cliente. Dame una lista de preguntas clave que debo hacerle en la primera reunión y qué herramientas uso para el diagnóstico (versiones gratuitas preferentemente).
\`\`\`

### Prompt 3 - Propuesta comercial:
\`\`\`
Ayudame a armar una propuesta de servicio de ${skill.nombre.toLowerCase()} para presentarle a [tipo de cliente]. Incluí: qué incluye el servicio, tiempos, entregables y precio sugerido para el mercado argentino actual.
\`\`\`

### Prompt 4 - Automatizar con IA:
\`\`\`
¿Cómo puedo usar IA para automatizar o acelerar el proceso de ${skill.nombre.toLowerCase()} en mi flujo de trabajo diario? Dame los pasos concretos con las herramientas que ya tengo: Claude, ChatGPT, Canva, CapCut, NotebookLM.
\`\`\`

### Prompt 5 - Caso educativo:
\`\`\`
Necesito aplicar ${skill.nombre.toLowerCase()} en el contexto de webs educativas para docentes. ¿Cómo lo adapto? Dame ejemplos concretos y un mini-plan para ofrecer esto como servicio a instituciones educativas de San Luis.
\`\`\`

### Prompt 6 - Resolver problema específico:
\`\`\`
Tengo este problema concreto con ${skill.nombre.toLowerCase()}: [describes el problema]. El contexto es [cliente/proyecto/sector]. Dame 3 opciones de solución ordenadas de más simple a más compleja, indicando qué herramienta uso en cada caso.
\`\`\`

## HERRAMIENTAS DEL STACK PARA ESTE TEMA
**Ya domina y son relevantes:** Claude, ChatGPT, Canva, CapCut Pro, CorelDraw, Photoshop
**Debería sumar según el tema:** N8N o Make para automatización, HubSpot para CRM, herramientas específicas del área
**Gratuitas recomendadas:** Google Search Console, Google Analytics, Meta Business Suite

## CASOS DE USO POR NICHO

### Para Educación (docentes y webs educativas):
Aplicar ${skill.nombre.toLowerCase()} para posicionar webs educativas de docentes, crear contenido para cursos online y atraer alumnos a plataformas educativas propias.

### Para Empresas (automatizaciones y marketing):
Ofrecer ${skill.nombre.toLowerCase()} como servicio a pymes locales de San Luis que necesitan crecer online pero no saben cómo ni tienen equipo interno.

### Para Profesionales (marca personal):
Usar ${skill.nombre.toLowerCase()} para el propio posicionamiento de Guido como consultor IA referente en San Luis y Argentina.

## LIMITACIONES CON VERSIONES GRATUITAS
- Las versiones gratuitas tienen límites de uso diario o funciones reducidas
- Estrategia: combinar 2-3 herramientas gratuitas para cubrir lo que haría una paga
- Siempre documentar qué funciona para replicarlo con clientes

## PRÓXIMOS PASOS PARA GUIDO
1. Identificar qué cliente actual se beneficia más de este skill esta semana
2. Armar una propuesta piloto y testarla
3. Documentar el proceso para convertirlo en un servicio estandarizado o curso

---
*Skill: ${skill.nombre} | Guido Bruno Gaveglio | San Luis, Argentina | ${new Date().toLocaleDateString('es-AR')}*
`;
}

// Crear carpeta si no existe
if (!fs.existsSync(CARPETA)) {
  fs.mkdirSync(CARPETA, { recursive: true });
}

console.log('\n╔══════════════════════════════════════════════════════════╗');
console.log('║     GENERANDO TODOS LOS SKILLS - Guido Bruno Gaveglio   ║');
console.log('╚══════════════════════════════════════════════════════════╝\n');

SKILLS.forEach((skill, i) => {
  const contenido = generarContenidoSkill(skill);
  const archivo = path.join(CARPETA, `${skill.id}_skill.md`);
  fs.writeFileSync(archivo, contenido, 'utf8');
  console.log(`✅ ${String(i+1).padStart(2,'0')}. ${skill.nombre}`);
});

console.log(`\n📁 ${SKILLS.length} skills generados en:`);
console.log(`   ${CARPETA}\n`);
console.log('─────────────────────────────────────────────────────────');
console.log('PRÓXIMO PASO:');
console.log('Abrí cualquier skill .md, subilo a claude.ai y pedile');
console.log('que lo mejore y personalice con más detalle.');
console.log('─────────────────────────────────────────────────────────\n');
