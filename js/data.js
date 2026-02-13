
const SITE_DATA = {
    dashboard: {
        title: "Dashboard de Manutenção",
        welcome: "Bem-vindo ao Sistema de Gestão de Ativos Roister",
        intro: "A operação de uma cozinha profissional é um ecossistema complexo. Este dashboard centraliza as melhores práticas de manutenção preventiva, preditiva e gestão de ativos conforme RDC 216 e normas ABNT.",
        kpis: [
            { label: "Confiabilidade (MTBF)", value: "Objetivo: Aumentar tempo entre falhas", icon: "ph-trend-up" },
            { label: "Disponibilidade", value: "Meta: > 98% Operacional", icon: "ph-check-circle" },
            { label: "Segurança (RDC 216)", value: "Conformidade Total Obrigatória", icon: "ph-shield-check" },
            { label: "Chamados P1", value: "SLA: Imediato (0-2h)", icon: "ph-siren" }
        ]
    },
    protocols: {
        title: "Protocolos & SLAs",
        description: "Diretrizes de comunicação, responsabilidades e níveis de serviço para garantir a eficiência da manutenção.",
        failures: [
            "Comunicação imprecisa ('O forno não funciona')",
            "Falta de evidências (fotos/vídeos)",
            "Abertura de chamados fora do fluxo oficial"
        ],
        maintenance: [
            { title: "Prioridade 1 (Crítica)", frequency: "SLA: 0-2h", procedures: "Risco à vida ou parada total. Ex: Vazamento de gás, incêndio, falta de energia.", type: "Inspeção" },
            { title: "Prioridade 2 (Urgente)", frequency: "SLA: 4-8h", procedures: "Impacta produção mas permite operação degradada. Ex: 1 fritadeira parada de 2.", type: "Inspeção" },
            { title: "Matriz RACI", frequency: "Contínuo", procedures: "Cozinha: Limpeza Diária. Manutenção: Técnico/Preventiva. Gerente: Aprovação P1.", type: "Inspeção" }
        ]
    },
    cooking: {
        title: "Equipamentos de Cocção",
        description: "Fornos combinados e fritadeiras são o coração da cozinha. A manutenção foca em eficiência térmica e segurança (Gás/Incêndio).",
        failures: [
            "Recuperação lenta de temperatura (Fritadeiras)",
            "Chama amarela ou fuligem (Má combustão)",
            "Termostato descalibrado (Queima de óleo)",
            "Calcificação na câmara (Fornos)"
        ],
        maintenance: [
            { title: "Boil-Out (Fervura)", frequency: "Quinzenal", procedures: "Remoção de carbonização nas resistências/tubos. O carbono isola o calor e reduz eficiência.", type: "Limpeza" },
            { title: "Termostato Hi-Limit", frequency: "Trimestral", procedures: "Teste funcional de segurança. Deve cortar o gás/energia se óleo atingir 230°C.", type: "Inspeção" },
            { title: "Limpeza de Queimadores", frequency: "Mensal", procedures: "Desobstrução de bicos injetores para garantir chama azul e intensa.", type: "Mecânica" },
            { title: "Vedação de Fornos", frequency: "Semanal", procedures: "Limpeza de gaxetas com detergente neutro. Troca se houver rasgos.", type: "Inspeção" }
        ],
        media: [
            { type: "video", title: "O Coração Oculto da Cozinha", path: "Preventiva Fornos, ok/O_Coração_Oculto_da_Cozinha.mp4" },
            { type: "video", title: "A Vida Secreta da Fritadeira", path: "Preventiva Fritadeiras,ok/A_Vida_Secreta_da_Fritadeira (1).mp4" },
            { type: "audio", title: "Manutenção e Segurança em Fornos", path: "Preventiva Fornos, ok/Manutenção_preventiva_e_segurança_em_fornos_combinados.m4a" },
            { type: "pdf", title: "Protocolo de Confiabilidade (Fritadeira)", path: "Preventiva Fritadeiras,ok/Fryer_Reliability_Protocol (1).pdf" },
            { type: "pdf", title: "Excelência Operacional (Fornos)", path: "Preventiva Fornos, ok/Silêncio_Fornos_Excelência_Operacional.pdf" }
        ]
    },
    "cold-chain": {
        title: "Cadeia de Frio",
        description: "Câmaras frias e freezers. Falhas resultam em perda direta de inventário (CMV) e risco sanitário.",
        failures: [
            "Compressor ciclando (liga/desliga frequente)",
            "Formação de gelo no evaporador (bloqueio)",
            "Temperatura interna instável",
            "Ruídos metálicos no compressor"
        ],
        maintenance: [
            { title: "Limpeza de Condensadores", frequency: "Mensal", procedures: "CRÍTICO: Escovação das aletas. Sujeira bloqueia troca térmica e queima o motor.", type: "Limpeza" },
            { title: "Verificação de Drenos", frequency: "Mensal", procedures: "Garantir que não há entupimento causando retorno de água.", type: "Inspeção" },
            { title: "Vedação (Borrachas)", frequency: "Semanal", procedures: "Teste da folha de papel. Borracha ruim causa entrada de ar quente e gelo.", type: "Inspeção" }
        ],
        media: [
            { type: "video", title: "O Guardião Invisível", path: "Preventiva Cadeia de Frio, ok/O_Guardião_Invisível.mp4" },
            { type: "audio", title: "Manutenção Estratégica no Frio", path: "Preventiva Cadeia de Frio, ok/Manutenção_estratégica_na_cadeia_de_frio.m4a" },
            { type: "pdf", title: "Engenharia de Confiabilidade no Frio", path: "Preventiva Cadeia de Frio, ok/Engenharia_de_Confiabilidade_na_Cadeia_de_Frio.pdf" }
        ]
    },
    washing: {
        title: "Higienização (Lava-Louças)",
        description: "Sistemas de missão crítica (Netter/Hobart). Paradas geram custos elevados de mão de obra e risco de contaminação.",
        failures: [
            "Baixa pressão no enxágue (bicos entupidos)",
            "Manchas brancas em louças (falta de secante/temp baixa)",
            "Transbordamento pelo dreno"
        ],
        maintenance: [
            { title: "Limpeza de Braços", frequency: "Diária", procedures: "Remoção dos braços e desobstrução dos bicos (jets) com arame/clips.", type: "Limpeza" },
            { title: "Troca de Água do Tanque", frequency: "Por Turno", procedures: "Obrigatório para evitar redeposição de gordura e odores.", type: "Limpeza" },
            { title: "Descalcificação", frequency: "Mensal", procedures: "Remoção de depósitos minerais nas resistências (aumenta vida útil).", type: "Mecânica" },
            { title: "Verificação de Temperaturas", frequency: "Diária", procedures: "Lavagem: 55-65°C. Enxágue: 80-90°C (Sanitização térmica).", type: "Inspeção" }
        ],
        media: [
            { type: "video", title: "A Engenharia da Lava-Louças", path: "Preventiva Lava Loucas, OK/A_Engenharia_da_Lava-Louças.mp4" },
            { type: "audio", title: "Engenharia de Missão Crítica", path: "Preventiva Lava Loucas, OK/Engenharia_de_Missão_Crítica_em_Lava-Louças.m4a" },
            { type: "pdf", title: "Confiabilidade de Sistemas de Higienização", path: "Preventiva Lava Loucas, OK/Engenharia_e_Confiabilidade_de_Sistemas_de_Higienização_Industr" }
        ]
    },
    exhaust: {
        title: "Exaustão e Ventilação",
        description: "Segurança contra incêndio (NBR 14518). Acúmulo de gordura é o principal combustível para sinistros.",
        failures: [
            "Fumaça retornando para a cozinha",
            "Ruído excessivo/vibração",
            "Gotejamento de gordura nos filtros"
        ],
        maintenance: [
            {
                title: "Filtros Inerciais",
                frequency: "Diário/Semanal",
                type: "Limpeza",
                procedures: "Lavagem profunda para remoção de gordura.",
                details: `
                    <strong>Procedimento Detalhado:</strong><br>
                    1. Remover os filtros inerciais do sistema.<br>
                    2. Imergir em solução desengordurante aquecida por 30 minutos.<br>
                    3. Enxaguar com jato de alta pressão.<br>
                    4. Secar completamente antes da reinstalação.<br>
                    <br>
                    <strong>Nota:</strong> Filtros sujos reduzem a eficiência da exaustão em até 40% e aumentam risco de incêndio.
                `
            },
            {
                title: "Limpeza de Dutos",
                frequency: "Semestral",
                type: "Mecânica",
                procedures: "Empresa especializada. Raspagem e laudo técnico (ART).",
                details: `
                    <strong>Exigência Legal (NBR 14518):</strong><br>
                    A limpeza profunda deve remover toda a gordura carbonizada. Espessura máxima permitida de gordura é 2mm (Regra dos 2mm).<br>
                    <br>
                    <strong>Escopo do Serviço:</strong><br>
                    - Raspagem mecânica ou hidrojateamento.<br>
                    - Aplicação de espuma química.<br>
                    - Instalação de portinholas de inspeção se necessário.<br>
                    - Emissão de Laudo e ART para Vigilância Sanitária e Bombeiros.
                `
            },
            {
                title: "Correias e Polias",
                frequency: "Mensal",
                type: "Mecânica",
                procedures: "Verificar tensão e alinhamento para evitar vibração.",
                details: `
                    <strong>Checklist de Inspeção:</strong><br>
                    - Verificar tensão da correia (Regra do polegar: deflexão de 1-2cm).<br>
                    - Se houver pó preto próximo à polia, há desgaste excessivo ou desalinhamento.<br>
                    - Alinhar polias do motor e do ventilador com laser ou régua.<br>
                    - Lubrificar mancais com graxa de lítio (se aplicável).
                `
            }
        ],
        media: [
            { type: "video", title: "Manutenção de Exaustão", path: "Preventiva Exaustao e ventiladores, ok/Manutenção_de_Exaustão.mp4" },
            { type: "audio", title: "Gordura Acumulada e a Regra dos 2mm", path: "Preventiva Exaustao e ventiladores, ok/Gordura_acumulada_e_a_regra_dos_2mm.m4a" },
            { type: "pdf", title: "Gestão Estratégica de Ventilação", path: "Preventiva Exaustao e ventiladores, ok/Gestão_Estratégica_de_Ventilação_e_Riscos.pdf" }
        ]
    },
    civil: {
        title: "Civil e Pintura",
        description: "Preservação da infraestrutura predial, superfícies e conformidade sanitária (RDC 216).",
        failures: [
            "Infiltrações e mofo (Risco RDC 216)",
            "Desprendimento de azulejos/rejuntes",
            "Madeira de deck apodrecida/ressecada"
        ],
        maintenance: [
            { title: "Limpeza de Alvenaria", frequency: "Semestral", procedures: "Uso de detergente neutro em tinta epóxi. Retoque de pintura.", type: "Limpeza" },
            { title: "Manutenção de Deck", frequency: "Anual", procedures: "Aplicação de Stain/Óleo impregnante. Verificação de parafusos soltos.", type: "Mecânica" },
            { title: "Hidrofugante em Tijolos", frequency: "Anual", procedures: "Reaplicação de silicone em paredes de tijolo aparente (Roister).", type: "Inspeção" },
            { title: "Drywall e Forros", frequency: "Contínuo", procedures: "Reparo imediato de fissuras para evitar entrada de umidade/fungos.", type: "Mecânica" }
        ],
        media: [
            { type: "video", title: "Manutenção: Escudo Invisível", path: "Preventiva Civil e Pintura, ok/Manutenção__Escudo_Invisível.mp4" },
            { type: "audio", title: "Normas Sanitárias em Restaurantes", path: "Preventiva Civil e Pintura, ok/Manutenção_preventiva_e_normas_sanitárias_em_restaurantes.m4a" },
            { type: "pdf", title: "Engenharia Gastronômica", path: "Preventiva Civil e Pintura, ok/Engenharia_Gastronômica_Manutenção_e_Conformidade.pdf" }
        ]
    },
    hydraulic: {
        title: "Hidráulica & Gás",
        description: "Gestão de água, esgoto (Caixas de Gordura) e segurança de gás combustível (GLP/GN).",
        failures: [
            "Cheiro de esgoto (Sifão seco)",
            "Escoamento lento (Caixa de gordura cheia)",
            "Golpe de Aríete (Ruído nos canos)",
            "Cheiro de gás (Vazamento)"
        ],
        maintenance: [
            { title: "Caixa de Gordura (POP-01)", frequency: "Semanal", procedures: "Limpeza manual (Roister). Remover crosta sobrenadante e lodo de fundo.", type: "Limpeza" },
            { title: "Sifões e Ralos (POP-03)", frequency: "Trimestral", procedures: "Limpeza interna e garantia do fecho hídrico (água no sifão).", type: "Limpeza" },
            { title: "Caixa d'Água (POP-04)", frequency: "Semestral", procedures: "Limpeza e desinfecção com hipoclorito conforme lei municipal.", type: "Limpeza" },
            { title: "Estanqueidade de Gás", frequency: "Anual", procedures: "Teste de pressão na rede. Obrigatório laudo ART.", type: "Inspeção" },
            { title: "Reguladores e Flexíveis", frequency: "5 Anos", procedures: "Troca obrigatória por validade (NBR 8473).", type: "Mecânica" }
        ],
        media: [
            { type: "video", title: "Segurança de Gás", path: "Preventiva Instalacoes de gas. OK/Segurança_de_Gás.mp4" },
            { type: "audio", title: "Segurança do Gás vai Além do Cheiro", path: "Preventiva Instalacoes de gas. OK/Segurança_do_gás_vai_além_do_cheiro.m4a" },
            { type: "pdf", title: "Gestão de Gás e Risco Zero", path: "Preventiva Instalacoes de gas. OK/Gestão_de_Sistemas_de_Gás_e_Risco_Zero.pdf" }
        ]
    },
    electrical: {
        title: "Instalações Elétricas",
        description: "Gestão estratégica de ativos elétricos (NR 10, NBR 5410). Foco em segurança operacional, redução de TCO e prevenção de incêndios.",
        failures: [
            "Disjuntores desarmando (Sobrecarga ou Curto)",
            "Pontos quentes em conexões (Oxidação/Relaxamento)",
            "Iluminação piscando (Flicker/Mau contato)",
            "Ruído anormal em transformadores (Zumbido intenso)"
        ],
        maintenance: [
            {
                title: "Limpeza Dielétrica de Quadros",
                frequency: "Sementral/Anual",
                type: "Limpeza",
                procedures: "Remoção de poeira com aspirador e solvente apropriado.",
                details: "Uso de solvente dielétrico. Nunca usar água ou álcool comum. Aspirar resíduos sólidos antes da aplicação química."
            },
            {
                title: "Reaperto de Conexões (Torque)",
                frequency: "Anual",
                type: "Mecânica",
                procedures: "Uso de torquímetro calibrado para reapertar bornes.",
                details: "O ciclo térmico solta as conexões. O reaperto previne pontos quentes e incêndios. Marcar parafusos com verniz após aperto."
            },
            {
                title: "Teste de DR (Botão T)",
                frequency: "Semestral",
                type: "Inspeção",
                procedures: "Verificação funcional do dispositivo de proteção.",
                details: "Pressionar botão 'T' (Teste). O disjuntor deve desarme imediatamente. Se não desarmar, trocar o dispositivo por segurança."
            },
            {
                title: "Termografia Infravermelha",
                frequency: "Anual",
                type: "Inspeção",
                procedures: "Inspeção Preditiva com carga (>40%) para identificar pontos quentes.",
                details: "Deve ser feita com painéis abertos e sistema em carga. Delta T > 10°C exige intervenção programada; > 30°C é emergência."
            },
            {
                title: "Checklist de Gerador",
                frequency: "Semanal",
                type: "Mecânica",
                procedures: "Nível de óleo, água, tensão da bateria e pré-aquecimento.",
                details: "Verificar se o 'Jacket Heater' (pré-aquecedor) está mantendo o bloco quente. Baterias são a principal causa de falha na partida."
            }
        ],
        media: [
            { type: "video", title: "A Ameaça Silenciosa", path: "Preventiva Instalacoes eletricas/A_Ameaça_Silenciosa.mp4" },
            { type: "audio", title: "A Curva da Banheira e a Manutenção", path: "Preventiva Instalacoes eletricas/A_Curva_da_Banheira_e_a_manutenção_elétrica.m4a" },
            { type: "pdf", title: "Padrões de Excelência em Ativos Elétricos", path: "Preventiva Instalacoes eletricas/Padrões_de_Excelência_em_Ativos_Elétricos.pdf" }
        ]
    }
};
