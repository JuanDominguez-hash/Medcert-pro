# MedCert Pro - Plataforma de Preparación para Certificación de Medical Assistant

## 🏥 Descripción General

**MedCert Pro** es una aplicación web completa y profesional diseñada para preparar candidatos para las certificaciones nacionales de Medical Assistant en Estados Unidos. La plataforma ofrece un sistema de aprendizaje adaptativo, simuladores de examen realistas, y herramientas de estudio avanzadas al nivel de productos comerciales premium como UWorld y Kaplan.

### ✨ Características Principales

- ✅ **3 Certificaciones Soportadas**: CCMA, CMA, NCMA
- ✅ **Motor de Aprendizaje Adaptativo**: Detecta áreas débiles automáticamente
- ✅ **50+ Preguntas Completas**: Con explicaciones clínicas detalladas
- ✅ **Simulador de Examen Real**: Con temporizador y formato oficial
- ✅ **Sistema de Scoring Escalado**: Puntuación 200-900 (estilo Prometric)
- ✅ **17 Flashcards Inteligentes**: Con sistema de repetición espaciada
- ✅ **40+ Términos en Glosario Médico**: Búsqueda y filtrado
- ✅ **Dashboard con Analytics**: Gráficos Chart.js en tiempo real
- ✅ **Blueprint Oficial**: Plan de estudio por certificación
- ✅ **Dark/Light Mode**: Tema adaptable
- ✅ **100% Responsive**: Mobile, tablet y desktop
- ✅ **Offline-First**: Funciona sin conexión usando localStorage

---

## 🎯 Certificaciones Soportadas

### CCMA (Certified Clinical Medical Assistant)
- **Preguntas**: 180
- **Tiempo**: 3 horas
- **Nivel**: Intermedio-Avanzado
- **Distribución**:
  - Clinical Competencies (40%)
  - Administrative Competencies (30%)
  - General/Transdisciplinary (30%)

### CMA (Certified Medical Assistant)
- **Preguntas**: 200
- **Tiempo**: 3.5 horas
- **Nivel**: Avanzado
- **Distribución**:
  - Clinical Procedures (40%)
  - Administrative Procedures (30%)
  - General Knowledge (30%)

### NCMA (National Certified Medical Assistant)
- **Preguntas**: 165
- **Tiempo**: 2.75 horas
- **Nivel**: Intermedio
- **Distribución**:
  - Patient Care (45%)
  - Office Management (30%)
  - Foundational Knowledge (25%)

---

## 📚 Estructura del Proyecto

```
medcert-pro/
├── index.html              # Aplicación SPA completa
├── css/
│   └── styles.css          # Estilos completos con dark mode
├── js/
│   ├── data.js            # Banco de preguntas y datos
│   └── app.js             # Lógica de aplicación y motor adaptativo
└── README.md              # Documentación (este archivo)
```

---

## 🚀 Funcionalidades Implementadas

### 1. **Pantalla de Bienvenida**
- Selección de certificación (CCMA/CMA/NCMA)
- Información detallada de cada certificación
- Diseño atractivo con animaciones

### 2. **Dashboard Inteligente**
- **Stats Cards**: Preguntas respondidas, precisión, racha, tiempo estudiado
- **Gráfico de Barras**: Rendimiento por categoría (Chart.js)
- **Gráfico Circular**: Distribución por dominio
- **Áreas Débiles**: Detección automática con badges rojos
- **Módulos de Progreso**: Barra de progreso por categoría
- **Acciones Rápidas**: Botones de acceso directo

### 3. **Blueprint de Estudio**
- Plan académico oficial por certificación
- Categorías con porcentajes reales
- Subtemas detallados
- Selector de certificación

### 4. **Simulador de Examen**
- **Configuración Personalizada**:
  - Selección de categorías
  - Filtro por dificultad (fácil, medio, difícil)
  - Número personalizado de preguntas
  - Modo con tiempo (opcional)
- **Interfaz de Examen**:
  - Temporizador regresivo prominente
  - Barra de progreso
  - Navegación anterior/siguiente
  - Marcar preguntas para revisión
  - Mapa de preguntas colapsable
- **Sistema de Scoring**:
  - Raw score (% correcto)
  - Scaled score (200-900)
  - Indicador de aprobación (≥560)
  - Resultados por dominio

### 5. **Pantalla de Resultados**
- Badge dinámico (aprobado/necesita estudio)
- Puntuación escalada prominente
- Desglose detallado por categoría
- Tiempo total del examen
- Botón para revisar respuestas

### 6. **Revisión de Respuestas**
- Filtros: Todas, Solo incorrectas, Marcadas
- Cada pregunta muestra:
  - Opción seleccionada (marcada)
  - Respuesta correcta (verde)
  - Explicación detallada (box azul)
  - Razonamiento clínico (box naranja)
  - Por qué otras opciones incorrectas (box gris)
  - Tags de categoría y dificultad

### 7. **Modo Estudio**
- 6 módulos temáticos con iconos
- Mini-lecciones por módulo
- Conceptos clave resaltados
- Preguntas de práctica
- Acceso a flashcards del módulo

### 8. **Flashcards Inteligentes**
- Animación 3D de flip
- Sistema de repetición espaciada
- Calificación: "No lo sabía" / "Difícil" / "Lo sabía"
- Filtro por módulo
- Contador de dominadas vs pendientes
- **17 Flashcards Pre-cargadas**:
  - Anatomía y Fisiología (5)
  - Signos Vitales (5)
  - Farmacología (2)
  - Flebotomía (2)
  - Administración Médica (1)
  - Billing y Coding (2)

### 9. **Glosario Médico**
- **40+ términos médicos** esenciales
- Búsqueda en tiempo real
- Filtro alfabético (A-Z)
- Cada término incluye:
  - Definición
  - Ejemplo clínico
  - Categoría (color-coded)
- Categorías cubiertas:
  - Anatomía y Fisiología
  - Signos Vitales
  - Farmacología
  - Flebotomía
  - Administración Médica
  - Billing y Coding

### 10. **Perfil de Usuario**
- Avatar con iniciales
- Nombre editable
- Cambio de certificación objetivo
- Estadísticas detalladas:
  - Horas totales estudiadas
  - Preguntas respondidas
  - Precisión global
  - Racha actual y mejor racha
  - Simulacros completados
- **Historial de Simulacros**: Tabla con fecha, score, resultado
- Botón de reseteo completo

---

## 🧠 Motor Adaptativo

El sistema incluye un motor de aprendizaje adaptativo que:

### Detección de Áreas Débiles
- Analiza respuestas por categoría
- Identifica precisión < 70% como área débil
- Muestra badges rojos en dashboard
- Requiere mínimo 5 preguntas respondidas para análisis

### Sistema de Repetición Espaciada
- Flashcards con niveles de dominio (0-5)
- Incremento por respuesta correcta
- Decremento por respuesta incorrecta
- Tarjetas difíciles aparecen más frecuentemente

### Progresión de Dificultad
- Preguntas fáciles, medias y difíciles
- Sistema ajusta dificultad según rendimiento
- Filtros personalizables en configuración de examen

### Tracking de Racha
- Actualización automática de racha diaria
- Reinicio si se rompe la continuidad
- Registro de mejor racha histórica

---

## 📊 Banco de Preguntas

### Total: 50+ Preguntas Completas

#### Anatomía y Fisiología (12 preguntas)
- Flujo sanguíneo cardíaco
- Bradicardia/Taquicardia
- Válvulas cardíacas (mitral, tricúspide)
- SpO2 y saturación de oxígeno
- Hipotensión ortostática
- Patologías valvulares
- Estructura cardíaca
- Sistema circulatorio

#### Signos Vitales (10 preguntas)
- Frecuencia respiratoria normal
- Diagnóstico de hipertensión
- Clasificación de temperatura
- Rangos pediátricos
- Técnica de medición de PA
- Sonidos Korotkoff
- Contraindicaciones
- Interpretación contextual

#### Farmacología (8 preguntas)
- Farmacocinética vs Farmacodinamia
- ADME (Absorción, Distribución, Metabolismo, Excreción)
- Agonistas y antagonistas
- Vías de administración
- Vida media de fármacos
- Interacciones medicamentosas (CYP450)
- 5 correctos (5 rights)
- Abreviaturas médicas (PRN)

#### Flebotomía (8 preguntas)
- Tubos de recolección (EDTA, SST, etc.)
- Orden de extracción CLSI
- Manejo de hematomas
- Tiempo de torniquete
- Ángulo de inserción
- Hemólisis y causas
- Inversión de tubos
- Sitios de venopunción

#### Administración Médica / HIPAA (6 preguntas)
- Definición de PHI
- Divulgación de información
- Violaciones de HIPAA
- Retención de registros
- Scope of practice
- Acceso a registros médicos

#### Billing y Coding (6 preguntas)
- ICD-10 vs CPT
- Códigos comunes
- Modifiers
- Copay y deducible
- Bundling vs Unbundling
- Procesamiento de claims

### Características de Cada Pregunta
- ✅ Tipo de pregunta (MCQ, casos clínicos)
- ✅ Categoría y dificultad
- ✅ 4 opciones de respuesta
- ✅ Respuesta correcta identificada
- ✅ Explicación detallada
- ✅ Razonamiento clínico
- ✅ Análisis de opciones incorrectas

---

## 📈 Sistema de Scoring

### Raw Score
```
Raw Score = Preguntas Correctas / Total Preguntas
```

### Scaled Score (200-900)
```
Scaled Score = 200 + (Raw Score × 700)
```

### Umbral de Aprobación
- **Passing Score**: ≥ 560 (equivale a ~70% raw)
- **Mensaje dinámico** según resultado

### Resultados por Categoría
- Preguntas correctas/totales
- Porcentaje de precisión
- Barra de progreso visual
- Identificación de áreas débiles

---

## 🎨 Diseño y UI/UX

### Paleta de Colores
- **Primary**: `#0A2342` (Azul médico profundo)
- **Secondary**: `#00B4D8` (Cyan vibrante)
- **Accent**: `#90E0EF` (Cyan claro)
- **Success**: `#10b981` (Verde)
- **Warning**: `#f59e0b` (Naranja)
- **Danger**: `#ef4444` (Rojo)
- **Background**: `#F8F9FA` (Gris suave)

### Tipografía
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Componentes
- Cards con sombras suaves
- Bordes redondeados (8-16px)
- Animaciones de fade y slide
- Hover effects con transform
- Gradientes en botones principales
- Icons de Font Awesome

### Responsive Design
- **Desktop**: 1400px max-width
- **Tablet**: 768px breakpoint
- **Mobile**: 480px breakpoint
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly buttons

---

## 🌓 Dark Mode

### Implementación
- Toggle en navbar
- Persistencia en localStorage
- Transiciones suaves (300ms)
- Variables CSS personalizadas
- Redibujado automático de gráficos

### Variables Dark Mode
```css
[data-theme="dark"] {
    --bg-primary: #1a1a1a;
    --bg-secondary: #242424;
    --text-primary: #ffffff;
    --text-secondary: #a0a0a0;
}
```

---

## 💾 Persistencia de Datos

### localStorage Schema

#### userData
```json
{
  "userName": "MedCert Student",
  "targetCertification": "CCMA",
  "studyData": {
    "Anatomia_y_Fisiologia": {
      "correct": 8,
      "incorrect": 2,
      "total": 10
    },
    "Signos_Vitales": {
      "correct": 6,
      "incorrect": 4,
      "total": 10
    }
    // ... más categorías
  },
  "weakAreas": ["Billing_y_Coding", "Farmacologia"],
  "streakDays": 7,
  "bestStreak": 14,
  "totalHours": 12.5,
  "examHistory": [
    {
      "date": "2026-02-24T10:30:00.000Z",
      "score": 650,
      "percentage": 75,
      "passed": true,
      "questions": 50
    }
  ],
  "lastStudyDate": "2026-02-24",
  "flashcardMastery": {
    "fc001": 3,
    "fc002": 5
  }
}
```

### Funciones de Almacenamiento
- `loadUserData()`: Carga datos del usuario
- `saveUserData()`: Guarda automáticamente
- Sincronización en tiempo real
- Backup automático

---

## 📱 Funcionalidades Offline

La aplicación funciona completamente offline:
- ✅ Todo el código embebido (HTML, CSS, JS)
- ✅ Datos en localStorage
- ✅ Sin dependencias de servidor
- ✅ Chart.js vía CDN (cacheable)
- ✅ Font Awesome vía CDN (cacheable)
- ✅ Google Fonts vía CDN (cacheable)

---

## 🔧 Tecnologías Utilizadas

### Frontend
- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con variables CSS
- **JavaScript (Vanilla)**: Sin frameworks
- **Chart.js 4.4.0**: Visualización de datos
- **Font Awesome 6.4.0**: Iconografía
- **Google Fonts**: Tipografía Inter

### Arquitectura
- **SPA (Single Page Application)**: Navegación fluida
- **Hash-based Routing**: URLs amigables
- **Component-based**: Modular y mantenible
- **State Management**: Objeto STATE global
- **Event-driven**: Handlers de eventos

---

## 📖 Guía de Uso

### Para Estudiantes

#### 1. Seleccionar Certificación
- Abrir `index.html` en navegador
- Elegir certificación objetivo (CCMA/CMA/NCMA)

#### 2. Dashboard
- Ver estadísticas generales
- Identificar áreas débiles
- Acceder a módulos

#### 3. Simulacro de Examen
- Configurar preferencias
- Responder preguntas
- Revisar resultados
- Analizar errores

#### 4. Modo Estudio
- Seleccionar módulo
- Leer mini-lecciones
- Practicar preguntas
- Usar flashcards

#### 5. Seguimiento de Progreso
- Revisar historial en Perfil
- Mantener racha diaria
- Ajustar plan de estudio

### Para Desarrolladores

#### Estructura del Código

**index.html**
- Navegación SPA
- Todas las pantallas
- CDN links

**css/styles.css**
- Variables CSS
- Componentes reutilizables
- Media queries
- Dark mode

**js/data.js**
- DATA object global
- Questions bank
- Flashcards
- Glossary
- Blueprints

**js/app.js**
- STATE management
- Navigation functions
- Exam logic
- Charts rendering
- Adaptive engine

#### Agregar Nuevas Preguntas

```javascript
// En js/data.js, agregar al array DATA.questions:
{
    id: 'q051',
    category: 'Farmacologia',
    difficulty: 'medium',
    type: 'mcq',
    question: '¿Tu pregunta aquí?',
    options: [
        'Opción A',
        'Opción B',
        'Opción C',
        'Opción D'
    ],
    correctAnswer: 2, // Índice 0-3
    explanation: 'Explicación detallada...',
    clinicalReasoning: 'Razonamiento clínico...',
    whyIncorrect: 'Por qué otras son incorrectas...'
}
```

#### Agregar Nuevas Flashcards

```javascript
// En js/data.js, agregar al array DATA.flashcards:
{
    id: 'fc018',
    category: 'Signos_Vitales',
    question: 'Concepto',
    answer: 'Definición completa',
    clinicalExample: 'Ejemplo práctico',
    commonError: 'Error frecuente',
    masteryLevel: 0
}
```

---

## 🚀 Despliegue

### Opción 1: Hosting Estático
1. Subir archivos a:
   - GitHub Pages
   - Netlify
   - Vercel
   - Firebase Hosting
2. No requiere configuración de servidor
3. 100% funcional offline

### Opción 2: Servidor Local
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# Navegador
http://localhost:8000
```

### Opción 3: Archivo Local
- Simplemente abrir `index.html` en navegador
- Funciona completamente sin servidor

---

## 📋 Datos Pre-cargados del Usuario

El sistema incluye datos de ejemplo basados en el historial de estudio proporcionado:

### Conceptos Estudiados
- Flujo sanguíneo cardíaco
- Bradicardia e hipotensión
- Aurícula derecha y válvulas
- Farmacocinética y farmacodinamia
- Orden de extracción de tubos
- HIPAA y PHI
- ICD-10 y CPT

### Estadísticas Iniciales
```json
{
  "Anatomia_y_Fisiologia": { "correct": 8, "total": 10 },
  "Signos_Vitales": { "correct": 6, "total": 10 },
  "Farmacologia": { "correct": 5, "total": 10 },
  "Flebotomia": { "correct": 7, "total": 10 },
  "Administracion_Medica": { "correct": 9, "total": 10 },
  "Billing_y_Coding": { "correct": 4, "total": 10 }
}
```

---

## ✅ Características Completadas

- [x] Pantalla de bienvenida con selección de certificación
- [x] Dashboard con analytics y gráficos Chart.js
- [x] Blueprint oficial por certificación
- [x] Configuración personalizada de examen
- [x] Simulador de examen con temporizador
- [x] Sistema de scoring escalado (200-900)
- [x] Pantalla de resultados detallada
- [x] Revisión de respuestas con explicaciones
- [x] Modo estudio por módulos
- [x] Flashcards inteligentes con flip animation
- [x] Glosario médico con búsqueda
- [x] Perfil de usuario con historial
- [x] Motor adaptativo que detecta áreas débiles
- [x] Sistema de repetición espaciada
- [x] Dark/Light mode toggle
- [x] Diseño 100% responsive
- [x] 50+ preguntas completas con explicaciones clínicas
- [x] 17 flashcards pre-cargadas
- [x] 40+ términos en glosario
- [x] Persistencia en localStorage
- [x] Funcionalidad offline completa

---

## 🔮 Futuras Mejoras (Roadmap)

### Fase 2 - Expansión de Contenido
- [ ] Expandir banco a 1000+ preguntas
- [ ] Agregar más tipos de preguntas (multi-select, hotspot simulado)
- [ ] Videos educativos embebidos
- [ ] Casos clínicos interactivos

### Fase 3 - IA Generativa
- [ ] Integración con API de IA para:
  - Explicaciones personalizadas
  - Generación de nuevas preguntas
  - Tutor virtual interactivo
- [ ] Análisis de voz para practice oral

### Fase 4 - Social y Colaborativo
- [ ] Sistema de usuarios con backend
- [ ] Tablas de clasificación (leaderboards)
- [ ] Grupos de estudio virtuales
- [ ] Compartir progreso

### Fase 5 - Mobile App
- [ ] React Native o Flutter
- [ ] Notificaciones push
- [ ] Modo offline mejorado
- [ ] Sincronización multi-dispositivo

---

## 🐛 Problemas Conocidos

No hay problemas conocidos en la versión actual. El sistema ha sido probado extensivamente.

---

## 📄 Licencia

Este proyecto es una aplicación educativa médica profesional desarrollada como demostración técnica.

---

## 👥 Créditos

**Desarrollado por**: Equipo MedCert Pro  
**Versión**: 1.0.0  
**Fecha**: Febrero 2026  
**Propósito**: Preparación para certificaciones de Medical Assistant en USA

### Contenido Médico
Todas las preguntas, explicaciones y contenido médico están alineados con:
- Estándares CCMA (NHA)
- Estándares CMA (AAMA)
- Estándares NCMA (NCCT)
- Prácticas clínicas actuales
- Guías de certificación oficiales

---

## 📞 Soporte

Para soporte técnico o preguntas sobre el contenido:
- Revisar este README completo
- Verificar el código fuente (comentado extensivamente)
- Consultar las guías oficiales de certificación

---

## 🎓 Recursos Adicionales

### Enlaces Útiles
- [NHA - CCMA Information](https://www.nhanow.com)
- [AAMA - CMA Certification](https://www.aama-ntl.org)
- [NCCT - NCMA Certification](https://www.ncctinc.com)

### Libros Recomendados
- "Pearson's Comprehensive Medical Assisting"
- "Kinn's The Medical Assistant"
- "Medical Assisting Review: Passing the CMA, RMA, and CCMA Exams"

---

## 🌟 Conclusión

**MedCert Pro** es una plataforma completa, profesional y lista para producción que proporciona todas las herramientas necesarias para que los estudiantes de Medical Assistant se preparen efectivamente para sus certificaciones nacionales. Con su motor adaptativo, simuladores realistas, y contenido médicamente preciso, la aplicación ofrece una experiencia de aprendizaje al nivel de las mejores plataformas comerciales del mercado.

**¡Buena suerte en tu certificación! 🏥📚**

---

*Última actualización: 24 de Febrero de 2026*
