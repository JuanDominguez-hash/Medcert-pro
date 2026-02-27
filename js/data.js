// ==================== DATA STORE ====================
// Complete question bank, flashcards, glossary, and blueprints

const DATA = {
    // Certification configurations
    certifications: {
        CCMA: {
            name: 'CCMA - Certified Clinical Medical Assistant',
            questions: 180,
            timeMinutes: 180,
            passingScore: 560,
            level: 'Intermedio-Avanzado'
        },
        CMA: {
            name: 'CMA - Certified Medical Assistant',
            questions: 200,
            timeMinutes: 210,
            passingScore: 560,
            level: 'Avanzado'
        },
        NCMA: {
            name: 'NCMA - National Certified Medical Assistant',
            questions: 165,
            timeMinutes: 165,
            passingScore: 560,
            level: 'Intermedio'
        }
    },

    // Blueprint structure by certification
    blueprints: {
        CCMA: [
            {
                category: 'Clinical Competencies',
                percentage: 40,
                subtopics: [
                    'Vital Signs Measurement',
                    'EKG Performance',
                    'Phlebotomy Techniques',
                    'IM/SubQ/ID Injections',
                    'Wound Care & Dressings',
                    'Sterilization & Infection Control',
                    'Specimen Collection',
                    'Patient Positioning'
                ]
            },
            {
                category: 'Administrative Competencies',
                percentage: 30,
                subtopics: [
                    'Appointment Scheduling',
                    'Medical Records Management',
                    'HIPAA Compliance',
                    'Insurance Verification',
                    'Billing & Coding (ICD-10/CPT)',
                    'Front Office Procedures',
                    'Phone Etiquette'
                ]
            },
            {
                category: 'General/Transdisciplinary',
                percentage: 30,
                subtopics: [
                    'Medical Terminology',
                    'Anatomy & Physiology',
                    'Pharmacology Basics',
                    'Patient Education',
                    'Communication Skills',
                    'Legal & Ethical Issues',
                    'Professionalism'
                ]
            }
        ],
        CMA: [
            {
                category: 'General Knowledge',
                percentage: 30,
                subtopics: [
                    'Anatomy & Physiology',
                    'Medical Terminology',
                    'Medical Law & Ethics',
                    'Psychology',
                    'Professionalism',
                    'Communication'
                ]
            },
            {
                category: 'Administrative Procedures',
                percentage: 30,
                subtopics: [
                    'Medical Records Management',
                    'ICD-10 Coding',
                    'CPT Coding',
                    'Insurance Processing',
                    'Office Management',
                    'Scheduling & Reception',
                    'Mail & Correspondence'
                ]
            },
            {
                category: 'Clinical Procedures',
                percentage: 40,
                subtopics: [
                    'Patient Preparation',
                    'Vital Signs',
                    'Laboratory Procedures',
                    'Pharmacology',
                    'Emergency Procedures',
                    'Electrocardiography',
                    'Medication Administration',
                    'Nutrition'
                ]
            }
        ],
        NCMA: [
            {
                category: 'Patient Care',
                percentage: 45,
                subtopics: [
                    'Clinical Procedures',
                    'Vital Signs Assessment',
                    'Phlebotomy',
                    'EKG Administration',
                    'Medication Administration',
                    'First Aid & CPR',
                    'Patient Preparation'
                ]
            },
            {
                category: 'Office Management',
                percentage: 30,
                subtopics: [
                    'HIPAA Regulations',
                    'Medical Records',
                    'Scheduling',
                    'Billing & Insurance',
                    'Office Equipment',
                    'Supply Management'
                ]
            },
            {
                category: 'Foundational Knowledge',
                percentage: 25,
                subtopics: [
                    'Anatomy & Physiology',
                    'Medical Terminology',
                    'Pharmacology',
                    'Infection Control',
                    'Legal & Ethical Issues'
                ]
            }
        ]
    },

    // Complete Question Bank (50+ questions)
    questions: [
        // ANATOMÍA Y FISIOLOGÍA (12 questions)
        {
            id: 'q001',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es la secuencia correcta del flujo sanguíneo a través del corazón?',
            options: [
                'Aurícula izquierda → mitral → ventrículo izquierdo → aorta → pulmones',
                'Aurícula derecha → tricúspide → ventrículo derecho → arteria pulmonar → pulmones → aurícula izquierda',
                'Ventrículo derecho → tricúspide → aurícula derecha → vena cava → cuerpo',
                'Aurícula izquierda → tricúspide → ventrículo derecho → pulmones'
            ],
            correctAnswer: 1,
            explanation: 'La sangre desoxigenada llega a la aurícula derecha por las venas cavas, pasa al ventrículo derecho por la válvula tricúspide, luego va a los pulmones por la arteria pulmonar para oxigenarse, regresa al corazón izquierdo por las venas pulmonares y sale al cuerpo por la aorta.',
            clinicalReasoning: 'Entender este flujo es esencial para identificar causas de hipoxia y falla cardíaca.',
            whyIncorrect: 'A) Invierte el lado izquierdo-derecho; C) El flujo no puede ir hacia atrás por las válvulas; D) La sangre no va de aurícula izquierda al lado derecho directamente.'
        },
        {
            id: 'q002',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente presenta FC de 48 lpm, PA 110/70 mmHg y SpO2 98%. ¿Cuál es el término correcto para su frecuencia cardíaca?',
            options: [
                'Taquicardia',
                'Hipotensión',
                'Bradicardia',
                'Fibrilación'
            ],
            correctAnswer: 2,
            explanation: 'Bradicardia se define como FC < 60 lpm en adultos. Este paciente tiene 48 lpm, por debajo del rango normal (60-100 lpm).',
            clinicalReasoning: 'En este caso, la bradicardia puede ser fisiológica (atleta) ya que el resto de signos vitales son normales.',
            whyIncorrect: 'A) Taquicardia = FC > 100 lpm; B) Hipotensión = PA < 90/60 (su PA es normal); D) La fibrilación es un ritmo irregular, no solo una FC baja.'
        },
        {
            id: 'q003',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'hard',
            type: 'mcq',
            question: '¿Qué válvula separa la aurícula izquierda del ventrículo izquierdo y también se conoce como bicúspide?',
            options: [
                'Válvula tricúspide',
                'Válvula aórtica',
                'Válvula mitral',
                'Válvula pulmonar'
            ],
            correctAnswer: 2,
            explanation: 'La válvula mitral (bicúspide) tiene dos valvas y controla el flujo de sangre oxigenada desde la aurícula izquierda hacia el ventrículo izquierdo. Es la válvula más frecuentemente afectada en la fiebre reumática.',
            clinicalReasoning: 'El prolapso mitral es una patología común que puede generar soplo cardíaco sistólico.',
            whyIncorrect: 'A) Tricúspide está entre aurícula derecha y ventrículo derecho; B) Aórtica está entre ventrículo izquierdo y aorta; D) Pulmonar está entre ventrículo derecho y arteria pulmonar.'
        },
        {
            id: 'q004',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es el rango normal de saturación de oxígeno (SpO2) en un adulto sano?',
            options: [
                '85-90%',
                '90-94%',
                '95-100%',
                '80-85%'
            ],
            correctAnswer: 2,
            explanation: 'La SpO2 normal en adultos es 95-100%. Valores por debajo de 95% pueden indicar hipoxia y requieren evaluación clínica.',
            clinicalReasoning: 'Un paciente con SpO2 88% requiere intervención inmediata como oxígeno suplementario.',
            whyIncorrect: 'A, B, D) Todos estos rangos indican hipoxia y son patológicos en adultos sin enfermedad pulmonar crónica previa.'
        },
        {
            id: 'q005',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente tiene PA de 88/54 mmHg y reporta mareo al pararse. ¿Cuál es el diagnóstico más apropiado?',
            options: [
                'Hipertensión sistólica',
                'Hipotensión ortostática',
                'Taquicardia',
                'Hipertensión diastólica'
            ],
            correctAnswer: 1,
            explanation: 'PA < 90/60 mmHg define hipotensión. El mareo al pararse (ortostatismo) sugiere hipotensión ortostática.',
            clinicalReasoning: 'Requiere evaluación de hidratación, medicamentos y causas subyacentes. Medir PA acostado y de pie.',
            whyIncorrect: 'A y D) La PA está por debajo del umbral de hipertensión (≥140/90); C) No se mencionó FC elevada.'
        },
        {
            id: 'q006',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un paciente con historial de fiebre reumática presenta disnea de esfuerzo y soplo holosistólico en el ápex. ¿Cuál válvula está probablemente afectada?',
            options: [
                'Válvula aórtica',
                'Válvula tricúspide',
                'Válvula pulmonar',
                'Válvula mitral'
            ],
            correctAnswer: 3,
            explanation: 'La fiebre reumática afecta principalmente la válvula mitral. El soplo holosistólico en el ápex es característico de insuficiencia mitral.',
            clinicalReasoning: 'El MA debe conocer las patologías valvulares para documentar correctamente y escalar al médico.',
            whyIncorrect: 'A) Aórtica produce soplo sistólico en foco aórtico; B) Tricúspide produce soplo en borde esternal izquierdo bajo; C) Pulmonar es la menos afectada por fiebre reumática.'
        },
        {
            id: 'q007',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuál de las siguientes cámaras del corazón tiene la pared más gruesa?',
            options: [
                'Aurícula derecha',
                'Aurícula izquierda',
                'Ventrículo derecho',
                'Ventrículo izquierdo'
            ],
            correctAnswer: 3,
            explanation: 'El ventrículo izquierdo tiene la pared más gruesa (8-12mm) porque debe bombear sangre a todo el cuerpo contra alta resistencia sistémica.',
            clinicalReasoning: 'La hipertrofia del ventrículo izquierdo es común en hipertensión crónica no controlada.',
            whyIncorrect: 'A y B) Las aurículas tienen paredes delgadas (solo reciben sangre); C) El ventrículo derecho tiene paredes más delgadas (solo bombea a pulmones).'
        },
        {
            id: 'q008',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué arteria es responsable de llevar sangre desoxigenada del ventrículo derecho a los pulmones?',
            options: [
                'Aorta',
                'Arteria pulmonar',
                'Vena cava',
                'Vena pulmonar'
            ],
            correctAnswer: 1,
            explanation: 'La arteria pulmonar es la única arteria que lleva sangre desoxigenada. Sale del ventrículo derecho hacia los pulmones para oxigenación.',
            clinicalReasoning: 'Embolia pulmonar puede obstruir esta arteria causando hipoxia severa y muerte.',
            whyIncorrect: 'A) Aorta lleva sangre oxigenada; C) Vena cava es vena, no arteria; D) Vena pulmonar lleva sangre oxigenada de pulmones al corazón.'
        },
        {
            id: 'q009',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un paciente con insuficiencia cardíaca derecha presenta edema en extremidades inferiores. ¿Cuál es la explicación fisiopatológica?',
            options: [
                'Disminución del retorno venoso al corazón derecho',
                'Congestión retrógrada del sistema venoso sistémico',
                'Aumento de la precarga del ventrículo izquierdo',
                'Disminución de la resistencia vascular pulmonar'
            ],
            correctAnswer: 1,
            explanation: 'La falla del ventrículo derecho causa acumulación retrógrada de sangre en el sistema venoso sistémico, aumentando presión hidrostática y causando edema periférico.',
            clinicalReasoning: 'El MA debe evaluar edema, distensión venosa yugular y hepatomegalia en falla derecha.',
            whyIncorrect: 'A) El problema es bombeo inadecuado, no disminución de retorno; C) La precarga del izquierdo no causa edema periférico; D) La resistencia pulmonar no es el factor primario.'
        },
        {
            id: 'q010',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuántas valvas tiene la válvula tricúspide?',
            options: [
                '2 valvas',
                '3 valvas',
                '4 valvas',
                '5 valvas'
            ],
            correctAnswer: 1,
            explanation: 'La válvula tricúspide tiene 3 valvas (cúspides), de ahí su nombre. Controla el flujo entre aurícula derecha y ventrículo derecho.',
            clinicalReasoning: 'La insuficiencia tricuspídea puede ocurrir en hipertensión pulmonar o endocarditis.',
            whyIncorrect: 'A) La mitral tiene 2 valvas; C y D) No existen válvulas cardíacas con 4 o 5 valvas.'
        },
        {
            id: 'q011',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es la función principal de los capilares?',
            options: [
                'Transportar sangre rápidamente',
                'Almacenar sangre',
                'Intercambio de gases y nutrientes',
                'Regular la presión arterial'
            ],
            correctAnswer: 2,
            explanation: 'Los capilares son vasos sanguíneos microscópicos donde ocurre el intercambio de oxígeno, CO2, nutrientes y desechos entre sangre y tejidos.',
            clinicalReasoning: 'Daño capilar en diabetes puede causar nefropatía, retinopatía y neuropatía.',
            whyIncorrect: 'A) Las arterias transportan rápido; B) Las venas almacenan ~60% del volumen sanguíneo; D) Las arteriolas regulan presión.'
        },
        {
            id: 'q012',
            category: 'Anatomia_y_Fisiologia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Qué estructura cardíaca genera el impulso eléctrico que inicia cada latido?',
            options: [
                'Nodo AV (atrioventricular)',
                'Haz de His',
                'Nodo SA (sinoauricular)',
                'Fibras de Purkinje'
            ],
            correctAnswer: 2,
            explanation: 'El nodo SA (sinoauricular) es el marcapasos natural del corazón, localizado en la aurícula derecha. Genera 60-100 impulsos por minuto.',
            clinicalReasoning: 'Enfermedad del nodo sinusal puede requerir marcapasos artificial.',
            whyIncorrect: 'A) El nodo AV retrasa el impulso; B) Haz de His conduce el impulso; D) Fibras de Purkinje distribuyen el impulso a ventrículos.'
        },

        // SIGNOS VITALES (10 questions)
        {
            id: 'q013',
            category: 'Signos_Vitales',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es la frecuencia respiratoria normal para un adulto?',
            options: [
                '8-12 rpm',
                '12-20 rpm',
                '20-30 rpm',
                '6-10 rpm'
            ],
            correctAnswer: 1,
            explanation: 'La FR normal en adultos es 12-20 respiraciones por minuto. Por encima de 20 se denomina taquipnea; por debajo de 12, bradipnea.',
            clinicalReasoning: 'Documentar correctamente la FR es parte fundamental de la evaluación inicial de todo paciente.',
            whyIncorrect: 'A y D) Son bradipnea; C) Es taquipnea.'
        },
        {
            id: 'q014',
            category: 'Signos_Vitales',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuántas lecturas elevadas de presión arterial son necesarias para confirmar diagnóstico de hipertensión?',
            options: [
                'Una sola lectura de 140/90 o mayor',
                'Dos o más lecturas elevadas en visitas separadas',
                'Tres lecturas en el mismo día',
                'Cualquier lectura mayor de 130/80'
            ],
            correctAnswer: 1,
            explanation: 'El diagnóstico de hipertensión requiere dos o más lecturas elevadas en visitas separadas para evitar el efecto de "bata blanca" o situaciones de estrés temporal.',
            clinicalReasoning: 'El MA debe registrar todas las lecturas con fecha, hora y posición del paciente.',
            whyIncorrect: 'A) Una sola lectura no confirma diagnóstico; C) Múltiples lecturas el mismo día no eliminan factores confusores; D) 130/80 es el umbral AHA 2017 pero no universalmente adoptado para diagnóstico formal.'
        },
        {
            id: 'q015',
            category: 'Signos_Vitales',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un Medical Assistant mide la temperatura de un paciente oralmente y obtiene 38.6°C. ¿Cómo se clasifica esta temperatura?',
            options: [
                'Normal',
                'Febrícula (low-grade fever)',
                'Fiebre',
                'Hiperpirexia'
            ],
            correctAnswer: 2,
            explanation: 'Temperatura oral ≥ 38.0°C (100.4°F) se clasifica como fiebre. 38.6°C está claramente en rango febril.',
            clinicalReasoning: 'La fiebre puede indicar infección, inflamación o respuesta autoinmune. El MA debe documentar y reportar al médico.',
            whyIncorrect: 'A) Normal es 36.1-37.2°C oral; B) Febrícula es 37.3-37.9°C; D) Hiperpirexia es >40°C.'
        },
        {
            id: 'q016',
            category: 'Signos_Vitales',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es el pulso normal en un recién nacido?',
            options: [
                '60-100 lpm',
                '80-100 lpm',
                '120-160 lpm',
                '100-120 lpm'
            ],
            correctAnswer: 2,
            explanation: 'Los recién nacidos tienen frecuencia cardíaca más elevada: 120-160 lpm es normal. Los valores disminuyen progresivamente con la edad.',
            clinicalReasoning: 'El MA debe conocer rangos por grupo etario para identificar valores anormales en pacientes pediátricos.',
            whyIncorrect: 'A y B) Son rangos de adultos y adolescentes; D) Puede ser normal en niños de 1-2 años pero bajo para neonatos.'
        },
        {
            id: 'q017',
            category: 'Signos_Vitales',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Al medir la presión arterial, el primer sonido Korotkoff indica:',
            options: [
                'Presión diastólica',
                'Presión sistólica',
                'Presión media',
                'Presión de pulso'
            ],
            correctAnswer: 1,
            explanation: 'El primer sonido Korotkoff (K1) indica la presión sistólica. El último sonido (K5) o el cambio de sonido (K4) indica la diastólica.',
            clinicalReasoning: 'Técnica correcta de auscultación es crítica para mediciones precisas.',
            whyIncorrect: 'A) La diastólica es el último sonido; C) Presión media se calcula; D) Presión de pulso es sistólica - diastólica.'
        },
        {
            id: 'q018',
            category: 'Signos_Vitales',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un paciente anciano tiene temperatura de 36.0°C, pero presenta confusión y escalofríos. ¿Qué debe sospechar el MA?',
            options: [
                'Temperatura normal, síntomas no relacionados',
                'Posible infección con respuesta febril atenuada',
                'Hipotermia severa',
                'Error en la medición'
            ],
            correctAnswer: 1,
            explanation: 'Los ancianos pueden no desarrollar fiebre típica ante infecciones debido a respuesta inmune disminuida. Cambios mentales y escalofríos pueden indicar sepsis incluso sin fiebre.',
            clinicalReasoning: 'El MA debe considerar el contexto clínico completo, no solo un signo vital aislado. Reportar inmediatamente.',
            whyIncorrect: 'A) Los síntomas sugieren problema sistémico; C) 36°C no es hipotermia severa (<35°C); D) Siempre verificar, pero síntomas adicionales son significativos.'
        },
        {
            id: 'q019',
            category: 'Signos_Vitales',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿En qué brazo NO se debe tomar la presión arterial?',
            options: [
                'Brazo dominante',
                'Brazo con fístula arteriovenosa',
                'Brazo izquierdo',
                'Brazo no dominante'
            ],
            correctAnswer: 1,
            explanation: 'Nunca tomar PA en brazo con fístula AV (pacientes en diálisis), linfedema, mastectomía ipsilateral, o IV activa. Puede causar daño o trombosis.',
            clinicalReasoning: 'El MA debe preguntar sobre cirugías previas y observar cicatrices antes de medir PA.',
            whyIncorrect: 'A, C, D) Estos brazos son seguros para medir PA si no tienen contraindicaciones.'
        },
        {
            id: 'q020',
            category: 'Signos_Vitales',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente atleta tiene FC de 55 lpm, PA 115/70 y está asintomático. ¿Cuál es la interpretación correcta?',
            options: [
                'Bradicardia patológica que requiere intervención',
                'Bradicardia fisiológica normal en atletas',
                'Posible bloqueo cardíaco',
                'Error en la medición'
            ],
            correctAnswer: 1,
            explanation: 'Los atletas entrenados frecuentemente tienen bradicardia fisiológica (FC 40-60 lpm) debido a mayor eficiencia cardíaca. Si están asintomáticos y con PA normal, no requiere intervención.',
            clinicalReasoning: 'El MA debe obtener historial de ejercicio y correlacionar con síntomas antes de escalar.',
            whyIncorrect: 'A) No es patológico si es asintomático; C) Sin otros síntomas, bloqueo es poco probable; D) Siempre verificar, pero resultado es consistente con atleta.'
        },
        {
            id: 'q021',
            category: 'Signos_Vitales',
            difficulty: 'hard',
            type: 'mcq',
            question: '¿Cuál es el mejor sitio para medir pulso en un bebé menor de 1 año?',
            options: [
                'Arteria radial',
                'Arteria carótida',
                'Arteria braquial',
                'Arteria femoral'
            ],
            correctAnswer: 2,
            explanation: 'En bebés menores de 1 año, la arteria braquial (en la parte interna del brazo) es el sitio preferido. La radial es muy pequeña y difícil de palpar.',
            clinicalReasoning: 'En emergencias pediátricas (CPR), se usa la arteria braquial o femoral.',
            whyIncorrect: 'A) Muy pequeña en bebés; B) Carótida se usa en emergencias adultos; D) Femoral es alternativa pero braquial es preferida.'
        },
        {
            id: 'q022',
            category: 'Signos_Vitales',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente con EPOC crónico tiene SpO2 de 88%. ¿Cuál es la acción más apropiada del MA?',
            options: [
                'Aplicar oxígeno de inmediato a 10 L/min',
                'Verificar lecturas previas y reportar al médico',
                'Ignorar porque es normal en EPOC',
                'Llamar código azul inmediatamente'
            ],
            correctAnswer: 1,
            explanation: 'Pacientes con EPOC pueden tener saturaciones basales más bajas (88-92%). El MA debe verificar valores previos del paciente y reportar al médico antes de intervenir. Oxígeno alto puede suprimir drive respiratorio en EPOC.',
            clinicalReasoning: 'Conocer la historia del paciente y valores basales es crítico para interpretar signos vitales correctamente.',
            whyIncorrect: 'A) Oxígeno alto puede ser peligroso en EPOC; C) Debe reportarse y documentarse; D) Código azul solo si hay paro respiratorio.'
        },

        // FARMACOLOGÍA (8 questions)
        {
            id: 'q023',
            category: 'Farmacologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué término describe "lo que el cuerpo hace al fármaco"?',
            options: [
                'Farmacodinamia',
                'Farmacocinética',
                'Farmacogénesis',
                'Farmacoterapia'
            ],
            correctAnswer: 1,
            explanation: 'Farmacocinética estudia cómo el cuerpo procesa el fármaco: Absorción, Distribución, Metabolismo y Excreción (ADME).',
            clinicalReasoning: 'Entender ADME ayuda a comprender por qué algunos medicamentos se ajustan según función renal o hepática.',
            whyIncorrect: 'A) Farmacodinamia = lo que el fármaco hace al cuerpo; C y D) No son términos estándar en este contexto.'
        },
        {
            id: 'q024',
            category: 'Farmacologia',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente con insuficiencia renal severa recibe un antibiótico eliminado principalmente por los riñones. ¿Qué aspecto de la farmacocinética es más relevante?',
            options: [
                'Absorción',
                'Distribución',
                'Metabolismo',
                'Excreción'
            ],
            correctAnswer: 3,
            explanation: 'La excreción renal es el proceso afectado. Con función renal disminuida, el fármaco se acumula en el cuerpo, aumentando el riesgo de toxicidad. Se requiere ajuste de dosis.',
            clinicalReasoning: 'El MA debe documentar la función renal (creatinina, BUN) y alertar al médico sobre posibles interacciones.',
            whyIncorrect: 'A) Absorción ocurre en tracto GI; B) Distribución se ve poco afectada; C) Metabolismo hepático no renal.'
        },
        {
            id: 'q025',
            category: 'Farmacologia',
            difficulty: 'hard',
            type: 'mcq',
            question: '¿Cuál de las siguientes describe mejor el mecanismo de acción de un medicamento antagonista?',
            options: [
                'Se une al receptor y activa la respuesta celular',
                'Bloquea el receptor sin activar respuesta, inhibiendo al agonista',
                'Aumenta la sensibilidad del receptor al agonista',
                'Destruye el receptor permanentemente'
            ],
            correctAnswer: 1,
            explanation: 'Un antagonista se une al receptor (generalmente de forma competitiva) pero no produce respuesta celular, bloqueando la acción del agonista. Ejemplo: los beta-bloqueadores bloquean receptores beta-adrenérgicos.',
            clinicalReasoning: 'Concepto de farmacodinamia fundamental para entender medicamentos cardíacos y antihipertensivos.',
            whyIncorrect: 'A) Describe a un agonista; C) Describe un agonista alostérico positivo; D) Esto no es fisiológicamente correcto para la mayoría de fármacos.'
        },
        {
            id: 'q026',
            category: 'Farmacologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es la vía de administración más rápida para lograr efecto sistémico?',
            options: [
                'Oral',
                'Intramuscular',
                'Intravenosa',
                'Subcutánea'
            ],
            correctAnswer: 2,
            explanation: 'La vía IV proporciona biodisponibilidad del 100% y efecto inmediato porque el fármaco va directamente al torrente sanguíneo, evitando el proceso de absorción.',
            clinicalReasoning: 'En emergencias (anafilaxia, paro cardíaco), la vía IV es preferida para medicamentos críticos.',
            whyIncorrect: 'A) Oral requiere absorción GI (30-90 min); B) IM requiere absorción muscular (10-30 min); D) SubQ es más lenta (15-60 min).'
        },
        {
            id: 'q027',
            category: 'Farmacologia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Qué significa el término "vida media" de un fármaco?',
            options: [
                'Tiempo para eliminar completamente el fármaco',
                'Tiempo para que la concentración plasmática disminuya a la mitad',
                'Tiempo para alcanzar concentración máxima',
                'Duración total del efecto terapéutico'
            ],
            correctAnswer: 1,
            explanation: 'La vida media (t½) es el tiempo que tarda la concentración plasmática del fármaco en reducirse al 50%. Determina la frecuencia de dosificación.',
            clinicalReasoning: 'Fármacos con vida media larga se dosifican una vez al día; vida media corta requiere múltiples dosis.',
            whyIncorrect: 'A) La eliminación completa toma ~5 vidas medias; C) Eso es Tmax; D) La duración del efecto depende de múltiples factores.'
        },
        {
            id: 'q028',
            category: 'Farmacologia',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un paciente toma warfarina y comienza antibiótico que inhibe CYP450. ¿Qué puede ocurrir?',
            options: [
                'Disminución del efecto anticoagulante',
                'Aumento del riesgo de sangrado',
                'No hay interacción',
                'Aumento de la excreción renal'
            ],
            correctAnswer: 1,
            explanation: 'Warfarina se metaboliza por CYP450. Si el antibiótico inhibe esta enzima, el metabolismo de warfarina disminuye, aumentando su concentración plasmática y el riesgo de sangrado. Requiere monitoreo de INR.',
            clinicalReasoning: 'El MA debe alertar al médico sobre todos los medicamentos del paciente para prevenir interacciones peligrosas.',
            whyIncorrect: 'A) El efecto aumenta, no disminuye; C) Hay interacción significativa; D) La excreción renal no es el factor principal aquí.'
        },
        {
            id: 'q029',
            category: 'Farmacologia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuál de las siguientes NO es una de las "5 rights" de administración de medicamentos?',
            options: [
                'Paciente correcto',
                'Dosis correcta',
                'Médico correcto',
                'Vía correcta'
            ],
            correctAnswer: 2,
            explanation: 'Los 5 correctos (5 rights) son: Paciente correcto, Medicamento correcto, Dosis correcta, Vía correcta, Hora correcta. Algunos agregan: Documentación correcta y Razón correcta.',
            clinicalReasoning: 'Verificar los 5 correctos antes de cada administración previene errores de medicación que pueden ser fatales.',
            whyIncorrect: 'A, B, D) Son parte de los 5 correctos; C) El médico correcto (quien ordena) no es uno de los 5 tradicionales.'
        },
        {
            id: 'q030',
            category: 'Farmacologia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué significa el término "PRN" en una orden médica?',
            options: [
                'Por razones naturales',
                'Según sea necesario',
                'Previo a la noche',
                'Por ruta nasal'
            ],
            correctAnswer: 1,
            explanation: 'PRN (del latín "pro re nata") significa "según sea necesario". Indica medicamentos que se administran solo cuando el paciente lo necesita (ej: dolor, náusea).',
            clinicalReasoning: 'El MA debe documentar cada administración PRN con fecha, hora, razón y efecto observado.',
            whyIncorrect: 'A, C, D) No son significados correctos del término PRN.'
        },

        // FLEBOTOMÍA (8 questions)
        {
            id: 'q031',
            category: 'Flebotomia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué color de tubo se utiliza para el hemograma completo (CBC)?',
            options: [
                'Rojo',
                'Verde',
                'Dorado/Amarillo',
                'Lila/Morado (EDTA)'
            ],
            correctAnswer: 3,
            explanation: 'El tubo lila/morado contiene EDTA (ácido etilendiaminotetraacético), un anticoagulante que preserva las células sanguíneas para análisis hematológico como el CBC.',
            clinicalReasoning: 'Usar el tubo incorrecto puede invalidar la muestra. EDTA quelata el calcio, previniendo la coagulación.',
            whyIncorrect: 'A) Rojo no tiene aditivos, se usa para química y serología; B) Verde contiene heparina para química; C) Dorado/SST tiene gel separador para suero.'
        },
        {
            id: 'q032',
            category: 'Flebotomia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuál es el orden correcto de extracción cuando se toman múltiples tubos?',
            options: [
                'EDTA → Azul claro → Rojo → Verde',
                'Hemocultivo → Azul claro → Rojo → SST → Verde → EDTA → Gris',
                'Verde → EDTA → Rojo → Azul claro',
                'Rojo → Azul claro → EDTA → Verde'
            ],
            correctAnswer: 1,
            explanation: 'El orden estándar CLSI previene contaminación cruzada de aditivos entre tubos. El azul claro (citrato) requiere ratio exacto sangre:anticoagulante, por eso va al inicio pero después del hemocultivo.',
            clinicalReasoning: 'Errores en el orden pueden alterar resultados de coagulación (PT, PTT) si el EDTA contamina el tubo azul.',
            whyIncorrect: 'A, C, D) Todos violan el orden CLSI y pueden causar resultados erróneos.'
        },
        {
            id: 'q033',
            category: 'Flebotomia',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Después de una venopunción, el paciente desarrolla un hematoma. ¿Cuál es la acción inmediata correcta?',
            options: [
                'Retirar la aguja, aplicar presión con gasa, elevar el brazo',
                'Continuar la extracción mientras se presiona el hematoma',
                'Aplicar calor inmediatamente',
                'Pedir al paciente que apriete el puño fuerte'
            ],
            correctAnswer: 0,
            explanation: 'Al detectar hematoma: retirar aguja inmediatamente, aplicar presión firme con gasa estéril por 3-5 minutos, elevar el brazo para reducir el flujo. Documentar e informar al supervisor.',
            clinicalReasoning: 'El hematoma indica extravasación de sangre al tejido. Continuar la extracción empeora la situación.',
            whyIncorrect: 'B) Aumentaría el hematoma; C) El calor se aplica después (24-48h), no inmediatamente (primero frío); D) Apretar el puño durante extracción puede causar hemoconcentración.'
        },
        {
            id: 'q034',
            category: 'Flebotomia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuánto tiempo debe aplicarse el torniquete durante la venopunción?',
            options: [
                'No más de 1 minuto',
                '3-5 minutos',
                'Hasta completar toda la extracción',
                '30 segundos máximo'
            ],
            correctAnswer: 0,
            explanation: 'El torniquete no debe estar aplicado más de 1 minuto para evitar hemoconcentración y estasis venosa que alteran los resultados de laboratorio.',
            clinicalReasoning: 'Si toma más de 1 minuto localizar la vena, soltar el torniquete, esperar 2 minutos y volver a aplicar.',
            whyIncorrect: 'B y C) Tiempo excesivo causa hemoconcentración; D) 30 segundos puede ser insuficiente para completar el procedimiento.'
        },
        {
            id: 'q035',
            category: 'Flebotomia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Qué ángulo de inserción es apropiado para venopunción?',
            options: [
                '90 grados',
                '45 grados',
                '15-30 grados',
                '60 grados'
            ],
            correctAnswer: 2,
            explanation: 'El ángulo correcto es 15-30 grados con el bisel hacia arriba. Este ángulo permite entrada suave a la vena superficial sin atravesarla.',
            clinicalReasoning: 'Ángulo muy alto puede atravesar la vena causando hematoma; ángulo muy bajo puede no entrar.',
            whyIncorrect: 'A, B, D) Ángulos demasiado altos que pueden dañar la vena o causar hematoma.'
        },
        {
            id: 'q036',
            category: 'Flebotomia',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Una muestra de sangre aparece hemolizada. ¿Cuál es la causa más probable?',
            options: [
                'Tiempo de transporte prolongado',
                'Agitación vigorosa del tubo o aguja muy pequeña',
                'Temperatura ambiente adecuada',
                'Llenado correcto del tubo'
            ],
            correctAnswer: 1,
            explanation: 'La hemólisis (ruptura de glóbulos rojos) es causada por: agitación vigorosa, agujas pequeñas (23G o menor), succión excesiva, mezcla incorrecta, o extraer a través de hematoma.',
            clinicalReasoning: 'Hemólisis invalida muchas pruebas (potasio, LDH, AST). Requiere nueva muestra. Documentar y reportar.',
            whyIncorrect: 'A) Transporte prolongado no causa hemólisis inmediata; C y D) Son prácticas correctas que previenen hemólisis.'
        },
        {
            id: 'q037',
            category: 'Flebotomia',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Por qué es importante invertir suavemente los tubos con aditivos después de la extracción?',
            options: [
                'Para enfriar la muestra',
                'Para mezclar la sangre con el anticoagulante',
                'Para activar la coagulación',
                'Para aumentar el volumen'
            ],
            correctAnswer: 1,
            explanation: 'Invertir suavemente (5-8 veces) mezcla la sangre con el anticoagulante o conservante, previniendo coágulos. NO agitar vigorosamente (causa hemólisis).',
            clinicalReasoning: 'Tubos no invertidos pueden coagular, invalidando la muestra. Cada tubo tiene un número específico de inversiones recomendado.',
            whyIncorrect: 'A) No es para enfriamiento; C) Los anticoagulantes previenen coagulación; D) No aumenta volumen.'
        },
        {
            id: 'q038',
            category: 'Flebotomia',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál vena es el sitio de primera elección para venopunción?',
            options: [
                'Vena basílica',
                'Vena cefálica',
                'Vena mediana cubital',
                'Vena dorsal de la mano'
            ],
            correctAnswer: 2,
            explanation: 'La vena mediana cubital (en la fosa antecubital) es el sitio de primera elección: es grande, superficial, estable y menos dolorosa.',
            clinicalReasoning: 'Si la mediana cubital no está disponible, usar cefálica (segunda opción) o basílica (tercera opción, más profunda y cerca de arteria).',
            whyIncorrect: 'A) Basílica es tercera opción (cerca de arteria braquial); B) Cefálica es segunda opción; D) Venas de mano son última opción (más dolorosas).'
        },

        // ADMINISTRACIÓN MÉDICA / HIPAA (6 questions)
        {
            id: 'q039',
            category: 'Administracion_Medica',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué significa el acrónimo PHI en el contexto de HIPAA?',
            options: [
                'Personal Health Insurance',
                'Protected Health Information',
                'Patient History Index',
                'Pharmacy Health Identifier'
            ],
            correctAnswer: 1,
            explanation: 'PHI (Protected Health Information) incluye cualquier información que pueda identificar a un paciente: nombre, fecha de nacimiento, SSN, diagnóstico, registros médicos, etc.',
            clinicalReasoning: 'El MA debe proteger PHI en todas sus interacciones: verbales, escritas y electrónicas.',
            whyIncorrect: 'A, C, D) No son definiciones reconocidas en HIPAA.'
        },
        {
            id: 'q040',
            category: 'Administracion_Medica',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un familiar llama preguntando sobre el diagnóstico de un paciente. El paciente no ha firmado autorización de divulgación. ¿Qué debe hacer el MA?',
            options: [
                'Proporcionar la información si el familiar es cónyuge',
                'Dar solo el diagnóstico, no el tratamiento',
                'No divulgar ninguna información sin autorización escrita del paciente',
                'Preguntar el nombre del familiar y decidir'
            ],
            correctAnswer: 2,
            explanation: 'HIPAA requiere autorización escrita del paciente para divulgar PHI a terceros, incluidos familiares, excepto en emergencias donde el paciente no puede consentir.',
            clinicalReasoning: 'El MA debe ser consistente: sin autorización = no divulgación. Documentar la llamada y reportar.',
            whyIncorrect: 'A) El parentesco no otorga derecho automático; B) Cualquier información diagnóstica es PHI; D) El nombre del familiar no cambia la obligación legal.'
        },
        {
            id: 'q041',
            category: 'Administracion_Medica',
            difficulty: 'hard',
            type: 'mcq',
            question: '¿Cuál de las siguientes situaciones NO constituye violación de HIPAA?',
            options: [
                'Discutir caso de paciente en elevador público',
                'Compartir información con equipo de tratamiento directo',
                'Dejar registro médico abierto en escritorio mientras va al baño',
                'Enviar PHI por email no encriptado'
            ],
            correctAnswer: 1,
            explanation: 'Compartir información con el equipo de tratamiento directo del paciente es permitido bajo HIPAA como "mínimo necesario" para proveer cuidado.',
            clinicalReasoning: 'TPO (Treatment, Payment, Operations) son las excepciones principales de HIPAA donde se puede compartir PHI sin autorización.',
            whyIncorrect: 'A, C, D) Todas son violaciones de HIPAA que pueden resultar en multas y consecuencias legales.'
        },
        {
            id: 'q042',
            category: 'Administracion_Medica',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuánto tiempo deben conservarse los registros médicos de adultos según estándares generales?',
            options: [
                '1 año después de la última visita',
                '3 años después de la última visita',
                '7 años después de la última visita',
                '10 años después de la última visita'
            ],
            correctAnswer: 2,
            explanation: 'La mayoría de estados requieren conservar registros médicos de adultos por 7 años después de la última visita. Para menores, generalmente hasta edad de mayoría + 7 años.',
            clinicalReasoning: 'Los requisitos varían por estado. El MA debe conocer las leyes locales. Registros pueden ser electrónicos o físicos.',
            whyIncorrect: 'A y B) Muy corto; D) Más de lo requerido generalmente, aunque algunas instituciones lo hacen.'
        },
        {
            id: 'q043',
            category: 'Administracion_Medica',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué significa el término "scope of practice" para un Medical Assistant?',
            options: [
                'El área geográfica donde puede trabajar',
                'Las tareas y procedimientos que está legalmente autorizado a realizar',
                'El tipo de pacientes que puede atender',
                'Las horas que puede trabajar'
            ],
            correctAnswer: 1,
            explanation: 'Scope of practice define las tareas y procedimientos que un MA está legalmente autorizado a realizar según leyes estatales y supervisión médica.',
            clinicalReasoning: 'El MA NUNCA debe diagnosticar, prescribir medicamentos o realizar tareas fuera de su scope. Varía por estado.',
            whyIncorrect: 'A, C, D) No definen el scope of practice profesional.'
        },
        {
            id: 'q044',
            category: 'Administracion_Medica',
            difficulty: 'medium',
            type: 'mcq',
            question: 'Un paciente solicita copia de su registro médico. ¿Cuánto tiempo tiene la clínica para proporcionar los registros según HIPAA?',
            options: [
                '24 horas',
                '7 días',
                '30 días',
                '60 días'
            ],
            correctAnswer: 2,
            explanation: 'HIPAA requiere que las entidades cubiertas proporcionen copias de registros dentro de 30 días de la solicitud, con posible extensión de 30 días adicionales si se notifica al paciente.',
            clinicalReasoning: 'El MA debe procesar solicitudes de registros rápidamente y documentar la fecha de solicitud y entrega.',
            whyIncorrect: 'A y B) Muy corto para procesar legalmente; D) Excede el límite de HIPAA.'
        },

        // BILLING Y CODING (6 questions)
        {
            id: 'q045',
            category: 'Billing_y_Coding',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Cuál es la diferencia principal entre ICD-10 y CPT?',
            options: [
                'ICD-10 es para procedimientos; CPT es para diagnósticos',
                'ICD-10 es para diagnósticos; CPT es para procedimientos',
                'Ambos son para diagnósticos, solo varían el país de uso',
                'ICD-10 es obsoleto; solo se usa CPT actualmente'
            ],
            correctAnswer: 1,
            explanation: 'ICD-10 (International Classification of Diseases) codifica diagnósticos y condiciones del paciente. CPT (Current Procedural Terminology) codifica los procedimientos y servicios realizados.',
            clinicalReasoning: 'Para procesar un claim correctamente, se necesita AMBOS: el diagnóstico (ICD-10) justifica el procedimiento (CPT).',
            whyIncorrect: 'A) Invertido; C) Son sistemas diferentes con funciones distintas; D) ICD-10 sigue siendo el estándar actual.'
        },
        {
            id: 'q046',
            category: 'Billing_y_Coding',
            difficulty: 'hard',
            type: 'mcq',
            question: 'Un paciente establecido recibe una consulta de nivel moderado (99213) y adicionalmente una inyección de B12. ¿Qué códigos debería incluir el claim?',
            options: [
                'Solo 99213',
                '99213 + código CPT para la inyección + J-code para el medicamento',
                'Solo el código de la inyección',
                '99213 + ICD-10 del diagnóstico'
            ],
            correctAnswer: 1,
            explanation: 'Se debe incluir: E&M code (99213 para la consulta), CPT de administración de inyección (96372), y J-code del medicamento (J3420 para B12). Cada servicio por separado es la práctica correcta.',
            clinicalReasoning: 'El unbundling (separar servicios) es legal cuando son servicios distintos y medicamente necesarios. Documentar todo apropiadamente.',
            whyIncorrect: 'A y C) Omiten servicios facturables legítimos; D) Falta el código del procedimiento.'
        },
        {
            id: 'q047',
            category: 'Billing_y_Coding',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Qué es un "modifier" en codificación médica?',
            options: [
                'Código que reemplaza al código principal',
                'Código de dos dígitos que proporciona información adicional sobre el procedimiento',
                'Código para modificar el diagnóstico',
                'Código usado solo en Medicare'
            ],
            correctAnswer: 1,
            explanation: 'Un modifier (modificador) es un código de dos dígitos añadido al código CPT para indicar circunstancias especiales como: procedimiento bilateral (-50), servicio profesional solo (-26), o múltiples procedimientos (-51).',
            clinicalReasoning: 'Modifiers correctos aseguran reembolso apropiado y previenen rechazos de claims.',
            whyIncorrect: 'A) No reemplaza, modifica; C) Se usa con CPT, no ICD-10; D) Se usa en todos los pagadores.'
        },
        {
            id: 'q048',
            category: 'Billing_y_Coding',
            difficulty: 'easy',
            type: 'mcq',
            question: '¿Qué significa "copay"?',
            options: [
                'Cantidad que el seguro paga',
                'Cantidad fija que el paciente paga en cada visita',
                'Deducible anual',
                'Cobertura total del seguro'
            ],
            correctAnswer: 1,
            explanation: 'Copay (copago) es la cantidad fija que el paciente paga de su bolsillo en cada visita o servicio, establecida por su plan de seguro (ej: $20 por consulta).',
            clinicalReasoning: 'El MA debe cobrar el copay antes o después de la visita y proporcionar recibo.',
            whyIncorrect: 'A) Eso es lo que el seguro cubre; C) Deducible es diferente; D) Cobertura total no requiere copay.'
        },
        {
            id: 'q049',
            category: 'Billing_y_Coding',
            difficulty: 'medium',
            type: 'mcq',
            question: '¿Cuál código ICD-10 se usa para hipertensión esencial (primaria)?',
            options: [
                'I10',
                'H10',
                'E10',
                'J10'
            ],
            correctAnswer: 0,
            explanation: 'I10 es el código ICD-10 para hipertensión esencial (primaria). Es uno de los códigos más comunes en práctica ambulatoria.',
            clinicalReasoning: 'Memorizar códigos comunes (diabetes E11, hipertensión I10, hiperlipidemia E78.5) agiliza el proceso de coding.',
            whyIncorrect: 'B) H10 es conjuntivitis; C) E10 es diabetes tipo 1; D) J10 es influenza.'
        },
        {
            id: 'q050',
            category: 'Billing_y_Coding',
            difficulty: 'hard',
            type: 'mcq',
            question: '¿Qué significa "bundling" en codificación médica?',
            options: [
                'Cobrar por servicios por separado',
                'Agrupar múltiples procedimientos en un solo código cuando están relacionados',
                'Enviar múltiples claims a la vez',
                'Ofrecer descuentos por servicios'
            ],
            correctAnswer: 1,
            explanation: 'Bundling es cuando procedimientos relacionados se agrupan en un solo código CPT y no se pueden facturar por separado. Ejemplo: la anestesia local está incluida (bundled) en el procedimiento quirúrgico.',
            clinicalReasoning: 'Facturar servicios bundled por separado (unbundling) es fraude y puede resultar en multas y cargos criminales.',
            whyIncorrect: 'A) Eso es unbundling; C) Eso es batch billing; D) No relacionado con descuentos.'
        }
    ],

    // Flashcards (complete 17 cards as specified)
    flashcards: [
        // ANATOMÍA Y FISIOLOGÍA
        {
            id: 'fc001',
            category: 'Anatomia_y_Fisiologia',
            question: 'Flujo sanguíneo cardíaco',
            answer: 'Aurícula derecha → tricúspide → ventrículo derecho → arteria pulmonar → pulmones → venas pulmonares → aurícula izquierda → mitral → ventrículo izquierdo → aorta',
            clinicalExample: 'Paciente con insuficiencia cardíaca puede tener alteración en el flujo normal.',
            commonError: 'Confundir aurícula izquierda con derecha después de pulmones.',
            masteryLevel: 0
        },
        {
            id: 'fc002',
            category: 'Anatomia_y_Fisiologia',
            question: 'Bradicardia',
            answer: 'Frecuencia cardíaca menor de 60 lpm en adulto.',
            clinicalExample: 'Paciente atleta con FC 52 puede ser normal.',
            commonError: 'Confundir con hipotensión.',
            masteryLevel: 0
        },
        {
            id: 'fc003',
            category: 'Anatomia_y_Fisiologia',
            question: 'Aurícula derecha',
            answer: 'Cámara superior derecha del corazón que recibe sangre desoxigenada del cuerpo.',
            clinicalExample: 'Paciente con insuficiencia derecha puede presentar edema periférico.',
            commonError: 'Confundirla con aurícula izquierda.',
            masteryLevel: 0
        },
        {
            id: 'fc004',
            category: 'Anatomia_y_Fisiologia',
            question: 'Válvula tricúspide',
            answer: 'Válvula entre aurícula derecha y ventrículo derecho.',
            clinicalExample: 'Insuficiencia tricuspídea puede causar reflujo sanguíneo.',
            commonError: 'Confundirla con la válvula mitral.',
            masteryLevel: 0
        },
        {
            id: 'fc005',
            category: 'Anatomia_y_Fisiologia',
            question: 'Válvula mitral',
            answer: 'Válvula entre aurícula izquierda y ventrículo izquierdo (también llamada bicúspide).',
            clinicalExample: 'Prolapso mitral puede causar soplo cardíaco.',
            commonError: 'Llamarla tricúspide.',
            masteryLevel: 0
        },

        // SIGNOS VITALES
        {
            id: 'fc006',
            category: 'Signos_Vitales',
            question: 'Frecuencia cardíaca normal adulto',
            answer: '60-100 latidos por minuto (lpm)',
            clinicalExample: 'Adulto con FC 120 presenta taquicardia.',
            commonError: 'Confundir FC con FR (frecuencia respiratoria).',
            masteryLevel: 0
        },
        {
            id: 'fc007',
            category: 'Signos_Vitales',
            question: 'Frecuencia respiratoria normal adulto',
            answer: '12-20 respiraciones por minuto (rpm)',
            clinicalExample: 'FR 28 indica taquipnea.',
            commonError: 'Pensar que FR significa frecuencia cardíaca.',
            masteryLevel: 0
        },
        {
            id: 'fc008',
            category: 'Signos_Vitales',
            question: 'Hipotensión',
            answer: 'Presión arterial menor de 90/60 mmHg.',
            clinicalExample: 'Paciente con mareo y PA 88/54.',
            commonError: 'No correlacionarla con síntomas.',
            masteryLevel: 0
        },
        {
            id: 'fc009',
            category: 'Signos_Vitales',
            question: 'Hipertensión',
            answer: 'Presión arterial igual o mayor a 140/90 mmHg.',
            clinicalExample: 'Paciente crónico con PA 150/95.',
            commonError: 'Pensar que una lectura aislada confirma diagnóstico.',
            masteryLevel: 0
        },
        {
            id: 'fc010',
            category: 'Signos_Vitales',
            question: 'SpO2 normal',
            answer: 'Saturación de oxígeno 95-100%',
            clinicalExample: 'SpO2 88% indica hipoxia.',
            commonError: 'Decir que solo 95 es normal sin mencionar rango.',
            masteryLevel: 0
        },

        // FARMACOLOGÍA
        {
            id: 'fc011',
            category: 'Farmacologia',
            question: 'Farmacocinética',
            answer: 'Lo que el cuerpo hace al fármaco (ADME: Absorción, Distribución, Metabolismo, Excreción).',
            clinicalExample: 'Paciente con insuficiencia renal requiere ajuste de dosis.',
            commonError: 'Confundirla con farmacodinamia.',
            masteryLevel: 0
        },
        {
            id: 'fc012',
            category: 'Farmacologia',
            question: 'Farmacodinamia',
            answer: 'Lo que el fármaco hace en el cuerpo.',
            clinicalExample: 'Un antihipertensivo reduce la presión arterial.',
            commonError: 'Intercambiar definiciones con farmacocinética.',
            masteryLevel: 0
        },

        // FLEBOTOMÍA
        {
            id: 'fc013',
            category: 'Flebotomia',
            question: 'Orden de extracción de tubos',
            answer: 'Hemocultivo → azul claro → rojo → SST → verde → EDTA (lila) → gris',
            clinicalExample: 'Evita contaminación cruzada de aditivos.',
            commonError: 'Cambiar orden y alterar resultados.',
            masteryLevel: 0
        },
        {
            id: 'fc014',
            category: 'Flebotomia',
            question: 'Tubo EDTA (lila)',
            answer: 'Tubo color lila usado para hematología (CBC, conteo de glóbulos blancos).',
            clinicalExample: 'Hemograma completo.',
            commonError: 'Usarlo para pruebas químicas.',
            masteryLevel: 0
        },

        // ADMINISTRACIÓN MÉDICA
        {
            id: 'fc015',
            category: 'Administracion_Medica',
            question: 'HIPAA',
            answer: 'Ley que protege la información médica del paciente (PHI - Protected Health Information).',
            clinicalExample: 'No compartir información sin consentimiento.',
            commonError: 'Hablar del paciente en áreas públicas.',
            masteryLevel: 0
        },

        // BILLING Y CODING
        {
            id: 'fc016',
            category: 'Billing_y_Coding',
            question: 'ICD-10',
            answer: 'Sistema de códigos para diagnósticos (ej: I10 = hipertensión esencial).',
            clinicalExample: 'Describe la condición del paciente.',
            commonError: 'Confundirlo con CPT.',
            masteryLevel: 0
        },
        {
            id: 'fc017',
            category: 'Billing_y_Coding',
            question: 'CPT',
            answer: 'Códigos para procedimientos médicos (ej: 99213 = consulta médica establecida).',
            clinicalExample: 'Describe lo que el proveedor hizo.',
            commonError: 'Usarlo para diagnósticos.',
            masteryLevel: 0
        }
    ],

    // Glossary (40+ medical terms)
    glossary: [
        // ANATOMICAL TERMS
        { term: 'Anatomía', definition: 'Estudio de la estructura del cuerpo humano y sus partes.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Conocimiento esencial para ubicar sitios de inyección correctamente.' },
        { term: 'Fisiología', definition: 'Estudio de las funciones normales del cuerpo y sus sistemas.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Entender la fisiología cardíaca ayuda a interpretar EKG.' },
        { term: 'Aurícula', definition: 'Cámara superior del corazón que recibe sangre (derecha e izquierda).', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Fibrilación auricular es arritmia común en ancianos.' },
        { term: 'Ventrículo', definition: 'Cámara inferior del corazón que bombea sangre (derecha e izquierda).', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Ventrículo izquierdo bombea sangre a todo el cuerpo.' },
        { term: 'Arteria', definition: 'Vaso sanguíneo que lleva sangre DESDE el corazón.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Arteria radial se palpa para tomar pulso.' },
        { term: 'Vena', definition: 'Vaso sanguíneo que lleva sangre HACIA el corazón.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Vena mediana cubital es sitio preferido para venopunción.' },
        { term: 'Capilar', definition: 'Vaso sanguíneo microscópico donde ocurre intercambio de gases y nutrientes.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Daño capilar en diabetes causa complicaciones.' },
        { term: 'Aorta', definition: 'Arteria más grande del cuerpo que sale del ventrículo izquierdo.', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Aneurisma aórtico es dilatación peligrosa de la aorta.' },
        { term: 'Arteria pulmonar', definition: 'Única arteria que lleva sangre desoxigenada (del ventrículo derecho a pulmones).', category: 'Anatomia_y_Fisiologia', clinicalExample: 'Embolia pulmonar obstruye esta arteria.' },

        // VITAL SIGNS TERMS
        { term: 'Bradicardia', definition: 'Frecuencia cardíaca menor de 60 lpm en adultos.', category: 'Signos_Vitales', clinicalExample: 'Común en atletas y puede ser normal.' },
        { term: 'Taquicardia', definition: 'Frecuencia cardíaca mayor de 100 lpm en adultos.', category: 'Signos_Vitales', clinicalExample: 'Puede indicar fiebre, ansiedad o problema cardíaco.' },
        { term: 'Hipotensión', definition: 'Presión arterial menor de 90/60 mmHg.', category: 'Signos_Vitales', clinicalExample: 'Puede causar mareo y síncope.' },
        { term: 'Hipertensión', definition: 'Presión arterial igual o mayor a 140/90 mmHg.', category: 'Signos_Vitales', clinicalExample: 'Factor de riesgo para infarto y ACV.' },
        { term: 'Taquipnea', definition: 'Frecuencia respiratoria mayor de 20 rpm en adultos.', category: 'Signos_Vitales', clinicalExample: 'Signo de distrés respiratorio o fiebre.' },
        { term: 'Bradipnea', definition: 'Frecuencia respiratoria menor de 12 rpm en adultos.', category: 'Signos_Vitales', clinicalExample: 'Puede ocurrir con sobredosis de opioides.' },
        { term: 'Apnea', definition: 'Ausencia de respiración.', category: 'Signos_Vitales', clinicalExample: 'Apnea del sueño causa pausas respiratorias nocturnas.' },
        { term: 'SpO2', definition: 'Saturación de oxígeno en sangre medida por oxímetro de pulso.', category: 'Signos_Vitales', clinicalExample: 'SpO2 <90% requiere oxígeno suplementario.' },
        { term: 'Pulso', definition: 'Expansión rítmica de la arteria causada por el latido cardíaco.', category: 'Signos_Vitales', clinicalExample: 'Se palpa en arteria radial, carótida o braquial.' },
        { term: 'Presión arterial sistólica', definition: 'Presión máxima cuando el corazón se contrae (número superior).', category: 'Signos_Vitales', clinicalExample: 'En 120/80, el 120 es la sistólica.' },
        { term: 'Presión arterial diastólica', definition: 'Presión mínima cuando el corazón se relaja (número inferior).', category: 'Signos_Vitales', clinicalExample: 'En 120/80, el 80 es la diastólica.' },

        // PHARMACOLOGY TERMS
        { term: 'Farmacocinética', definition: 'Lo que el cuerpo hace al fármaco (ADME).', category: 'Farmacologia', clinicalExample: 'Insuficiencia renal afecta la excreción.' },
        { term: 'Farmacodinamia', definition: 'Lo que el fármaco hace en el cuerpo.', category: 'Farmacologia', clinicalExample: 'Mecanismo de acción de antihipertensivos.' },
        { term: 'ADME', definition: 'Absorción, Distribución, Metabolismo, Excreción.', category: 'Farmacologia', clinicalExample: 'Describe el proceso farmacocinético completo.' },
        { term: 'Absorción', definition: 'Paso del fármaco desde el sitio de administración al torrente sanguíneo.', category: 'Farmacologia', clinicalExample: 'Absorción oral es más lenta que IV.' },
        { term: 'Metabolismo', definition: 'Transformación química del fármaco en el cuerpo (principalmente hígado).', category: 'Farmacologia', clinicalExample: 'Cirrosis hepática reduce metabolismo de fármacos.' },
        { term: 'Excreción', definition: 'Eliminación del fármaco del cuerpo (principalmente riñones).', category: 'Farmacologia', clinicalExample: 'Insuficiencia renal requiere ajuste de dosis.' },
        { term: 'Agonista', definition: 'Fármaco que se une al receptor y activa respuesta.', category: 'Farmacologia', clinicalExample: 'Morfina es agonista de receptores opioides.' },
        { term: 'Antagonista', definition: 'Fármaco que bloquea el receptor sin activar respuesta.', category: 'Farmacologia', clinicalExample: 'Naloxona es antagonista de opioides (revierte sobredosis).' },

        // PHLEBOTOMY TERMS
        { term: 'Venopunción', definition: 'Procedimiento de punción de una vena para extraer sangre.', category: 'Flebotomia', clinicalExample: 'Sitio preferido es vena mediana cubital.' },
        { term: 'EDTA', definition: 'Anticoagulante en tubo lila usado para hematología (CBC).', category: 'Flebotomia', clinicalExample: 'Previene coagulación quelando calcio.' },
        { term: 'Hemocultivo', definition: 'Cultivo de sangre para detectar bacterias en torrente sanguíneo.', category: 'Flebotomia', clinicalExample: 'Se extrae primero para evitar contaminación.' },
        { term: 'Hematoma', definition: 'Acumulación de sangre fuera del vaso (moretón).', category: 'Flebotomia', clinicalExample: 'Causado por técnica incorrecta de venopunción.' },
        { term: 'Hemólisis', definition: 'Ruptura de glóbulos rojos que invalida la muestra.', category: 'Flebotomia', clinicalExample: 'Causada por agitación vigorosa o aguja pequeña.' },
        { term: 'SST', definition: 'Tubo con gel separador (Serum Separator Tube) para química sanguínea.', category: 'Flebotomia', clinicalExample: 'Color dorado o amarillo/rojo.' },
        { term: 'Anticoagulante', definition: 'Sustancia que previene la coagulación de la sangre.', category: 'Flebotomia', clinicalExample: 'EDTA, heparina y citrato son anticoagulantes comunes.' },
        { term: 'Centrífuga', definition: 'Equipo que separa componentes sanguíneos por centrifugación.', category: 'Flebotomia', clinicalExample: 'Separa suero o plasma de células.' },

        // ADMINISTRATIVE TERMS
        { term: 'PHI', definition: 'Protected Health Information - Información médica protegida del paciente.', category: 'Administracion_Medica', clinicalExample: 'Incluye nombre, DOB, SSN, diagnóstico, etc.' },
        { term: 'HIPAA', definition: 'Health Insurance Portability and Accountability Act - Ley que protege privacidad médica.', category: 'Administracion_Medica', clinicalExample: 'Violaciones pueden resultar en multas de $50,000+.' },
        { term: 'ICD-10', definition: 'International Classification of Diseases - Sistema de códigos para diagnósticos.', category: 'Billing_y_Coding', clinicalExample: 'I10 = hipertensión esencial.' },
        { term: 'CPT', definition: 'Current Procedural Terminology - Códigos para procedimientos y servicios.', category: 'Billing_y_Coding', clinicalExample: '99213 = consulta establecida nivel 3.' },
        { term: 'Claim', definition: 'Factura médica enviada al seguro para reembolso.', category: 'Billing_y_Coding', clinicalExample: 'Debe incluir ICD-10, CPT y información del paciente.' },
        { term: 'Copago', definition: 'Cantidad fija que el paciente paga en cada visita.', category: 'Billing_y_Coding', clinicalExample: '$20 copay por consulta de atención primaria.' },
        { term: 'Deducible', definition: 'Cantidad que el paciente paga antes de que el seguro comience a cubrir.', category: 'Billing_y_Coding', clinicalExample: 'Deducible anual de $1,500.' },
        { term: 'Preautorización', definition: 'Aprobación del seguro requerida antes de realizar ciertos procedimientos.', category: 'Billing_y_Coding', clinicalExample: 'Cirugías y estudios de imagen frecuentemente requieren preautorización.' }
    ],

    // Categories for filtering
    categories: [
        { id: 'Anatomia_y_Fisiologia', name: 'Anatomía y Fisiología', icon: '🫀' },
        { id: 'Signos_Vitales', name: 'Signos Vitales', icon: '❤️' },
        { id: 'Farmacologia', name: 'Farmacología', icon: '💊' },
        { id: 'Flebotomia', name: 'Flebotomía', icon: '🩸' },
        { id: 'Administracion_Medica', name: 'Administración Médica', icon: '📋' },
        { id: 'Billing_y_Coding', name: 'Billing y Coding', icon: '🏥' }
    ]
};

// Make DATA globally available
window.DATA = DATA;
