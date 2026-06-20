#!/usr/bin/env node
/**
 * GENERADOR DE SKILLS PERSONALIZADAS - Guido Bruno Gaveglio
 * ─────────────────────────────────────────────────────────
 * NO requiere API key. Genera el prompt y lo guarda en un
 * archivo .txt listo para copiar y pegar en claude.ai
 *
 * USO DESDE CMD:
 *   cd "C:\Users\Usuario\Documents\WORK\CLAUDE\CREADOR DE SKILLS"
 *   node generar_skill.js "SEO"
 *   node generar_skill.js "Creador de Cursos"
 *   node generar_skill.js "Webs Educativas"
 */

const fs   = require('fs');
const path = require('path');

// ─── CARPETA DE SALIDA ────────────────────────────────────────────────────────
const CARPETA_SALIDA = 'C:\\Users\\Usuario\\Documents\\WORK\\CLAUDE\\CREADOR DE SKILLS';

// ─── PERFIL MAESTRO ───────────────────────────────────────────────────────────
const PERFIL = `
NOMBRE: Guido Bruno Gaveglio
UBICACION: San Luis, Argentina

ROLES ACTUALES (los tres en simultáneo):
1. Docente estatal - Artes Plásticas y Lenguajes Audiovisuales (secundario)
2. Profesional independiente - diseño gráfico, marketing digital, publicidad paga,
   redes sociales, SEO, SEM, embudos, landing pages, edición de video, tienda Google
3. Emprendedor digital - construcción de webs educativas con IA para docentes,
   venta de cursos y productos digitales (en desarrollo)

FORMACIÓN:
- Técnico en Diseño Industrial
- Licenciado en Gestión y Comunicación Gráfica
- Diplomado en Gestión de Redes Sociales
- Diplomatura en IA - ULP + Universidad Austral (en curso 2025-2026)
- +3 años trabajando activamente con herramientas de IA
- Creó apps educativas en 2019 (App Inventor): app para ciegos, lector de texto,
  chat por Bluetooth

HERRAMIENTAS QUE DOMINA:
- IA conversacional: Claude (avanzado: skills, conectores, CMD), ChatGPT, Gemini, Grok, Meta AI
- IA imagen: Freepik, Leonardo AI, Pika Labs, Canva IA
- IA video: Flow, Veo, Sora, CapCut Pro
- IA audio/música: ElevenLabs, Suno, Audacity, conversores MP3/MP4
- IA documentos: NotebookLM (con CLI instalado y autenticado en su PC)
- Diseño: CorelDraw, Photoshop, Canva
- Desarrollo: VS Code, GitHub (básico), CMD/terminal
- Marketing: Meta Ads, Google Ads, SEO, SEM, embudos, landing pages

HERRAMIENTAS EN APRENDIZAJE (nivel inicial):
- N8N, Make, HubSpot, Hugging Face, Freepik Space, Antigravity

RESTRICCIONES REALES:
- Trabaja solo, sin equipo
- Usa principalmente versiones gratuitas de las herramientas
- Limitación de tokens en Claude (usa archivos en lugar de subir PDFs directamente)

NICHOS OBJETIVO (en orden de prioridad):
1. EDUCACIÓN: webs educativas con IA, cursos específicos de IA para docentes
2. EMPRESAS: automatizaciones, landing pages, WhatsApp marketing, RRSS con IA
3. PROFESIONALES: SEO, SEM, Ads, marca personal con IA

CLIENTE IDEAL:
- Entiende que mejorar su actividad requiere inversión
- Necesita que alguien le diga qué hacer y cómo
- Dispuesto a aprender O a delegar

OBJETIVOS 6 MESES:
- Modelo de negocio con ingresos reales y continuos
- Lanzar webs educativas como servicio
- Vender cursos o productos digitales
- Posicionarse como referente IA en San Luis y Argentina

ESTILO DE TRABAJO CON CLAUDE:
- Directo, sin rodeos, experto con experto
- Formato según tarea: código si es script, DOCX si es curso, chat si es consulta
- Con ejemplos prácticos del contexto argentino/latinoamericano
- Sin explicar lo que ya sabe
`;

// ─── LISTA COMPLETA DE SKILLS ─────────────────────────────────────────────────
const SKILLS_DISPONIBLES = {
  // GRUPO 1 - Trabajo actual
  "SEO":                    "SEO con IA - posicionamiento orgánico para sus clientes y su propio negocio",
  "SEM":                    "SEM y Google Ads con IA - campañas pagas optimizadas con IA",
  "META ADS":               "Meta Ads con IA - publicidad en Facebook e Instagram con IA",
  "REDES SOCIALES":         "Gestión de redes sociales con IA para clientes",
  "DISEÑO GRAFICO":         "Diseño gráfico asistido por IA - CorelDraw, Photoshop, Canva + IA",
  "VIDEO PUBLICITARIO":     "Edición de video publicitario con IA - para clientes y marcas",
  "VIDEO EDUCATIVO":        "Edición de video educativo con IA - para aula y cursos online",
  // GRUPO 2 - Emprendimiento
  "WEBS EDUCATIVAS":        "Construcción de webs educativas con IA para docentes",
  "CREADOR DE CURSOS":      "Creación y venta de cursos digitales con IA",
  "PRODUCTOS DIGITALES":    "Creación y monetización de productos digitales con IA",
  "LANDING PAGES":          "Landing pages de alta conversión construidas con IA",
  "EMBUDOS":                "Embudos de venta automatizados con IA",
  // GRUPO 3 - Consultoría
  "MARCA PERSONAL":         "Marca personal con IA para profesionales y consultores",
  "N8N":                    "Automatización con N8N - flujos de trabajo sin código",
  "MAKE":                   "Automatización con Make (ex-Integromat)",
  "RENDERS IA":             "Renders e imágenes realistas con IA para arquitectura y visualización",
  "CONSULTORIA IA":         "Propuestas y metodología de consultoría en IA",
  // GRUPO 4 - Docente
  "PLANIFICACION":          "Planificación de clases y secuencias didácticas con IA",
  "MATERIAL EDUCATIVO":     "Creación de material educativo con IA (guías, actividades, recursos)",
  "EVALUACIONES":           "Evaluaciones, rúbricas y quizzes con IA",
  "WEB DOCENTE":            "Webs personales para docentes con IA",
  // GRUPO 5 - Stack técnico
  "NOTEBOOKLM":             "NotebookLM avanzado - flujo completo con CLI y Claude",
  "PROMPTING":              "Prompting experto - técnicas avanzadas para mejores resultados",
  "GITHUB SKILLS":          "GitHub para gestión y publicación de skills de Claude",
};

// ─── GENERADOR DEL PROMPT ─────────────────────────────────────────────────────
function generarPrompt(tema, descripcion) {
  return `Sos un experto en crear archivos SKILL.md para Claude AI.

Tu tarea es crear un SKILL.md completo y personalizado sobre:
TEMA: ${tema}
DESCRIPCION: ${descripcion}

Este skill es para uso personal de Guido Bruno Gaveglio.
Su perfil completo es:
${PERFIL}

Genera el archivo SKILL.md con esta estructura exacta y completa:

---

# SKILL: ${tema}
## Para: Guido Bruno Gaveglio | Consultor IA | San Luis, Argentina

---

## DESCRIPCION
[2-3 oraciones: qué hace este skill y cuándo Claude debe activarlo automáticamente]

## CUANDO ACTIVAR ESTE SKILL
[Lista de frases o situaciones donde Guido activaría este skill]

## CONTEXTO DE GUIDO PARA ESTE TEMA
[Qué experiencia tiene Guido en este tema, qué herramientas ya usa, qué necesita mejorar]

## INSTRUCCIONES PARA CLAUDE
[Cómo debe comportarse Claude cuando este skill está activo]
- Tono y formato de respuesta
- Qué considerar siempre del perfil de Guido
- Qué evitar
- Cómo adaptar los ejemplos a San Luis / Argentina / Latinoamérica

## RAMAS Y VARIANTES
[Sub-skills o variantes de este tema que aplican al perfil de Guido]
Por ejemplo en VIDEO: rama publicitaria vs rama educativa

## FLUJO DE TRABAJO RECOMENDADO
[Pasos concretos de cómo Guido trabaja este tema con Claude paso a paso]

## PROMPTS LISTOS PARA USAR
[6 prompts específicos listos para copiar y pegar, adaptados al contexto real de Guido]

### Prompt 1 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

### Prompt 2 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

### Prompt 3 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

### Prompt 4 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

### Prompt 5 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

### Prompt 6 - [nombre descriptivo]:
\`\`\`
[prompt completo listo para usar]
\`\`\`

## HERRAMIENTAS DEL STACK PARA ESTE TEMA
[Herramientas que ya domina Guido relevantes para este tema + cuáles debería sumar]

## CASOS DE USO POR NICHO
### Para Educación (docentes y webs educativas):
[caso concreto y accionable]

### Para Empresas (automatizaciones y marketing):
[caso concreto y accionable]

### Para Profesionales (marca personal y posicionamiento):
[caso concreto y accionable]

## LIMITACIONES CON VERSIONES GRATUITAS
[Qué limitaciones tiene este tema sin pagar + cómo superarlas con alternativas gratuitas]

## PROXIMOS PASOS PARA GUIDO
[3 acciones concretas que Guido puede hacer esta semana con este skill]

---
*Skill generado: ${new Date().toLocaleDateString('es-AR')} | Perfil: Guido Bruno Gaveglio*

---

IMPORTANTE AL GENERAR:
- Todos los ejemplos deben ser reales y aplicables a San Luis o Argentina
- Considerar siempre que trabaja solo y con herramientas gratuitas
- Lenguaje directo, de experto a experto, sin explicar lo básico
- Las ramas deben estar bien desarrolladas (ej: video publicitario vs educativo)
- Los prompts deben ser inmediatamente usables, no genéricos
`;
}

// ─── MOSTRAR LISTA DE SKILLS ──────────────────────────────────────────────────
function mostrarLista() {
  console.log('\n╔══════════════════════════════════════════════════════════╗');
  console.log('║        GENERADOR DE SKILLS - Guido Bruno Gaveglio       ║');
  console.log('╚══════════════════════════════════════════════════════════╝\n');
  console.log('SKILLS DISPONIBLES:\n');

  const grupos = {
    'GRUPO 1 - Trabajo actual': ['SEO','SEM','META ADS','REDES SOCIALES','DISEÑO GRAFICO','VIDEO PUBLICITARIO','VIDEO EDUCATIVO'],
    'GRUPO 2 - Emprendimiento': ['WEBS EDUCATIVAS','CREADOR DE CURSOS','PRODUCTOS DIGITALES','LANDING PAGES','EMBUDOS'],
    'GRUPO 3 - Consultoría':    ['MARCA PERSONAL','N8N','MAKE','RENDERS IA','CONSULTORIA IA'],
    'GRUPO 4 - Docente':        ['PLANIFICACION','MATERIAL EDUCATIVO','EVALUACIONES','WEB DOCENTE'],
    'GRUPO 5 - Stack técnico':  ['NOTEBOOKLM','PROMPTING','GITHUB SKILLS'],
  };

  for (const [grupo, items] of Object.entries(grupos)) {
    console.log(`  ${grupo}:`);
    items.forEach(item => {
      console.log(`    → node generar_skill.js "${item}"`);
    });
    console.log('');
  }

  console.log('USO:');
  console.log('  node generar_skill.js "SEO"');
  console.log('  node generar_skill.js "CREADOR DE CURSOS"\n');
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    mostrarLista();
    process.exit(0);
  }

  const tema = args.join(' ').toUpperCase();

  // Buscar el skill (exacto o parcial)
  let temaEncontrado = null;
  let descripcion = null;

  for (const [key, val] of Object.entries(SKILLS_DISPONIBLES)) {
    if (key === tema || key.includes(tema) || tema.includes(key)) {
      temaEncontrado = key;
      descripcion = val;
      break;
    }
  }

  // Si no está en la lista, generarlo igual con descripción genérica
  if (!temaEncontrado) {
    temaEncontrado = tema;
    descripcion = `Skill personalizado sobre ${tema} adaptado al perfil de consultor IA de Guido`;
    console.log(`\n⚠️  "${tema}" no está en la lista predefinida.`);
    console.log('   Generando skill personalizado de todas formas...\n');
  }

  // Nombre del archivo de salida
  const nombreArchivo = temaEncontrado.toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e')
    .replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o')
    .replace(/[úùü]/g, 'u').replace(/ñ/g, 'n')
    .replace(/[^a-z0-9_]/g, '')
    + '_skill_PROMPT.txt';

  const rutaCompleta = path.join(CARPETA_SALIDA, nombreArchivo);

  // Generar el prompt
  const prompt = generarPrompt(temaEncontrado, descripcion);

  // Verificar que existe la carpeta
  if (!fs.existsSync(CARPETA_SALIDA)) {
    fs.mkdirSync(CARPETA_SALIDA, { recursive: true });
    console.log(`📁 Carpeta creada: ${CARPETA_SALIDA}`);
  }

  // Guardar el archivo
  fs.writeFileSync(rutaCompleta, prompt, 'utf8');

  console.log('\n╔══════════════════════════════════════════════════════════╗');
  console.log('║        GENERADOR DE SKILLS - Guido Bruno Gaveglio       ║');
  console.log('╚══════════════════════════════════════════════════════════╝\n');
  console.log(`✅ Prompt generado para: ${temaEncontrado}`);
  console.log(`📄 Archivo guardado en:`);
  console.log(`   ${rutaCompleta}\n`);
  console.log('─────────────────────────────────────────────────────────');
  console.log('PROXIMOS PASOS:\n');
  console.log(`1. Abri el archivo: ${nombreArchivo}`);
  console.log('2. Selecciona TODO el contenido (Ctrl+A)');
  console.log('3. Copialo (Ctrl+C)');
  console.log('4. Ve a claude.ai y pégalo en el chat (Ctrl+V)');
  console.log('5. Claude genera el SKILL.md completo');
  console.log('6. Guarda la respuesta como:');
  console.log(`   ${temaEncontrado.toLowerCase().replace(/\s+/g,'_')}_skill.md`);
  console.log('─────────────────────────────────────────────────────────\n');
}

main();
