import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado BCB (Técnico do Banco Central, Edital 02/2026, FGV):
 * Gestão Logística e Patrimonial (log-1..log-4), Gestão Orçamentária e
 * Financeira (gof-1..gof-5) e Segurança Institucional (seg-1..seg-4).
 * Cada tópico tem seções específicas do edital, exemplo estilo FGV resolvido,
 * pegadinha da banca e 4 atividades de fixação próprias.
 */
export const BCB_DEEP_LOGISTICA_ORC_SEG: IbgeDeepContentMap = {
  'log-1': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Recursos materiais × patrimoniais: o critério é a natureza do bem',
        body: `A administração de materiais busca disponibilizar o item certo, na quantidade certa, no local e momento certos, ao menor custo total — sem transformar economia em ruptura. Recursos materiais são os bens de consumo que sustentam a operação (papel, toner, reagentes, peças de reposição); recursos patrimoniais são os bens permanentes que compõem o ativo imobilizado (mobiliário, equipamentos, veículos, imóveis). A fronteira clássica no setor público: material de consumo tem duração provável de até dois anos, perde identidade física com o uso ou é frágil/perecível; material permanente dura mais de dois anos e mantém a identidade. Um notebook é permanente; a bateria de reposição consumida no reparo tende a ser consumo. Classificar errado contamina tudo: item permanente tratado como consumo escapa do tombamento e do controle patrimonial; consumo tratado como permanente infla o imobilizado e gera depreciação indevida.`,
        keyPoints: ['Consumo: ≤ 2 anos, perde identidade ou perecível. Permanente: > 2 anos, mantém identidade.', 'Objetivo: item/quantidade/local/momento certos ao menor custo total, não ao menor preço isolado.'],
      },
      {
        heading: 'Nível de serviço: atendimento, pontualidade e flexibilidade têm custo',
        body: `Nível de serviço mede o quanto o suprimento atende quem requisita: percentual de pedidos atendidos integralmente e no prazo, sem ruptura. O edital destaca três dimensões. Atendimento é a capacidade de suprir a demanda (quantidade e variedade); pontualidade é cumprir o prazo prometido de entrega ao usuário interno; flexibilidade é absorver variação de demanda, urgência ou mudança de especificação sem colapso. Elevar o nível de serviço custa: mais estoque de segurança, fornecedores mais rápidos (e caros), frete emergencial. Por isso a gestão racional não busca 100% a qualquer preço para todo item: item crítico para a operação do BCB justifica nível altíssimo; item trivial e substituível aceita nível menor. A FGV explora esse trade-off: alternativa que promete nível máximo com estoque mínimo e custo mínimo simultaneamente é, em regra, falsa.`,
        keyPoints: ['Nível de serviço = atendimento + pontualidade + flexibilidade.', 'Subir o nível de serviço eleva custo de estoque/frete: é trade-off, não almoço grátis.', 'Item crítico merece nível maior que item trivial substituível.'],
      },
      {
        heading: 'Ética na administração de materiais: isonomia e segregação',
        body: `Quem compra com dinheiro público não é dono do dinheiro: é agente. Ética aqui é operacional, não discurso. Significa tratar fornecedores com isonomia (mesma informação, mesmo prazo, mesmo critério), não direcionar especificação para marca sem justificativa técnica, não aceitar brindes ou favores que comprometam a imparcialidade, guardar sigilo das propostas até a abertura, não vazar preço de referência para um concorrente e não fracionar compra para fugir de licitação. O controle estrutural é a segregação de funções: quem requisita não é quem compra, quem compra não é quem recebe e atesta, quem atesta não é quem paga. Quando a mesma pessoa percorre o ciclo inteiro, some a conferência independente e nasce a oportunidade de fraude — tema que reaparece em gof-5 e seg-3. Conflito de interesses (parente na empresa fornecedora, por exemplo) deve ser declarado e afasta o agente da decisão.`,
        keyPoints: ['Isonomia, sem direcionamento de marca sem justificativa, sem brindes, sigilo das propostas.', 'Segregação: requisitar ≠ comprar ≠ receber/atesta ≠ pagar.', 'Fracionar para fugir de licitação é ilícito, não "agilidade".'],
        callout: 'Na prova, "agilizar aceitando presente do fornecedor" ou "indicar a marca conhecida" são sempre condutas erradas, mesmo com boa intenção declarada.',
      },
      {
        heading: 'Previsão da demanda: métodos qualitativos e quantitativos',
        body: `Prever demanda é estimar consumo futuro para dimensionar compra e estoque. Métodos qualitativos usam julgamento: opinião de especialistas, método Delphi (rodadas anônimas de especialistas até convergência) e pesquisa junto aos usuários; servem quando não há histórico (item novo, mudança de processo). Métodos quantitativos usam série histórica: média móvel simples (média dos últimos n períodos — estável, mas reage devagar), média móvel ponderada (peso maior aos períodos recentes), suavização exponencial e projeção de tendência/sazonalidade. Na suavização, a previsão nova corrige a anterior por uma fração alfa do erro observado: alfa perto de 1 reage rápido e oscila muito; alfa perto de 0 é estável e lento. Erro de previsão não é vergonha — é insumo: viés persistente (sempre acima ou sempre abaixo) indica método ou premissa errada, e a variabilidade do erro alimenta o estoque de segurança.`,
        keyPoints: ['Sem histórico: qualitativo (Delphi, especialistas). Com histórico: média móvel, ponderada, suavização.', 'Alfa alto = reação rápida e instável; alfa baixo = estável e lento.', 'Viés persistente de previsão pede troca de método/premissa.'],
        codeBlock: `SUAVIZAÇÃO EXPONENCIAL
P(t+1) = P(t) + alfa x (R(t) - P(t))     0 < alfa < 1
Ex.: P=100, real=120, alfa=0,3
P nova = 100 + 0,3 x (120-100) = 100 + 6 = 106

MÉDIA MÓVEL SIMPLES (n=3): (90 + 110 + 100) / 3 = 100`,
      },
      {
        heading: 'Reposição: ponto de pedido, estoque de segurança e lote econômico',
        body: `No sistema de revisão contínua (ponto de pedido), acompanha-se o saldo e dispara-se a compra quando ele atinge o ponto de pedido: consumo esperado durante o tempo de reposição (lead time) mais o estoque de segurança. O estoque de segurança (mínimo) é o colchão contra variação de consumo e atraso do fornecedor; dimensioná-lo é equilibrar custo de falta (ruptura, parada) e custo de manter (capital parado, armazenagem, obsolescência). O estoque máximo é o segurança mais o lote de compra. Já o lote econômico de compra (LEC, fórmula de Wilson) equilibra custo de pedir (processo, frete, recebimento — cai quando o lote cresce) e custo de armazenar (sobe com o lote): o ótimo é onde os dois se igualam. Na administração pública, o LEC é referência de planejamento, mas a compra real ainda obedece a licitação, orçamento e registro de preços — não se compra "o lote ótimo" fora do procedimento legal.`,
        keyPoints: ['PP = consumo médio × lead time + estoque de segurança.', 'Estoque máximo = estoque de segurança + lote de compra.', 'LEC equilibra custo de pedir × custo de armazenar.'],
        codeBlock: `PONTO DE PEDIDO E LOTE ECONÔMICO
PP = (Consumo médio x Lead time) + Estoque de segurança
Ex.: 30 un/dia x 5 dias + 50 = 150 + 50 = 200 un
Estoque máximo = ES + lote = 50 + 400 = 450 un

LEC = raiz( 2 x D x Cp / Cm )
D=demanda anual  Cp=custo por pedido  Cm=custo de manter un/ano
Ex.: D=8.000, Cp=R$ 250, Cm=R$ 40
LEC = raiz(2 x 8.000 x 250 / 40) = raiz(100.000) = 316 un (aprox.)`,
      },
      {
        heading: 'Compras públicas e economicidade: pregão, registro de preços, seleção',
        body: `No setor público, comprar é licitar (Lei nº 14.133/2021), salvo dispensa ou inexigibilidade fundamentadas. Modalidades (art. 28): pregão, concorrência, concurso, leilão e diálogo competitivo. O pregão é obrigatório para bens e serviços comuns — aqueles cujos padrões de desempenho e qualidade podem ser objetivamente definidos pelo edital — com critério de menor preço ou maior desconto; o pregão eletrônico é a forma preferencial, por ampliar competição e transparência. O sistema de registro de preços (SRP) registra preços de fornecedores para contratações futuras e repetidas, sem obrigação de comprar tudo de uma vez: ideal para demanda frequente e incerta. Selecionar fornecedor envolve habilitação (jurídica, fiscal, técnica, econômico-financeira) e julgamento objetivo das propostas conforme o edital. Economicidade não é menor preço bruto: é melhor relação custo-benefício no ciclo de vida — durabilidade, manutenção, consumo de energia, descarte. Comprar o mais barato que quebra em três meses é antieconômico.`,
        keyPoints: ['Pregão: bens/serviços comuns, menor preço ou maior desconto; eletrônico é preferencial.', 'SRP: preços registrados para compras futuras repetidas, sem compra imediata total.', 'Economicidade = custo-benefício no ciclo de vida, não menor preço isolado.'],
      },
    ],
    glossary: [
      { term: 'Ponto de pedido', definition: 'Saldo de estoque que dispara nova compra na revisão contínua: consumo no lead time mais estoque de segurança.', example: 'Consumo 30/dia, lead time 5 dias, segurança 50: pede ao atingir 200 unidades.' },
      { term: 'Estoque de segurança', definition: 'Colchão mínimo contra variação de consumo e atraso de fornecedor; protege o nível de serviço.', example: 'Item crítico mantém segurança maior que item trivial substituível.' },
      { term: 'Lote econômico de compra (LEC)', definition: 'Quantidade que minimiza a soma do custo de pedir com o custo de armazenar.', example: 'Lotes grandes reduzem pedidos, mas elevam capital parado e armazenagem.' },
      { term: 'Nível de serviço', definition: 'Grau de atendimento ao requisitante: atendimento, pontualidade e flexibilidade, sem ruptura.', example: '98% dos pedidos atendidos integralmente e no prazo.' },
      { term: 'Sistema de registro de preços', definition: 'Registro de preços de fornecedores para contratações futuras e repetidas, conforme a necessidade.', example: 'Ata para material de expediente consumido ao longo do ano.' },
    ],
    concreteExample: {
      title: 'FGV: quando pedir toner sem deixar a área parar',
      scenario: 'Uma unidade do BCB consome em média 30 cartuchos por dia. O fornecedor leva 5 dias entre pedido e entrega. Para absorver variação de consumo e atraso, definiu-se estoque de segurança de 50 cartuchos. O lote usual de compra é de 400. Hoje o saldo é de 210 cartuchos. Pergunta-se: já é hora de pedir? Qual o estoque máximo?',
      resolution: 'Passo 1 — ponto de pedido: PP = consumo médio × lead time + estoque de segurança = 30 × 5 + 50 = 150 + 50 = 200 cartuchos. Passo 2 — decisão: o saldo atual (210) ainda está acima do PP (200), logo ainda não dispara o pedido; ao cair a 200, pede-se. Passo 3 — estoque máximo = estoque de segurança + lote = 50 + 400 = 450 cartuchos (teto esperado logo após o recebimento, se o consumo no lead time for o previsto). Erro típico: somar o lote ao PP (200 + 400 = 600) ou esquecer o estoque de segurança (PP = 150), o que deixaria a unidade exposta a qualquer atraso do fornecedor.',
    },
    trap: 'A FGV troca os termos: chama estoque máximo de ponto de pedido, ou calcula o PP sem o estoque de segurança. Também apresenta "economicidade = menor preço" e "nível de serviço máximo com estoque zero" — os dois são falsos: economicidade é custo-benefício no ciclo de vida e nível de serviço alto exige colchão de estoque, com custo.',
    activities: [
      { id: 'fix-log-1-1', type: 'quiz', prompt: 'Consumo médio de 20 unidades/dia, lead time de 4 dias e estoque de segurança de 30 unidades. O ponto de pedido é:', options: ['110 unidades (20 × 4 + 30).', '80 unidades (20 × 4).', '50 unidades (20 + 30).', '240 unidades (20 × 4 × 3).'], correctIndex: 0, feedback: 'PP = consumo médio × lead time + estoque de segurança = 20 × 4 + 30 = 110. Esquecer o estoque de segurança (80) é o erro clássico: qualquer atraso do fornecedor gera ruptura.' },
      { id: 'fix-log-1-2', type: 'quiz', prompt: 'Sobre nível de serviço e custo, é correto afirmar que:', options: ['Elevar o nível de serviço reduz automaticamente o custo total de estoque.', 'Há trade-off: nível de serviço maior exige mais estoque de segurança e eleva o custo de manter.', 'Nível de serviço de 100% é sempre a meta racional para qualquer item.', 'Pontualidade e flexibilidade não integram o conceito de nível de serviço.'], correctIndex: 1, feedback: 'Atendimento, pontualidade e flexibilidade compõem o nível de serviço, e elevá-lo custa estoque, frete e fornecedor mais rápido. A meta racional varia com a criticidade do item, não é 100% universal.' },
      { id: 'fix-log-1-3', type: 'caso_pratico', prompt: 'Um servidor sugere especificar no edital a marca do equipamento que ele conhece, sem justificativa técnica, "para não arriscar qualidade". A conduta:', options: ['É aceitável, pois qualidade justifica direcionar a marca.', 'É aceitável se o preço da marca for o menor do mercado.', 'É vedada: direcionamento sem justificativa técnica viola isonomia e competitividade.', 'Só é vedada se houver reclamação de fornecedor.'], correctIndex: 2, feedback: 'Especificação deve descrever desempenho e características, não marca, salvo justificativa técnica formal. Direcionar sem justificativa viola isonomia/competitividade e a ética na administração de materiais, ainda que a intenção seja qualidade.' },
      { id: 'fix-log-1-4', type: 'quiz', prompt: 'Na suavização exponencial com previsão anterior 200, consumo real 260 e alfa = 0,5, a nova previsão é:', options: ['200.', '260.', '215.', '230.'], correctIndex: 3, feedback: 'P nova = P + alfa × (real − P) = 200 + 0,5 × (260 − 200) = 200 + 30 = 230. A previsão corrige metade do erro observado; nem ignora o real (200) nem copia o real (260).' },
    ],
  },
  'log-2': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Especificação, classificação e codificação: cada item, uma identidade',
        body: `Armazenagem começa antes da prateleira: começa na identidade do item. Especificar é descrever o material com precisão suficiente para comprar, receber e usar sem ambiguidade (dimensões, material, desempenho, norma aplicável) — especificação vaga gera compra errada e recebimento impossível de conferir; especificação direcionada gera restrição indevida à competição. Classificar é agrupar itens por critérios úteis (natureza, uso, criticidade, valor). Codificar é atribuir código único e estável a cada item, para que almoxarifado, compras, contabilidade e usuário falem do mesmo objeto: sem código, "cartucho preto" vira três itens diferentes no sistema e o saldo nunca fecha. Bons sistemas de codificação são expansíveis (aceitam itens novos sem quebrar a lógica), concisos e sem duplicidade — um item, um código; um código, um item.`,
        keyPoints: ['Especificação precisa permite conferir o recebimento; vaga ou direcionada gera problema.', 'Codificação: um item, um código único, estável e expansível.', 'Sem identidade única, saldo físico e sistema nunca conciliam.'],
      },
      {
        heading: 'Classificação ABC: poucos itens concentram o valor',
        body: `A curva ABC (princípio de Pareto aplicado ao estoque) ordena os itens pelo valor de consumo no período (quantidade consumida × custo unitário) e os divide em classes. Tipicamente, a classe A reúne poucos itens (cerca de 10–20% do cadastro) que concentram a maior parcela do valor (cerca de 70–80%); a B é intermediária; a C reúne muitos itens de baixo valor. Os percentuais são referências de gestão, não lei: o que importa é o critério — valor de consumo — e a consequência: controle rigoroso, inventário frequente e negociação intensa para A; controle simplificado para C, sem gastar com parafuso o esforço devido a equipamento caro. Não confunda ABC (valor) com XYZ (criticidade/falta): um item barato cuja falta para a operação é C no ABC, mas X na criticidade, e merece estoque de segurança reforçado. A FGV adora cruzar os dois eixos.`,
        keyPoints: ['ABC ordena por valor de consumo (quantidade × custo), não por quantidade nem por preço unitário isolado.', 'A: poucos itens, maior valor, controle rigoroso. C: muitos itens, baixo valor, controle simples.', 'ABC ≠ XYZ: valor não é criticidade; item barato pode ser crítico.'],
        codeBlock: `CURVA ABC (referência típica, não é regra legal)
Classe A: ~10-20% dos itens  -> ~70-80% do valor de consumo
Classe B: ~30% dos itens     -> ~15-25% do valor
Classe C: ~50-60% dos itens  -> ~5-10% do valor
Valor de consumo do item = quantidade consumida no período x custo unitário`,
      },
      {
        heading: 'Recebimento e localização: a porta de entrada do estoque',
        body: `Receber não é aceitar a caixa: é conferir. O recebimento típico percorre conferência quantitativa (quantidade e volumes contra nota fiscal e pedido), conferência qualitativa (especificação, qualidade, validade, avarias), registro no sistema e endereçamento/localização no estoque. Divergência gera recusa total ou parcial, registro da ocorrência e comunicação a compras — aceitar material fora da especificação "para não atrasar" transfere o problema para o usuário e enfraquece a cobrança do fornecedor. Localização usa endereçamento lógico (rua, prateleira, nível, posição) para encontrar rápido e inventariar sem caça ao tesouro; itens de alto giro ficam perto da expedição, itens pesados embaixo, itens controlados em área restrita. Recebimento e expedição separados física ou temporalmente reduzem mistura de material conferido com não conferido.`,
        keyPoints: ['Recebimento = conferência quantitativa + qualitativa + registro + endereçamento.', 'Divergência: recusa/registro/comunicação — não "aceita e resolve depois".', 'Alto giro perto da expedição; pesado embaixo; controlado em área restrita.'],
      },
      {
        heading: 'Estocagem, movimentação e embalagens de proteção',
        body: `Técnicas de estocagem protegem o material e as pessoas: empilhamento dentro do limite de carga e altura, paletização, porta-paletes, prateleiras, segregação de incompatíveis (inflamável longe de fonte de calor; químico com contenção), controle de temperatura/umidade quando exigido e rotação de validade (primeiro que vence, primeiro que sai — FEFO — para perecíveis). Movimentação deve ser planejada para reduzir deslocamento, espera e manuseio repetido: cada toque extra é custo e risco de avaria; equipamentos (empilhadeira, transpalete) exigem operador habilitado e área sinalizada. Embalagem de proteção não é enfeite: protege contra umidade, impacto, poeira, corrosão e violação, e carrega identificação e instruções de manuseio. Embalagem insuficiente gera avaria; excessiva gera custo e resíduo. O equilíbrio é técnico e entra no custo total do item.`,
        keyPoints: ['Estocar: limite de carga/altura, segregação de incompatíveis, controle ambiental, FEFO em perecíveis.', 'Movimentação planejada reduz toque, espera, avaria e acidente.', 'Embalagem protege e identifica; excesso também é custo.'],
      },
      {
        heading: 'Inventário físico e acurácia: o estoque real manda',
        body: `Inventário físico é a contagem do estoque real para confrontar com o registro do sistema. Pode ser geral (tudo, em data definida, com parada ou esforço concentrado) ou rotativo/cíclico (parcelas ao longo do ano, com frequência maior para itens A e críticos — o inventário rotativo mantém a acurácia sem parar o almoxarifado). Acurácia mede a fidelidade do registro: percentual de itens cujo saldo físico confere com o sistema (dentro da tolerância definida). Acurácia baixa destrói o ponto de pedido: o sistema acha que tem 200, a prateleira tem 40, e a ruptura chega sem aviso. Divergência apurada exige investigação de causa (erro de registro, avaria não baixada, furto, troca de código) antes do ajuste contábil — ajustar sem investigar esconde o problema e ele se repete.`,
        keyPoints: ['Inventário geral × rotativo/cíclico (A e críticos contam mais vezes).', 'Acurácia = itens conferentes / itens contados; baixa acurácia quebra a reposição.', 'Divergência se investiga antes de ajustar; ajuste sem causa esconde o erro.'],
        codeBlock: `ACURÁCIA DOS ESTOQUES
Acurácia = (itens com saldo físico = saldo do sistema / itens contados) x 100
Ex.: 950 conferentes em 1.000 contados -> 95% de acurácia
Os 50 divergentes exigem apuração de causa antes do ajuste.`,
      },
      {
        heading: 'Avaliação financeira dos estoques e custos da armazenagem',
        body: `Avaliar estoque é atribuir valor às saídas e ao saldo. No PEPS (primeiro que entra, primeiro que sai), a saída consome os lotes mais antigos: em inflação, custo da saída menor e saldo final mais próximo do preço atual. No custo médio ponderado (média móvel), cada entrada recalcula o custo médio e as saídas usam esse valor: suaviza oscilações e é o método mais comum na administração pública. O UEPS (último que entra, primeiro que sai) eleva o custo da saída em inflação, mas não é aceito para fins fiscais no Brasil e não deve ser apresentado como opção válida de avaliação oficial. Custos da armazenagem incluem espaço, pessoal, equipamentos, energia, seguro, perdas/avarias/obsolescência e custo do capital parado no estoque. Estoque parado não é "reserva gratuita": é dinheiro imobilizado que deprecia, vence e ocupa espaço.`,
        keyPoints: ['PEPS: sai o lote mais antigo. Média ponderada: recalcula a cada entrada, suaviza.', 'UEPS não é aceito para fins fiscais no Brasil.', 'Custo de armazenar inclui capital parado, perdas e obsolescência, não só o galpão.'],
        codeBlock: `AVALIAÇÃO: entradas 100 un a R$ 10 e 100 un a R$ 12; saída de 150 un
PEPS:  saida = 100x10 + 50x12 = R$ 1.600 | saldo 50 x 12 = R$ 600
MEDIA: custo medio = (1.000+1.200)/200 = R$ 11
       saida = 150 x 11 = R$ 1.650       | saldo 50 x 11 = R$ 550`,
      },
    ],
    glossary: [
      { term: 'Curva ABC', definition: 'Classificação dos itens pelo valor de consumo no período, concentrando controle nos itens de maior valor.', example: 'Poucos itens A respondem pela maior parte do valor consumido no almoxarifado.' },
      { term: 'Acurácia', definition: 'Percentual de itens cujo saldo físico confere com o registro do sistema.', example: '950 de 1.000 itens conferentes = 95% de acurácia.' },
      { term: 'Inventário rotativo', definition: 'Contagem cíclica de parcelas do estoque ao longo do ano, mais frequente para itens A/críticos.', example: 'Itens A contados mensalmente; itens C, uma vez ao ano.' },
      { term: 'PEPS', definition: 'Avaliação em que as saídas consomem primeiro os lotes mais antigos.', example: 'Com preços subindo, o saldo final fica avaliado pelos preços mais recentes.' },
      { term: 'Custo médio ponderado', definition: 'Avaliação pelo custo médio recalculado a cada entrada; suaviza variações de preço.', example: 'Entradas a R$ 10 e R$ 12 geram custo médio de R$ 11 para as saídas.' },
    ],
    concreteExample: {
      title: 'FGV: PEPS × média ponderada com os mesmos números',
      scenario: 'O almoxarifado recebeu 100 unidades a R$ 10 e depois 100 unidades a R$ 12. Em seguida, requisitaram-se 150 unidades. Calcule o custo da saída e o saldo final pelo PEPS e pelo custo médio ponderado.',
      resolution: 'PEPS — sai primeiro o lote antigo: 100 × R$ 10 + 50 × R$ 12 = R$ 1.000 + R$ 600 = R$ 1.600 de saída; saldo = 50 × R$ 12 = R$ 600. Média ponderada — custo médio = (100×10 + 100×12) / 200 = R$ 2.200 / 200 = R$ 11; saída = 150 × R$ 11 = R$ 1.650; saldo = 50 × R$ 11 = R$ 550. Conferência: saída + saldo = R$ 2.200 nos dois métodos — muda a distribuição entre custo do período e estoque, não o total. Em inflação, o PEPS mostra saída menor e saldo maior; a média fica no meio. Quem inverte (saldo do PEPS a R$ 10) tratou o método como UEPS.',
    },
    trap: 'Três trocas clássicas: classificar ABC por quantidade consumida ou preço unitário isolado (o critério é valor de consumo = quantidade × custo); tratar item C como "sem importância" ignorando criticidade XYZ; e apresentar o UEPS como método válido de avaliação oficial no Brasil. Percentuais da curva ABC são referência de gestão, não regra legal fixa.',
    activities: [
      { id: 'fix-log-2-1', type: 'quiz', prompt: 'Na classificação ABC, o critério de ordenação dos itens é:', options: ['A quantidade consumida no período.', 'O valor de consumo: quantidade consumida × custo unitário.', 'O preço unitário do item.', 'A criticidade da falta do item.'], correctIndex: 1, feedback: 'ABC ordena por valor de consumo (quantidade × custo). Quantidade ou preço isolados distorcem: item baratíssimo de alto giro e item caríssimo parado podem ter o mesmo valor de consumo. Criticidade é o eixo XYZ.' },
      { id: 'fix-log-2-2', type: 'quiz', prompt: 'Entradas de 200 un a R$ 5 e 200 un a R$ 7; saída de 300 un pelo PEPS. Custo da saída e saldo:', options: ['Saída R$ 1.900; saldo R$ 500.', 'Saída R$ 1.800; saldo R$ 600.', 'Saída R$ 1.700; saldo R$ 700.', 'Saída R$ 2.100; saldo R$ 300.'], correctIndex: 2, feedback: 'PEPS consome o lote antigo primeiro: 200 × 5 + 100 × 7 = 1.000 + 700 = R$ 1.700 de saída; saldo 100 × 7 = R$ 700. Saída + saldo = R$ 2.400, total das entradas. R$ 1.800 seria a média (R$ 6 × 300).' },
      { id: 'fix-log-2-3', type: 'caso_pratico', prompt: 'No inventário, 880 de 1.000 itens conferem com o sistema. A conduta correta é:', options: ['Ajustar os 120 divergentes de imediato, sem apuração, para fechar o mês.', 'Acurácia de 12%; repetir a contagem de todos os itens.', 'Ignorar, pois acurácia só importa para itens da classe C.', 'Acurácia de 88%; investigar causas das divergências antes do ajuste contábil.'], correctIndex: 3, feedback: 'Acurácia = 880/1.000 = 88%. Divergência exige apuração de causa (registro, avaria, furto, código trocado) antes do ajuste; ajustar sem investigar esconde o problema e compromete ponto de pedido e reposição.' },
      { id: 'fix-log-2-4', type: 'quiz', prompt: 'Sobre avaliação de estoques no Brasil, é correto afirmar que:', options: ['PEPS e custo médio ponderado são métodos aceitos; o UEPS não é aceito para fins fiscais.', 'O UEPS é o método preferencial para fins fiscais.', 'A média ponderada usa apenas o preço da última entrada.', 'No PEPS, o saldo final é avaliado pelos lotes mais antigos.'], correctIndex: 0, feedback: 'PEPS e média ponderada são aceitos; UEPS não é aceito fiscalmente no Brasil. No PEPS o saldo fica com os lotes mais recentes, e a média recalcula o custo a cada entrada — não copia a última.' },
    ],
  },
  'log-3': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Ativo imobilizado: reconhecer, controlar e contabilizar',
        body: `O ativo imobilizado reúne bens tangíveis de uso duradouro na operação: imóveis, instalações, equipamentos, mobiliário, veículos. Reconhece-se um bem no imobilizado quando ele gera benefícios econômicos ou potencial de serviços futuros, tem custo mensurável com confiabilidade e uso esperado por mais de um período. Administração patrimonial é o ciclo completo: incorporação (entrada), tombamento, guarda e responsabilidade, movimentação entre unidades, manutenção, inventário, reavaliação/redução ao valor recuperável quando aplicável, e baixa. Contabilização e controle físico precisam andar juntos: bem que existe fisicamente e não está no registro é risco de perda sem rastro; bem no registro que não existe fisicamente é ativo fictício. Cada bem tem um responsável pela guarda (detentor), que responde por uso, conservação e comunicação de avaria ou desaparecimento.`,
        keyPoints: ['Imobilizado: tangível, duradouro, potencial de serviço e custo mensurável.', 'Registro contábil e existência física devem conciliar sempre.', 'Todo bem tem detentor responsável pela guarda.'],
      },
      {
        heading: 'Tombamento: a identidade patrimonial do bem',
        body: `Tombar é registrar o bem no patrimônio com número único de tombamento (plaqueta/etiqueta), descrição, valor, data e origem de incorporação, localização e detentor. É o equivalente patrimonial da codificação de materiais: sem tombamento, não há como inventariar, transferir, depreciar nem baixar com segurança. A incorporação pode vir de compra, doação, produção própria, transferência de outro órgão ou achado em inventário (bem existente sem registro, que se incorpora após apuração). Movimentação entre unidades exige termo de transferência e atualização de localização e detentor — bem "emprestado" informalmente some do radar e aparece como falta no inventário da origem e como excedente no destino. A FGV testa a sequência: adquirir → tombar/incorporar → usar com detentor → inventariar → baixar quando inservível, sempre com documento.`,
        keyPoints: ['Tombamento = número único + descrição + valor + localização + detentor.', 'Origens: compra, doação, transferência, produção, achado em inventário apurado.', 'Transferência sem termo gera falta numa unidade e excedente na outra.'],
      },
      {
        heading: 'Depreciação: o desgaste reconhecido ao longo da vida útil',
        body: `Depreciação é a alocação sistemática do valor depreciável do bem ao longo de sua vida útil, refletindo desgaste pelo uso, obsolescência e ação do tempo. No método linear (quotas constantes), o mais comum no setor público: quota anual = (custo − valor residual) / vida útil. Valor residual é o que se espera recuperar ao fim da vida útil; valor contábil é custo menos depreciação acumulada. Depreciação não é "guardar dinheiro para repor o bem" — é reconhecimento contábil do consumo do ativo; não gera caixa. Terrenos, em regra, não se depreciam (vida útil indefinida), ao contrário da edificação sobre eles. Vida útil e residual são estimativas técnicas revisáveis: se o bem dura mais que o previsto, ajusta-se a estimativa prospectivamente, sem reescrever o passado. Bem totalmente depreciado e ainda em uso continua controlado até a baixa.`,
        keyPoints: ['Quota linear = (custo − residual) / vida útil.', 'Valor contábil = custo − depreciação acumulada; depreciar não gera caixa.', 'Terreno não deprecia; edificação, sim. Bem depreciado em uso segue controlado.'],
        codeBlock: `DEPRECIAÇÃO LINEAR
Quota anual = (Custo - Valor residual) / Vida util
Ex.: custo R$ 120.000, residual R$ 20.000, vida util 10 anos
Quota = (120.000 - 20.000) / 10 = R$ 10.000/ano
Apos 3 anos: acumulada R$ 30.000 | valor contabil R$ 90.000`,
      },
      {
        heading: 'Bens inservíveis e baixa patrimonial: sair também tem rito',
        body: `Bem inservível é o que não serve mais à finalidade: ocioso (não usado, mas utilizável), recuperável (conserto economicamente viável), antieconômico (manutenção custa mais que o benefício) ou irrecuperável (sem condições de uso). A classificação orienta o destino: reaproveitamento interno, transferência/doação a outro órgão ou entidade, alienação (venda, em regra por leilão), ou desfazimento/inutilização quando irrecuperável e sem valor. Baixa patrimonial é a retirada do bem do registro, com processo fundamentado, avaliação, autorização da autoridade competente e documento do destino. Baixar sem processo, descartar bem público como lixo comum ou doar sem formalidade são irregularidades — o bem público não vira "coisa de ninguém" porque envelheceu. Antes da baixa, confere-se se há depreciação pendente e se o bem não está vinculado a apuração de responsabilidade.`,
        keyPoints: ['Inservível: ocioso, recuperável, antieconômico ou irrecuperável — cada um, um destino.', 'Destinos: reaproveitar, transferir/doar, alienar (leilão) ou inutilizar.', 'Baixa exige processo, avaliação e autorização; nada de descarte informal.'],
      },
      {
        heading: 'Imóveis e serviços gerais: administrar o espaço de trabalho',
        body: `Administrar imóveis públicos envolve regularidade documental (registro, destinação, ocupação), conservação, segurança, acessibilidade, eficiência energética e gestão dos serviços gerais que mantêm o prédio funcionando: limpeza, vigilância, recepção, manutenção predial, copa, transporte interno. São, em geral, serviços continuados contratados, cuja gestão financeira aparece em gof-3: o técnico confere medição, atesta execução e acompanha saldo contratual. Imóvel ocioso ou subutilizado é custo sem benefício: a boa gestão avalia compartilhamento, devolução ou nova destinação em vez de pagar manutenção de espaço vazio. Ocupação por terceiros, cessão de uso e locação de imóvel para a administração têm regras próprias e formalização — nada de "emprestar a sala" sem instrumento. Serviços gerais bem geridos são invisíveis; mal geridos aparecem como prédio sujo, elevador parado e contrato estourado.`,
        keyPoints: ['Imóvel: documentação, conservação, segurança, acessibilidade e uso eficiente.', 'Serviços gerais são continuados contratados: medir, atestar, acompanhar saldo.', 'Imóvel ocioso custa: compartilhar, devolver ou redestinar.'],
      },
      {
        heading: 'Sistemas prediais e manutenções preventiva, corretiva e preditiva',
        body: `Sistemas prediais são os conjuntos que fazem o edifício operar: elétrico, hidráulico, climatização, elevadores, combate a incêndio, dados/voz, cobertura e fachada. Manutenção preventiva é programada por tempo ou uso (revisões periódicas, troca de filtros, testes de gerador) para evitar a falha. Corretiva é a reação à falha já ocorrida — necessária, mas, como estratégia única, é a mais cara e a que mais interrompe o serviço. Preditiva monitora condição (vibração, temperatura, termografia, análise de óleo) para intervir no momento certo, antes da quebra e sem trocar peça boa por calendário. A combinação racional: preventiva como base, preditiva nos sistemas críticos e corretiva residual. Plano de manutenção com cronograma, registro de intervenções e indicadores (tempo de parada, custo por metro quadrado) transforma manutenção em gestão, não em chamado de emergência.`,
        keyPoints: ['Preventiva: programada. Corretiva: após a falha. Preditiva: por condição monitorada.', 'Só corretiva = mais custo e mais interrupção.', 'Sistemas críticos pedem preditiva; base do plano é a preventiva.'],
        codeBlock: `MANUTENÇÃO PREDIAL
Preventiva -> calendario/uso   (evita a falha)
Preditiva  -> condicao medida  (intervem antes da quebra)
Corretiva  -> falha ocorrida   (reage; sozinha, e a mais cara)`,
      },
    ],
    glossary: [
      { term: 'Tombamento', definition: 'Registro do bem permanente com número único, descrição, valor, localização e detentor.', example: 'Plaqueta patrimonial afixada ao equipamento incorporado.' },
      { term: 'Depreciação', definition: 'Alocação sistemática do valor depreciável do bem ao longo da vida útil.', example: 'Quota linear anual de R$ 10.000 em bem de R$ 120.000 com residual de R$ 20.000 e vida de 10 anos.' },
      { term: 'Valor contábil', definition: 'Custo do bem menos a depreciação acumulada.', example: 'Após 3 anos de quotas de R$ 10.000, bem de R$ 120.000 vale contabilmente R$ 90.000.' },
      { term: 'Bem inservível', definition: 'Bem que não atende mais à finalidade: ocioso, recuperável, antieconômico ou irrecuperável.', example: 'Equipamento cujo conserto custa mais que um novo é antieconômico.' },
      { term: 'Baixa patrimonial', definition: 'Retirada formal do bem do registro patrimonial, com processo e autorização.', example: 'Baixa após alienação em leilão de bem antieconômico.' },
    ],
    concreteExample: {
      title: 'FGV: depreciação linear e valor contábil após 3 anos',
      scenario: 'O BCB incorporou um equipamento por R$ 120.000, com valor residual estimado de R$ 20.000 e vida útil de 10 anos, método linear. Ao fim do terceiro ano de uso, qual a depreciação acumulada e o valor contábil?',
      resolution: 'Passo 1 — valor depreciável = custo − residual = 120.000 − 20.000 = R$ 100.000. Passo 2 — quota anual = 100.000 / 10 = R$ 10.000 por ano. Passo 3 — em 3 anos, depreciação acumulada = 3 × 10.000 = R$ 30.000. Passo 4 — valor contábil = 120.000 − 30.000 = R$ 90.000. Erros típicos: depreciar o custo cheio (120.000/10 = 12.000/ano, ignorando o residual) ou subtrair o residual do valor contábil final como se ele já tivesse sido recuperado. O residual só se realiza na alienação/baixa ao fim da vida útil.',
    },
    trap: 'A FGV afirma que "depreciação acumula recursos para repor o bem" (falso: é alocação contábil, não gera caixa), que terreno deprecia junto com o prédio, ou que bem totalmente depreciado pode ser descartado sem baixa formal. Também troca preventiva com preditiva: preventiva é por calendário/uso; preditiva é por condição monitorada.',
    activities: [
      { id: 'fix-log-3-1', type: 'quiz', prompt: 'Bem de R$ 80.000, residual de R$ 8.000, vida útil de 8 anos, método linear. A quota anual é:', options: ['R$ 10.000.', 'R$ 11.000.', 'R$ 9.000.', 'R$ 8.000.'], correctIndex: 2, feedback: 'Quota = (custo − residual) / vida útil = (80.000 − 8.000) / 8 = 72.000 / 8 = R$ 9.000. Dividir o custo cheio (R$ 10.000) ignora o valor residual, erro clássico da banca.' },
      { id: 'fix-log-3-2', type: 'quiz', prompt: 'Equipamento cujo custo de manutenção supera o benefício de uso é classificado como bem:', options: ['Ocioso.', 'Recuperável.', 'De consumo.', 'Antieconômico.'], correctIndex: 3, feedback: 'Antieconômico é o bem cuja manutenção custa mais que o benefício. Ocioso está sem uso mas utilizável; recuperável admite conserto viável; irrecuperável não tem condições de uso.' },
      { id: 'fix-log-3-3', type: 'caso_pratico', prompt: 'Uma unidade "empresta" informalmente 10 computadores tombados a outra, sem termo de transferência. No inventário, o resultado provável é:', options: ['Falta na unidade de origem e excedente na de destino, por falta de atualização de localização e detentor.', 'Nenhum problema, pois os bens continuam no órgão.', 'Baixa automática dos bens nas duas unidades.', 'Depreciação acelerada dos equipamentos.'], correctIndex: 0, feedback: 'Movimentação exige termo de transferência e atualização de localização/detentor. Sem isso, a origem registra falta e o destino, excedente — divergência que só se resolve com apuração e regularização documental.' },
      { id: 'fix-log-3-4', type: 'quiz', prompt: 'Monitorar vibração e temperatura de motores para intervir antes da quebra caracteriza manutenção:', options: ['Corretiva.', 'Preditiva.', 'Preventiva por calendário.', 'Emergencial.'], correctIndex: 1, feedback: 'Preditiva intervém por condição monitorada (vibração, termografia, temperatura), antes da quebra e sem trocar peça boa por calendário. Preventiva é programada por tempo/uso; corretiva reage à falha.' },
    ],
  },
  'log-4': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Protocolo: a porta oficial de entrada e saída de documentos',
        body: `Protocolo é o serviço que recebe, registra, classifica, distribui e controla a tramitação de documentos. Ao protocolar, o documento ganha identidade (número de registro), data e hora de entrada, origem e destino — é a prova de que foi entregue e o fio que permite rastreá-lo. Protocolo não decide o mérito: ele garante registro, encaminhamento correto e controle de prazos de tramitação. Distribuição é o envio às unidades competentes conforme o assunto; expedição é a saída oficial. Documento sem protocolo é documento invisível: não tem prazo correndo, não tem responsável pela tramitação e some sem deixar rastro. Em ambiente digital, o sistema eletrônico de informações cumpre o mesmo papel com registro automático, trilha de auditoria e assinatura eletrônica — muda o suporte, não a função de controle.`,
        keyPoints: ['Protocolar = registrar com número, data/hora, origem e destino.', 'Protocolo controla tramitação e prazo; não julga o mérito.', 'Sistema eletrônico mantém a função, com trilha de auditoria.'],
      },
      {
        heading: 'Classificação e arquivamento: guardar para encontrar',
        body: `Classificar documentos é agrupá-los por assunto/função segundo plano de classificação, para que sejam recuperados pelo tema e não pela memória de quem guardou. Arquivar é o conjunto de operações de guarda ordenada: métodos alfabético, numérico, cronológico, geográfico e por assunto, escolhidos conforme o tipo documental. Arquivo bem feito responde três perguntas em segundos: o documento existe? onde está? quem pode acessá-lo? Organização por "pilhas do servidor" falha nas três quando ele sai de férias ou se aposenta. Classificação também é a ponte para a temporalidade: é a classe do documento que determina seu prazo de guarda e destino final na tabela de temporalidade. Sem classificar, não há como aplicar prazo nem eliminar com segurança.`,
        keyPoints: ['Plano de classificação organiza por função/assunto, não por pessoa.', 'Métodos: alfabético, numérico, cronológico, geográfico, por assunto.', 'A classe define prazo de guarda e destino na tabela de temporalidade.'],
      },
      {
        heading: 'Teoria das três idades: corrente, intermediário e permanente',
        body: `A teoria das três idades organiza o ciclo de vida documental pelo uso e pelo valor. Arquivo corrente guarda documentos de uso frequente, junto à unidade produtora, com valor primário (administrativo, legal, fiscal). Arquivo intermediário recebe os de uso eventual, que aguardam o cumprimento do prazo de guarda e a destinação final, ainda com valor primário. Arquivo permanente guarda os de valor secundário — histórico, probatório, de pesquisa — que devem ser preservados definitivamente. A passagem entre idades não é automática por "idade do papel": segue a tabela de temporalidade e a avaliação documental. Nem tudo vira permanente (guardar tudo para sempre inviabiliza encontrar qualquer coisa) e nem tudo pode ser eliminado (documento de valor permanente eliminado é perda irreversível de prova e memória).`,
        keyPoints: ['Corrente: uso frequente, valor primário. Intermediário: uso eventual, aguarda destinação.', 'Permanente: valor secundário (histórico/probatório), guarda definitiva.', 'Transição segue temporalidade e avaliação, não o aniversário do documento.'],
        codeBlock: `TRES IDADES DO ARQUIVO
Corrente      -> uso frequente   | valor primario   | junto a unidade
Intermediario -> uso eventual    | valor primario   | aguarda destinacao
Permanente    -> valor secundario| guarda definitiva| prova e memoria`,
      },
      {
        heading: 'Tabela de temporalidade: prazo de guarda e destinação final',
        body: `A tabela de temporalidade e destinação de documentos (TTDD) fixa, para cada classe documental, o prazo de guarda no arquivo corrente, o prazo no intermediário e a destinação final: eliminação ou guarda permanente. Ela é instrumento normativo aprovado pela autoridade competente — não é decisão do servidor que quer liberar espaço. Eliminação de documento público exige cumprir o prazo, registrar em listagem de eliminação, obter autorização e dar publicidade ao ato, conforme as normas arquivísticas; eliminar antes do prazo ou sem rito pode configurar destruição indevida de documento público. A tabela equilibra dois riscos opostos: guardar além do necessário (custo, espaço, exposição de dados pessoais) e eliminar cedo demais (perda de prova, de direito e de memória institucional). Documento com prazo vencido não se elimina sozinho: avalia-se e formaliza-se.`,
        keyPoints: ['TTDD: prazo no corrente + prazo no intermediário + destinação (eliminar ou permanente).', 'Eliminação exige prazo cumprido, listagem, autorização e publicidade.', 'Guardar demais e eliminar cedo demais são, ambos, erros de gestão.'],
      },
      {
        heading: 'Sigilo e proteção da documentação: LAI e graus de sigilo',
        body: `A regra no setor público é a publicidade; o sigilo é exceção fundamentada. A Lei de Acesso à Informação (Lei nº 12.527/2011) classifica informações sigilosas em graus com prazos máximos: reservada, até 5 anos; secreta, até 15 anos; ultrassecreta, até 25 anos, renovável uma única vez por igual período para a ultrassecreta, nas hipóteses legais. Informação pessoal tem proteção própria, ligada à intimidade e à vida privada, e a LGPD disciplina dados pessoais. Proteger documentação é também físico e digital: controle de acesso ao arquivo, registro de empréstimo, cópia de segurança, proteção contra umidade, fogo e pragas, e, no digital, controle de permissão, criptografia e backup. Sigilo não se decreta por conveniência nem se mantém por inércia: vencido o prazo ou cessada a razão, a informação se torna acessível. Pedido de acesso deve ser respondido no prazo legal (regra geral da LAI: 20 dias, prorrogáveis por mais 10 mediante justificativa).`,
        keyPoints: ['Publicidade é regra; sigilo é exceção fundamentada e com prazo.', 'LAI: reservada 5 anos, secreta 15, ultrassecreta 25 (renovável uma vez).', 'Resposta a pedido de acesso: 20 dias, +10 justificáveis.'],
        codeBlock: `GRAUS DE SIGILO (Lei 12.527/2011 - LAI)
Reservada     -> ate 5 anos
Secreta       -> ate 15 anos
Ultrassecreta -> ate 25 anos (renovavel uma unica vez)
Pedido de acesso: resposta em 20 dias, prorrogaveis por 10 com justificativa`,
      },
      {
        heading: 'Digitalização e documento eletrônico: suporte muda, valor não',
        body: `Digitalizar é converter documento físico em imagem/arquivo digital com qualidade e metadados que permitam recuperar, conferir integridade e, quando a norma permite, substituir o original para fins de acesso e tramitação. Digitalização malfeita (imagem ilegível, sem indexação, sem controle de integridade) cria um arquivo digital tão inútil quanto a caixa sem etiqueta. Documento nato-digital, assinado eletronicamente, tem validade jurídica e exige preservação digital: formatos, backup, migração de suporte e verificação de integridade ao longo do tempo. A eliminação do original físico após digitalização só ocorre nas hipóteses e com os requisitos normativos — não é decisão automática de quem escaneou. Em qualquer suporte valem as mesmas perguntas: classificação, prazo de guarda, destinação, sigilo e responsável.`,
        keyPoints: ['Digitalizar exige qualidade, indexação/metadados e integridade verificável.', 'Eliminar original físico após digitalizar só nas hipóteses normativas.', 'Documento eletrônico também tem classificação, temporalidade e sigilo.'],
      },
    ],
    glossary: [
      { term: 'Protocolo', definition: 'Serviço de registro, classificação, distribuição e controle de tramitação de documentos.', example: 'Número de protocolo comprova data e hora de entrega do requerimento.' },
      { term: 'Plano de classificação', definition: 'Estrutura que agrupa documentos por função/assunto para recuperação e aplicação de prazos.', example: 'Contratos, pessoal e orçamento como classes documentais distintas.' },
      { term: 'Tabela de temporalidade (TTDD)', definition: 'Instrumento que fixa prazos de guarda no corrente e no intermediário e a destinação final.', example: 'Classe X: 5 anos no corrente, 10 no intermediário, depois eliminação.' },
      { term: 'Arquivo permanente', definition: 'Conjunto de documentos de valor secundário, de guarda definitiva.', example: 'Atas históricas e documentos probatórios da instituição.' },
      { term: 'Grau de sigilo', definition: 'Classificação de informação sigilosa com prazo máximo: reservada, secreta ou ultrassecreta.', example: 'Informação reservada tem sigilo de até 5 anos pela LAI.' },
    ],
    concreteExample: {
      title: 'FGV: liberar espaço eliminando caixas antigas',
      scenario: 'Uma unidade quer liberar espaço e propõe eliminar caixas de documentos com 8 anos, "porque já são velhos". A tabela de temporalidade da classe prevê 5 anos no arquivo corrente, 10 anos no intermediário e destinação final de eliminação. Os documentos completaram 5 anos no corrente e estão há 3 no intermediário. Pode eliminar?',
      resolution: 'Passo 1 — prazo total antes da destinação: 5 anos (corrente) + 10 anos (intermediário) = 15 anos. Passo 2 — tempo decorrido: 5 + 3 = 8 anos, ou seja, faltam 7 anos de guarda no intermediário. Passo 3 — conclusão: não pode eliminar agora; "documento velho" não é critério, quem manda é a TTDD. Mesmo após os 15 anos, a eliminação exige listagem, autorização e publicidade do ato. E se a destinação fosse guarda permanente, não haveria eliminação em prazo algum. Erro típico: somar só um dos prazos ou tratar vencimento de prazo como eliminação automática.',
    },
    trap: 'A FGV troca os prazos de sigilo da LAI (reservada 5, secreta 15, ultrassecreta 25) e sugere eliminar documento por "idade" ou por falta de espaço, sem TTDD e sem rito. Também confunde arquivo intermediário com permanente: intermediário ainda tem valor primário e aguarda destinação; permanente é guarda definitiva por valor secundário.',
    activities: [
      { id: 'fix-log-4-1', type: 'quiz', prompt: 'Pela Lei de Acesso à Informação, os prazos máximos de sigilo são:', options: ['Reservada 15 anos, secreta 25, ultrassecreta 5.', 'Todos de 25 anos, sem distinção de grau.', 'Reservada 2 anos, secreta 5, ultrassecreta 10.', 'Reservada 5 anos, secreta 15, ultrassecreta 25.'], correctIndex: 3, feedback: 'LAI: reservada até 5 anos, secreta até 15 e ultrassecreta até 25, esta renovável uma única vez nas hipóteses legais. A banca embaralha os números entre os graus para testar memorização precisa.' },
      { id: 'fix-log-4-2', type: 'quiz', prompt: 'Documento de uso eventual, ainda com valor primário, aguardando destinação final, está no arquivo:', options: ['Intermediário.', 'Corrente.', 'Permanente.', 'Sigiloso.'], correctIndex: 0, feedback: 'Intermediário guarda documento de uso eventual e valor primário que aguarda prazo e destinação. Corrente é uso frequente; permanente é valor secundário com guarda definitiva. Sigiloso é grau de acesso, não idade arquivística.' },
      { id: 'fix-log-4-3', type: 'caso_pratico', prompt: 'Classe documental com 3 anos no corrente e 7 no intermediário, destinação eliminação. Documento com 9 anos no total pode ser eliminado?', options: ['Sim, pois já passou de 3 anos.', 'Não: faltam 1 ano de prazo (3 + 7 = 10) e, vencido o prazo, ainda exige listagem, autorização e publicidade.', 'Sim, basta a chefia autorizar verbalmente.', 'Não, porque documento público nunca pode ser eliminado.'], correctIndex: 1, feedback: 'Prazo total = 3 + 7 = 10 anos; com 9, ainda falta 1 ano. E vencimento não elimina sozinho: exige listagem de eliminação, autorização e publicidade. Documento com destinação eliminação pode, sim, ser eliminado pelo rito.' },
      { id: 'fix-log-4-4', type: 'quiz', prompt: 'A função essencial do protocolo é:', options: ['Decidir o mérito dos requerimentos recebidos.', 'Classificar o sigilo de todos os documentos do órgão.', 'Registrar, distribuir e controlar a tramitação, com prova de entrega e prazos.', 'Eliminar documentos com prazo vencido.'], correctIndex: 2, feedback: 'Protocolo registra (número, data/hora), distribui e controla tramitação e prazos — não julga mérito, não classifica sigilo em geral e não elimina documento. Sem protocolo, o documento não tem rastro nem prazo correndo.' },
    ],
  },
  'gof-1': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Orçamento público: planejar, gerir e controlar ao mesmo tempo',
        body: `Orçamento público é a lei que estima receitas e fixa despesas para o exercício, autorizando o gasto e limitando-o. Ele cumpre três papéis simultâneos: instrumento de planejamento (traduz prioridades de governo em programas e valores), de gestão (orienta a execução ao longo do ano) e de controle (permite comparar o autorizado com o realizado e cobrar responsabilidade). As funções clássicas do orçamento na economia, na leitura de Musgrave, são alocativa (prover bens e serviços públicos), distributiva (corrigir desigualdades via tributos e transferências) e estabilizadora (amortecer ciclos, sustentando demanda ou contendo inflação). A organização da administração financeira federal reparte papéis: órgãos centrais de planejamento e orçamento, Tesouro Nacional na gestão financeira e da dívida, órgãos setoriais e unidades gestoras que executam, e controle interno e externo fiscalizando. Quem executa não autoriza a si mesmo: autorização vem da lei orçamentária.`,
        keyPoints: ['Orçamento estima receita, fixa/autoriza despesa e limita o gasto.', 'Funções de Musgrave: alocativa, distributiva e estabilizadora.', 'Autorização é legislativa; execução é administrativa; controle é interno e externo.'],
      },
      {
        heading: 'Autonomia do BCB: natureza especial, sem sair da Administração',
        body: `A Lei Complementar nº 179/2021 definiu o Banco Central do Brasil como autarquia de natureza especial, sem vinculação a ministério, com autonomia técnica, operacional, administrativa e financeira, e mandatos fixos de quatro anos para presidente e diretores, não coincidentes com o mandato do Presidente da República. Seu objetivo fundamental é assegurar a estabilidade de preços; sem prejuízo dele, também zelar pela estabilidade e eficiência do sistema financeiro, suavizar flutuações do nível de atividade e fomentar o pleno emprego. Autonomia não é soberania nem isenção: o BCB continua integrando a Administração Pública, submete-se à Constituição e às leis, presta contas e é fiscalizado pelo controle externo. Autonomia protege a decisão técnica de política monetária de pressões de curto prazo; não autoriza gastar fora do orçamento nem descumprir normas de licitação, pessoal e contabilidade.`,
        keyPoints: ['LC 179/2021: autarquia especial, sem vinculação a ministério, mandatos fixos de 4 anos.', 'Objetivo fundamental: estabilidade de preços.', 'Autonomia ≠ isenção de lei, orçamento ou controle externo.'],
      },
      {
        heading: 'Estrutura orçamentária dual: OGU × OAM',
        body: `O BCB tem estrutura orçamentária peculiar, que a FGV cobra com insistência. As despesas administrativas — pessoal, custeio, contratos, tecnologia da informação, investimentos — integram o Orçamento Geral da União (OGU), no orçamento fiscal, submetido anualmente ao Congresso Nacional na Lei Orçamentária Anual e sujeito às normas gerais de administração financeira e à fiscalização do TCU. Já as receitas e encargos das operações típicas de autoridade monetária — política monetária, operações cambiais, emissão de moeda, administração das reservas internacionais — integram o Orçamento de Receitas e Encargos das Operações de Autoridade Monetária (OAM), aprovado pelo Conselho Monetário Nacional (CMN). A lógica: operação de política monetária não é gasto administrativo comum e não deve ficar refém do ciclo anual da LOA; mas despesa administrativa do BCB é gasto público comum e segue o rito orçamentário geral. Trocar os dois lados é o erro clássico.`,
        keyPoints: ['OGU: pessoal, custeio, TI e investimentos do BCB → LOA/Congresso, fiscalização do TCU.', 'OAM: política monetária, câmbio, emissão e reservas → aprovado pelo CMN.', 'A dualidade separa gasto administrativo de operação de autoridade monetária.'],
        codeBlock: `DUALIDADE ORCAMENTARIA DO BCB
OGU (Orcamento Geral da Uniao)
  pessoal, custeio administrativo, contratos, TI, investimentos
  -> integra a LOA, aprovada pelo Congresso Nacional
OAM (Orcamento de Receitas e Encargos das Operacoes
     de Autoridade Monetaria)
  politica monetaria, cambio, emissao de moeda, reservas
  -> aprovado pelo Conselho Monetario Nacional (CMN)`,
      },
      {
        heading: 'PPA, LDO e LOA: o tripé do planejamento orçamentário',
        body: `A Constituição organiza o planejamento em três leis encadeadas. O Plano Plurianual (PPA) estabelece diretrizes, objetivos e metas da administração para quatro anos — vigora do segundo ano de um mandato presidencial ao primeiro ano do mandato seguinte, garantindo continuidade. A Lei de Diretrizes Orçamentárias (LDO) faz a ponte anual: define metas e prioridades para o exercício seguinte, orienta a elaboração da LOA, dispõe sobre alterações tributárias e, por exigência da LRF, traz metas fiscais e riscos fiscais. A Lei Orçamentária Anual (LOA) estima receitas e fixa despesas do ano, compreendendo orçamento fiscal, da seguridade social e de investimento das estatais. Nenhuma despesa pode ser executada fora dessa cadeia: programa sem previsão no PPA e despesa sem dotação na LOA esbarram em vedação constitucional. O ciclo orçamentário percorre elaboração, aprovação, execução e avaliação/controle.`,
        keyPoints: ['PPA: 4 anos, diretrizes/objetivos/metas. LDO: ponte anual, metas e prioridades. LOA: receita e despesa do ano.', 'PPA vai do 2º ano de um mandato ao 1º ano do seguinte.', 'Ciclo: elaboração → aprovação → execução → avaliação/controle.'],
      },
      {
        heading: 'Princípios e orçamento-programa: gastar com finalidade',
        body: `Princípios orçamentários clássicos: unidade (um só orçamento por ente), universalidade (todas as receitas e despesas), anualidade (vigência do exercício), exclusividade (LOA só trata de matéria orçamentária, ressalvadas exceções constitucionais), especificação (despesa discriminada, vedadas dotações globais genéricas), publicidade, equilíbrio e não afetação de receitas de impostos a órgão ou despesa específica, salvo exceções constitucionais. O orçamento-programa supera o orçamento tradicional (que só listava o que comprar) ao organizar a despesa por programas, ações, metas físicas e indicadores: pergunta-se para que se gasta e que resultado se entrega, não apenas quanto se gasta. É essa lógica que permite avaliar eficácia e efetividade depois — tema de gof-5. Princípio não é decoração: dotação global sem especificação, por exemplo, viola a especificação e inviabiliza o controle.`,
        keyPoints: ['Unidade, universalidade, anualidade, exclusividade, especificação, publicidade, não afetação.', 'Orçamento-programa: programa, ação, meta física e indicador — resultado, não só insumo.', 'Dotação genérica viola especificação e impede controle.'],
      },
      {
        heading: 'Classificação da despesa, créditos adicionais e obrigatórias × discricionárias',
        body: `A despesa orçamentária se classifica por vários olhares complementares: institucional (quem gasta — órgão e unidade orçamentária), funcional (função e subfunção — em que área), programática (programa, ação e subtítulo — para que) e por natureza (categoria econômica corrente ou de capital, grupo de natureza, modalidade de aplicação e elemento de despesa — o que se compra). Créditos iniciais são os da LOA; créditos adicionais ajustam o orçamento durante o ano: suplementares reforçam dotação existente, especiais atendem despesa sem dotação específica e extraordinários atendem despesa urgente e imprevisível (calamidade, guerra). Especiais e extraordinários abertos nos últimos quatro meses do exercício podem ser reabertos no seguinte pelo saldo (CF, art. 167, § 2º). Despesas obrigatórias decorrem de lei ou obrigação (pessoal, benefícios, dívida) e não podem ser simplesmente cortadas; discricionárias são as que o gestor pode ajustar — é sobre elas que recai o contingenciamento quando a receita frustra.`,
        keyPoints: ['Classificações: institucional, funcional, programática e por natureza da despesa.', 'Adicionais: suplementar reforça; especial cria para despesa nova; extraordinário é urgente/imprevisível.', 'Contingenciamento recai sobre discricionárias; obrigatórias têm proteção legal.'],
        codeBlock: `CREDITOS ADICIONAIS (Lei 4.320/1964, art. 41)
Suplementar   -> reforca dotacao ja existente
Especial      -> despesa sem dotacao especifica
Extraordinario-> urgente e imprevisivel (calamidade, guerra)
Especiais/extraordinarios abertos nos ultimos 4 meses:
saldo pode ser reaberto no exercicio seguinte (CF 167, par. 2)`,
      },
    ],
    glossary: [
      { term: 'OGU', definition: 'Orçamento Geral da União; no BCB, abriga pessoal, custeio, contratos, TI e investimentos, via LOA.', example: 'Folha de pagamento dos servidores do BCB consta no OGU.' },
      { term: 'OAM', definition: 'Orçamento de Receitas e Encargos das Operações de Autoridade Monetária, aprovado pelo CMN.', example: 'Encargos das operações de política monetária e reservas internacionais.' },
      { term: 'PPA / LDO / LOA', definition: 'Plano Plurianual (4 anos), Lei de Diretrizes Orçamentárias (ponte anual) e Lei Orçamentária Anual.', example: 'A LDO orienta a elaboração da LOA do exercício seguinte.' },
      { term: 'Crédito adicional', definition: 'Autorização que ajusta o orçamento no exercício: suplementar, especial ou extraordinário.', example: 'Crédito especial para despesa nova sem dotação na LOA.' },
      { term: 'Despesa discricionária', definition: 'Despesa que o gestor pode ajustar ou contingenciar, sem obrigação legal de execução integral.', example: 'Custeio administrativo não vinculado é, em regra, discricionário.' },
    ],
    concreteExample: {
      title: 'FGV: onde entra cada gasto do BCB e o crédito de setembro',
      scenario: 'Três situações: (1) pagamento de salários e do contrato de TI do BCB; (2) encargos de operação de política monetária com títulos; (3) crédito especial aberto em setembro para despesa nova, com saldo não usado em dezembro. Classifique cada uma.',
      resolution: 'Passo 1 — salários e contrato de TI são despesas administrativas: integram o OGU, na LOA aprovada pelo Congresso, sob normas gerais de administração financeira e fiscalização do TCU. Passo 2 — encargos de operação de autoridade monetária integram o OAM, aprovado pelo CMN, fora da LOA. Passo 3 — crédito especial atende despesa sem dotação específica; aberto em setembro (últimos quatro meses do exercício: setembro a dezembro), seu saldo pode ser reaberto no exercício seguinte, nos termos do art. 167, § 2º, da Constituição. Erros típicos: mandar salário para o OAM "porque o BCB é autônomo" e afirmar que crédito especial nunca atravessa o ano.',
    },
    trap: 'A pegadinha central é inverter OGU e OAM ou dizer que a autonomia da LC 179/2021 retira o BCB do orçamento e do controle. Não retira: despesa administrativa segue LOA/Congresso/TCU; só a operação de autoridade monetária vai ao OAM aprovado pelo CMN. Também trocam PPA (4 anos) com LDO/LOA (anuais).',
    activities: [
      { id: 'fix-gof-1-1', type: 'quiz', prompt: 'As despesas de pessoal, custeio e TI do BCB integram:', options: ['O OGU, na LOA aprovada pelo Congresso Nacional.', 'O OAM, aprovado pelo CMN.', 'Nenhum orçamento, em razão da autonomia.', 'O orçamento de investimento das estatais.'], correctIndex: 0, feedback: 'Despesa administrativa do BCB é gasto público comum: consta no OGU/LOA, aprovada pelo Congresso e fiscalizada pelo TCU. O OAM abriga operações de autoridade monetária, e autonomia não significa ausência de orçamento.' },
      { id: 'fix-gof-1-2', type: 'quiz', prompt: 'Os encargos das operações de política monetária e de reservas internacionais constam:', options: ['Na LOA, como despesa de custeio.', 'No OAM, aprovado pelo Conselho Monetário Nacional.', 'No PPA, como meta de quatro anos.', 'Na LDO, como meta fiscal.'], correctIndex: 1, feedback: 'Operação típica de autoridade monetária vai ao OAM, aprovado pelo CMN. PPA e LDO são leis de planejamento/diretrizes, não o orçamento dessas operações; e elas não são custeio administrativo da LOA.' },
      { id: 'fix-gof-1-3', type: 'quiz', prompt: 'Crédito adicional destinado a despesa urgente e imprevisível, como calamidade pública, é o:', options: ['Suplementar.', 'Especial.', 'Extraordinário.', 'Inicial.'], correctIndex: 2, feedback: 'Extraordinário atende despesa urgente e imprevisível. Suplementar reforça dotação existente; especial atende despesa sem dotação específica, sem o requisito de urgência imprevisível; inicial é o crédito da própria LOA.' },
      { id: 'fix-gof-1-4', type: 'caso_pratico', prompt: 'Crédito especial aberto em outubro não foi totalmente usado até dezembro. O saldo:', options: ['Perde-se sempre em 31 de dezembro.', 'Converte-se automaticamente em crédito suplementar.', 'Só pode ser usado para pessoal.', 'Pode ser reaberto no exercício seguinte, por ter sido aberto nos últimos quatro meses.'], correctIndex: 3, feedback: 'CF, art. 167, § 2º: créditos especiais e extraordinários abertos nos últimos quatro meses do exercício podem ser reabertos no seguinte pelo saldo. Outubro está nesse intervalo; não há conversão automática nem perda obrigatória.' },
    ],
  },
  'gof-2': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Programação financeira e cronograma de desembolso',
        body: `Ter dotação na LOA não significa poder gastar tudo em janeiro. A programação financeira distribui a execução ao longo do exercício conforme a previsão de arrecadação, fixando limites de empenho e de pagamento por período — é o casamento entre orçamento (autorização) e caixa (dinheiro disponível). O cronograma de desembolso detalha quando os pagamentos devem ocorrer, permitindo ao Tesouro gerir liquidez e ao gestor planejar contratações sem prometer o que o caixa não sustenta. Quando a receita frustra a previsão, a LRF impõe limitação de empenho e movimentação financeira (contingenciamento), recaindo sobre despesas discricionárias. Disponibilidade orçamentária (há dotação?) e disponibilidade financeira (há caixa?) são perguntas distintas: despesa com dotação e sem caixa espera; despesa com caixa e sem dotação é proibida.`,
        keyPoints: ['Programação financeira casa autorização orçamentária com fluxo de caixa.', 'Dotação ≠ caixa: disponibilidade orçamentária e financeira são distintas.', 'Frustração de receita gera limitação de empenho sobre discricionárias.'],
      },
      {
        heading: 'Descentralização de créditos × movimentação de recursos',
        body: `Crédito orçamentário é autorização para gastar; recurso financeiro é dinheiro para pagar. Descentralização de créditos transfere autorização entre unidades: destaque é a descentralização externa, entre órgãos ou entidades diferentes; provisão é a interna, entre unidades do mesmo órgão. Movimentação de recursos financeiros transfere o dinheiro, por exemplo via sub-repasse à unidade executora. Confundir os dois planos gera o clássico "tenho crédito mas não tenho financeiro" — a unidade pode empenhar, mas não consegue pagar até o recurso chegar. A unidade gestora que recebe crédito descentralizado executa e presta contas da aplicação; quem descentraliza acompanha e responde pela finalidade. Descentralizar não é abdicar: a finalidade da dotação acompanha o crédito para onde ele for.`,
        keyPoints: ['Crédito = autorização; recurso financeiro = caixa para pagar.', 'Destaque: entre órgãos. Provisão: dentro do mesmo órgão.', 'A finalidade da dotação acompanha o crédito descentralizado.'],
      },
      {
        heading: 'Estágios da despesa: empenho, liquidação e pagamento',
        body: `A execução da despesa pública percorre estágios obrigatórios (Lei nº 4.320/1964). Empenho é o ato que reserva dotação e cria obrigação de pagamento pendente de condição: nasce o compromisso, ainda sem saída de caixa; é vedado empenhar sem dotação ou acima dela. Liquidação verifica o direito do credor: o bem foi entregue ou o serviço prestado, conforme contrato, com conferência de documentos — é o atesto de que a administração deve. Pagamento é a ordem e a efetiva saída do recurso ao credor, após a liquidação. A sequência não se inverte: pagar sem liquidar é pagar sem saber se deve; liquidar sem empenho é reconhecer dívida sem reserva. Cada estágio responde a uma pergunta: empenho, "há autorização e compromisso?"; liquidação, "o credor entregou e tem direito?"; pagamento, "o dinheiro saiu para o credor certo?".`,
        keyPoints: ['Empenho reserva dotação e cria compromisso; liquidação verifica o direito do credor; pagamento extingue.', 'Nunca pagar sem liquidar, nem liquidar sem empenho prévio.', 'Empenho sem dotação ou acima dela é vedado.'],
        codeBlock: `ESTAGIOS DA DESPESA (Lei 4.320/1964)
1. Empenho    -> reserva a dotacao, cria o compromisso
2. Liquidacao -> verifica entrega/servico e o direito do credor
3. Pagamento  -> saida do recurso ao credor
Sequencia obrigatoria: nao se paga sem liquidar.`,
      },
      {
        heading: 'Modalidades de empenho: ordinário, estimativa e global',
        body: `O empenho ordinário atende despesa de valor conhecido e pagamento único: compra de equipamento por preço fechado, por exemplo. O empenho por estimativa atende despesa cujo valor exato não se conhece de antemão, como água, energia e telefonia: empenha-se uma estimativa e ajusta-se conforme o consumo real, com reforço ou anulação parcial. O empenho global atende despesa contratual de valor determinado e pagamento parcelado, como contrato de serviço continuado de 12 meses: empenha-se o total do exercício e liquida-se/paga-se por parcela, conforme medição. Escolher a modalidade errada bagunça o controle: empenho ordinário para conta de luz exigiria novo empenho a cada fatura; estimativa para compra fechada enfraquece o compromisso exato. Reforço aumenta empenho existente; anulação reduz ou cancela, liberando dotação.`,
        keyPoints: ['Ordinário: valor conhecido, pagamento único.', 'Estimativa: valor incerto (água, energia, telefone).', 'Global: contrato de valor determinado, pagamento parcelado.'],
      },
      {
        heading: 'Restos a pagar e despesas de exercícios anteriores',
        body: `Despesa empenhada e não paga até 31 de dezembro inscreve-se em restos a pagar. Se já foi liquidada (credor entregou, administração deve, só falta pagar), é resto a pagar processado. Se foi empenhada mas não liquidada (entrega pendente ou em verificação), é não processado — e sua manutenção exige que a obrigação ainda seja válida; empenho que não corresponde a compromisso real deve ser cancelado, não "guardado" para o ano seguinte. Restos a pagar não são orçamento novo: são compromissos do exercício anterior pagos com caixa do seguinte, e por isso pressionam a programação financeira. Despesa de exercício anterior (DEA) é outra figura: obrigação reconhecida depois, sem empenho no ano próprio (ou com empenho cancelado), paga à conta de dotação específica do orçamento vigente, após reconhecimento da dívida. Confundir RP com DEA é erro frequente de prova.`,
        keyPoints: ['RP processado: empenhado + liquidado + não pago. Não processado: empenhado, não liquidado.', 'RP é compromisso antigo pago com caixa novo; não é dotação nova.', 'DEA: dívida reconhecida depois, paga com dotação do orçamento vigente.'],
      },
      {
        heading: 'Suprimento de fundos: exceção controlada para gasto miúdo e urgente',
        body: `Suprimento de fundos (regime de adiantamento) é a entrega de recurso a servidor para despesas que não podem seguir o processo normal: gasto miúdo, urgente ou em local sem estrutura de pagamento. É exceção, não atalho: exige concessão formal, limite, prazo de aplicação e prestação de contas com documentos; o suprido responde pessoalmente pelos valores e não pode aplicar em finalidade diversa nem fracionar para fugir de licitação. Não se concede suprimento a quem já tem um em aberto sem prestação de contas aprovada, nas hipóteses vedadas pela norma. O desenho é de confiança controlada: agilidade para o pequeno e urgente, com rastro documental completo depois. Usar suprimento para compra rotineira planejável inverte a lógica e caracteriza desvio do instituto.`,
        keyPoints: ['Suprimento: gasto miúdo/urgente que não segue o processo normal.', 'Concessão formal, limite, prazo e prestação de contas obrigatória.', 'Suprido responde pessoalmente; vedado desviar finalidade ou fracionar.'],
      },
    ],
    glossary: [
      { term: 'Empenho', definition: 'Ato que reserva dotação e cria obrigação de pagamento pendente de condição.', example: 'Empenho global do contrato anual de limpeza.' },
      { term: 'Liquidação', definition: 'Verificação do direito do credor, com conferência da entrega ou do serviço prestado.', example: 'Atesto da medição mensal antes do pagamento da fatura.' },
      { term: 'Restos a pagar processados', definition: 'Despesas empenhadas e liquidadas, não pagas até 31 de dezembro.', example: 'Serviço atestado em dezembro e pago em janeiro.' },
      { term: 'Restos a pagar não processados', definition: 'Despesas empenhadas e não liquidadas até o fim do exercício.', example: 'Equipamento empenhado em dezembro, entregue no ano seguinte.' },
      { term: 'Suprimento de fundos', definition: 'Adiantamento a servidor para despesa miúda ou urgente, com prestação de contas.', example: 'Pequeno reparo emergencial em unidade do interior.' },
    ],
    concreteExample: {
      title: 'FGV: empenhou 100, liquidou 80, pagou 60 — o que vira resto a pagar?',
      scenario: 'Contrato de serviço continuado com empenho global de R$ 100 mil no exercício. Até 31 de dezembro, foram liquidadas medições de R$ 80 mil e pagas faturas de R$ 60 mil. Classifique os saldos em restos a pagar.',
      resolution: 'Passo 1 — liquidado e não pago: 80 − 60 = R$ 20 mil são restos a pagar processados (o credor já tem direito reconhecido, falta só o caixa). Passo 2 — empenhado e não liquidado: 100 − 80 = R$ 20 mil são restos a pagar não processados (compromisso assumido, entrega/medição pendente de verificação). Passo 3 — conferência: pago (60) + RP processado (20) + RP não processado (20) = 100, o total empenhado. Erro típico: chamar os R$ 40 mil não pagos de "processados" — só é processado o que já passou pela liquidação.',
    },
    trap: 'A FGV inverte estágios ("pagamento verifica o direito do credor" — quem verifica é a liquidação), chama todo saldo não pago de resto a pagar processado e confunde destaque (entre órgãos) com provisão (interna). Também trata suprimento de fundos como forma normal de compra, quando é exceção para gasto miúdo e urgente com prestação de contas.',
    activities: [
      { id: 'fix-gof-2-1', type: 'quiz', prompt: 'Empenho de R$ 50 mil, liquidação de R$ 50 mil e pagamento de R$ 35 mil até 31/12. Os restos a pagar são:', options: ['R$ 15 mil não processados.', 'R$ 15 mil processados.', 'R$ 50 mil processados.', 'Não há restos a pagar.'], correctIndex: 1, feedback: 'Liquidado e não pago (50 − 35 = 15) é resto a pagar processado: o direito do credor já foi verificado. Não processado seria empenhado sem liquidação, o que não ocorre aqui.' },
      { id: 'fix-gof-2-2', type: 'quiz', prompt: 'Conta mensal de energia elétrica, de valor variável, deve ser empenhada por:', options: ['Empenho ordinário.', 'Empenho global.', 'Empenho por estimativa.', 'Suprimento de fundos.'], correctIndex: 2, feedback: 'Valor exato desconhecido de antemão pede empenho por estimativa, ajustado ao consumo real. Ordinário é valor conhecido e pagamento único; global é contrato de valor determinado parcelado; suprimento é exceção miúda/urgente.' },
      { id: 'fix-gof-2-3', type: 'quiz', prompt: 'A descentralização de crédito orçamentário entre órgãos diferentes denomina-se:', options: ['Provisão.', 'Sub-repasse.', 'Contingenciamento.', 'Destaque.'], correctIndex: 3, feedback: 'Destaque é a descentralização externa, entre órgãos/entidades; provisão é interna, entre unidades do mesmo órgão. Sub-repasse movimenta recurso financeiro, não crédito; contingenciamento limita empenho.' },
      { id: 'fix-gof-2-4', type: 'caso_pratico', prompt: 'Servidor pede suprimento de fundos para compra rotineira e planejável de material de expediente do trimestre. A conduta correta é:', options: ['Negar: suprimento é exceção para gasto miúdo/urgente; compra planejável segue o processo normal de contratação.', 'Conceder, pois suprimento agiliza a compra.', 'Conceder em parcelas mensais para não chamar atenção.', 'Conceder sem prestação de contas, por ser material comum.'], correctIndex: 0, feedback: 'Suprimento de fundos não é atalho para compra rotineira planejável: é adiantamento excepcional para despesa miúda ou urgente, com limite, prazo e prestação de contas. Fracionar em parcelas agrava a irregularidade.' },
    ],
  },
  'gof-3': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Planejar a contratação: PCA, ETP e termo de referência',
        body: `A Lei nº 14.133/2021 colocou o planejamento no centro da contratação pública. O Plano de Contratações Anual (PCA) consolida o que o órgão pretende contratar no exercício, alinhando demanda, orçamento e calendário — comprar fora do plano vira exceção justificada, não rotina. O Estudo Técnico Preliminar (ETP) analisa a necessidade, alternativas de solução, estimativa de quantidades e de valor, riscos e viabilidade: é onde se decide o que contratar e por quê, antes de escrever o edital. O termo de referência (TR), para bens e serviços, detalha o objeto, requisitos, modelo de execução e de gestão, critérios de medição e pagamento. Pular o ETP e ir direto ao TR é desenhar a solução sem ter entendido o problema — fonte clássica de contratação superdimensionada, inexequível ou direcionada. Planejamento bem feito também alimenta a gestão orçamentária: despesa de custeio e investimento prevista entra na proposta orçamentária com valor realista.`,
        keyPoints: ['PCA: o que contratar no ano. ETP: necessidade e alternativas. TR: objeto detalhado.', 'ETP vem antes do TR: primeiro o problema, depois a solução.', 'Planejamento conecta contratação com orçamento e calendário.'],
      },
      {
        heading: 'Pesquisa e estimativa de preços: o valor de referência',
        body: `Estimar o preço é definir o teto e a referência de julgamento da contratação. A pesquisa de preços combina fontes: contratações similares de outros órgãos, painéis de preços públicos, tabelas oficiais, cotações com fornecedores — com registro das fontes, datas e metodologia. Pesquisa malfeita produz dois desastres opostos: preço estimado alto demais, que legitima sobrepreço; ou baixo demais, que gera licitação deserta ou proposta inexequível seguida de abandono do contrato. Cesta de preços com tratamento estatístico (média, mediana, menor preço, conforme o caso e a justificativa) e descarte fundamentado de valores discrepantes é o padrão esperado. Preço de referência não é chute nem cópia da cotação do fornecedor interessado: é evidência documentada de mercado, auditável depois pelo controle.`,
        keyPoints: ['Fontes combinadas: contratações similares, painéis públicos, tabelas, cotações.', 'Estimativa alta legitima sobrepreço; baixa gera deserta ou inexequível.', 'Metodologia e fontes registradas e auditáveis.'],
      },
      {
        heading: 'Modalidades, critérios de julgamento e contratação direta',
        body: `Modalidades da Lei nº 14.133/2021 (art. 28): pregão (bens e serviços comuns), concorrência (bens e serviços especiais e obras), concurso (trabalho técnico, científico ou artístico), leilão (alienação de bens) e diálogo competitivo (solução inovadora que a administração não sabe especificar de antemão). Critérios de julgamento (art. 33) incluem menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance e maior retorno econômico. Contratação direta tem duas portas distintas: dispensa, quando a licitação é possível mas a lei autoriza não licitar em hipóteses taxativas (valor baixo, emergência, entre outras); inexigibilidade, quando a competição é inviável (fornecedor exclusivo, serviço técnico especializado de natureza singular com notória especialização, artista consagrado). Dispensa e inexigibilidade exigem processo fundamentado e justificativa de preço — direta não significa informal.

Na dispensa por valor (art. 75, I e II), os limites originais da lei (R$ 100 mil e R$ 50 mil) são atualizados todo 1º de janeiro pelo IPCA-E, por decreto federal divulgado no PNCP (art. 182). Pelos valores vigentes em 2026 (Decreto nº 12.807/2025), é dispensável a licitação em contratações inferiores a R$ 130.984,20 para obras, serviços de engenharia e manutenção de veículos automotores (inciso I) e inferiores a R$ 65.492,11 para outros serviços e compras (inciso II) — apurados pelo somatório anual das despesas de mesma natureza da unidade gestora (art. 75, § 1º), para coibir o fracionamento. Os limites dobram para consórcio público e autarquia ou fundação qualificada como agência executiva (§ 2º). Como a atualização é anual e o edital admite cobrança de alterações legislativas posteriores à sua publicação, confira o decreto vigente no ano da prova: o que a banca cobra com segurança é o mecanismo (dois tetos, o de engenharia é o dobro do de compras) e a ordem de grandeza, não os centavos.`,
        keyPoints: ['Modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo.', 'Dispensa: licitação possível, lei autoriza não licitar. Inexigibilidade: competição inviável.', 'Contratação direta exige fundamentação e justificativa de preço.', 'Dispensa por valor (2026): < R$ 130.984,20 engenharia/obras; < R$ 65.492,11 compras/outros serviços; reajuste anual pelo IPCA-E (art. 182).'],
        codeBlock: `LEI 14.133/2021 - MAPA RAPIDO
Modalidades (art. 28): pregao | concorrencia | concurso
                       leilao | dialogo competitivo
Dispensa        -> licitar e possivel, a lei autoriza nao licitar
Inexigibilidade -> competicao inviavel (exclusividade, singularidade)`,
      },
      {
        heading: 'Gestão financeira do contrato: medição, fatura, liquidação e saldo',
        body: `Assinado o contrato, começa a gestão financeira: acompanhar execução física e financeira juntas. Em serviços continuados (limpeza, vigilância, manutenção, TI), o ciclo mensal é medição do que foi executado, conferência de documentos fiscais e comprovações (folha, encargos, relatórios), atesto pelo fiscal, liquidação e pagamento. Pagar fatura sem conferir medição e documentos é transformar liquidação em carimbo. O controle de saldo contratual acompanha valor contratado, empenhado, liquidado, pago e remanescente, projetando se o saldo cobre até o fim da vigência ou se será preciso aditivo, nova contratação ou redução de escopo. Despesas de custeio (manutenção da operação) e de investimento (formação/ampliação de ativo) têm natureza e impacto distintos no orçamento e no patrimônio — classificar errado distorce execução e contabilidade. Ordem cronológica de pagamentos por fonte de recurso é regra de impessoalidade: paga-se quem liquidou antes, ressalvadas exceções legais justificadas.`,
        keyPoints: ['Ciclo: medição → conferência fiscal → atesto → liquidação → pagamento.', 'Saldo contratual: contratado, empenhado, liquidado, pago e projeção até o fim.', 'Ordem cronológica de pagamento é regra; exceção é justificada.'],
      },
      {
        heading: 'Reajuste, repactuação e revisão: três remédios diferentes',
        body: `Contrato longo sofre variação de custo, e a lei oferece três instrumentos que a FGV mistura. Reajuste corrige o preço por índice previsto no contrato (IPCA, INPC ou índice setorial), após o interregno mínimo de um ano contado da data do orçamento estimado ou da proposta, conforme o caso: é automático no sentido de não exigir prova de aumento de custo item a item, basta o índice. Repactuação é típica de serviços com dedicação exclusiva de mão de obra: recompõe o preço a partir da variação dos custos trabalhistas, demonstrada analiticamente, em regra vinculada à convenção coletiva da categoria e também respeitando interregno de um ano. Revisão (reequilíbrio econômico-financeiro) responde a fato imprevisível, ou previsível de consequências incalculáveis, que desequilibra o contrato: exige demonstração do impacto e não depende de índice nem de aniversário. Trocar os três — pedir repactuação de contrato de fornecimento sem mão de obra dedicada, por exemplo — é erro de enquadramento.`,
        keyPoints: ['Reajuste: índice contratual, interregno de 1 ano.', 'Repactuação: mão de obra dedicada, custo trabalhista demonstrado, convenção coletiva.', 'Revisão: fato imprevisível que desequilibra, com prova do impacto.'],
        codeBlock: `REAJUSTE x REPACTUACAO x REVISAO
Reajuste    -> indice do contrato (IPCA/INPC), apos 1 ano
Repactuacao -> mao de obra dedicada, planilha de custos, CCT
Revisao     -> fato imprevisivel, reequilibrio demonstrado`,
      },
      {
        heading: 'Alterações, prorrogação e o fiscal do contrato',
        body: `Contrato administrativo pode ser alterado unilateralmente pela administração nos limites legais (acréscimos e supressões quantitativas dentro dos percentuais da lei) ou por acordo, sempre com justificativa e manutenção do equilíbrio econômico-financeiro. Prorrogação de serviço continuado exige previsão contratual, vantajosidade demonstrada e disponibilidade orçamentária — prorrogar no automático, sem comparar com o mercado, é gestão preguiçosa e arriscada. A fiscalização é exercida por fiscal designado, distinto do gestor do contrato, com registro das ocorrências, comunicação de falhas e aplicação do rito de sanções quando cabível, assegurados contraditório e ampla defesa. Segregação reaparece: quem fiscaliza e atesta não é quem ordena o pagamento. Contrato sem fiscal atuante vira pagamento por confiança — e confiança não é controle.`,
        keyPoints: ['Alteração dentro dos limites legais, justificada, com equilíbrio preservado.', 'Prorrogação exige previsão, vantajosidade e orçamento.', 'Fiscal atesta; gestor gere; ordenador paga — funções segregadas.'],
      },
    ],
    glossary: [
      { term: 'PCA', definition: 'Plano de Contratações Anual: consolida as contratações pretendidas no exercício.', example: 'Demanda de TI e de serviços continuados prevista no PCA do ano.' },
      { term: 'ETP', definition: 'Estudo Técnico Preliminar: analisa necessidade, alternativas, quantidades, valor e riscos.', example: 'ETP compara comprar, locar ou contratar serviço antes do TR.' },
      { term: 'Termo de referência', definition: 'Documento que detalha objeto, requisitos, execução, medição e pagamento da contratação.', example: 'TR do serviço de limpeza com critérios de medição mensal.' },
      { term: 'Repactuação', definition: 'Recomposição de preço de serviço com mão de obra dedicada, por variação demonstrada de custos trabalhistas.', example: 'Repactuação após nova convenção coletiva da categoria.' },
      { term: 'Dispensa × inexigibilidade', definition: 'Dispensa: lei autoriza não licitar. Inexigibilidade: competição inviável.', example: 'Fornecedor exclusivo é inexigibilidade, não dispensa.' },
    ],
    concreteExample: {
      title: 'FGV: reajuste de contrato de limpeza ou repactuação?',
      scenario: 'Contrato de limpeza com dedicação exclusiva de mão de obra, 14 meses de vigência. A convenção coletiva elevou salários e encargos da categoria. A empresa pede "reajuste pelo IPCA acumulado". Qual o instrumento correto e como se calcula?',
      resolution: 'Passo 1 — enquadramento: serviço continuado com dedicação exclusiva de mão de obra não se corrige por índice genérico; o instrumento é a repactuação, que recompõe o preço pela variação demonstrada dos custos trabalhistas. Passo 2 — cálculo: a empresa apresenta planilha analítica; suponha custo mensal de mão de obra e encargos de R$ 80 mil e demais custos de R$ 20 mil (total R$ 100 mil). Se a CCT elevou o custo trabalhista em 6%, o novo custo de mão de obra é 80.000 × 1,06 = R$ 84.800; novo preço mensal = 84.800 + 20.000 = R$ 104.800, variação de 4,8% sobre o total — não 6% sobre tudo. Passo 3 — requisitos: interregno de um ano respeitado (14 meses, ok), demonstração analítica e conferência da administração. Aplicar IPCA sobre o preço cheio seria reajuste, instrumento errado para este contrato.',
    },
    trap: 'A FGV troca dispensa com inexigibilidade, reajuste com repactuação e trata contratação direta como informal. Também sugere pagar fatura sem medição/atesto "para cumprir o prazo" — liquidação sem conferência é irregularidade, não eficiência. ETP depois do TR inverte o planejamento.',
    activities: [
      { id: 'fix-gof-3-1', type: 'quiz', prompt: 'Fornecedor exclusivo de peça indispensável, sem substituto no mercado, caracteriza:', options: ['Dispensa de licitação.', 'Pregão eletrônico.', 'Inexigibilidade de licitação, por inviabilidade de competição.', 'Diálogo competitivo.'], correctIndex: 2, feedback: 'Exclusividade torna a competição inviável: é inexigibilidade, com comprovação da exclusividade e justificativa de preço. Dispensa pressupõe licitação possível que a lei autoriza não realizar.' },
      { id: 'fix-gof-3-2', type: 'quiz', prompt: 'A ordem correta do planejamento da contratação é:', options: ['TR, depois ETP, depois PCA.', 'Edital, ETP e PCA.', 'Pesquisa de preços dispensa ETP e TR.', 'PCA, ETP e, então, termo de referência.'], correctIndex: 3, feedback: 'O PCA consolida a demanda do ano, o ETP estuda necessidade e alternativas e o TR detalha o objeto. Inverter ETP e TR desenha a solução antes de entender o problema.' },
      { id: 'fix-gof-3-3', type: 'caso_pratico', prompt: 'Fatura de serviço continuado chegou sem medição nem documentos comprobatórios, e o prazo de pagamento vence amanhã. O fiscal deve:', options: ['Não atestar sem conferência: liquidação exige verificação da execução e dos documentos.', 'Atestar e liquidar para não atrasar, conferindo depois.', 'Pagar metade e conferir o restante no mês seguinte.', 'Cancelar o contrato imediatamente.'], correctIndex: 0, feedback: 'Liquidação verifica o direito do credor: medição, documentos fiscais e comprovação do serviço. Atestar sem conferir transforma controle em carimbo e expõe o fiscal e o ordenador a responsabilização.' },
      { id: 'fix-gof-3-4', type: 'quiz', prompt: 'Preço mensal de R$ 50 mil, sendo R$ 40 mil de mão de obra dedicada. CCT eleva custo trabalhista em 5%. Pela repactuação, o novo preço é:', options: ['R$ 52.500 (5% sobre o total).', 'R$ 52.000 (40.000 × 1,05 + 10.000).', 'R$ 50.000, pois repactuação não altera preço.', 'R$ 55.000.'], correctIndex: 1, feedback: 'Repactuação incide sobre o custo trabalhista demonstrado: 40.000 × 1,05 = 42.000, mais os demais custos de 10.000, total R$ 52.000. Aplicar 5% sobre o preço cheio (52.500) majora indevidamente a parcela não trabalhista.' },
    ],
  },
  'gof-4': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Contabilidade pública: orçamento, finanças e patrimônio ao mesmo tempo',
        body: `A contabilidade aplicada ao setor público registra três dimensões que precisam conciliar: orçamentária (autorização e execução da receita e da despesa), financeira (caixa, recebimentos e pagamentos) e patrimonial (ativos, passivos e variações do patrimônio). O Plano de Contas Aplicado ao Setor Público (PCASP) organiza isso em classes: 1 ativo, 2 passivo e patrimônio líquido, 3 variações patrimoniais diminutivas, 4 variações patrimoniais aumentativas, 5 controles da aprovação do planejamento e orçamento, 6 controles da execução, 7 controles devedores e 8 controles credores. Comprar um equipamento, por exemplo, gera registro orçamentário (empenho/liquidação), financeiro (pagamento) e patrimonial (incorporação ao imobilizado) — três olhares sobre o mesmo fato. Conciliação e conformidade conferem se os registros batem entre si e com documentos; divergência não conciliada é onde erro e fraude se escondem.`,
        keyPoints: ['Três dimensões: orçamentária, financeira e patrimonial — conciliadas.', 'PCASP: classes 1–4 patrimoniais, 5–6 orçamentárias, 7–8 de controle.', 'Um fato gera registros nas três dimensões.'],
      },
      {
        heading: 'Regimes contábeis: caixa, competência e o regime orçamentário',
        body: `Regime de caixa reconhece receita e despesa pelo recebimento/pagamento; regime de competência reconhece pelo fato gerador, independentemente do caixa. No setor público brasileiro convivem os dois: para fins orçamentários, a Lei nº 4.320/1964 (art. 35) considera receita a arrecadada no exercício e despesa a empenhada — regime orçamentário próprio. Para fins patrimoniais, vale a competência: serviço prestado em dezembro e pago em janeiro é variação patrimonial diminutiva de dezembro e passivo ao fim do ano. Essa convivência explica por que resultado orçamentário e resultado patrimonial do mesmo exercício diferem sem que um esteja "errado": medem coisas diferentes. A FGV testa exatamente isso, apresentando despesa empenhada e não liquidada como se já fosse variação patrimonial — não é: sem entrega, não há fato gerador patrimonial.`,
        keyPoints: ['Orçamentário (Lei 4.320, art. 35): receita arrecadada, despesa empenhada.', 'Patrimonial: competência, pelo fato gerador.', 'Resultado orçamentário ≠ resultado patrimonial, e ambos podem estar certos.'],
      },
      {
        heading: 'Patrimônio, variações patrimoniais e demonstrações (DCASP)',
        body: `Patrimônio público é o conjunto de bens, direitos e obrigações. Variações patrimoniais aumentativas (VPA) elevam o patrimônio líquido (receita de tributos pelo fato gerador, por exemplo) e diminutivas (VPD) o reduzem (consumo de material, depreciação, pessoal). Depreciação, amortização (intangível) e exaustão (recursos naturais) reconhecem o consumo do ativo; baixa retira bem do patrimônio com o rito de log-3. As Demonstrações Contábeis Aplicadas ao Setor Público incluem Balanço Patrimonial (posição em data), Demonstração das Variações Patrimoniais (resultado patrimonial), Balanço Orçamentário (receitas e despesas previstas × realizadas), Balanço Financeiro (ingressos e dispêndios), Demonstração dos Fluxos de Caixa e notas explicativas. Cada demonstração responde a uma pergunta; ler só o balanço orçamentário e concluir sobre o patrimônio é trocar a pergunta.`,
        keyPoints: ['VPA aumenta e VPD diminui o patrimônio líquido.', 'Depreciação/amortização/exaustão reconhecem consumo do ativo.', 'DCASP: BP, DVP, BO, BF, DFC e notas — cada uma, uma pergunta.'],
      },
      {
        heading: 'Controle interno, externo, auditoria e transparência',
        body: `Controle interno é o exercido pela própria administração sobre seus atos: segregação de funções, conferências, conformidade de registros, auditoria interna e corregedoria. Controle externo é exercido pelo Poder Legislativo com auxílio do Tribunal de Contas, que julga contas, fiscaliza legalidade, legitimidade e economicidade e pode aplicar sanções. Auditoria examina evidências com método e independência; fiscalização acompanha e verifica cumprimento. Transparência é o outro lado do controle: publicidade ativa (portal da transparência, relatórios fiscais) e passiva (resposta a pedidos de acesso, na LAI) permitem controle social. Prestação de contas fecha o ciclo: quem gere recurso público demonstra o que fez, com documentos, e responde pelo resultado. Controle não é inimigo da gestão: é o que dá segurança jurídica a quem decide bem.`,
        keyPoints: ['Interno: própria administração. Externo: Legislativo com Tribunal de Contas.', 'Transparência ativa (publicar) e passiva (responder a pedidos).', 'Quem gere recurso público presta contas e responde.'],
      },
      {
        heading: 'LRF: princípios e instrumentos de planejamento fiscal',
        body: `A Lei Complementar nº 101/2000, Lei de Responsabilidade Fiscal, impõe gestão fiscal planejada e transparente: prevenir riscos e corrigir desvios que afetem o equilíbrio das contas. Ela se apoia em planejamento (PPA, LDO com Anexo de Metas Fiscais e Anexo de Riscos Fiscais, LOA compatível com as metas), limites (pessoal, dívida, operações de crédito), transparência (relatórios periódicos) e responsabilização. Receita corrente líquida (RCL) é a base de cálculo dos limites: receitas correntes arrecadadas nos últimos 12 meses, com deduções legais. Despesa obrigatória de caráter continuado exige estimativa de impacto e compensação; renúncia de receita exige demonstração de que foi considerada nas metas ou medidas de compensação. A LRF não proíbe gastar: proíbe gastar sem lastro, sem limite e sem transparência.`,
        keyPoints: ['LRF: planejamento, limites, transparência e responsabilização.', 'RCL (12 meses, com deduções) é a base dos limites.', 'Despesa continuada e renúncia de receita exigem impacto e compensação.'],
      },
      {
        heading: 'Limites da LRF e relatórios: os números que a FGV cobra',
        body: `Despesa total com pessoal tem teto sobre a RCL: União 50%, estados e municípios 60%, repartidos entre Poderes e órgãos. Atingido 95% do limite (limite prudencial), ficam vedados reajustes, criação de cargos e novas admissões, ressalvadas exceções; aos 90% (limite de alerta), o Tribunal de Contas emite alerta. Dívida consolidada líquida tem limites fixados pelo Senado Federal (estados 200% da RCL e municípios 120% da RCL); operações de crédito em geral até 16% da RCL e antecipação de receita orçamentária (ARO) até 7% da RCL, conforme resoluções do Senado. Transparência tem calendário: Relatório Resumido da Execução Orçamentária (RREO) bimestral e Relatório de Gestão Fiscal (RGF) quadrimestral, publicados em até 30 dias após o período. Limite sem consequência seria sugestão: a LRF prevê vedações, prazos de recondução e sanções institucionais e pessoais.`,
        keyPoints: ['Pessoal: União 50% da RCL; estados/municípios 60%. Prudencial 95%, alerta 90% do limite.', 'Dívida: estados 200% e municípios 120% da RCL; crédito 16% e ARO 7% da RCL.', 'RREO bimestral e RGF quadrimestral, publicação em até 30 dias.'],
        codeBlock: `LRF (LC 101/2000) - LIMITES SOBRE A RCL
Pessoal: Uniao 50% | Estados 60% | Municipios 60%
  alerta = 90% do limite | prudencial = 95% do limite
Divida consolidada liquida: Estados 200% | Municipios 120%
Operacoes de credito: 16% | ARO: 7%
RREO bimestral | RGF quadrimestral | publicar em ate 30 dias`,
      },
    ],
    glossary: [
      { term: 'PCASP', definition: 'Plano de Contas Aplicado ao Setor Público, com classes patrimoniais, orçamentárias e de controle.', example: 'Classe 1 ativo, classe 2 passivo, classes 5 e 6 controles orçamentários.' },
      { term: 'VPA e VPD', definition: 'Variações patrimoniais aumentativas e diminutivas, que alteram o patrimônio líquido.', example: 'Depreciação é VPD; receita tributária pelo fato gerador é VPA.' },
      { term: 'RCL', definition: 'Receita corrente líquida dos últimos 12 meses, com deduções legais; base dos limites da LRF.', example: 'Limite de pessoal da União é 50% da RCL.' },
      { term: 'Limite prudencial', definition: '95% do limite de pessoal; ao atingi-lo, incidem vedações de reajuste e admissões.', example: 'União: prudencial corresponde a 47,5% da RCL.' },
      { term: 'RREO e RGF', definition: 'Relatório Resumido da Execução Orçamentária (bimestral) e Relatório de Gestão Fiscal (quadrimestral).', example: 'Ambos publicados em até 30 dias após o período.' },
    ],
    concreteExample: {
      title: 'FGV: limite de pessoal, alerta e prudencial com a mesma RCL',
      scenario: 'Um estado tem RCL de R$ 10 bilhões. A despesa total com pessoal é de R$ 5,85 bilhões. Verifique o limite, o alerta e o prudencial e diga a situação.',
      resolution: 'Passo 1 — limite estadual de pessoal: 60% da RCL = 0,60 × 10 = R$ 6,0 bilhões. A despesa de R$ 5,85 bi está abaixo do teto. Passo 2 — limite de alerta: 90% do limite = 0,90 × 6,0 = R$ 5,4 bilhões (54% da RCL) — já ultrapassado, cabe alerta do Tribunal de Contas. Passo 3 — limite prudencial: 95% do limite = 0,95 × 6,0 = R$ 5,7 bilhões (57% da RCL) — também ultrapassado (5,85 > 5,7), incidindo as vedações: sem reajuste, sem criação de cargos e sem novas admissões, ressalvadas as exceções legais. Erro típico: calcular alerta e prudencial como 90% e 95% da RCL, quando são percentuais do limite.',
    },
    trap: 'A FGV calcula limite prudencial como 95% da RCL (é 95% do limite de pessoal) e troca RREO bimestral com RGF quadrimestral. Na contabilidade, trata despesa empenhada como variação patrimonial e confunde resultado orçamentário com patrimonial — regimes diferentes, resultados diferentes, ambos legítimos.',
    activities: [
      { id: 'fix-gof-4-1', type: 'quiz', prompt: 'União com RCL de R$ 200 bilhões: o limite de despesa com pessoal e o prudencial são, respectivamente:', options: ['R$ 120 bi e R$ 114 bi.', 'R$ 100 bi e R$ 190 bi.', 'R$ 60 bi e R$ 57 bi.', 'R$ 100 bi e R$ 95 bi.'], correctIndex: 3, feedback: 'Limite da União = 50% da RCL = R$ 100 bi. Prudencial = 95% do limite = 0,95 × 100 = R$ 95 bi (47,5% da RCL). R$ 120 bi seria o limite de estados/municípios (60%).' },
      { id: 'fix-gof-4-2', type: 'quiz', prompt: 'Serviço prestado em dezembro, liquidado em dezembro e pago em janeiro. Patrimonialmente, a variação diminutiva pertence a:', options: ['Dezembro, pelo regime de competência.', 'Janeiro, pelo regime de caixa.', 'Ao exercício do empenho, sempre.', 'Não há variação patrimonial em serviço.'], correctIndex: 0, feedback: 'Na dimensão patrimonial vale a competência: o fato gerador (serviço prestado) ocorreu em dezembro, gerando VPD e passivo no ano. O pagamento em janeiro é fato financeiro, não muda o período patrimonial.' },
      { id: 'fix-gof-4-3', type: 'quiz', prompt: 'Sobre RREO e RGF, é correto afirmar que:', options: ['RREO é quadrimestral e RGF é bimestral.', 'RREO é bimestral e RGF é quadrimestral, publicados em até 30 dias após o período.', 'Ambos são anuais.', 'São facultativos para quem cumpre os limites.'], correctIndex: 1, feedback: 'RREO bimestral e RGF quadrimestral, com publicação em até 30 dias após o encerramento do período, são instrumentos obrigatórios de transparência da LRF — cumprir limite não dispensa publicar.' },
      { id: 'fix-gof-4-4', type: 'caso_pratico', prompt: 'Município atingiu 96% do seu limite de despesa com pessoal. Consequência imediata prevista na LRF:', options: ['Nenhuma, pois ainda não atingiu 100% do limite.', 'Intervenção federal automática.', 'Vedações do limite prudencial: sem reajustes, criação de cargos e novas admissões, ressalvadas exceções.', 'Anulação de todas as admissões do ano.'], correctIndex: 2, feedback: 'Acima de 95% do limite incide o limite prudencial, com vedações preventivas antes do estouro do teto. Não há intervenção automática nem anulação retroativa; a LRF age por vedações, prazos de recondução e sanções.' },
    ],
  },
  'gof-5': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Orçamento como gestão: priorizar é escolher o que não fazer',
        body: `Recurso público é escasso por definição: priorizar a alocação é decidir, com critério explícito, quais demandas serão atendidas, em que ordem e com que nível de serviço — e quais ficarão de fora. Priorização racional combina obrigatoriedade legal (o que a lei manda pagar), criticidade operacional (o que para a instituição se faltar), custo-benefício e risco de adiar. Orçamento como instrumento de gestão significa acompanhar a execução durante o ano e realocar a tempo, não descobrir em dezembro que sobrou em uma ação e faltou em outra. Análise de custos e benefícios compara alternativas pelo resultado entregue por real gasto, incluindo custos futuros de operação e manutenção, não só o preço de aquisição. Decisão sem alternativa comparada não é análise: é preferência com carimbo.`,
        keyPoints: ['Priorizar combina obrigação legal, criticidade, custo-benefício e risco de adiar.', 'Gerir orçamento é realocar durante o ano, não lamentar em dezembro.', 'Custo-benefício inclui operação e manutenção futuras.'],
      },
      {
        heading: 'Os 4 Es: economicidade, eficiência, eficácia e efetividade',
        body: `Quatro palavras parecidas medem coisas diferentes. Economicidade é adquirir insumos adequados ao menor custo, sem perder qualidade necessária. Eficiência é a relação entre produtos entregues e recursos consumidos: fazer mais com o mesmo, ou o mesmo com menos. Eficácia é atingir a meta prevista: entregar o que foi planejado, na quantidade e qualidade prometidas. Efetividade é o impacto real na realidade: o problema que motivou a ação diminuiu? Um programa pode ser econômico e eficiente produzindo algo que ninguém usa — eficaz na meta física e inefetivo no resultado. A FGV monta cenários em que só um dos quatro Es está presente e pede identificação: comprou barato (economicidade), produziu mais por servidor (eficiência), cumpriu a meta (eficácia), reduziu o problema (efetividade).`,
        keyPoints: ['Economicidade: insumo certo ao menor custo. Eficiência: produto por recurso.', 'Eficácia: meta atingida. Efetividade: impacto real no problema.', 'Ser eficiente produzindo o inútil não é ser efetivo.'],
        codeBlock: `OS 4 Es
Economicidade -> insumo adequado ao menor custo
Eficiencia    -> mais produto por recurso consumido
Eficacia      -> meta planejada atingida
Efetividade   -> impacto real sobre o problema`,
      },
      {
        heading: 'Custos fixos e variáveis e o ponto de equilíbrio',
        body: `Custo fixo não varia com o volume no curto prazo (aluguel, equipe mínima, licenças básicas); custo variável acompanha o volume (material consumido, horas extras por demanda, frete por entrega). Separar os dois permite projetar despesa administrativa sob cenários de demanda e avaliar alternativas de contratação: serviço terceirizado converte custo fixo em variável, ganhando flexibilidade e perdendo, às vezes, controle e memória. O ponto de equilíbrio é o volume em que a margem de contribuição (preço ou valor por unidade menos custo variável unitário) cobre os custos fixos. Abaixo dele, a operação consome recurso sem se sustentar; acima, gera folga. Em órgão público, "preço" pode ser valor de referência ou custo evitado, mas a lógica de cobertura do fixo permanece útil para dimensionar equipe, contrato e capacidade instalada.`,
        keyPoints: ['Fixo não varia com volume no curto prazo; variável acompanha o volume.', 'Terceirizar converte fixo em variável: flexibilidade × controle.', 'Equilíbrio: margem de contribuição total = custos fixos.'],
        codeBlock: `PONTO DE EQUILIBRIO
Margem de contribuicao unitaria = valor unitario - custo variavel unitario
Volume de equilibrio = Custos fixos / Margem unitaria
Ex.: fixos R$ 60.000/mes, margem R$ 40 por atendimento
Equilibrio = 60.000 / 40 = 1.500 atendimentos/mes`,
      },
      {
        heading: 'Desvios orçado × realizado, projeções e indicadores',
        body: `Analisar desvio é comparar orçado e realizado, quantificar a diferença, explicar a causa e decidir a correção. Desvio pode vir de preço (insumo mais caro), de volume (demanda maior), de prazo (execução atrasada ou antecipada) ou de erro de estimativa — cada causa pede resposta diferente, e tratar desvio de prazo como economia é autoengano: despesa apenas adiada volta no período seguinte. Projeção de despesas revisa estimativas com a execução acumulada e premissas atualizadas, alertando estouro antes que ele aconteça. Indicadores de desempenho orçamentário e financeiro resumem a gestão: percentual de execução, restos a pagar sobre empenhado, custo unitário por atendimento, prazo médio de pagamento, desvio médio de estimativa. Indicador sem meta e sem série histórica é número solto; com meta e tendência, vira instrumento de decisão.`,
        keyPoints: ['Desvio tem causa: preço, volume, prazo ou estimativa — cada uma, uma resposta.', 'Despesa adiada não é economia; é desvio de prazo.', 'Indicador precisa de meta e série histórica para decidir.'],
      },
      {
        heading: 'Controles internos, segregação e gestão de riscos orçamentários',
        body: `Controle interno, na leitura do COSO, combina ambiente de controle, avaliação de riscos, atividades de controle, informação/comunicação e monitoramento. No orçamento, isso se traduz em segregação de funções (quem pede, aprova, executa, atesta e paga são pessoas distintas), controles preventivos (limite de alçada, bloqueio de empenho sem dotação, conferência prévia) e detectivos (conciliação, revisão posterior, auditoria). Gestão de riscos orçamentários e financeiros identifica o que pode frustrar receita, estourar despesa ou gerar passivo inesperado, avalia probabilidade e impacto e define resposta: evitar, mitigar, transferir ou aceitar com contingência. Monitorar limites — pessoal, dívida, saldo contratual, dotação — é rotina, não evento de fim de ano. Inconsistência identificada se trata com registro, causa e correção; inconsistência escondida vira achado de auditoria.`,
        keyPoints: ['COSO: ambiente, risco, atividades de controle, informação e monitoramento.', 'Preventivo evita; detectivo encontra. Segregação é o controle estrutural.', 'Risco orçamentário: identificar, avaliar e responder antes do estouro.'],
      },
      {
        heading: 'Governança, compliance e accountability',
        body: `Governança pública é o arranjo de liderança, estratégia e controle que faz a instituição entregar resultado com integridade. Compliance (conformidade) é o conjunto de mecanismos que assegura aderência a leis, normas e padrões éticos: código de conduta, canal de denúncias, gestão de conflitos de interesse, treinamento e apuração. Accountability é a obrigação de prestar contas e responder pelas decisões — quem decide, registra fundamento, assume consequência e corrige rota. Responsabilização de agentes públicos segue devido processo, com contraditório e ampla defesa, e considera o contexto da decisão: a LINDB manda avaliar obstáculos reais do gestor e consequências práticas, sem transformar isso em salvo-conduto para ilegalidade. Governança fraca aparece como orçamento executado no papel e resultado ausente na prática; governança forte conecta recurso, decisão registrada e resultado mensurável.`,
        keyPoints: ['Governança = liderança + estratégia + controle para entregar com integridade.', 'Compliance assegura conformidade; accountability obriga a prestar contas.', 'Responsabilização com devido processo e contexto, sem salvo-conduto.'],
      },
    ],
    glossary: [
      { term: 'Eficácia × efetividade', definition: 'Eficácia é atingir a meta; efetividade é gerar impacto real sobre o problema.', example: 'Treinar 1.000 servidores é eficácia; reduzir o erro que motivou o treino é efetividade.' },
      { term: 'Custo fixo e variável', definition: 'Fixo não varia com volume no curto prazo; variável acompanha o volume de atividade.', example: 'Aluguel é fixo; material consumido por atendimento é variável.' },
      { term: 'Margem de contribuição', definition: 'Valor unitário menos custo variável unitário; cobre custos fixos no ponto de equilíbrio.', example: 'Margem de R$ 40 por atendimento cobre R$ 60 mil de fixos com 1.500 atendimentos.' },
      { term: 'Segregação de funções', definition: 'Separação entre quem pede, aprova, executa, atesta e paga, para controle mútuo.', example: 'Fiscal que atesta não ordena o pagamento da mesma fatura.' },
      { term: 'Accountability', definition: 'Obrigação de prestar contas e responder pelas decisões e resultados.', example: 'Gestor registra fundamento da decisão e responde pelo desvio apurado.' },
    ],
    concreteExample: {
      title: 'FGV: ponto de equilíbrio e desvio de despesa',
      scenario: 'Uma central de atendimento tem custos fixos de R$ 60 mil/mês, custo variável de R$ 10 por atendimento e valor de referência de R$ 50 por atendimento. Realiza 1.200 atendimentos/mês. Está acima ou abaixo do equilíbrio? E se a despesa do mês foi orçada em R$ 80 mil e realizada em R$ 72 mil porque uma fatura atrasou, houve economia?',
      resolution: 'Passo 1 — margem de contribuição unitária = 50 − 10 = R$ 40. Passo 2 — volume de equilíbrio = custos fixos / margem = 60.000 / 40 = 1.500 atendimentos/mês. Passo 3 — com 1.200 atendimentos, está 300 abaixo do equilíbrio: margem total = 1.200 × 40 = R$ 48 mil, insuficiente para cobrir R$ 60 mil de fixos; faltam R$ 12 mil. Passo 4 — desvio de R$ 8 mil por fatura atrasada é desvio de prazo, não economia: a despesa foi adiada e pressionará o mês seguinte. Economia de verdade seria mesmo serviço por custo menor (economicidade/eficiência), não pagamento empurrado.',
    },
    trap: 'A FGV embaralha os 4 Es — principalmente eficácia (meta) com efetividade (impacto) — e chama despesa adiada de economia. Também apresenta controle interno como sinônimo de auditoria posterior, ignorando controles preventivos e segregação, que evitam o erro antes de ele virar achado.',
    activities: [
      { id: 'fix-gof-5-1', type: 'quiz', prompt: 'Programa cumpriu integralmente a meta física prevista, mas o problema que o motivou não diminuiu. Houve:', options: ['Eficácia sem efetividade.', 'Efetividade sem eficácia.', 'Economicidade sem eficiência.', 'Nenhum dos 4 Es.'], correctIndex: 0, feedback: 'Meta atingida é eficácia; impacto sobre o problema é efetividade. Cumprir a meta sem mover o problema é o caso clássico de eficácia sem efetividade que a banca explora.' },
      { id: 'fix-gof-5-2', type: 'quiz', prompt: 'Custos fixos de R$ 90 mil, valor unitário de R$ 70 e custo variável unitário de R$ 25. O volume de equilíbrio é:', options: ['1.286 unidades.', '2.000 unidades.', '3.600 unidades.', '947 unidades.'], correctIndex: 1, feedback: 'Margem unitária = 70 − 25 = R$ 45. Equilíbrio = 90.000 / 45 = 2.000 unidades. Dividir pelos R$ 70 cheios (1.286) ignora o custo variável; dividir por 25 (3.600) ignora a margem.' },
      { id: 'fix-gof-5-3', type: 'caso_pratico', prompt: 'A mesma pessoa requisita, aprova a compra, recebe o material e atesta a fatura. O problema de controle é:', options: ['Excesso de burocracia.', 'Falta de indicador de desempenho.', 'Ausência de segregação de funções, eliminando o controle mútuo preventivo.', 'Desvio de prazo orçamentário.'], correctIndex: 2, feedback: 'Concentrar requisição, aprovação, recebimento e atesto numa só pessoa quebra a segregação de funções e remove a conferência independente — oportunidade clássica de erro e fraude, mesmo sem má-fé comprovada.' },
      { id: 'fix-gof-5-4', type: 'quiz', prompt: 'Despesa orçada em R$ 100 mil e realizada em R$ 85 mil porque a entrega atrasou para o mês seguinte. O desvio é:', options: ['Economia de R$ 15 mil por economicidade.', 'Efetividade comprovada.', 'Erro de classificação contábil.', 'Desvio de prazo: despesa adiada, não economia.'], correctIndex: 3, feedback: 'Se o serviço não foi entregue, o gasto apenas mudou de período: desvio de prazo. Economia exigiria mesmo resultado por custo menor; adiar pagamento ou entrega não reduz custo total.' },
    ],
  },
  'seg-1': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Ativos: o que a segurança precisa proteger',
        body: `Gerenciamento de riscos operacionais aplicados à segurança começa pelo inventário do que importa: ativos. Ativo é tudo que tem valor para a instituição e cuja perda, dano ou indisponibilidade causa prejuízo: pessoas, instalações, equipamentos, numerário e valores, informações e sistemas, reputação e a própria continuidade dos serviços. Classificar ativos por criticidade orienta onde concentrar proteção: nem tudo merece o mesmo nível de controle, e proteger tudo ao máximo é inviável e ineficiente. No BCB, ativos típicos incluem numerário e valores sob custódia, sistemas de pagamento e informações sigilosas, instalações e as pessoas que nelas trabalham. Sem inventário e classificação, a segurança vira coleção de medidas soltas: muita câmera onde não precisa, nenhuma onde o risco mora.`,
        keyPoints: ['Ativo: pessoas, instalações, valores, informação, sistemas, reputação, continuidade.', 'Classificar por criticidade concentra proteção onde a perda dói mais.', 'Sem inventário, medida de segurança é chute.'],
      },
      {
        heading: 'Ameaça × vulnerabilidade: o agente e a brecha',
        body: `Ameaça é o agente ou evento capaz de causar dano: criminoso, fraudador interno, incêndio, enchente, falha de equipamento, ataque cibernético. Vulnerabilidade é a fraqueza que permite à ameaça se concretizar: porta sem controle de acesso, processo sem segregação, sistema sem atualização, equipe sem treinamento, rotina previsível de transporte de valores. Risco nasce do encontro dos dois sobre um ativo: ameaça sem vulnerabilidade explorável é preocupação teórica; vulnerabilidade sem ameaça é defeito esperando oportunidade. A distinção importa porque o tratamento atua principalmente sobre a vulnerabilidade — não se elimina a existência de criminosos, mas se fecha a brecha que eles explorariam. A FGV troca os termos com frequência, chamando "falta de câmera" de ameaça (é vulnerabilidade) e "assaltante" de vulnerabilidade (é ameaça).`,
        keyPoints: ['Ameaça causa o dano; vulnerabilidade é a brecha que permite.', 'Risco = ativo exposto a ameaça por uma vulnerabilidade.', 'Tratamento atua sobretudo fechando vulnerabilidades.'],
      },
      {
        heading: 'Probabilidade × impacto: a matriz de riscos',
        body: `Avaliar risco é estimar probabilidade de ocorrência e impacto caso ocorra, combinando os dois em matriz (frequentemente 5 × 5) que classifica o risco em baixo, médio, alto ou extremo. Probabilidade considera histórico, exposição e controles existentes; impacto considera dano financeiro, operacional, legal, reputacional e, acima de tudo, risco a pessoas. Risco inerente é o nível antes dos controles; risco residual é o que resta depois dos controles implantados — é o residual que a gestão aceita ou trata mais. Apetite a risco define quanto risco residual a instituição tolera em cada categoria; acima do apetite, trata-se ou escala-se a decisão. Número de matriz não é verdade física: é linguagem comum para priorizar. Risco extremo com probabilidade baixa e impacto catastrófico não se descarta por "nunca ter acontecido".`,
        keyPoints: ['Matriz probabilidade × impacto prioriza o tratamento.', 'Inerente é antes dos controles; residual, depois — é ele que se aceita ou trata.', 'Impacto em pessoas pesa mais que impacto financeiro.'],
        codeBlock: `MATRIZ DE RISCOS (exemplo 5 x 5)
Pontuacao = Probabilidade (1-5) x Impacto (1-5)
Ex.: probabilidade 4 x impacto 5 = 20 -> risco alto/extremo
Apos controles que reduzem probabilidade para 2:
residual = 2 x 5 = 10 -> risco medio (se dentro do apetite)`,
      },
      {
        heading: 'Alternativas de mitigação: evitar, reduzir, transferir, aceitar',
        body: `Identificado e avaliado o risco, escolhe-se o tratamento. Evitar é eliminar a atividade ou exposição que gera o risco (não manter numerário desnecessário em local vulnerável). Reduzir/mitigar é implantar controles que baixam probabilidade ou impacto (controle de acesso, segregação, redundância, treinamento). Transferir é passar parte da consequência a terceiro (seguro, contrato com responsabilidade definida) — transfere impacto financeiro, não a responsabilidade institucional nem o dano reputacional. Aceitar é conviver com o risco residual dentro do apetite, com monitoramento e plano de contingência; aceitar sem analisar é negligência, aceitar com análise e registro é decisão de gestão. Defesa em profundidade combina camadas independentes — física, tecnológica, procedimental e humana — para que a falha de uma não exponha o ativo por completo.`,
        keyPoints: ['Evitar, reduzir, transferir ou aceitar — com registro e monitoramento.', 'Seguro transfere impacto financeiro, não responsabilidade nem reputação.', 'Defesa em profundidade: camadas independentes se compensam.'],
      },
      {
        heading: 'Ciclo contínuo: risco muda, controle envelhece',
        body: `Gestão de riscos não é documento anual arquivado: é ciclo de identificar, avaliar, tratar, monitorar e revisar. Ameaças evoluem (novos golpes, novas tecnologias), vulnerabilidades nascem (obra que abre brecha, sistema novo, rotatividade de equipe) e controles degradam (câmera que para de gravar, procedimento que vira formalidade). Indicadores e registros de incidentes e quase-incidentes alimentam a revisão: quase-incidente é aviso gratuito de vulnerabilidade. Comunicação do risco a quem decide e a quem opera fecha o ciclo — risco conhecido só pela área de segurança não protege quem está na ponta. Em instituição como o BCB, risco operacional de segurança conversa com continuidade de negócios (seg-2), prevenção de fraudes (seg-3) e segurança da informação (seg-4): são faces do mesmo sistema.`,
        keyPoints: ['Ciclo: identificar → avaliar → tratar → monitorar → revisar.', 'Quase-incidente revela vulnerabilidade sem custo do dano.', 'Controle degrada: testar e revisar faz parte do tratamento.'],
      },
    ],
    glossary: [
      { term: 'Ativo', definition: 'Bem, pessoa, informação, sistema ou reputação cujo dano ou perda prejudica a instituição.', example: 'Numerário sob custódia e sistema de pagamentos são ativos críticos.' },
      { term: 'Ameaça', definition: 'Agente ou evento capaz de causar dano a um ativo.', example: 'Assaltante, fraudador interno, incêndio e ataque cibernético.' },
      { term: 'Vulnerabilidade', definition: 'Fraqueza que permite à ameaça atingir o ativo.', example: 'Acesso sem controle, processo sem segregação, rotina previsível.' },
      { term: 'Risco residual', definition: 'Nível de risco que permanece após os controles implantados.', example: 'Após controle de acesso, o risco cai de 20 para 10 na matriz.' },
      { term: 'Defesa em profundidade', definition: 'Combinação de camadas independentes de proteção física, tecnológica, procedimental e humana.', example: 'Barreira, câmera, controle de acesso e equipe treinada no mesmo perímetro.' },
    ],
    concreteExample: {
      title: 'FGV: pontuar, tratar e reavaliar um risco de acesso indevido',
      scenario: 'Área de custódia de valores tem acesso por chave comum, sem registro de entrada. Estima-se probabilidade 4 e impacto 5. Implantam-se controle biométrico, registro de acessos e regra de duas pessoas, reduzindo a probabilidade estimada para 2. Calcule risco inerente e residual e classifique a decisão.',
      resolution: 'Passo 1 — risco inerente = probabilidade × impacto = 4 × 5 = 20, faixa alta/extrema da matriz 5 × 5: exige tratamento prioritário. Passo 2 — vulnerabilidade tratada: acesso sem controle nem registro; ameaça considerada: pessoa mal-intencionada (externa ou interna). Passo 3 — após controles, probabilidade 2, impacto permanece 5 (se ocorrer, o dano é o mesmo): risco residual = 2 × 5 = 10, faixa média. Passo 4 — decisão: aceitar o residual se estiver dentro do apetite a risco, com monitoramento dos registros e revisão periódica. Erro típico: dizer que o controle reduziu o impacto — ele reduziu a probabilidade; impacto só cai com medidas como limitar valores expostos ou compartimentar a custódia.',
    },
    trap: 'A FGV chama vulnerabilidade de ameaça e vice-versa, e afirma que seguro "elimina" o risco (transfere só impacto financeiro). Também trata risco residual como zero após implantar controle: controle reduz, raramente zera — e aceitar residual exige análise, registro e monitoramento.',
    activities: [
      { id: 'fix-seg-1-1', type: 'quiz', prompt: '"Porta da área restrita sem controle de acesso" é exemplo de:', options: ['Ameaça.', 'Vulnerabilidade.', 'Ativo.', 'Impacto.'], correctIndex: 1, feedback: 'Falta de controle é a brecha que permite o dano: vulnerabilidade. Ameaça seria o agente (invasor, fraudador); ativo é o que se protege; impacto é a consequência se o evento ocorrer.' },
      { id: 'fix-seg-1-2', type: 'quiz', prompt: 'Probabilidade 3 e impacto 4 geram pontuação 12. Após controles, probabilidade cai para 1. O risco residual é:', options: ['12, pois impacto não muda.', '7 (3 + 4).', '4 (1 × 4).', 'Zero, pois houve controle.'], correctIndex: 2, feedback: 'Residual = probabilidade após controles × impacto = 1 × 4 = 4. Controle reduz risco, não o zera automaticamente; e a matriz multiplica probabilidade por impacto, não soma.' },
      { id: 'fix-seg-1-3', type: 'caso_pratico', prompt: 'Contratar seguro contra roubo de valores é estratégia de:', options: ['Evitar o risco.', 'Aceitar o risco sem análise.', 'Reduzir a vulnerabilidade física.', 'Transferir parte do impacto financeiro, sem eliminar probabilidade nem responsabilidade institucional.'], correctIndex: 3, feedback: 'Seguro transfere consequência financeira a terceiro; não fecha brecha, não reduz probabilidade e não transfere dano reputacional nem responsabilidade da instituição. Vulnerabilidade se reduz com controles físicos e procedimentais.' },
      { id: 'fix-seg-1-4', type: 'quiz', prompt: 'Risco inerente e risco residual distinguem-se porque:', options: ['Inerente é antes dos controles; residual é o que resta depois deles.', 'Inerente é após controles; residual, antes.', 'São sinônimos de probabilidade e impacto.', 'Residual só existe em risco financeiro.'], correctIndex: 0, feedback: 'Inerente é o nível bruto, antes dos controles; residual é o que permanece depois do tratamento e que a gestão aceita dentro do apetite ou trata mais. Inverter os dois é a troca clássica da banca.' },
    ],
  },
  'seg-2': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Continuidade de negócios: funcionar apesar do incidente',
        body: `Gestão de continuidade de negócios (GCN) prepara a instituição para manter ou retomar serviços essenciais diante de interrupção grave: incêndio, falha de sistema, ataque cibernético, desastre natural, indisponibilidade de pessoal ou de fornecedor crítico. Não se confunde com plano de emergência (proteger vidas e conter o evento) nem com backup isolado (cópia de dados): continuidade é a capacidade organizada de operar o essencial em modo degradado e voltar ao normal em prazo tolerável. Para um banco central, serviços como pagamentos, liquidação e comunicação com o mercado têm tolerância baixíssima a interrupção — parar não é opção neutra, é evento sistêmico. O ciclo envolve entender a instituição, definir estratégia, desenvolver planos, testar e manter tudo atualizado. Plano nunca testado é hipótese, não capacidade.`,
        keyPoints: ['Continuidade = manter/retomar o essencial em prazo tolerável.', 'Não é só backup nem só emergência: é capacidade organizada de operar.', 'Serviço crítico de banco central tem tolerância mínima a parar.'],
      },
      {
        heading: 'BIA: análise de impacto que define prioridades',
        body: `A Análise de Impacto nos Negócios (BIA — Business Impact Analysis) identifica processos críticos, dependências (sistemas, pessoas, fornecedores, instalações) e o impacto da interrupção ao longo do tempo. É da BIA que saem os parâmetros que dimensionam toda a estratégia: quanto tempo cada processo pode ficar parado, quanta perda de dados é tolerável e em que ordem retomar. Sem BIA, a instituição gasta redundância no processo errado e descobre no incidente que o sistema "secundário" sustentava o serviço essencial. BIA também revela dependência de pessoa única, fornecedor único e site único — pontos únicos de falha que a estratégia precisa eliminar ou mitigar. Impacto avaliado inclui financeiro, operacional, legal/regulatório e reputacional, crescendo com o tempo de parada: a curva impacto × tempo é o coração da análise.`,
        keyPoints: ['BIA identifica processos críticos, dependências e impacto no tempo.', 'Dela saem RTO, RPO, MTPD e ordem de retomada.', 'Revela ponto único de falha: pessoa, fornecedor ou site.'],
      },
      {
        heading: 'RTO, RPO e MTPD: os três prazos que a FGV embaralha',
        body: `MTPD (Maximum Tolerable Period of Disruption) é o tempo máximo que o processo pode ficar interrompido antes de o impacto se tornar inaceitável — o teto absoluto. RTO (Recovery Time Objective) é a meta de tempo para retomar o processo após o incidente, necessariamente menor que o MTPD, com margem para o trabalho de recuperação e validação. RPO (Recovery Point Objective) é a perda máxima tolerável de dados, medida para trás no tempo: RPO de 4 horas significa aceitar perder até 4 horas de registros, o que exige backup ou replicação pelo menos a cada 4 horas. RTO fala de tempo de parada para frente; RPO fala de dados perdidos para trás. Confundir os dois leva a investir em backup frequente quando o problema era tempo de retomada, ou o contrário.`,
        keyPoints: ['MTPD: teto absoluto de interrupção. RTO: meta de retomada, menor que o MTPD.', 'RPO: perda máxima tolerável de dados, para trás no tempo.', 'RTO dimensiona retomada; RPO dimensiona backup/replicação.'],
        codeBlock: `PARAMETROS DA BIA
MTPD -> interrupcao maxima toleravel (teto absoluto)
RTO  -> meta de tempo para retomar o processo (RTO < MTPD)
RPO  -> perda maxima toleravel de dados (para tras)
Ex.: MTPD 24h, RTO 8h, RPO 4h
     retomar em ate 8h, perdendo no maximo 4h de registros`,
      },
      {
        heading: 'PCN e PRD: plano de continuidade e plano de recuperação de desastres',
        body: `O Plano de Continuidade de Negócios (PCN) organiza a resposta institucional: acionamento, papéis, comunicação, operação em modo alternativo e retomada dos processos críticos na ordem da BIA. O Plano de Recuperação de Desastres (PRD, ou DRP) é o componente focado em tecnologia: recuperar infraestrutura, sistemas e dados em ambiente alternativo, dentro do RTO e do RPO definidos. Estratégias incluem site alternativo (quente, pronto para operar; morno, parcialmente equipado; frio, espaço sem equipamentos), redundância de sistemas e enlaces, trabalho remoto e acordos com fornecedores. Site quente custa mais e retoma mais rápido; site frio é barato e lento — a escolha deriva do RTO do processo, não da preferência do gestor. PRD sem PCN recupera servidor sem saber qual processo priorizar; PCN sem PRD promete retomada sem tecnologia para sustentá-la.`,
        keyPoints: ['PCN: resposta institucional e retomada de processos. PRD: recuperação de TI e dados.', 'Site quente/morno/frio: custo × velocidade, conforme o RTO.', 'PCN e PRD se complementam; um sem o outro falha.'],
      },
      {
        heading: 'Gabinete de crise e testes: decidir sob pressão, treinar antes',
        body: `Gerenciamento de crises é a condução do evento grave em curso: gabinete (comitê) de crise reúne decisão, operação, comunicação e áreas técnicas com autoridade para priorizar, alocar recursos e falar pela instituição. Comunicação de crise é parte da resposta: informação oficial, rápida e consistente para público interno, autoridades, mercado e imprensa reduz boato e pânico — silêncio institucional é preenchido por especulação. Testes e exercícios validam os planos em escala crescente: revisão documental, exercício de mesa (tabletop), simulação funcional e teste completo de recuperação. Cada teste gera lições aprendidas e correções com responsável e prazo. Crise real não é hora de descobrir telefone desatualizado, senha do ambiente alternativo vencida ou dependência esquecida: é para isso que se testa antes, repetidamente.`,
        keyPoints: ['Gabinete de crise decide, opera e comunica com autoridade definida.', 'Comunicação oficial rápida evita vácuo preenchido por boato.', 'Testes em escala crescente: mesa, simulação e recuperação completa.'],
      },
    ],
    glossary: [
      { term: 'BIA', definition: 'Análise de Impacto nos Negócios: identifica processos críticos, dependências e impacto da interrupção.', example: 'BIA define que pagamentos são críticos e qual o impacto por hora de parada.' },
      { term: 'RTO', definition: 'Tempo-objetivo para retomar um processo após o incidente.', example: 'RTO de 8 horas para o processo crítico retomar operação.' },
      { term: 'RPO', definition: 'Perda máxima tolerável de dados, medida para trás no tempo.', example: 'RPO de 4 horas exige backup ou replicação ao menos a cada 4 horas.' },
      { term: 'MTPD', definition: 'Período máximo tolerável de interrupção antes de impacto inaceitável.', example: 'MTPD de 24 horas, com RTO definido abaixo desse teto.' },
      { term: 'PCN e PRD', definition: 'Plano de Continuidade de Negócios e Plano de Recuperação de Desastres (foco em TI).', example: 'PRD recupera sistemas no site alternativo; PCN organiza a retomada dos processos.' },
    ],
    concreteExample: {
      title: 'FGV: backup diário atende a RPO de 4 horas?',
      scenario: 'Processo crítico tem MTPD de 24 horas, RTO de 8 horas e RPO de 4 horas. A área de TI propõe backup uma vez ao dia, às 23h, e recuperação em site frio com retomada estimada em 20 horas. A proposta atende?',
      resolution: 'Passo 1 — RPO: perda tolerável de até 4 horas de dados exige backup/replicação pelo menos a cada 4 horas. Backup diário pode perder até 24 horas de registros: não atende ao RPO. Passo 2 — RTO: meta de retomada em 8 horas; site frio com 20 horas estoura o RTO, embora fique abaixo do MTPD de 24 horas — ficar abaixo do teto absoluto não basta, é preciso cumprir a meta com margem. Passo 3 — conclusão: proposta inadequada nos dois parâmetros; seria necessário replicação ou backup frequente (≤ 4h) e estratégia de retomada mais rápida (site morno/quente ou redundância), dimensionada pela BIA. Erro típico: confundir RPO com tempo de recuperação e aprovar backup diário para RPO de 4 horas.',
    },
    trap: 'A FGV troca RTO (tempo para retomar, para frente) com RPO (dados perdidos, para trás) e sugere RTO maior que o MTPD. Também reduz continuidade a "ter backup": sem BIA, PCN, PRD, gabinete de crise e testes, backup é só cópia — não garante processo crítico operando no prazo.',
    activities: [
      { id: 'fix-seg-2-1', type: 'quiz', prompt: 'RPO de 2 horas significa que a instituição aceita perder, no máximo:', options: ['2 horas de operação após o incidente.', '2 horas de faturamento por ano.', 'Até 2 horas de registros/dados, exigindo backup ou replicação ao menos a cada 2 horas.', 'Nenhum dado, pois RPO é tempo de retomada.'], correctIndex: 2, feedback: 'RPO mede perda tolerável de dados para trás no tempo e dimensiona frequência de backup/replicação. Tempo de retomada após o incidente é o RTO; trocar os dois é a pegadinha central do tema.' },
      { id: 'fix-seg-2-2', type: 'quiz', prompt: 'A relação correta entre MTPD e RTO é:', options: ['RTO deve ser maior que o MTPD.', 'São o mesmo parâmetro com nomes diferentes.', 'MTPD é perda de dados e RTO é teto de interrupção.', 'RTO deve ser menor que o MTPD, com margem para recuperação e validação.'], correctIndex: 3, feedback: 'MTPD é o teto absoluto de interrupção; RTO é a meta de retomada, definida abaixo do teto. RTO acima do MTPD significaria planejar retomar depois do impacto já inaceitável.' },
      { id: 'fix-seg-2-3', type: 'quiz', prompt: 'O Plano de Recuperação de Desastres (PRD) concentra-se em:', options: ['Recuperar infraestrutura, sistemas e dados dentro do RTO/RPO definidos.', 'Comunicação com a imprensa durante a crise.', 'Definir metas fiscais do exercício.', 'Investigar a causa criminal do incidente.'], correctIndex: 0, feedback: 'PRD é o componente de tecnologia da continuidade: recuperar sistemas e dados em ambiente alternativo. Comunicação e decisão são do gabinete de crise/PCN; investigação criminal é outra frente.' },
      { id: 'fix-seg-2-4', type: 'caso_pratico', prompt: 'Plano de continuidade existe há 3 anos, nunca testado, com telefones de acionamento desatualizados. A avaliação correta é:', options: ['Plano válido, pois está formalizado e aprovado.', 'Capacidade não comprovada: sem testes e manutenção, o plano é hipótese e tende a falhar na crise.', 'Basta testar durante a primeira crise real.', 'Telefone desatualizado é detalhe sem impacto operacional.'], correctIndex: 1, feedback: 'Continuidade exige testes periódicos e manutenção: exercício de mesa, simulação e recuperação completa revelam falhas antes da crise. Plano formalizado e nunca testado não comprova capacidade de retomada.' },
    ],
  },
  'seg-3': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Triângulo da Fraude: pressão, oportunidade e racionalização',
        body: `O Triângulo da Fraude, de Donald Cressey, explica o delito interno pela convergência de três elementos. Pressão ou incentivo: dívida, vício, meta inatingível, ressentimento, estilo de vida acima da renda. Oportunidade: a brecha de controle que permite cometer e ocultar — acesso sem segregação, conferência ausente, autoridade sem supervisão. Racionalização: a justificativa interna que neutraliza a culpa ("é só um empréstimo", "a instituição me deve", "todo mundo faz"). A instituição não controla a pressão que o agente sofre em casa, mas controla a oportunidade: é sobre ela que a prevenção atua com segregação, controles e auditoria. Também influencia a racionalização com cultura ética clara: onde a regra é conhecida e aplicada a todos, a desculpa perde força. Fraude sem oportunidade é intenção frustrada — esse é o objetivo do desenho de controles.`,
        keyPoints: ['Pressão + oportunidade + racionalização = condições da fraude interna.', 'Prevenção atua sobretudo sobre a oportunidade, via controles.', 'Cultura ética enfraquece a racionalização.'],
      },
      {
        heading: 'Diamante da Fraude e tipos de delito interno',
        body: `O Diamante da Fraude acrescenta um quarto elemento ao triângulo: capacidade — conhecimento técnico, posição de confiança, habilidade de influenciar outros e de lidar com o estresse do delito. Nem todo pressionado com oportunidade frauda: é preciso ser capaz de executar e sustentar o esquema. Delitos internos incluem apropriação de valores e bens, fraude em pagamentos e reembolsos, direcionamento de contratação, vazamento ou venda de informação sigilosa, manipulação de registros e conluio com fornecedor ou cliente. Ameaça interna (insider) é especialmente perigosa porque conhece processos, controles e seus pontos cegos, e parte de acesso legítimo. Por isso controle baseado só em perímetro externo falha contra insider: é preciso controle sobre o processo, registro de ações e revisão independente também de quem já está dentro.`,
        keyPoints: ['Diamante = triângulo + capacidade de executar e sustentar o esquema.', 'Insider parte de acesso legítimo e conhece os pontos cegos.', 'Perímetro externo não basta: controle de processo e registro de ações.'],
        codeBlock: `TRIANGULO E DIAMANTE DA FRAUDE
Triangulo: Pressao + Oportunidade + Racionalizacao
Diamante:  Triangulo + Capacidade
Prevencao institucional atua principalmente sobre
a OPORTUNIDADE (controles, segregacao, auditoria)`,
      },
      {
        heading: 'Segregação de funções e controles antifraude',
        body: `Segregação de funções é o controle antifraude estrutural: nenhuma pessoa, sozinha, inicia, aprova, executa e registra a mesma operação sensível. Quem cadastra fornecedor não aprova pagamento a ele; quem custodia valores não concilia a própria custódia; quem concede acesso não audita o próprio acesso. Controles complementares: alçadas de aprovação por valor, dupla custódia e regra de duas pessoas em áreas críticas, rodízio de funções sensíveis e férias obrigatórias (esquemas contínuos desmoronam na ausência do autor), conciliações independentes, trilhas de auditoria em sistemas e revisão de acessos privilegiados. Controle que depende da boa vontade do controlado não é controle. E exceção permanente a gestor "de confiança" anula o desenho: fraude relevante costuma vir de quem tinha confiança e acesso, não de quem era vigiado.`,
        keyPoints: ['Ninguém inicia, aprova, executa e registra sozinho a operação sensível.', 'Rodízio e férias obrigatórias expõem esquemas contínuos.', 'Exceção por "confiança" anula o controle onde o risco é maior.'],
      },
      {
        heading: 'Sinais de alerta: red flags não são prova, são gatilho de apuração',
        body: `Sinais de alerta (red flags) indicam onde olhar, não quem condenar. Comportamentais: estilo de vida incompatível com a renda, resistência a férias e a rodízio, relutância em compartilhar tarefas ou senhas de processo, proximidade excessiva e exclusiva com fornecedor ou cliente, ressentimento declarado. Operacionais: divergências recorrentes de conciliação, documentos faltantes ou refeitos, aprovações sempre no limite da alçada, fracionamento de operações, acessos fora de horário sem justificativa, exceções frequentes ao procedimento. Um sinal isolado tem explicação inocente possível; conjunto persistente pede apuração discreta e documentada, sem acusação precipitada nem exposição do servidor. Tratar red flag como prova gera injustiça; ignorar conjunto de sinais gera prejuízo. O equilíbrio é apurar com método e sigilo.`,
        keyPoints: ['Red flag é gatilho de apuração, não prova de fraude.', 'Comportamentais e operacionais: conjunto persistente importa.', 'Apuração discreta e documentada, sem acusação precipitada.'],
      },
      {
        heading: 'Canal de denúncias: proteção a quem reporta',
        body: `Canal de denúncias eficaz é acessível, permite anonimato, garante sigilo e protege o denunciante de boa-fé contra retaliação. Grande parte das fraudes internas é descoberta por denúncia de colegas, fornecedores ou clientes — não por auditoria de rotina —, o que torna o canal instrumento central de detecção. Denúncia recebida passa por triagem, avaliação de materialidade e apuração por área independente da denunciada, com registro e retorno possível ao denunciante. Canal que vaza identidade ou que devolve a denúncia ao próprio chefe denunciado morre em semanas: ninguém reporta duas vezes para ser punido. Retaliação contra denunciante de boa-fé é, ela mesma, irregularidade grave. Denúncia falsa de má-fé, comprovada, também responde — proteção é para boa-fé, não salvo-conduto para difamação.`,
        keyPoints: ['Acessível, anônimo, sigiloso e com proteção contra retaliação.', 'Denúncia é fonte central de detecção de fraude interna.', 'Apuração independente da área denunciada, com registro.'],
      },
      {
        heading: 'Cadeia de custódia: prova íntegra do fato à decisão',
        body: `Quando há suspeita ou incidente, a evidência precisa sobreviver ao processo. Cadeia de custódia é o registro contínuo e documentado de coleta, acondicionamento, transporte, guarda e análise de evidências, garantindo que o material examinado é o mesmo coletado e que não foi adulterado. Na prática: identificar e lacrar o item, registrar quem coletou, quando e onde, fotografar o estado original, guardar em local controlado com acesso registrado e, no digital, gerar hash criptográfico da imagem/arquivo e trabalhar sobre cópia, preservando o original. Quebra da cadeia — item sem lacre, acesso não registrado, original alterado — compromete a validade da prova em processo administrativo, civil ou penal, mesmo que a fraude tenha ocorrido. Preservar prova é proteger tanto a instituição quanto o acusado inocente.`,
        keyPoints: ['Cadeia de custódia documenta coleta, guarda e análise sem lacunas.', 'Digital: hash, cópia de trabalho e original preservado.', 'Quebra da cadeia compromete a prova, mesmo com fraude real.'],
      },
    ],
    glossary: [
      { term: 'Triângulo da Fraude', definition: 'Pressão, oportunidade e racionalização como condições convergentes do delito interno.', example: 'Dívida pessoal, acesso sem segregação e desculpa de "empréstimo temporário".' },
      { term: 'Diamante da Fraude', definition: 'Triângulo acrescido da capacidade de executar e sustentar o esquema.', example: 'Posição de confiança e conhecimento técnico do processo.' },
      { term: 'Red flags', definition: 'Sinais de alerta comportamentais e operacionais que disparam apuração, sem serem prova.', example: 'Resistência a férias somada a divergências recorrentes de conciliação.' },
      { term: 'Canal de denúncias', definition: 'Meio acessível e sigiloso de reportar irregularidades, com proteção ao denunciante de boa-fé.', example: 'Denúncia anônima apurada por área independente da denunciada.' },
      { term: 'Cadeia de custódia', definition: 'Registro contínuo de coleta, guarda e análise de evidências, garantindo integridade da prova.', example: 'Item lacrado, acesso registrado e hash do arquivo digital.' },
    ],
    concreteExample: {
      title: 'FGV: o servidor que nunca tira férias e concilia a própria custódia',
      scenario: 'Servidor responsável pela custódia de valores também faz a conciliação, recusa férias há três anos, resiste a rodízio e apresenta divergências pequenas e recorrentes sempre "ajustadas" por ele. Um colega cogita acusá-lo publicamente de furto. Qual a leitura correta e a conduta institucional?',
      resolution: 'Passo 1 — leitura: há conjunto de red flags (resistência a férias/rodízio, divergências recorrentes) somado a falha estrutural grave: ausência de segregação, pois quem custodia concilia a própria custódia — oportunidade aberta no Triângulo da Fraude. Passo 2 — o que não fazer: acusação pública sem prova expõe o servidor e a instituição e pode destruir evidências. Passo 3 — conduta: apuração discreta e documentada por área independente, conciliação independente imediata, imposição de férias/rodízio e segregação da função, preservação de registros e evidências com cadeia de custódia e, se confirmado desvio, processo com contraditório e ampla defesa. Sinais disparam apuração; só a prova sustenta sanção.',
    },
    trap: 'A FGV trata red flag como prova de fraude e sugere acusação imediata, ou o oposto: dispensa controle para servidor "de confiança". Também troca os vértices do triângulo e afirma que a instituição deve eliminar a pressão pessoal do agente — o que ela controla é a oportunidade, via segregação e controles.',
    activities: [
      { id: 'fix-seg-3-1', type: 'quiz', prompt: 'Os elementos do Triângulo da Fraude são:', options: ['Capacidade, sigilo e oportunidade.', 'Pressão, punição e prevenção.', 'Motivo, meio e ocasião processual.', 'Pressão, oportunidade e racionalização.'], correctIndex: 3, feedback: 'Cressey: pressão/incentivo, oportunidade e racionalização. Capacidade é o quarto elemento do Diamante. A prevenção institucional atua principalmente sobre a oportunidade, com controles e segregação.' },
      { id: 'fix-seg-3-2', type: 'quiz', prompt: 'O Diamante da Fraude acrescenta ao triângulo o elemento:', options: ['Capacidade de executar e sustentar o esquema.', 'Racionalização.', 'Pressão financeira.', 'Ausência de auditoria.'], correctIndex: 0, feedback: 'Capacidade — conhecimento, posição de confiança e habilidade de sustentar o delito — completa o diamante. Pressão e racionalização já estão no triângulo; ausência de auditoria é vulnerabilidade/oportunidade.' },
      { id: 'fix-seg-3-3', type: 'caso_pratico', prompt: 'Denúncia anônima relata direcionamento de contratação. A conduta institucional correta é:', options: ['Revelar o denunciante ao chefe da área para "esclarecer".', 'Triar e apurar com sigilo, por área independente, protegendo o denunciante de boa-fé contra retaliação.', 'Arquivar, por ser anônima.', 'Punir imediatamente o servidor citado.'], correctIndex: 1, feedback: 'Canal eficaz protege identidade e boa-fé, com triagem e apuração independente e documentada. Anonimato não invalida denúncia; punição exige prova e devido processo; expor denunciante destrói o canal.' },
      { id: 'fix-seg-3-4', type: 'quiz', prompt: 'Sobre cadeia de custódia de evidência digital, é correto:', options: ['Trabalhar diretamente no arquivo original para ganhar tempo.', 'Enviar o arquivo por e-mail pessoal ao perito.', 'Gerar hash, preservar o original e analisar cópia, registrando cada acesso.', 'Apagar registros de acesso após a análise.'], correctIndex: 2, feedback: 'Integridade digital exige hash criptográfico, original preservado, análise sobre cópia e registro contínuo de acessos. Alterar o original ou perder o registro quebra a cadeia e compromete a prova.' },
    ],
  },
  'seg-4': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Inteligência competitiva aplicada à segurança corporativa',
        body: `Inteligência competitiva, no contexto da segurança corporativa, é a produção de conhecimento acionável sobre ameaças, atores, métodos e tendências que afetam a instituição, a partir de fontes legais e éticas. Não é espionagem: coleta clandestina ilícita, invasão de sistemas alheios ou obtenção fraudulenta de segredo de terceiros são crimes, não inteligência. O ciclo de inteligência organiza o trabalho: planejamento (definir necessidade e perguntas), coleta (fontes abertas e autorizadas), processamento e análise (cruzar, validar, interpretar), disseminação (entregar a quem decide, no formato e prazo úteis) e avaliação (o produto ajudou?). Produto de inteligência sem cliente definido e sem prazo vira relatório de gaveta. Para o BCB, interessa antecipar golpes contra o sistema financeiro, fraudes emergentes, ameaças físicas e cibernéticas e campanhas de desinformação que afetem confiança — sempre dentro da lei e das competências institucionais.`,
        keyPoints: ['Inteligência competitiva é conhecimento acionável de fontes legais e éticas.', 'Ciclo: planejar, coletar, analisar, disseminar e avaliar.', 'Espionagem ilícita não é inteligência; é crime.'],
      },
      {
        heading: 'Métodos e técnicas: OSINT, análise e contrainteligência',
        body: `OSINT (inteligência de fontes abertas) coleta e analisa informação publicamente disponível: notícias, redes sociais públicas, registros oficiais, publicações técnicas e dados abertos. Fonte aberta não significa uso livre de qualquer dado pessoal: LGPD e ética limitam coleta e tratamento. Técnicas analíticas estruturam o julgamento: análise de cenários, matriz de atores e capacidades, cronologias, análise de vínculos e avaliação de confiabilidade da fonte e credibilidade da informação — separar fato, inferência e especulação no produto final. Contrainteligência protege a instituição contra coleta adversa: identificar o que o adversário quer saber, reduzir exposição desnecessária, proteger pessoas e informações sensíveis e detectar tentativas de aliciamento ou engenharia social dirigida. Inteligência e contrainteligência são faces complementares: conhecer a ameaça e negar-lhe conhecimento sobre nós.`,
        keyPoints: ['OSINT usa fontes públicas, respeitando LGPD e ética.', 'Análise separa fato, inferência e especulação; avalia fonte e informação.', 'Contrainteligência nega ao adversário conhecimento sobre a instituição.'],
      },
      {
        heading: 'Segurança da informação: confidencialidade, integridade e disponibilidade',
        body: `Segurança da informação e comunicações protege a informação em todo o ciclo de vida, com base na tríade: confidencialidade (só acessa quem deve), integridade (informação não é alterada indevidamente) e disponibilidade (acessível quando necessário ao autorizado). Gestão de riscos de SIC inventaria ativos de informação, classifica por sensibilidade, avalia ameaças e vulnerabilidades e implanta controles proporcionais: controle de acesso por necessidade de conhecer, autenticação forte, criptografia em trânsito e em repouso, registro e monitoramento de acessos, gestão de vulnerabilidades e atualização de sistemas. Classificação da informação conecta com a LAI (sigilo) e com a LGPD (dados pessoais): tratar documento sigiloso como público vaza; tratar tudo como sigiloso paralisa e desvaloriza a classificação. Arquitetura de confiança zero resume a postura moderna: nunca confiar por padrão, sempre verificar identidade, dispositivo e contexto.`,
        keyPoints: ['Tríade: confidencialidade, integridade e disponibilidade.', 'Classificar por sensibilidade e controlar acesso por necessidade de conhecer.', 'Confiança zero: nunca confiar por padrão, sempre verificar.'],
        codeBlock: `SEGURANCA DA INFORMACAO
Confidencialidade -> so acessa quem deve
Integridade       -> nao alterada indevidamente
Disponibilidade   -> acessivel ao autorizado quando necessario
Controles: acesso minimo, MFA, criptografia, registro, atualizacao`,
      },
      {
        heading: 'Comportamento seguro do usuário: o elo humano como controle',
        body: `Tecnologia sem comportamento falha no clique. Comportamento seguro inclui: senhas longas e únicas com gerenciador e autenticação multifator (MFA), nunca compartilhar credenciais, bloquear a tela ao sair (mesa limpa e tela limpa), desconfiar de urgência artificial em mensagens, verificar remetente e links antes de clicar ou baixar, confirmar pedidos incomuns de pagamento ou de dados por segundo canal independente, usar VPN institucional em rede externa, não conectar dispositivos desconhecidos e reportar incidente ou suspeita imediatamente, sem medo de punição por ter clicado. Reportar rápido vale mais que esconder por vergonha: minutos fazem diferença na contenção. Em teletrabalho e viagem, somam-se filtro de privacidade, cuidado com conversa sigilosa em local público e proteção física do equipamento. Usuário treinado é sensor de segurança distribuído; usuário sem treinamento é vetor de ataque gratuito.`,
        keyPoints: ['Senha única longa + MFA, tela bloqueada, mesa limpa, sem compartilhar credencial.', 'Urgência artificial é sinal de golpe: confirmar por segundo canal.', 'Reportar suspeita imediatamente; esconder agrava o incidente.'],
      },
      {
        heading: 'Ameaças digitais mais comuns: phishing, BEC, ransomware e afins',
        body: `Phishing é a isca em massa por e-mail ou mensagem para roubar credencial ou instalar malware; spear phishing é a versão dirigida, personalizada com dados da vítima; vishing usa voz e pode empregar clonagem de voz por inteligência artificial. BEC (comprometimento de e-mail corporativo) simula dirigente ou fornecedor para desviar pagamento — defesa é confirmação por canal independente e processo de pagamento que não dependa de um único e-mail. Ransomware cifra sistemas e, na dupla extorsão, também exfiltra dados ameaçando vazá-los; defesa combina backup isolado e testado, segmentação, atualização e menor privilégio. Somam-se malware em anexo e link, dispositivos USB maliciosos deixados para serem plugados, redes Wi-Fi falsas, shadow IT (aplicativos não homologados) e vazamento ao colar dado sigiloso em ferramenta pública de IA generativa. Conhecer o repertório transforma "mensagem estranha" em reconhecimento de padrão.`,
        keyPoints: ['Phishing/spear/vishing exploram confiança e urgência.', 'BEC desvia pagamento: confirmar por segundo canal independente.', 'Ransomware: backup isolado testado, segmentação e menor privilégio.'],
      },
      {
        heading: 'Resposta a incidentes e cultura de segurança',
        body: `Incidente de segurança da informação é evento que compromete confidencialidade, integridade ou disponibilidade. A resposta segue fases: preparação, detecção e análise, contenção, erradicação, recuperação e lições aprendidas. Conter antes de entender tudo (isolar equipamento, revogar credencial comprometida) limita o dano; preservar evidências com cadeia de custódia (seg-3) permite apurar depois. Comunicação interna rápida à área de segurança e, quando aplicável, às autoridades e titulares de dados, conforme LGPD e normas setoriais, faz parte da resposta — incidente escondido cresce. Cultura de segurança fecha o sistema: liderança que cumpre a regra que cobra, treinamento contínuo e específico por função, simulações de phishing educativas e reconhecimento de quem reporta. Segurança da informação é comportamento organizacional, não produto comprado.`,
        keyPoints: ['Responder: preparar, detectar, conter, erradicar, recuperar e aprender.', 'Conter rápido e preservar evidência; não esconder incidente.', 'Cultura: liderança exemplar, treino contínuo e reporte valorizado.'],
      },
    ],
    glossary: [
      { term: 'Inteligência competitiva', definition: 'Produção de conhecimento acionável sobre ameaças e tendências, de fontes legais e éticas.', example: 'Alerta antecipado sobre novo golpe contra clientes do sistema financeiro.' },
      { term: 'OSINT', definition: 'Inteligência de fontes abertas: coleta e análise de informação publicamente disponível.', example: 'Monitoramento de notícias e publicações técnicas sobre fraudes emergentes.' },
      { term: 'Contrainteligência', definition: 'Proteção contra coleta adversa de informações sobre a instituição e suas pessoas.', example: 'Reduzir exposição de rotinas e detectar engenharia social dirigida.' },
      { term: 'Phishing e BEC', definition: 'Isca digital para roubar credencial/dados; BEC simula dirigente/fornecedor para desviar pagamento.', example: 'E-mail falso do diretor pedindo transferência urgente.' },
      { term: 'Ransomware', definition: 'Malware que cifra sistemas e pode exfiltrar dados para extorsão.', example: 'Dupla extorsão: cifrar e ameaçar vazar dados sigilosos.' },
    ],
    concreteExample: {
      title: 'FGV: e-mail do "diretor" pedindo pagamento urgente e sigiloso',
      scenario: 'Servidor da área financeira recebe e-mail aparentemente do diretor, com urgência e pedido de sigilo, determinando pagamento a novo fornecedor e envio do comprovante apenas àquele endereço. O remetente tem domínio parecido com o institucional. Qual a conduta?',
      resolution: 'Passo 1 — reconhecimento: urgência artificial, sigilo incomum, novo beneficiário e domínio semelhante são padrão clássico de BEC/spear phishing. Passo 2 — não pagar, não responder ao mesmo canal e não clicar em links ou anexos. Passo 3 — confirmar por segundo canal independente (telefone conhecido, contato presencial ou sistema oficial) com o suposto solicitante e reportar imediatamente à área de segurança da informação, preservando a mensagem original como evidência. Passo 4 — só processar pagamento pelo fluxo normal, com medição, documentos e segregação, se a demanda for confirmada como legítima. Obedecer rápido "porque veio do diretor" é exatamente o comportamento que o golpe explora.',
    },
    trap: 'A FGV apresenta espionagem ilícita como inteligência competitiva e trata OSINT como vale-tudo com dados pessoais. No digital, sugere compartilhar senha com o suporte, pagar pedido urgente sem confirmar por segundo canal e esconder clique em phishing por vergonha — todas condutas que ampliam o incidente.',
    activities: [
      { id: 'fix-seg-4-1', type: 'quiz', prompt: 'Inteligência competitiva aplicada à segurança corporativa caracteriza-se por:', options: ['Produção de conhecimento acionável a partir de fontes legais e éticas, pelo ciclo de inteligência.', 'Coleta clandestina ilícita de segredos de terceiros.', 'Invasão preventiva de sistemas de concorrentes.', 'Compra de dados pessoais vazados.'], correctIndex: 0, feedback: 'Inteligência é conhecimento acionável de fontes legais e éticas, com planejamento, coleta, análise, disseminação e avaliação. Espionagem, invasão e dado vazado são ilícitos, não método de inteligência.' },
      { id: 'fix-seg-4-2', type: 'quiz', prompt: 'A tríade clássica da segurança da informação é:', options: ['Sigilo, velocidade e custo.', 'Confidencialidade, integridade e disponibilidade.', 'Backup, antivírus e firewall.', 'Acesso, senha e biometria.'], correctIndex: 1, feedback: 'Confidencialidade, integridade e disponibilidade são os objetivos protegidos; backup, antivírus e MFA são controles que servem a esses objetivos, não a tríade em si.' },
      { id: 'fix-seg-4-3', type: 'caso_pratico', prompt: 'Servidor clicou em link de phishing e digitou a senha. A conduta que mais reduz o dano é:', options: ['Esconder o fato para não ser punido.', 'Esperar para ver se algo acontece.', 'Reportar imediatamente à segurança, trocar a senha e revogar sessões, preservando evidências.', 'Formatar o computador por conta própria e apagar registros.'], correctIndex: 2, feedback: 'Reporte imediato permite conter: trocar credencial, revogar sessões e investigar acessos. Esconder ou apagar registros destrói evidência e dá tempo ao atacante; minutos importam na contenção.' },
      { id: 'fix-seg-4-4', type: 'quiz', prompt: 'Pedido de pagamento urgente recebido por e-mail, em nome de dirigente, deve ser:', options: ['Pago de imediato, pela hierarquia.', 'Respondido no mesmo e-mail pedindo mais dados bancários.', 'Encaminhado a todos os colegas para ciência.', 'Confirmado por segundo canal independente e processado pelo fluxo normal com segregação.'], correctIndex: 3, feedback: 'Urgência e hierarquia são o gatilho do BEC. Confirmar por canal independente e manter medição, documentos e segregação do fluxo normal é a defesa; responder ao mesmo canal fala com o golpista.' },
    ],
  },
};
