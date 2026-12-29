import { CheatSheet, Flashcard } from '../types';

export const INITIAL_FLASHCARDS: Flashcard[] = [
  // LÍNGUA PORTUGUESA (8)
  { id: 'fc-pt-1', subjectId: 'portugues', tag: 'Regência', front: 'Qual a diferença de regência de "assistir" no sentido de ver/presenciar vs. ajudar/dar assistência?', back: 'Presenciar/ver = VTI com preposição "a" (assistir ao filme/à aula). Ajudar/prestar assistência = VTD (assistir o paciente).' },
  { id: 'fc-pt-2', subjectId: 'portugues', tag: 'Regência', front: 'O verbo "implicar" no sentido de acarretar exige a preposição "em"?', back: 'NÃO! No sentido de acarretar/produzir consequência, "implicar" é VTD: "A medida implicou custos maiores" (sem "em").' },
  { id: 'fc-pt-3', subjectId: 'portugues', tag: 'Crase', front: 'Quais são os 3 casos clássicos de crase FACULTATIVA?', back: '1) Antes de nome próprio feminino (Entreguei a/à Ana); 2) Antes de pronome possessivo feminino singular adjetivo (Refiro-me a/à minha chefe); 3) Depois da preposição "até" (Fui até a/à sede).' },
  { id: 'fc-pt-4', subjectId: 'portugues', tag: 'Concordância', front: 'Como concordam os verbos "haver" (existir/tempo) e "existir" quando acompanhados de auxiliar?', back: '"Haver" é impessoal e transmite a impessoalidade ao auxiliar ("Deve haver provas"). "Existir" é pessoal e concorda com o sujeito ("Devem existir provas").' },
  { id: 'fc-pt-5', subjectId: 'portugues', tag: 'Conectivos', front: 'Quais conectivos são equivalentes a "embora" (concessivos) e exigem subjuntivo?', back: 'Conquanto, ainda que, mesmo que, posto que, se bem que, apesar de que, malgrado.' },
  { id: 'fc-pt-6', subjectId: 'portugues', tag: 'Pronomes', front: 'Quando a próclise (pronome antes do verbo) é obrigatória?', back: 'Quando há palavra atrativa sem pausa: negação (não, nunca, jamais), advérbio sem vírgula, pronome relativo/indefinido/interrogativo, conjunção subordinativa e frases exclamativas/optativas.' },
  { id: 'fc-pt-7', subjectId: 'portugues', tag: 'Vocabulário', front: 'Qual a diferença entre "retificar" e "ratificar"?', back: 'Retificar = corrigir/emendar um erro. Ratificar = confirmar/validar o que já foi feito.' },
  { id: 'fc-pt-8', subjectId: 'portugues', tag: 'Pontuação', front: 'Qual a diferença semântica entre oração adjetiva COM vírgulas e SEM vírgulas?', back: 'Com vírgulas = Explicativa (refere-se a TODOS os elementos do conjunto). Sem vírgulas = Restritiva (restringe apenas a uma parte do conjunto).' },

  // RLM & MATEMÁTICA FINANCEIRA (8)
  { id: 'fc-rlm-1', subjectId: 'rlm', tag: 'Lógica', front: 'Quais são as duas equivalências fundamentais da condicional (P → Q)?', back: '1) Contrapositiva: ~Q → ~P (inverte e nega tudo). 2) Disjunção ("Neymar"): ~P ∨ Q (nega a 1ª OU mantém a 2ª).' },
  { id: 'fc-rlm-2', subjectId: 'rlm', tag: 'Lógica', front: 'Como se nega uma condicional ~(P → Q)?', back: 'Regra do "Mané": P ∧ ~Q — mantém a primeira E nega a segunda! (Nunca se nega condicional com outra condicional).' },
  { id: 'fc-rlm-3', subjectId: 'rlm', tag: 'Lógica', front: 'Como se negam os quantificadores "Todo A é B" e "Nenhum A é B"?', back: 'Negação de "Todo A é B" = "Algum A não é B" (ou "Pelo menos um A não é B"). Negação de "Nenhum A é B" = "Algum A é B".' },
  { id: 'fc-rlm-4', subjectId: 'rlm', tag: 'Finanças', front: 'Qual é a Equação de Fisher para calcular a taxa real de juros?', back: '(1 + i_aparente) = (1 + i_real) × (1 + inflação). Logo: i_real = [(1 + i_aparente) / (1 + inflação)] − 1.' },
  { id: 'fc-rlm-5', subjectId: 'rlm', tag: 'Amortização', front: 'Qual a principal diferença entre SAC e Tabela Price?', back: 'SAC: amortização constante (PV/n), juros e prestações decrescentes em PA. Price: prestações constantes, juros decrescentes e amortizações crescentes em PG de razão (1+i).' },
  { id: 'fc-rlm-6', subjectId: 'rlm', tag: 'Investimentos', front: 'Quando um projeto é viável segundo os critérios de VPL e TIR?', back: 'Quando VPL > 0 (à TMA escolhida), o que equivale a TIR > TMA. A TIR é exatamente a taxa de desconto que faz o VPL = 0.' },
  { id: 'fc-rlm-7', subjectId: 'rlm', tag: 'Descontos', front: 'Qual a fórmula do Desconto Comercial Simples (por fora) e do Racional (por dentro)?', back: 'Comercial (por fora): D_c = N·d·t e A_c = N·(1 − d·t). Racional (por dentro): A_r = N / (1 + i·t) e D_r = A_r·i·t.' },
  { id: 'fc-rlm-8', subjectId: 'rlm', tag: 'Combinatória', front: 'Quando usar Arranjo vs. Combinação?', back: 'Arranjo: a ordem IMPORTA (ex.: presidente e secretário). Combinação: a ordem NÃO importa (ex.: comissão de 3 membros sem cargos).' },

  // LETRAMENTO EM TECNOLOGIA (8)
  { id: 'fc-tec-1', subjectId: 'tecnologia', tag: 'SQL', front: 'Qual a diferença entre WHERE e HAVING no SQL?', back: 'WHERE filtra linhas individuais ANTES do GROUP BY (não aceita funções de agregação). HAVING filtra grupos APÓS o GROUP BY (aceita COUNT, SUM, AVG, etc.).' },
  { id: 'fc-tec-2', subjectId: 'tecnologia', tag: 'Banco de Dados', front: 'O que exigem a 1FN, 2FN e 3FN na normalização relacional?', back: '1FN: atributos atômicos (sem grupos repetitivos). 2FN: sem dependência parcial de chave primária composta. 3FN: sem dependência transitiva entre atributos não chave.' },
  { id: 'fc-tec-3', subjectId: 'tecnologia', tag: 'Segurança', front: 'Quais são os 3 pilares da Tríade CID da Segurança da Informação?', back: 'Confidencialidade (acesso só a autorizados), Integridade (dados exatos e sem alteração indevida) e Disponibilidade (acesso garantido quando necessário).' },
  { id: 'fc-tec-4', subjectId: 'tecnologia', tag: 'Criptografia', front: 'Na assinatura digital (criptografia assimétrica), qual chave assina e qual verifica?', back: 'O remetente assina o hash com sua CHAVE PRIVADA; o destinatário verifica com a CHAVE PÚBLICA do remetente (garante autenticidade, integridade e não repúdio).' },
  { id: 'fc-tec-5', subjectId: 'tecnologia', tag: 'LGPD', front: 'Qual o papel do Controlador, do Operador e do Encarregado (DPO) na LGPD?', back: 'Controlador: toma decisões sobre o tratamento. Operador: trata dados em nome do controlador. Encarregado (DPO): canal de comunicação entre controlador, titulares e ANPD.' },
  { id: 'fc-tec-6', subjectId: 'tecnologia', tag: 'IA / ML', front: 'Diferencie Aprendizado Supervisionado, Não Supervisionado e Por Reforço.', back: 'Supervisionado: dados rotulados (classificação/regressão). Não supervisionado: sem rótulos (clusterização). Por reforço: agente aprende por tentativa, erro e recompensas.' },
  { id: 'fc-tec-7', subjectId: 'tecnologia', tag: 'IA Generativa', front: 'O que é "alucinação" em Modelos de Linguagem (LLMs) e como mitigá-la?', back: 'Geração de conteúdo fluente e plausível porém factualmente falso ou inventado. Mitigação: validação factual, bases confiáveis (RAG) e supervisão humana obrigatória.' },
  { id: 'fc-tec-8', subjectId: 'tecnologia', tag: 'ML', front: 'Qual a diferença entre Overfitting e Underfitting?', back: 'Overfitting (sobreajuste): memoriza ruídos do treino e vai mal em dados novos. Underfitting (subajuste): modelo simples demais, vai mal no treino e no teste.' },

  // CIDADANIA (6)
  { id: 'fc-cid-1', subjectId: 'cidadania', tag: 'Dec. 1.171/94', front: 'Qual é a ÚNICA penalidade que a Comissão de Ética do Decreto 1.171/1994 pode aplicar?', back: 'CENSURA! Fundamentada em parecer assinado por todos os integrantes da Comissão, com ciência do faltoso.' },
  { id: 'fc-cid-2', subjectId: 'cidadania', tag: 'Improbidade', front: 'Existe improbidade administrativa culposa após a Lei nº 14.230/2021?', back: 'NÃO! Todos os atos de improbidade (arts. 9º, 10 e 11 da Lei 8.429/92) exigem DOLO específico.' },
  { id: 'fc-cid-3', subjectId: 'cidadania', tag: 'Improbidade', front: 'Qual o prazo de prescrição e de suspensão de direitos políticos na Lei 8.429/92 atualizada?', back: 'Prescrição: 8 anos da ocorrência do fato. Suspensão de direitos políticos: até 14 anos (art. 9º), até 12 anos (art. 10) e NÃO HÁ no art. 11.' },
  { id: 'fc-cid-4', subjectId: 'cidadania', tag: 'Lei 8.112/90', front: 'Quais os prazos de prescrição das penalidades disciplinares no art. 142 da Lei 8.112/90?', back: '5 anos (demissão, cassação, destituição); 2 anos (suspensão); 180 dias (advertência) — contados da data em que o fato se tornou conhecido.' },
  { id: 'fc-cid-5', subjectId: 'cidadania', tag: 'Lei 8.112/90', front: 'A suspensão de até 90 dias pode ser convertida em multa? Em qual base?', back: 'Sim, por conveniência do serviço: 50% por dia de vencimento/remuneração, ficando o servidor OBRIGADO a permanecer em serviço.' },
  { id: 'fc-cid-6', subjectId: 'cidadania', tag: 'Dec. 1.171/94', front: 'A vida particular do servidor importa para o Código de Ética (Decreto 1.171/94)?', back: 'Sim! A função pública se integra à vida particular; fatos e atos verificados na conduta cotidiana privada podem acrescer ou diminuir seu bom conceito funcional.' },

  // DIREITO CONSTITUCIONAL E ADMINISTRATIVO (8)
  { id: 'fc-dir-1', subjectId: 'direito', tag: 'CF/88', front: 'Quais são os 5 Fundamentos da República (art. 1º) — SoCiDiVaPlu?', back: 'Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.' },
  { id: 'fc-dir-2', subjectId: 'direito', tag: 'CF/88', front: 'Quais são os 5 princípios expressos da Administração Pública no art. 37 (LIMPE)?', back: 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.' },
  { id: 'fc-dir-3', subjectId: 'direito', tag: 'Atos Adm', front: 'Quais são os 5 requisitos/elementos do ato administrativo (COFIFOMO) e quais são vinculados?', back: 'Competência, Finalidade, Forma, Motivo e Objeto. Competência, Finalidade e (em regra) Forma são VINCULADOS; Motivo e Objeto admitem discricionariedade.' },
  { id: 'fc-dir-4', subjectId: 'direito', tag: 'Atos Adm', front: 'Diferencie Anulação de Revogação de atos administrativos.', back: 'Anulação: por ilegalidade (Adm. ou Judiciário), efeito ex tunc (retroage). Revogação: por conveniência/oportunidade (só Administração, atos válidos discricionários), efeito ex nunc.' },
  { id: 'fc-dir-5', subjectId: 'direito', tag: 'Lei 8.112/90', front: 'Qual a consequência de não tomar posse em 30 dias vs. tomar posse e não entrar em exercício em 15 dias?', back: 'Não tomou posse (30d): ato de provimento tornado SEM EFEITO. Tomou posse e não entrou em exercício (15d): EXONERAÇÃO de ofício!' },
  { id: 'fc-dir-6', subjectId: 'direito', tag: 'Lei 8.112/90', front: 'Diferencie Reintegração, Reversão, Recondução, Readaptação e Aproveitamento.', back: 'Reintegração: demitido que volta. Reversão: aposentado que volta. Recondução: estável volta ao cargo anterior. Readaptação: limitação física/mental. Aproveitamento: servidor em disponibilidade.' },
  { id: 'fc-dir-7', subjectId: 'direito', tag: 'CF/88', front: 'Qual a responsabilidade civil do Estado perante terceiros (art. 37, § 6º)?', back: 'OBJETIVA (teoria do risco administrativo — independe de dolo/culpa), assegurado direito de regresso contra o agente nos casos de dolo ou culpa (subjetiva).' },
  { id: 'fc-dir-8', subjectId: 'direito', tag: 'Lei 8.112/90', front: 'Quais são as 4 indenizações da Lei 8.112/90 (art. 51)?', back: 'Ajuda de custo, diárias, transporte e auxílio-moradia. (NÃO se incorporam ao vencimento ou provento!).' },

  // GESTÃO PÚBLICA (6)
  { id: 'fc-gp-1', subjectId: 'gestao_publica', tag: 'Organização', front: 'Qual a diferença entre Desconcentração e Descentralização?', back: 'Desconcentração: distribuição INTERNA na mesma pessoa jurídica (cria órgãos; há hierarquia). Descentralização: transfere para OUTRA pessoa jurídica (cria entidades; há vinculação/tutela, sem hierarquia).' },
  { id: 'fc-gp-2', subjectId: 'gestao_publica', tag: 'Governança', front: 'Quais são os 3 mecanismos da Governança Pública (Decreto 9.203/2017)?', back: 'Liderança, Estratégia e Controle (para avaliar, direcionar e monitorar a gestão).' },
  { id: 'fc-gp-3', subjectId: 'gestao_publica', tag: 'Estratégia', front: 'Na Matriz SWOT (FOFA), o que é ambiente interno e o que é ambiente externo?', back: 'Interno (controlável): Forças (S) e Fraquezas (W). Externo (não controlável): Oportunidades (O) e Ameaças (T).' },
  { id: 'fc-gp-4', subjectId: 'gestao_publica', tag: 'Estratégia', front: 'Quais são as 4 perspectivas do Balanced Scorecard (BSC)?', back: 'Financeira/Orçamentária, Clientes/Cidadãos, Processos Internos e Aprendizado e Crescimento.' },
  { id: 'fc-gp-5', subjectId: 'gestao_publica', tag: 'Conflitos', front: 'Quais os 5 estilos de gestão de conflitos de Thomas-Kilmann?', back: 'Competição (ganha-perde), Colaboração (ganha-ganha), Compromisso (meio-termo), Evitação (perde-perde) e Acomodação (perde-ganha).' },
  { id: 'fc-gp-6', subjectId: 'gestao_publica', tag: 'Estrutura', front: 'Qual a principal característica (e conflito) da estrutura organizacional Matricial?', back: 'Combina estrutura funcional + projetos, gerando DUPLA SUBORDINAÇÃO (quebra o princípio da unidade de comando).' },

  // GESTÃO DE PESSOAS (6)
  { id: 'fc-gpe-1', subjectId: 'gestao_pessoas', tag: 'Modelos', front: 'Quais são os 3 modelos históricos de Administração Pública?', back: '1) Patrimonialista (confusão público/privado); 2) Burocrático (Weber — formalismo, impessoalidade, controle de meios); 3) Gerencial/NGP (foco em resultados e no cidadão).' },
  { id: 'fc-gpe-2', subjectId: 'gestao_pessoas', tag: 'Competências', front: 'O que significa a sigla CHA na Gestão por Competências?', back: 'Conhecimento (saber), Habilidade (saber fazer) e Atitude (querer fazer / saber ser).' },
  { id: 'fc-gpe-3', subjectId: 'gestao_pessoas', tag: 'Desempenho', front: 'Diferencie Efeito Halo, Efeito Horn e Tendência Central na avaliação de desempenho.', back: 'Halo: 1 qualidade positiva contamina todas as notas para cima. Horn: 1 defeito puxa tudo para baixo. Tendência Central: notas médias para todos evitando extremos.' },
  { id: 'fc-gpe-4', subjectId: 'gestao_pessoas', tag: 'TD&E', front: 'Quais são os 4 níveis de avaliação de treinamento de Kirkpatrick?', back: '1) Reação (satisfação), 2) Aprendizagem (retenção), 3) Comportamento (aplicação no trabalho) e 4) Resultados (impacto na organização).' },
  { id: 'fc-gpe-5', subjectId: 'gestao_pessoas', tag: 'Desempenho', front: 'Qual método de avaliação de desempenho reduz o efeito halo usando blocos de frases?', back: 'Escolha Forçada (o avaliador escolhe as frases que mais e menos se aplicam ao avaliado, sem conhecer o peso prévio de cada item).' },
  { id: 'fc-gpe-6', subjectId: 'gestao_pessoas', tag: 'TD&E', front: 'Qual a diferença entre Treinamento, Desenvolvimento e Educação?', back: 'Treinamento: curto prazo, foco no cargo atual. Desenvolvimento: médio/longo prazo, foco na carreira. Educação: formação ampla e contínua do indivíduo.' },

  // GESTÃO LOGÍSTICA E PATRIMONIAL (6)
  { id: 'fc-log-1', subjectId: 'logistica_patrimonial', tag: 'Estoques', front: 'Qual é a fórmula do Ponto de Pedido (PP)?', back: 'PP = (Consumo Médio × Tempo de Reposição) + Estoque de Segurança.' },
  { id: 'fc-log-2', subjectId: 'logistica_patrimonial', tag: 'Curva ABC', front: 'Como funciona a Curva ABC (Pareto) na gestão de estoques?', back: 'Classe A: ~20% dos itens, ~80% do valor (controle rigoroso). Classe B: intermediários. Classe C: ~50% dos itens, ~5% do valor (controle simplificado).' },
  { id: 'fc-log-3', subjectId: 'logistica_patrimonial', tag: 'Patrimônio', front: 'Como calcular a Depreciação Linear Anual?', back: 'Depreciação Anual = (Valor Bruto − Valor Residual) / Vida Útil. Terrenos e obras de arte em regra não sofrem depreciação.' },
  { id: 'fc-log-4', subjectId: 'logistica_patrimonial', tag: 'Bens Inservíveis', front: 'Quais são os 4 tipos de bens móveis inservíveis (Decreto 9.373/2018)?', back: 'Ocioso (bom, sem uso), Recuperável (recuperação ≤ 50% do valor de mercado), Antieconômico (manutenção onerosa) e Irrecuperável (sem utilidade ou recuperação > 50%).' },
  { id: 'fc-log-5', subjectId: 'logistica_patrimonial', tag: 'Manutenção', front: 'Diferencie manutenção Corretiva, Preventiva e Preditiva.', back: 'Corretiva: após a falha. Preventiva: periódica por calendário/uso. Preditiva: monitoramento contínuo de condições/sensores para antecipar a falha.' },
  { id: 'fc-log-6', subjectId: 'logistica_patrimonial', tag: 'Arquivologia', front: 'Quais os prazos máximos de sigilo da LAI (Lei 12.527/2011)?', back: 'Ultrassecreto: 25 anos; Secreto: 15 anos; Reservado: 5 anos.' },

  // GESTÃO ORÇAMENTÁRIA E FINANCEIRA (8)
  { id: 'fc-gof-1', subjectId: 'orcamentaria_financeira', tag: 'BCB', front: 'Qual a diferença entre OGU e OAM no Banco Central do Brasil?', back: 'OGU (Orçamento Geral da União): despesas administrativas, pessoal e investimentos do BCB. OAM (Autoridade Monetária): receitas e encargos de política monetária, cambial e reservas (aprovado pelo CMN).' },
  { id: 'fc-gof-2', subjectId: 'orcamentaria_financeira', tag: 'Ciclo Orç.', front: 'Quais são os prazos federais de envio e devolução do PPA, LDO e LOA?', back: 'PPA: envio até 31/08 (devol. 22/12). LDO: envio até 15/04 (devol. 17/07). LOA: envio até 31/08 (devol. 22/12).' },
  { id: 'fc-gof-3', subjectId: 'orcamentaria_financeira', tag: 'Despesa', front: 'Quais são os 3 estágios da execução da despesa pública (Lei 4.320/64)?', back: '1) Empenho (reserva dotação e cria obrigação condicionada); 2) Liquidação (verifica direito do credor/atesto); 3) Pagamento (ordem bancária).' },
  { id: 'fc-gof-4', subjectId: 'orcamentaria_financeira', tag: 'Empenho', front: 'Quando usar Empenho Ordinário, Estimativa e Global?', back: 'Ordinário: valor exato, pagamento único. Estimativa: valor não determinável (ex.: energia). Global: valor conhecido, pagamento parcelado (ex.: contrato anual).' },
  { id: 'fc-gof-5', subjectId: 'orcamentaria_financeira', tag: 'Créditos', front: 'Diferencie Crédito Suplementar, Especial e Extraordinário.', back: 'Suplementar: reforça dotação existente (lei + fonte). Especial: despesa sem dotação (lei + fonte). Extraordinário: guerra/comoção/calamidade (MP na União, dispensa fonte prévia).' },
  { id: 'fc-gof-6', subjectId: 'orcamentaria_financeira', tag: 'Lei 14.133/21', front: 'Quais são as 5 modalidades de licitação da Lei nº 14.133/2021?', back: 'Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo. (Tomada de Preços e Convite foram extintas!).' },
  { id: 'fc-gof-7', subjectId: 'orcamentaria_financeira', tag: 'LRF', front: 'Quais são os limites de despesa com pessoal da União na LRF (50% RCL)?', back: 'Executivo: 40,9% | Judiciário: 6,0% | Legislativo/TCU: 2,5% | MPU: 0,6% (Total = 50% da RCL). RREO = bimestral; RGF = quadrimestral.' },
  { id: 'fc-gof-8', subjectId: 'orcamentaria_financeira', tag: 'CASP', front: 'Qual o regime contábil do enfoque Orçamentário vs. Patrimonial no setor público?', back: 'Orçamentário (art. 35 Lei 4.320/64): Misto (caixa para receitas, competência/empenho para despesas). Patrimonial (MCASP): Competência integral para VPA e VPD.' },

  // SEGURANÇA INSTITUCIONAL (6)
  { id: 'fc-seg-1', subjectId: 'seguranca_institucional', tag: 'Riscos', front: 'Como se relacionam Ativo, Ameaça, Vulnerabilidade e Risco?', back: 'Ameaça (causa potencial) explora uma Vulnerabilidade (fraqueza) em um Ativo (bem de valor), gerando Risco = Probabilidade × Impacto.' },
  { id: 'fc-seg-2', subjectId: 'seguranca_institucional', tag: 'Riscos', front: 'Quais as 4 estratégias clássicas de tratamento de riscos?', back: 'Evitar (cessar atividade), Mitigar/Reduzir (implantar controles), Transferir/Compartilhar (seguro/contrato) e Aceitar/Reter.' },
  { id: 'fc-seg-3', subjectId: 'seguranca_institucional', tag: 'Continuidade', front: 'Qual a diferença entre RTO e RPO na Continuidade de Negócios (BIA)?', back: 'RTO = tempo máximo aceitável de parada até restaurar o serviço. RPO = perda máxima aceitável de dados (define intervalo dos backups).' },
  { id: 'fc-seg-4', subjectId: 'seguranca_institucional', tag: 'Fraudes', front: 'Quais os 3 elementos do Triângulo da Fraude (Cressey) e qual a instituição controla diretamente?', back: 'Pressão, Oportunidade e Racionalização. A instituição controla diretamente a OPORTUNIDADE (via segregação de funções, alçadas e auditoria).' },
  { id: 'fc-seg-5', subjectId: 'seguranca_institucional', tag: 'Eng. Social', front: 'Diferencie Phishing, Spear Phishing, Vishing e Smishing.', back: 'Phishing: e-mail genérico fraudulento. Spear Phishing: altamente direcionado a um alvo. Vishing: golpe por voz/telefone. Smishing: golpe por SMS.' },
  { id: 'fc-seg-6', subjectId: 'seguranca_institucional', tag: 'Inteligência', front: 'Quais são as fases do Ciclo de Inteligência Corporativa?', back: 'Planejamento/Direcionamento → Coleta/Obtenção → Processamento → Análise/Produção → Disseminação e Feedback.' },

  // DIREITO PREVIDENCIÁRIO & RPPS (IPREV-MA / INSS)
  { id: 'fc-prev-1', subjectId: 'previdenciario', tag: 'Seguridade', front: 'Quais são os 3 pilares da Seguridade Social na CF/88 e quais exigem contribuição?', back: 'Saúde (universal, independe de contribuição), Assistência Social (a quem dela necessitar, independe de contribuição) e Previdência Social (caráter contributivo e filiação obrigatória).' },
  { id: 'fc-prev-2', subjectId: 'previdenciario', tag: 'RPPS / IPREV-MA', front: 'Qual a natureza jurídica do IPREV-MA e qual fundo ele administra?', back: 'Autarquia estadual com autonomia administrativa e financeira, gestora única do RPPS do Maranhão e do Fundo Estadual de Pensão e Aposentadoria (FEPA).' },
  { id: 'fc-prev-3', subjectId: 'previdenciario', tag: 'Pensão / Carência', front: 'Qual a carência da Pensão por Morte e do Auxílio-Doença comum no RGPS?', back: 'Pensão por Morte: independe de carência (0 contribuições). Auxílio por Incapacidade Temporária comum: 12 contribuições mensais (dispensada em acidente/doença grave lista).' },
  { id: 'fc-prev-4', subjectId: 'previdenciario', tag: 'Anterioridade', front: 'Qual o prazo da anterioridade nonagesimal para contribuições sociais da Seguridade (art. 195, § 6º CF)?', back: '90 dias contados da data da publicação da lei que as houver instituído ou modificado (não se aplica a anterioridade anual!).' },

  // HISTÓRIA E GEOGRAFIA DO MARANHÃO
  { id: 'fc-ma-1', subjectId: 'historia_geo_ma', tag: 'História MA', front: 'O que foi a França Equinocial (1612) e quem fundou São Luís?', back: 'Projeto colonial francês liderado por Daniel de La Touche (Senhor de La Ravardière), que fundou o Forte de São Luís em 1612 (em homenagem a Luís XIII); expulsos em 1615 pelos portugueses.' },
  { id: 'fc-ma-2', subjectId: 'historia_geo_ma', tag: 'História MA', front: 'Qual foi a causa central da Revolta de Beckman (1684) no Maranhão?', back: 'Insatisfação dos colonos com o monopólio da Companhia de Comércio do Maranhão (preços altos, falta de mão de obra africana) e com a proibição da escravização indígena defendida pelos jesuítas.' },
  { id: 'fc-ma-3', subjectId: 'historia_geo_ma', tag: 'História MA', front: 'Quem liderou a Balaiada (1838–1841) no Maranhão?', back: 'Revolta popular liderada por Manuel dos Anjos Ferreira ("o Balaio"), Raimundo Gomes (vaqueiro "Cara Preta") e Cosme Bento das Chagas (líder quilombola — "Negro Cosme").' },
  { id: 'fc-ma-4', subjectId: 'historia_geo_ma', tag: 'Geografia MA', front: 'Quais são os 3 principais biomas/domínios de transição no Maranhão e suas principais bacias genuínas?', back: 'Amazônia (Oeste), Cerrado (Sul — soja em Balsas) e Mata dos Cocais (Centro — babaçu), além de Manguezais/Lençóis no Litoral. Bacias genuinamente maranhenses: Itapecuru e Mearim.' },

  // DIREITO PENAL & PROCESSUAL CIVIL (TJ-MA / MP-MA)
  { id: 'fc-pcp-1', subjectId: 'penal_processual', tag: 'Crimes Adm.', front: 'Qual a diferença exata entre Concussão (art. 316 CP) e Corrupção Passiva (art. 317 CP)?', back: 'Concussão = EXIGIR vantagem indevida (imposição). Corrupção Passiva = SOLICITAR, RECEBER ou ACEITAR PROMESSA de vantagem indevida.' },
  { id: 'fc-pcp-2', subjectId: 'penal_processual', tag: 'CPC/2015', front: 'Como são contados os prazos processuais no CPC/2015 e qual o prazo dos Embargos de Declaração?', back: 'Contagem em DIAS ÚTEIS (art. 219). Recursos em geral = 15 dias úteis; Embargos de Declaração = 5 dias úteis (art. 1.023).' },
  { id: 'fc-pcp-3', subjectId: 'penal_processual', tag: 'Tutelas CPC', front: 'Qual a diferença entre Tutela de Urgência e Tutela de Evidência?', back: 'Urgência exige probabilidade do direito + perigo de dano/risco ao processo. Evidência DISPENSA perigo de dano (direito patente, ex.: tese vinculante ou abuso de defesa).' },
  { id: 'fc-pcp-4', subjectId: 'penal_processual', tag: 'CPP', front: 'O delegado de polícia pode arquivar o inquérito policial se não encontrar provas?', back: 'NÃO! Pelo art. 17 do CPP, o inquérito policial é indisponível: a autoridade policial não pode mandar arquivar autos de inquérito.' },

  // CONHECIMENTOS BANCÁRIOS / CONTROLE EXTERNO / TRÂNSITO
  { id: 'fc-cb-1', subjectId: 'conhecimentos_bancarios', tag: 'SFN', front: 'Diferencie CMN, BCB e CVM no Sistema Financeiro Nacional.', back: 'CMN = órgão normativo máximo (define diretrizes). BCB = supervisor e executor da política monetária/cambial. CVM = fiscaliza o mercado de valores mobiliários (ações, debêntures, fundos).' },
  { id: 'fc-cb-2', subjectId: 'conhecimentos_bancarios', tag: 'Pol. Monetária', front: 'O que o BCB faz no Open Market, Compulsório e Redesconto para frear a inflação?', back: 'Política contracionista: VENDE títulos públicos no Open Market, ELEVA a alíquota do compulsório e ELEVA a taxa de redesconto.' },
  { id: 'fc-cb-3', subjectId: 'conhecimentos_bancarios', tag: 'FGC', front: 'Qual é o limite ordinário de cobertura do FGC e quais produtos ele NÃO cobre?', back: 'R$ 250 mil por CPF/CNPJ e por conglomerado financeiro (teto de R$ 1 mi em 4 anos). NÃO cobre debêntures, ações, fundos, Tesouro Direto nem previdência.' },
  { id: 'fc-cb-4', subjectId: 'conhecimentos_bancarios', tag: 'Lavagem', front: 'Quais são as 3 fases da lavagem de dinheiro (Lei 9.613/98)?', back: '1. Colocação (inserção/smurfing) → 2. Ocultação (camadas/offshores) → 3. Integração (retorno com aparência lícita). Comunicação ao COAF é sigilosa!' },

  { id: 'fc-ce-1', subjectId: 'controle_externo', tag: 'TCE-MA', front: 'Qual a diferença entre Parecer Prévio e Julgamento de Contas pelos Tribunais de Contas (art. 71 CF)?', back: 'Contas do Chefe do Executivo (Governador/Prefeito): TCE emite PARECER PRÉVIO (julgamento político cabe ao Legislativo). Demais administradores/ordenadores: TCE JULGA diretamente as contas.' },
  { id: 'fc-ce-2', subjectId: 'controle_externo', tag: 'PCASP', front: 'Quais são as 3 naturezas de informação do PCASP e suas classes?', back: 'Patrimonial (Classes 1–4: Ativo, Passivo/PL, VPD, VPA), Orçamentária (Classes 5–6) e de Controle (Classes 7–8).' },
  { id: 'fc-ce-3', subjectId: 'controle_externo', tag: 'CASP', front: 'Qual demonstração pública apura o Superávit Financeiro e qual apura VPA − VPD?', back: 'Superávit Financeiro (Ativo Fin. − Passivo Fin.) = Balanço Patrimonial. Resultado Patrimonial (VPA − VPD) = DVP.' },
  { id: 'fc-ce-4', subjectId: 'controle_externo', tag: 'Auditoria', front: 'Quais são os 4 elementos do Achado de Auditoria (CCCE)?', back: 'Critério (como deve ser/norma), Condição (como está na realidade), Causa (por que ocorreu) e Efeito (consequência/dano).' },

  { id: 'fc-tr-1', subjectId: 'legislacao_transito', tag: 'CTB', front: 'Quais são os prazos de validade da CNH e o teto de pontuação em 12 meses (Lei 14.071/20)?', back: 'Validade: 10 anos (<50), 5 anos (50–69), 3 anos (≥70). Pontos p/ suspensão: 20 pts (≥2 gravíssimas), 30 pts (1 gravíssima) ou 40 pts (zero gravíssima ou EAR).' },
  { id: 'fc-tr-2', subjectId: 'legislacao_transito', tag: 'CTB', front: 'Qual a pontuação de cada infração no art. 259 do CTB?', back: 'Gravíssima = 7 pontos • Grave = 5 pontos • Média = 4 pontos • Leve = 3 pontos.' },
  { id: 'fc-tr-3', subjectId: 'legislacao_transito', tag: 'CTB', front: 'Diferencie Penalidades (art. 256) de Medidas Administrativas (art. 269).', back: 'Medidas Adm. quase sempre começam com R/T (Retenção, Remoção, Recolhimento, Transbordo). Penalidades: advertência, multa, suspensão, cassação e curso de reciclagem.' },
  { id: 'fc-tr-4', subjectId: 'legislacao_transito', tag: 'CTB', front: 'Quem julga o recurso administrativo de multa em 1ª e 2ª instância estadual?', back: '1ª instância: JARI (Junta Administrativa de Recursos de Infrações). 2ª instância estadual: CETRAN. Prazo decadencial da Notificação de Autuação: 30 dias.' },

  // IBGE (CONHECIMENTOS TÉCNICOS & GEOGRAFIA)
  { id: 'fc-ibge-1', subjectId: 'ibge_tecnicos', tag: 'Território', front: 'O que é Setor Censitário e qual a diferença para Área de Ponderação?', back: 'Setor Censitário é a menor unidade territorial de coleta (área contínua percorrida por 1 agente). Área de Ponderação é o agrupamento de setores contíguos para divulgação de resultados da amostra.' },
  { id: 'fc-ibge-2', subjectId: 'ibge_tecnicos', tag: 'Sigilo', front: 'O que garante a Lei nº 5.534/1968 sobre os dados coletados pelo IBGE?', back: 'Prestação obrigatória pelo cidadão/empresa e sigilo absoluto: dados não servem como prova fiscal, administrativa ou judicial.' },
  { id: 'fc-ibge-5', subjectId: 'ibge_tecnicos', tag: 'Domicílios', front: 'Diferencie Domicílio Particular Permanente, Improvisado e Coletivo no Censo.', back: 'Permanente = construído p/ moradia (ocupado/vago/uso ocasional). Improvisado = loja/tenda/carroça servindo de moradia. Coletivo = hotel, quartel, hospital, presídio.' },
  { id: 'fc-ibge-6', subjectId: 'ibge_tecnicos', tag: 'Índices', front: 'Qual a diferença de faixa de renda entre IPCA e INPC?', back: 'IPCA (inflação oficial do Brasil): famílias de 1 a 40 salários mínimos. INPC: famílias de 1 a 5 salários mínimos.' },
  { id: 'fc-ibge-3', subjectId: 'geografia_geral', tag: 'Cartografia', front: 'Como calcular distância real com Escala Numérica (ex.: 1:50.000)?', back: 'E = d / D (distância no mapa / distância real). Na escala 1:50.000, 1 cm no mapa = 50.000 cm = 500 m = 0,5 km.' },
  { id: 'fc-ibge-4', subjectId: 'geografia_geral', tag: 'Regionalização', front: 'Na divisão oficial do IBGE, a qual região pertence o Maranhão e a qual pertence o Tocantins?', back: 'Maranhão = Região Nordeste; Tocantins = Região Norte (a divisão oficial do IBGE respeita divisas estaduais, diferente dos complexos geoeconômicos).' },
  { id: 'fc-ibge-7', subjectId: 'geografia_geral', tag: 'Fusos', front: 'Quantos fusos horários oficiais o Brasil possui e qual o do Maranhão?', back: '4 fusos, todos a oeste de Greenwich: -2h (ilhas), -3h (Brasília e todo o Nordeste, incluindo MA), -4h (MT/MS/RO/RR/AM leste) e -5h (AC/AM oeste).' },
  { id: 'fc-ibge-8', subjectId: 'geografia_geral', tag: 'Projeções', front: 'Diferencie Projeção de Mercator e Projeção de Peters.', back: 'Mercator (conforme): preserva ângulos/formas, mas distorce áreas nos polos. Peters (equivalente): preserva proporção real das áreas, mas alonga/distorce formas.' },
];

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    id: 'cs-8112',
    subjectId: 'direito',
    title: 'Tabela de Ouro — Prazos da Lei nº 8.112/1990',
    subtitle: 'Decoreba essencial cobrada em Direito Administrativo e Cidadania',
    rows: [
      { label: 'Posse', value: '30 dias', tip: 'Contados da publicação do ato de provimento (se não tomar: ato sem efeito)' },
      { label: 'Exercício', value: '15 dias', tip: 'Contados da posse (se não entrar: exoneração de ofício!)' },
      { label: 'Estágio Probatório / Estabilidade', value: '36 meses (3 anos)', tip: 'Avaliação especial de desempenho obrigatória (CF art. 41)' },
      { label: 'Prescrição — Advertência', value: '180 dias', tip: 'Art. 142, III — contados do conhecimento do fato' },
      { label: 'Prescrição — Suspensão', value: '2 anos', tip: 'Suspensão máxima de 90 dias (conversível em multa 50%/dia)' },
      { label: 'Prescrição — Demissão / Cassação', value: '5 anos', tip: 'Art. 142, I — também vale para destituição de cargo em comissão' },
      { label: 'Ausências sem prejuízo (art. 97)', value: '1d sangue | 2d eleitor | 8d gala/nojo', tip: 'Casamento ou falecimento de cônjuge, pais, filhos, irmãos' },
    ],
  },
  {
    id: 'cs-orcamento',
    subjectId: 'orcamentaria_financeira',
    title: 'Tabela de Ouro — AFO, LRF e Lei nº 14.133/2021',
    subtitle: 'Prazos constitucionais, limites fiscais e modalidades',
    rows: [
      { label: 'PPA (4 anos)', value: 'Envio: 31/08 | Devol.: 22/12', tip: 'Vigora do 2º ano do mandato ao 1º ano do mandato seguinte' },
      { label: 'LDO (Anual)', value: 'Envio: 15/04 | Devol.: 17/07', tip: 'Sessão legislativa não é interrompida sem aprovação da LDO' },
      { label: 'LOA (Anual)', value: 'Envio: 31/08 | Devol.: 22/12', tip: 'Orçamento Fiscal + Seguridade Social + Investimento das Estatais' },
      { label: 'LRF — Pessoal União (50% RCL)', value: '40,9% Exec | 6% Jud | 2,5% Leg | 0,6% MPU', tip: 'RREO = bimestral (30d); RGF = quadrimestral (30d)' },
      { label: 'Modalidades Lei 14.133/2021', value: 'Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo', tip: 'Extintas: Tomada de Preços e Convite' },
      { label: 'Estrutura BCB (LC 179/2021)', value: 'OGU (Adm.) + OAM (Autoridade Monetária)', tip: 'Autarquia especial sem vinculação a Ministério' },
    ],
  },
  {
    id: 'cs-logica',
    subjectId: 'rlm',
    title: 'Tabela de Ouro — Equivalências Lógicas & Fórmulas Financeiras',
    subtitle: 'Consulte em segundos para gabaritar RLM',
    rows: [
      { label: 'Equivalências de P → Q', value: '~Q → ~P  ou  ~P ∨ Q', tip: 'Contrapositiva ou "Neymar"' },
      { label: 'Negação de P → Q', value: 'P ∧ ~Q', tip: 'Regra do "Mané": mantém 1ª E nega 2ª' },
      { label: 'Leis de De Morgan', value: '~(P ∧ Q) ≡ ~P ∨ ~Q  |  ~(P ∨ Q) ≡ ~P ∧ ~Q', tip: 'Nega tudo e inverte E ↔ OU' },
      { label: 'Juros Compostos', value: 'M = C · (1 + i)^t', tip: 'Taxa equivalente: (1+ia) = (1+im)^12' },
      { label: 'Equação de Fisher (Taxa Real)', value: '(1 + i_ap) = (1 + i_real) · (1 + inflação)', tip: 'Nunca apenas subtraia as porcentagens!' },
      { label: 'SAC vs. Price', value: 'SAC: A = PV/n (P decresce) | Price: P constante', tip: 'No SAC a prestação cai por valor fixo igual a A × i' },
    ],
  },
  {
    id: 'cs-logistica',
    subjectId: 'logistica_patrimonial',
    title: 'Tabela de Ouro — Estoques, Patrimônio e Arquivologia',
    subtitle: 'Fórmulas e classificações de alta recorrência na FGV',
    rows: [
      { label: 'Ponto de Pedido (PP)', value: 'PP = (C × TR) + ES', tip: 'Consumo médio × Tempo de Reposição + Estoque de Segurança' },
      { label: 'Depreciação Linear Anual', value: '(Valor Bruto − Valor Residual) / Vida Útil', tip: 'Terrenos e obras de arte não depreciam' },
      { label: 'Curva ABC', value: 'A: poucos itens, alto valor | C: muitos itens, baixo valor', tip: 'Foco gerencial rigoroso na Classe A' },
      { label: 'Bens Inservíveis', value: 'Ocioso | Recuperável (≤50%) | Antieconômico | Irrecuperável (>50%)', tip: 'Decreto nº 9.373/2018' },
      { label: 'Graus de Sigilo (LAI)', value: 'Ultrassecreto 25a | Secreto 15a | Reservado 5a', tip: 'Lei nº 12.527/2011, art. 24' },
    ],
  },
  {
    id: 'cs-iprev-ma',
    subjectId: 'previdenciario',
    title: 'Tabela de Ouro — IPREV-MA, RPPS & Lei Estadual nº 6.107/94',
    subtitle: 'Prazos e regras essenciais do Concurso Unificado do Maranhão',
    rows: [
      { label: 'Gestão RPPS/MA', value: 'IPREV-MA (Autarquia) + FEPA (Fundo)', tip: 'Autarquia gestora única do Regime Próprio estadual' },
      { label: 'Posse & Exercício (Lei 6.107/94)', value: 'Posse: 30d (+30d) | Exercício: 15d', tip: 'Diferente da 8.112 federal, na 6.107/94 a posse é prorrogável por mais 30 dias!' },
      { label: 'Anterioridade Nonagesimal', value: '90 dias da publicação da lei', tip: 'Art. 195, § 6º CF/88 — contribuições sociais não seguem anterioridade anual' },
      { label: 'Carência — Auxílio-Doença vs. Pensão', value: 'Auxílio: 12 meses | Pensão: 0 meses', tip: 'Pensão por morte e salário-família independem de carência' },
    ],
  },
  {
    id: 'cs-ma-tribunais',
    subjectId: 'historia_geo_ma',
    title: 'Tabela de Ouro — Maranhão (História/Geo) & Prazos CPC/Penal',
    subtitle: 'Datas decisivas do Maranhão + crimes e prazos para TJ-MA / MP-MA',
    rows: [
      { label: 'Cronologia Histórica MA', value: '1612 França Equinocial | 1684 Beckman | 1838 Balaiada', tip: 'Adesão do Maranhão à Independência ocorreu apenas em 1823' },
      { label: 'Biomas & Bacias MA', value: 'Amazônia + Cerrado + Cocais | Itapecuru e Mearim', tip: 'Bacias genuinamente maranhenses; Tocantins e Parnaíba são interestaduais' },
      { label: 'Concussão vs. Corrupção Passiva', value: 'Concussão: EXIGIR | Corrupção: SOLICITAR/RECEBER', tip: 'Arts. 316 e 317 do Código Penal' },
      { label: 'Prazos CPC/2015', value: '15 dias úteis (geral) | 5 dias úteis (Embargos)', tip: 'Contagem exclusiva em dias úteis (art. 219 CPC)' },
    ],
  },
  {
    id: 'cs-ibge-apm',
    subjectId: 'ibge_tecnicos',
    title: 'Tabela de Ouro — IBGE (APM / Técnico): Sigilo, Ética & Escalas',
    subtitle: 'Regras campeãs de cobrança da FGV e IBFC nas provas do IBGE',
    rows: [
      { label: 'Sigilo Estatístico (Lei 5.534/68)', value: 'Obrigatório + Sigilo Absoluto', tip: 'Não serve como prova fiscal, administrativa ou judicial' },
      { label: 'Comissão de Ética do IBGE', value: 'Penalidade: Censura', tip: 'Aplica-se a efetivos e temporários (dentro ou fora do cargo)' },
      { label: 'Censo vs. PNAD Contínua', value: 'Censo = Universal | PNAD = Amostral', tip: 'Censo cobre 100% dos domicílios; PNAD usa amostra contínua' },
      { label: 'Escalas (1 cm no mapa)', value: '1:50.000 = 500 m | 1:100.000 = 1 km', tip: 'Basta cortar 5 zeros do denominador para achar em km!' },
    ],
  },
  {
    id: 'cs-portugues',
    subjectId: 'portugues',
    title: 'Tabela de Ouro — Português (Crase, Colocação Pronominal & Coesão)',
    subtitle: 'Regras rápidas de bolso que decidem questões da FGV, FCC e Cebraspe',
    rows: [
      { label: 'Crase PROIBIDA', value: 'Verbo • Masculino • Pron. indefinido • Repetidas', tip: 'Ex.: a partir, a pé, a cada, cara a cara, de segunda a sexta' },
      { label: 'Crase OBRIGATÓRIA', value: 'Loc. adv. fem. • Horas exatas • À moda de', tip: 'Ex.: às pressas, às 14h, à vista, bife à milanesa' },
      { label: 'Próclise Obrigatória', value: 'Negação • Advérbio • Pron. rel./indef./interr.', tip: 'Ex.: Não se esqueça; Tudo me parecia claro' },
      { label: 'Mas vs. Mais', value: 'Mas = porém (advers.) | Mais = intensidade/soma', tip: 'Substitua "mas" por "porém" para testar na hora' },
    ],
  },
  {
    id: 'cs-tecnologia',
    subjectId: 'tecnologia',
    title: 'Tabela de Ouro — SQL, Segurança da Informação, LGPD & IA',
    subtitle: 'Sintaxe essencial, tríade CID, malware e conceitos de IA Generativa',
    rows: [
      { label: 'SQL DDL vs. DML vs. DCL', value: 'DDL: CREATE/DROP | DML: SELECT/INSERT | DCL: GRANT', tip: 'TCL controla transações ACID (COMMIT, ROLLBACK)' },
      { label: 'Ordem Lógica SQL', value: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER', tip: 'WHERE filtra linhas; HAVING filtra grupos agregados' },
      { label: 'Normalização (1FN–3FN)', value: '1FN: atômico | 2FN: s/ dep. parcial | 3FN: s/ transitiva', tip: '2FN exige chave primária composta para fazer sentido' },
      { label: 'Backup 3-2-1 & Ransomware', value: '3 cópias • 2 mídias • 1 offline/externa', tip: 'Ransomware sequestra dados com criptografia' },
    ],
  },
  {
    id: 'cs-cidadania',
    subjectId: 'cidadania',
    title: 'Tabela de Ouro — Ética (Dec. 1.171), 8.112 & Improbidade (8.429)',
    subtitle: 'Penalidades, prazos de prescrição e exigência de dolo específico',
    rows: [
      { label: 'Comissão de Ética (Dec. 1.171)', value: 'ÚNICA pena: Censura', tip: 'Parecer assinado por todos os integrantes' },
      { label: 'Improbidade (Lei 14.230/21)', value: 'Exige DOLO específico (fim da culpa!)', tip: 'Art. 11 (Princípios): rol TAXATIVO e sem suspensão política' },
      { label: 'Prescrição Improbidade', value: '8 anos da ocorrência do fato', tip: 'Ou do término do exercício em infrações permanentes' },
      { label: 'Prescrição Penalidade 8.112', value: 'Adv: 180d | Susp: 2 anos | Dem: 5 anos', tip: 'Conta da ciência do fato pela autoridade instauradora' },
    ],
  },
  {
    id: 'cs-gestao-publica',
    subjectId: 'gestao_publica',
    title: 'Tabela de Ouro — Gestão Pública, PDCA, SWOT & Governança',
    subtitle: 'Mecanismos do Decreto 9.203/2017 e ferramentas estratégicas',
    rows: [
      { label: 'Governança (Dec. 9.203/17)', value: 'Liderança • Estratégia • Controle', tip: 'Avaliar, direcionar e monitorar para gerar valor público' },
      { label: 'Matriz SWOT / FOFA', value: 'Interno: Força/Fraqueza | Externo: Oport./Ameaça', tip: 'Mudança de lei = fator externo (Oportunidade ou Ameaça)' },
      { label: 'Ciclo PDCA', value: 'Plan → Do → Check → Act', tip: 'Check = comparar resultados com as metas planejadas' },
      { label: 'Desconc. vs. Descentr.', value: 'Desconc.: órgãos (mesma PJ) | Descentr.: outra PJ', tip: 'Desconcentração cria hierarquia; Descentralização vinculação' },
    ],
  },
  {
    id: 'cs-gestao-pessoas',
    subjectId: 'gestao_pessoas',
    title: 'Tabela de Ouro — Gestão de Pessoas, CHA, Herzberg & Avaliação',
    subtitle: 'Competências, motivação e vieses avaliativos cobrados em prova',
    rows: [
      { label: 'Modelo CHA', value: 'C = saber | H = saber fazer | A = querer fazer', tip: 'Atitude envolve valores, postura e predisposição' },
      { label: 'Herzberg (Dois Fatores)', value: 'Higiênicos (salário/ambiente) ≠ Motivac. (realização)', tip: 'Higiênicos apenas evitam insatisfação!' },
      { label: 'Efeito Halo / Horn', value: '1 traço contamina todas as notas', tip: 'Tendência central = dar sempre notas médias' },
      { label: 'Modelos Adm. Pública', value: 'Patrimonialista → Burocrática → Gerencial (NGP)', tip: 'NGP foca em resultados e cidadão-usuário' },
    ],
  },
  {
    id: 'cs-seguranca',
    subjectId: 'seguranca_institucional',
    title: 'Tabela de Ouro — Segurança Institucional, LAI, PCN & Incêndio',
    subtitle: 'Prazos de sigilo, métricas RTO/RPO e classes de extintores',
    rows: [
      { label: 'LAI — Prazo de Resposta', value: '20 dias (+ 10 dias justificados)', tip: 'Lei nº 12.527/2011, art. 11' },
      { label: 'LAI — Prazos de Sigilo', value: 'Ultrassecreto: 25a | Secreto: 15a | Reserv.: 5a', tip: 'Ultrassecreto prorrogável 1 vez por até igual período' },
      { label: 'RTO vs. RPO (PCN)', value: 'RTO = tempo máx. fora | RPO = perda máx. dados', tip: 'RPO define a frequência mínima dos backups' },
      { label: 'Extintores Classes A/B/C', value: 'A: sólidos (água) | B: líquidos | C: elétrico (CO₂)', tip: 'NUNCA jogue água em equipamento energizado (Classe C)!' },
    ],
  },
  {
    id: 'cs-bancarios',
    subjectId: 'conhecimentos_bancarios',
    title: 'Tabela de Ouro — SFN, Selic, FGC, Garantias & Lavagem (COAF)',
    subtitle: 'Resumo completo para Banco Central e Banco do Brasil',
    rows: [
      { label: 'Órgão Normativo Máximo', value: 'CMN (define meta de inflação)', tip: 'BCB/COPOM executa e persegue a meta ajustando a Selic' },
      { label: 'Pol. Monet. Contracionista', value: '↑ Compulsório • ↑ Redesconto • VENDE títulos', tip: 'Retira moeda de circulação para conter a inflação' },
      { label: 'FGC — Limite Ordinário', value: 'R$ 250 mil/CPF/conglomerado (teto R$ 1 mi / 4a)', tip: 'Cobre CDB/RDB/LCI/LCA/Poupança; NÃO cobre Debêntures/Tesouro' },
      { label: 'Lavagem de Dinheiro (COI)', value: 'Colocação → Ocultação → Integração', tip: 'Comunicação ao COAF em sigilo (proibido avisar cliente)' },
    ],
  },
  {
    id: 'cs-penal-proc',
    subjectId: 'penal_processual',
    title: 'Tabela de Ouro — Penal Funcional, CPC Prazos & Inquérito (CPP)',
    subtitle: 'Crimes do art. 312–327 CP, recursos cíveis e características do IP',
    rows: [
      { label: 'Peculato vs. Concussão', value: 'Peculato: apropriar/desviar | Concussão: EXIGIR', tip: 'Corrupção passiva: solicitar, receber ou aceitar promessa' },
      { label: 'Súmula 599 do STJ', value: 'Insignificância NÃO cabe em crimes contra Adm.', tip: 'Tutela-se a moralidade administrativa' },
      { label: 'Prazos CPC vs. CPP', value: 'CPC: dias ÚTEIS (15d; ED 5d) | CPP: CORRIDOS', tip: 'Fazenda Pública e MP têm prazo em dobro no CPC' },
      { label: 'Inquérito Policial (D-I-S-E-I)', value: 'Dispensável, Inquisit., Sigiloso, Escrito, Indisp.', tip: 'Delegado NÃO pode arquivar o IP (art. 17 CPP)' },
    ],
  },
  {
    id: 'cs-controle',
    subjectId: 'controle_externo',
    title: 'Tabela de Ouro — Controle Externo, PCASP & Auditoria (TCE-MA)',
    subtitle: 'Arts. 70–75 CF/88, balanços públicos e elementos do achado',
    rows: [
      { label: 'Contas do Presidente / Gov.', value: 'TC aprecia (parecer prévio) | Legislativo JULGA', tip: 'Demais administradores: TC julga diretamente (art. 71, II)' },
      { label: 'PCASP — Naturezas', value: '1–4 Patrimonial | 5–6 Orçam. | 7–8 Controle', tip: 'DVP confronta VPA (classe 4) e VPD (classe 3)' },
      { label: 'Achado de Auditoria (CCCE)', value: 'Critério • Condição • Causa • Efeito', tip: 'Critério = norma; Condição = realidade encontrada' },
      { label: 'Superávit Financeiro', value: 'Ativo Financeiro − Passivo Financeiro (BP)', tip: 'Fonte de crédito suplementar/especial (Lei 4.320)' },
    ],
  },
  {
    id: 'cs-transito',
    subjectId: 'legislacao_transito',
    title: 'Tabela de Ouro — CTB (Lei 9.503/97 & Lei 14.071/2020)',
    subtitle: 'Pontuação, validade da CNH, penalidades e medidas administrativas',
    rows: [
      { label: 'Pontos por Infração', value: 'Gravíss. 7 • Grave 5 • Média 4 • Leve 3', tip: 'Art. 259 do CTB' },
      { label: 'Suspensão (12 meses)', value: '20 (2+ Gv) • 30 (1 Gv) • 40 (0 Gv ou EAR)', tip: 'Art. 261 CTB — EAR sempre tem limite de 40 pts' },
      { label: 'Validade da CNH', value: '<50a: 10a | 50–69a: 5a | 70+a: 3a', tip: 'Toxicológico C/D/E a cada 2 anos e 6 meses (<70a)' },
      { label: 'Medida Adm. vs. Penalidade', value: 'R/T = Medida (Retenção/Remoção/Transbordo)', tip: 'Multa, advertência, suspensão e cassação = Penalidades' },
    ],
  },
  {
    id: 'cs-geografia',
    subjectId: 'geografia_geral',
    title: 'Tabela de Ouro — Cartografia, Fusos, Regionalização & Biomas',
    subtitle: 'Essencial para gabaritar Geografia no IBGE (APM e Recenseador)',
    rows: [
      { label: 'Escalas (Corte 5 zeros = km)', value: '1:50k = 0,5 km | 1:250k = 2,5 km | 1:1M = 10 km', tip: 'Denominador menor = escala MAIOR = mais detalhes' },
      { label: 'Mercator vs. Peters', value: 'Mercator: forma (conforme) | Peters: área (equiv.)', tip: 'Latitude = Equador (N/S); Longitude = Greenwich (L/O)' },
      { label: '4 Fusos do Brasil (Oeste)', value: '-2h ilhas • -3h Brasília/MA • -4h MT/AM • -5h AC', tip: 'Maranhão fica 100% no horário oficial de Brasília (-3h)' },
      { label: 'Divisão IBGE (2017)', value: '5 Grandes • 133 Intermediárias • 510 Imediatas', tip: 'Maior bacia totalmente BR: Tocantins-Araguaia' },
    ],
  },
];
