import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Matemática e Raciocínio Lógico (G2.1–G2.14)
 * para o IPREV-MA — Técnico Previdenciário (Edital Unificado MA 01/2026, FCC).
 * Cada tópico ensina do zero, com contas conferidas passo a passo,
 * distratores baseados nos erros clássicos que a FCC explora e atividades
 * próprias de fixação com gabarito comentado.
 */
export const IPREV_DEEP_MATEMATICA: IbgeDeepContentMap = {
  'iprev-rlm-base-01': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Naturais, operações e a divisão com resto',
        body: `Números naturais são os números de contagem: 0, 1, 2, 3, 4, ... Em prova da FCC eles aparecem contando processos, beneficiários, senhas e caixas de arquivo. As quatro operações têm significados distintos: somar junta quantidades, subtrair tira ou compara ("quantos a mais?"), multiplicar soma parcelas iguais (7 caixas com 24 pastas: 7 × 24 = 168 pastas) e dividir reparte ou pergunta quantas vezes um número cabe em outro.

Na divisão, guarde os nomes: dividendo é o total repartido, divisor é o tamanho do grupo (ou o número de grupos), quociente é o resultado e resto é o que sobra. Em 173 ÷ 12: cabem 14 grupos de 12, pois 14 × 12 = 168, e sobram 173 − 168 = 5. A conferência obrigatória é divisor × quociente + resto = dividendo (12 × 14 + 5 = 173). Dois fatos salvam questões: o resto é sempre menor que o divisor (se sobrou 12 ou mais, cabia outro grupo) e, quando a pergunta é "quantas caixas são necessárias para guardar tudo", o resto obriga arredondar para cima: 173 pastas em caixas de 12 exigem 15 caixas, não 14.`,
        keyPoints: [
          'Conferência da divisão: divisor × quociente + resto = dividendo.',
          'Resto < divisor, sempre. Resto maior indica conta incompleta.',
          '"Quantas caixas para guardar tudo" com resto: quociente + 1.',
        ],
      },
      {
        heading: '2. Ordem das operações: a fila que a FCC testa',
        body: `Expressão com várias operações tem fila obrigatória: primeiro parênteses, colchetes e chaves (de dentro para fora); depois potências e raízes; em seguida multiplicações e divisões, na ordem em que aparecem, da esquerda para a direita; por último adições e subtrações, também da esquerda para a direita. Quem resolve "na ordem da leitura" cai no distrator que a FCC já deixou pronto.

Exemplo: 40 − 6 × 5 + 18 ÷ 3. Primeiro multiplicação e divisão: 6 × 5 = 30 e 18 ÷ 3 = 6. A expressão vira 40 − 30 + 6 = 16. Quem faz da esquerda para a direita obtém (40 − 6) × 5 = 170 e continua errando. Com parênteses, eles mandam: (40 − 6) × 5 = 34 × 5 = 170 — repare que o distrator é exatamente o valor da conta com parênteses imaginários. Outro clássico: 60 ÷ 5 × 2. Multiplicação e divisão têm a mesma prioridade, então vale a ordem de leitura: 60 ÷ 5 = 12 e 12 × 2 = 24. Quem multiplica primeiro faz 60 ÷ 10 = 6, que é o distrator.`,
        codeBlock: `Fila: ( ) [ ] { }  →  potência/raiz  →  × e ÷ (esq.→dir.)  →  + e − (esq.→dir.)

40 − 6 × 5 + 18 ÷ 3 = 40 − 30 + 6 = 16
60 ÷ 5 × 2 = 12 × 2 = 24        (não é 60 ÷ 10 = 6)`,
        callout: 'Multiplicação e divisão empatam em prioridade: resolve-se quem aparece primeiro, da esquerda para a direita.',
        keyPoints: [
          'Parênteses primeiro; depois × e ÷; por último + e −.',
          '× e ÷ empatam: vale a ordem da esquerda para a direita.',
        ],
      },
      {
        heading: '3. Propriedades: atalhos de cálculo mental',
        body: `A comutativa diz que a ordem não altera soma nem produto: 38 + 57 = 57 + 38 e 6 × 14 = 14 × 6. Ela NÃO vale para subtração nem divisão: 57 − 38 = 19, mas 38 − 57 nem é natural. A associativa permite reagrupar somas e produtos: 47 + 28 + 3 = (47 + 3) + 28 = 50 + 28 = 78 — junte primeiro o que forma dezena redonda. A distributiva liga multiplicação e soma: 8 × 26 = 8 × (20 + 6) = 160 + 48 = 208; também funciona ao contrário, colocando em evidência: 13 × 7 + 13 × 3 = 13 × (7 + 3) = 130.

Elemento neutro: somar 0 e multiplicar por 1 não mudam o número. Multiplicar por 0 dá 0, e divisão por 0 não existe — se uma alternativa apresentar 15 ÷ 0 = 0 ou = 15, está errada. A FCC cobra essas propriedades disfarçadas em "assinale a expressão de mesmo valor": reconhecer a distributiva evita calcular as cinco alternativas por completo.`,
        keyPoints: [
          'Comutativa/associativa: só para + e ×. Nunca para − e ÷.',
          'Distributiva: 8 × 26 = 8 × 20 + 8 × 6 = 208.',
          'Divisão por zero não existe; × 0 = 0; × 1 e + 0 não alteram.',
        ],
      },
      {
        heading: '4. Múltiplos, divisores e números primos',
        body: `Múltiplo de um número é o resultado de multiplicá-lo por um natural: múltiplos de 9 são 0, 9, 18, 27, 36, 45, ... (a tabuada, infinita). Divisor é quem divide sem resto: divisores de 30 são 1, 2, 3, 5, 6, 10, 15 e 30 (lista finita). A relação é espelhada: se 30 é múltiplo de 6, então 6 é divisor de 30. Para listar divisores sem esquecer nenhum, trabalhe em pares que multiplicam o número: para 48, os pares são 1×48, 2×24, 3×16, 4×12, 6×8 — quando os pares começam a se repetir ao contrário, pare. Divisores de 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48 (dez divisores).

Número primo tem exatamente dois divisores: 1 e ele mesmo. São primos 2, 3, 5, 7, 11, 13, 17, 19, 23, 29... Três armadilhas recorrentes: o 1 não é primo (tem um só divisor); o 2 é o único primo par; e números como 91 (= 7 × 13) e 87 (= 3 × 29) parecem primos, mas não são. Decompor em fatores primos é a ferramenta dos próximos passos: 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.`,
        keyPoints: [
          'Múltiplos: infinitos. Divisores: finitos, listados em pares.',
          '1 não é primo; 2 é o único primo par; 91 = 7 × 13 não é primo.',
        ],
      },
      {
        heading: '5. Critérios de divisibilidade',
        body: `Critérios de divisibilidade testam se a divisão é exata sem fazer a conta. Por 2: termina em 0, 2, 4, 6 ou 8. Por 5: termina em 0 ou 5. Por 10: termina em 0. Por 3: a soma dos algarismos é múltiplo de 3. Por 9: a soma dos algarismos é múltiplo de 9. Por 4: os dois últimos algarismos formam número divisível por 4. Por 6: é divisível por 2 e por 3 ao mesmo tempo. Por 8: os três últimos algarismos formam número divisível por 8.

Teste com 2.736: termina em 6 (divisível por 2); soma dos algarismos 2 + 7 + 3 + 6 = 18 (múltiplo de 3 e de 9, logo divisível por 3 e por 9); dois últimos algarismos 36, divisível por 4 (36 ÷ 4 = 9), logo divisível por 4; sendo par e divisível por 3, é divisível por 6. Conferindo: 2.736 ÷ 6 = 456 e 2.736 ÷ 9 = 304. A FCC usa esses critérios em questões de "qual número é divisível por..." com alternativas grandes: aplicar o critério elimina quatro alternativas em segundos, sem dividir nada.`,
        codeBlock: `Divisível por:  2 → termina par | 5 → termina 0/5 | 10 → termina 0
3 → soma dos algarismos múltiplo de 3
9 → soma dos algarismos múltiplo de 9
4 → 2 últimos algarismos divisíveis por 4
6 → divisível por 2 E por 3`,
        keyPoints: [
          'Por 3 e por 9: some os algarismos e teste o múltiplo.',
          'Por 6: divisível por 2 e por 3 ao mesmo tempo.',
        ],
      },
      {
        heading: '6. MDC e MMC: quando usar cada um',
        body: `O MDC (máximo divisor comum) é o maior número que divide dois ou mais números ao mesmo tempo; ele aparece quando o problema pede repartir em grupos iguais, do maior tamanho possível, sem sobra. O MMC (mínimo múltiplo comum) é o menor múltiplo positivo comum; aparece quando algo se repete em ciclos diferentes e se pergunta quando coincide de novo.

Pela decomposição: 36 = 2² × 3² e 48 = 2⁴ × 3. Para o MDC, pegue os primos comuns com o menor expoente: 2² × 3 = 12. Para o MMC, pegue todos os primos com o maior expoente: 2⁴ × 3² = 144. Repare na relação MDC × MMC = produto dos números: 12 × 144 = 1.728 = 36 × 48. Tradução prática: dividir 36 processos de aposentadoria e 48 de pensão em lotes iguais, sem misturar os tipos e usando o maior lote possível, dá lotes de 12 (MDC): 3 lotes de aposentadoria e 4 de pensão. Já dois plantões que se repetem a cada 6 e a cada 8 dias coincidem a cada MMC(6, 8) = 24 dias. Se a questão falar em "maior tamanho sem sobrar", é MDC; se falar em "de quanto em quanto tempo coincidem", é MMC.`,
        keyPoints: [
          'MDC: primos comuns, menor expoente → repartir no maior grupo sem sobra.',
          'MMC: todos os primos, maior expoente → coincidência de ciclos.',
          'MDC(a,b) × MMC(a,b) = a × b (conferência rápida).',
        ],
      },
      {
        heading: '7. Potenciação e expressões numéricas',
        body: `Potenciação é multiplicação repetida: 2⁵ = 2 × 2 × 2 × 2 × 2 = 32 (base 2, expoente 5). Não confunda com multiplicar base por expoente: 2⁵ não é 10, e 3² = 9, não 6. Todo número elevado a 1 é ele mesmo; elevado a 0, vale 1 (5⁰ = 1); base 10 só acrescenta zeros: 10³ = 1.000. Com base negativa, o sinal depende do expoente: (−2)³ = −8 (expoente ímpar mantém o sinal) e (−2)² = 4 (expoente par o apaga) — e repare nos parênteses: −2² = −4, porque sem parênteses a potência vale só para o 2 e o sinal fica de fora.

Nas expressões numéricas, a fila é: primeiro parênteses, colchetes e chaves (de dentro para fora); depois potências; depois multiplicações e divisões, da esquerda para a direita; por último adições e subtrações. Exemplo: 3 + 2 × 4² − (10 ÷ 5) = 3 + 2 × 16 − 2 = 3 + 32 − 2 = 33. Quem resolve "na ordem em que lê" obtém 5 × 16 − 2 = 78 — exatamente o distrator que a FCC coloca nas alternativas. Propriedades que encurtam conta: multiplicar potências de mesma base soma os expoentes (2³ × 2² = 2⁵ = 32); dividir subtrai (2⁵ ÷ 2² = 2³ = 8). E cuidado com o quadrado de soma: (3 + 2)² = 25, mas 3² + 2² = 13 — potência não se distribui sobre a soma.`,
        keyPoints: [
          'aⁿ é multiplicação repetida: 2⁵ = 32, não 10; 5⁰ = 1; 10³ = 1.000.',
          'Fila da expressão: parênteses → potências → × e ÷ → + e −.',
          '(−2)² = 4, mas −2² = −4; (3+2)² = 25 ≠ 3² + 2² = 13.',
        ],
      },
    ],
    glossary: [
      { term: 'Múltiplo', definition: 'Resultado de multiplicar um número por um natural; a lista é infinita.', example: 'Múltiplos de 9: 0, 9, 18, 27, ...' },
      { term: 'Divisor', definition: 'Número que divide outro sem deixar resto; a lista é finita.', example: 'Divisores de 30: 1, 2, 3, 5, 6, 10, 15, 30.' },
      { term: 'Número primo', definition: 'Número com exatamente dois divisores: 1 e ele mesmo.', example: '2, 3, 5, 7, 11, 13 são primos; 1 e 91 não são.' },
      { term: 'MDC / MMC', definition: 'Maior divisor comum (repartição máxima) e menor múltiplo comum positivo (coincidência de ciclos).', example: 'MDC(36,48) = 12; MMC(36,48) = 144.' },
    ],
    concreteExample: {
      title: 'Lotes iguais no arquivo do IPREV',
      scenario: 'Um setor precisa organizar 84 processos de aposentadoria e 60 de pensão em lotes com a mesma quantidade de processos, sem misturar os tipos, usando o maior lote possível e sem sobrar nenhum processo. Quantos processos terá cada lote e quantos lotes serão formados?',
      resolution: 'É problema de MDC: maior tamanho que divide 84 e 60. Decompondo: 84 = 2² × 3 × 7 e 60 = 2² × 3 × 5. Primos comuns com menor expoente: 2² × 3 = 12. Cada lote terá 12 processos. Lotes de aposentadoria: 84 ÷ 12 = 7. Lotes de pensão: 60 ÷ 12 = 5. Total: 7 + 5 = 12 lotes. Conferência: 12 lotes × 12 processos = 144 = 84 + 60. Se alguém usasse o MMC (420), o "lote" seria maior que os próprios totais — sinal de troca clássica entre MDC e MMC.',
    },
    trap: 'A FCC mistura três iscas neste tópico: (1) expressão resolvida da esquerda para a direita ignorando × e ÷ antes de + e −, com o valor errado nas alternativas; (2) troca MDC × MMC — o enunciado pede repartir no maior grupo (MDC) e um distrator traz o MMC; (3) o número 1 ou o 91 tratados como primos. Antes de marcar, pergunte: a fila das operações foi respeitada? O problema reparte (MDC) ou faz coincidir (MMC)?',
    activities: [
      {
        id: 'iprev-rlm-base-01-a1', type: 'quiz',
        prompt: 'O valor de 50 − 4 × 6 + 20 ÷ 4 é:',
        options: ['31', '39', '21', '281'],
        correctIndex: 0,
        feedback: 'Multiplicação e divisão primeiro: 4 × 6 = 24 e 20 ÷ 4 = 5. A expressão vira 50 − 24 + 5 = 31. Quem resolve da esquerda para a direita faz (50 − 4) × 6 = 276 e chega perto do distrator 281, que é o erro clássico de ignorar a prioridade.',
      },
      {
        id: 'iprev-rlm-base-01-a2', type: 'quiz',
        prompt: 'Um arquivo tem 250 pastas que serão guardadas em caixas com capacidade para 24 pastas cada. O número mínimo de caixas necessárias é:',
        options: ['10', '11', '12', '9'],
        correctIndex: 1,
        feedback: '250 ÷ 24 = 10 com resto 10, pois 10 × 24 = 240 e sobram 250 − 240 = 10 pastas. Como a pergunta é guardar tudo, o resto obriga mais uma caixa: 10 + 1 = 11 caixas. Marcar 10 é esquecer as pastas que sobraram.',
      },
      {
        id: 'iprev-rlm-base-01-a3', type: 'quiz',
        prompt: 'Dois atendimentos periódicos ocorrem a cada 9 dias e a cada 12 dias. Se coincidiram hoje, voltarão a coincidir daqui a:',
        options: ['21 dias', '108 dias', '36 dias', '3 dias'],
        correctIndex: 2,
        feedback: 'Coincidência de ciclos pede MMC. 9 = 3² e 12 = 2² × 3; MMC = 2² × 3² = 36 dias. O distrator 3 é o MDC(9,12) e 108 é o produto 9 × 12, que só seria o MMC se os números fossem primos entre si.',
      },
      {
        id: 'iprev-rlm-base-01-a4', type: 'quiz',
        prompt: 'Entre os números a seguir, o único divisível por 3 e por 4 ao mesmo tempo é:',
        options: ['2.746', '1.234', '3.512', '4.572'],
        correctIndex: 3,
        feedback: 'Divisível por 4 exige dois últimos algarismos divisíveis por 4: 46 não, 34 não, 12 sim (3.512 passa no 4), 72 sim. Divisível por 3 exige soma múltipla de 3: 3+5+1+2 = 11 (não) e 4+5+7+2 = 18 (sim). Logo, 4.572; conferindo, 4.572 ÷ 12 = 381.',
      },
    ],
  },
  'iprev-rlm-base-02': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Traduzir o enunciado: qual é a pergunta de verdade',
        body: `Problema com números naturais não é conta difícil: é leitura. Antes de operar, sublinhe o que a pergunta pede — total, diferença, quantidade por grupo, número de grupos ou o que falta para completar. A FCC escreve enunciados longos com números que nem todos serão usados; quem soma tudo que vê cai no distrator montado com os números excedentes.

Método em quatro passos: (1) identifique os dados e a unidade de cada um (processos, dias, reais, pessoas); (2) traduza verbos em operações — "juntar/reunir" sugere soma, "quantos a mais/faltam" sugere subtração, "cada um com" e repetições iguais sugerem multiplicação, "repartir igualmente/quantos grupos" sugere divisão; (3) estime a ordem de grandeza antes de calcular (o resultado deve ser maior ou menor que os dados?); (4) confira substituindo o resultado na situação. Se 6 equipes atendem 35 pessoas por dia cada, o total diário é 6 × 35 = 210 pessoas — e não 6 + 35 = 41, que é o distrator de quem soma por reflexo.`,
        keyPoints: [
          'Sublinhe a pergunta: total, diferença, por grupo ou número de grupos?',
          'Estime antes: o resultado esperado é maior ou menor que os dados?',
          'Nem todo número do enunciado entra na conta.',
        ],
      },
      {
        heading: '2. Agrupamento e repartição: as duas divisões',
        body: `A divisão responde a duas perguntas diferentes. Repartição: "180 processos divididos igualmente entre 12 servidores: quantos para cada um?" → 180 ÷ 12 = 15 processos por servidor. Agrupamento: "180 processos em lotes de 15: quantos lotes?" → 180 ÷ 15 = 12 lotes. Os números são os mesmos, mas a unidade da resposta muda — e a FCC troca as unidades nas alternativas para pegar quem não leu a pergunta.

Quando a divisão não é exata, o resto ganha significado conforme o contexto. 200 senhas distribuídas em blocos de 30: 200 ÷ 30 = 6 blocos completos e restam 20 senhas. Se a pergunta for "quantos blocos completos", a resposta é 6; se for "quantos blocos para acomodar todas", é 7; se for "quantas senhas sobram", é 20. Três respostas diferentes para a mesma divisão — o enunciado decide. Nunca entregue o quociente sem reler o que foi pedido.`,
        codeBlock: `Repartição: 180 ÷ 12 servidores = 15 processos/servidor
Agrupamento: 180 ÷ 15 por lote = 12 lotes
200 ÷ 30 = 6, resto 20 → blocos completos: 6 | para tudo: 7 | sobra: 20`,
        keyPoints: [
          'Repartição busca o tamanho do grupo; agrupamento, o número de grupos.',
          'Com resto, a pergunta decide: completos, para tudo ou sobra.',
        ],
      },
      {
        heading: '3. Diferença, comparação e "quantos faltam"',
        body: `Subtração aparece em três roupas: tirar (tinha 480 benefícios ativos, 35 foram cessados: 480 − 35 = 445), comparar (o posto A atendeu 312 pessoas e o B, 268: a diferença é 312 − 268 = 44 pessoas) e completar (a meta é 500 cadastros e já há 437: faltam 500 − 437 = 63). Nos três casos, a conta é a mesma, mas a interpretação muda — e a FCC adora perguntar "quantos faltam" dando os dois números em ordem trocada.

Cuidado com comparações em cadeia: "Ana atendeu 18 processos a mais que Bruno, que atendeu 42" → Ana atendeu 42 + 18 = 60. Invertendo: "Ana atendeu 60, 18 a mais que Bruno" → Bruno atendeu 60 − 18 = 42. O erro clássico é somar sempre que lê "a mais", sem verificar quem é a referência. Desenhe uma barrinha para cada pessoa: a barra maior é a de quem tem "a mais", e a diferença é o pedaço que sobra.`,
        keyPoints: [
          '"A mais que" depende da referência: identifique quem tem a quantidade maior.',
          'Faltam para a meta = meta − já feito.',
          'Diferença = maior − menor (resultado nunca negativo em contagem).',
        ],
      },
      {
        heading: '4. Problemas em duas ou mais etapas',
        body: `Questões de nível médio encadeiam duas ou três operações, e cada etapa produz um valor intermediário que alimenta a seguinte. Exemplo típico FCC: um setor recebe 1.250 requerimentos; 18% são indeferidos de imediato... (porcentagem é outro tópico) — na versão só com naturais: recebe 1.250, arquiva 230 incompletos e distribui o restante igualmente entre 17 analistas. Etapa 1: 1.250 − 230 = 1.020. Etapa 2: 1.020 ÷ 17 = 60 requerimentos por analista. Quem divide 1.250 por 17 direto esquece a etapa do arquivamento e não encontra alternativa exata — sinal de que pulou um passo.

Estratégia: monte a conta como uma única expressão com parênteses marcando as etapas: (1.250 − 230) ÷ 17 = 60. Outro padrão: compra com troco. "Comprou 14 resmas a 23 reais e pagou com 400 reais: qual o troco?" → 14 × 23 = 322; troco = 400 − 322 = 78 reais. Os distratores serão 322 (parou na primeira etapa) e 400 − 23 = 377 (esqueceu a quantidade). Se a sua resposta coincide com um valor intermediário, desconfie: a FCC sempre o coloca nas alternativas.`,
        codeBlock: `(1.250 − 230) ÷ 17 = 1.020 ÷ 17 = 60 por analista
Troco: 400 − 14 × 23 = 400 − 322 = 78 reais`,
        callout: 'Valor intermediário nas alternativas = isca para quem parou na metade do problema.',
        keyPoints: [
          'Monte a expressão com parênteses marcando cada etapa.',
          'Resposta igual a valor intermediário é sinal de parada precoce.',
        ],
      },
      {
        heading: '5. Contagem com intervalos: o erro do "mais um"',
        body: `Contar elementos em sequência exige cuidado com as pontas. Quantos números naturais há de 15 a 40, incluindo os dois extremos? Não é 40 − 15 = 25, e sim 40 − 15 + 1 = 26. O "+1" aparece porque os dois extremos contam. É o mesmo raciocínio dos postes numa rua: para cercar um trecho com postes a cada 10 m ao longo de 100 m, são 100 ÷ 10 = 10 intervalos, mas 11 postes (um em cada ponta de cada intervalo, contando o inicial).

Versão previdenciária: senhas de atendimento numeradas de 247 a 389, todas utilizadas: foram 389 − 247 + 1 = 143 senhas. E o problema inverso: se a primeira senha foi 247 e foram atendidas 143 pessoas em sequência, a última foi 247 + 143 − 1 = 389. A FCC cobra esse "+1/−1" com frequência porque o distrator óbvio (a subtração pura) está sempre presente. Regra prática: contagem inclusiva soma 1; distância entre extremos, não.`,
        keyPoints: [
          'De a até b inclusive: b − a + 1 elementos.',
          'Postes/cercas: nº de intervalos + 1 = nº de postes.',
          'Último = primeiro + quantidade − 1.',
        ],
      },
      {
        heading: '6. Conferência final: unidade, tamanho e sentido',
        body: `Antes de marcar, faça três conferências rápidas. Unidade: a resposta está na unidade pedida (lotes, pessoas, reais, dias)? Tamanho: o resultado é plausível — repartir 180 entre 12 não pode dar mais que 180; juntar parcelas positivas não pode dar menos que a maior parcela. Sentido: substituindo a resposta na história, os números fecham? Se cada um dos 17 analistas ficou com 60 e foram arquivados 230, então 17 × 60 + 230 = 1.020 + 230 = 1.250, o total recebido. Fechou.

Essa conferência leva dez segundos e elimina a maioria dos erros de leitura, que são mais frequentes que erros de conta. Em prova, questão de problema natural costuma ser rápida: quem gasta o tempo relendo a pergunta, em vez de refazendo a multiplicação, acerta mais.`,
        keyPoints: [
          'Confira unidade, plausibilidade e substituição na história.',
          'Dez segundos de conferência eliminam erros de leitura.',
        ],
      },
    ],
    glossary: [
      { term: 'Repartição', definition: 'Divisão em que se conhece o número de grupos e se busca o tamanho de cada um.', example: '180 processos entre 12 servidores = 15 para cada um.' },
      { term: 'Agrupamento', definition: 'Divisão em que se conhece o tamanho do grupo e se busca o número de grupos.', example: '180 processos em lotes de 15 = 12 lotes.' },
      { term: 'Contagem inclusiva', definition: 'Quantidade de inteiros de a até b contando os dois extremos: b − a + 1.', example: 'De 15 a 40 inclusive: 26 números.' },
      { term: 'Valor intermediário', definition: 'Resultado de uma etapa parcial do problema; a FCC o usa como distrator.', example: 'No troco, 322 é o gasto, não o troco (78).' },
    ],
    concreteExample: {
      title: 'Distribuição de requerimentos com etapa prévia',
      scenario: 'Um posto do IPREV recebeu 960 requerimentos em uma semana. Desses, 144 foram devolvidos por documentação incompleta. Os demais foram distribuídos igualmente entre 24 servidores. Quantos requerimentos cada servidor recebeu, e quantos requerimentos a mais cada um receberia se nenhum tivesse sido devolvido?',
      resolution: 'Etapa 1 — quantos sobraram para distribuir: 960 − 144 = 816. Etapa 2 — repartição: 816 ÷ 24 = 34 requerimentos por servidor. Sem devoluções, seriam 960 ÷ 24 = 40 por servidor. Diferença: 40 − 34 = 6 requerimentos a mais. Conferência: 24 × 34 = 816 e 816 + 144 = 960, o total recebido. Repare nos distratores naturais: 40 (ignora a devolução), 816 (para na etapa 1) e 144 ÷ 24 = 6 sozinho sem contexto.',
    },
    trap: 'As iscas da FCC aqui são de leitura, não de conta: (1) valor intermediário como alternativa para quem para na primeira etapa; (2) unidade trocada — perguntar o número de lotes e oferecer a quantidade por lote; (3) contagem inclusiva sem o "+1" (senhas de 247 a 389 não são 142, são 143); (4) somar ao ler "a mais" sem identificar a referência. Reler a pergunta antes de marcar resolve os quatro.',
    activities: [
      {
        id: 'iprev-rlm-base-02-a1', type: 'quiz',
        prompt: 'Um setor tinha 735 processos pendentes. Foram concluídos 218 e, depois, chegaram 96 novos. O número de processos pendentes passou a ser:',
        options: ['613', '421', '1.049', '517'],
        correctIndex: 0,
        feedback: 'Etapa 1: 735 − 218 = 517 pendentes após as conclusões. Etapa 2: 517 + 96 = 613 com as chegadas. O distrator 517 é o valor intermediário de quem para no meio; 421 subtrai também os novos, invertendo o sentido da chegada.',
      },
      {
        id: 'iprev-rlm-base-02-a2', type: 'quiz',
        prompt: 'As senhas de atendimento de um dia foram numeradas de 318 a 502, sem falhas, e todas foram utilizadas. O total de pessoas atendidas foi:',
        options: ['184', '185', '186', '820'],
        correctIndex: 1,
        feedback: 'Contagem inclusiva: 502 − 318 + 1 = 185 senhas. O "+1" conta os dois extremos; sem ele, obtém-se 184, que é a distância entre os extremos e o distrator clássico da FCC nesse tipo de questão.',
      },
      {
        id: 'iprev-rlm-base-02-a3', type: 'quiz',
        prompt: 'Carla analisou 27 processos a mais que Diego. Se Carla analisou 93 processos, Diego analisou:',
        options: ['27', '120', '66', '93'],
        correctIndex: 2,
        feedback: 'Carla é a referência maior: 93 = Diego + 27, logo Diego = 93 − 27 = 66. Somar 93 + 27 = 120 é o erro de quem lê "a mais" e soma automaticamente, sem verificar quem tem a quantidade maior.',
      },
      {
        id: 'iprev-rlm-base-02-a4', type: 'quiz',
        prompt: 'Para uma capacitação, serão comprados 26 kits a 45 reais cada, pagos com 1.300 reais. O troco será de:',
        options: ['1.255 reais', '85 reais', '1.170 reais', '130 reais'],
        correctIndex: 3,
        feedback: 'Gasto: 26 × 45 = 1.170 reais. Troco: 1.300 − 1.170 = 130 reais. O distrator 1.170 é o valor intermediário (o gasto) e 1.255 = 1.300 − 45 esquece que são 26 kits, não um só.',
      },
    ],
  },
  'iprev-rlm-base-03': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Inteiros na reta: posição, ordem e módulo',
        body: `Números inteiros são os naturais mais os negativos: ..., −3, −2, −1, 0, 1, 2, 3, ... Eles representam saldos, variações, temperaturas e andares abaixo do térreo. Na reta numérica, o número maior é sempre o que está mais à direita — e é aqui que quem está fraco tropeça: −2 é maior que −7, porque −2 está mais perto do zero, à direita de −7. Comparar negativos é o contrário de comparar positivos: entre dois negativos, vence o de menor valor absoluto.

O módulo (ou valor absoluto) de um número é a distância dele até o zero, sempre positiva: |−7| = 7 e |7| = 7. O oposto (simétrico) de −7 é +7; o oposto de 5 é −5. Zero não é positivo nem negativo, e é o único número igual ao próprio oposto. Em contexto de saldo: dever 700 reais é −700, que é "menor" que dever 200 (−200), embora a dívida seja maior em módulo. A FCC explora exatamente essa confusão entre "maior número" e "maior dívida".`,
        keyPoints: [
          'Na reta, maior = mais à direita. −2 > −7.',
          'Módulo é distância até o zero: |−7| = 7.',
          'Zero não é positivo nem negativo.',
        ],
      },
      {
        heading: '2. Adição e subtração: o jogo dos sinais na soma',
        body: `Somar inteiros segue duas regras. Sinais iguais: some os módulos e conserve o sinal — (−8) + (−5) = −13 (dívida com dívida aumenta a dívida). Sinais diferentes: subtraia o menor módulo do maior e conserve o sinal do maior módulo — (−8) + (+5) = −3, porque 8 − 5 = 3 e o maior módulo é o do −8. Já (+8) + (−5) = +3.

Subtrair é somar o oposto: a − b = a + (−b). Assim, 7 − (−4) = 7 + 4 = 11 (tirar uma dívida de 4 melhora o saldo em 4) e −6 − (−9) = −6 + 9 = +3. O erro clássico é tratar "menos com menos" na soma do mesmo jeito que na multiplicação. Na adição/subtração, dois sinais negativos seguidos viram soma do oposto; já (−8) + (−5) continua negativo. Pense no saldo bancário: depositar é somar positivo, sacar é somar negativo, cancelar uma dívida é subtrair negativo (melhora).`,
        codeBlock: `Sinais iguais na soma: soma módulos, mantém sinal   (−8)+(−5) = −13
Sinais diferentes: subtrai módulos, sinal do maior   (−8)+(+5) = −3
Subtrair = somar o oposto:  7 − (−4) = 7 + 4 = 11`,
        keyPoints: [
          'Sinais iguais somam módulos; diferentes, subtraem e vale o maior.',
          'Subtrair é somar o oposto: 7 − (−4) = 11.',
        ],
      },
      {
        heading: '3. Multiplicação e divisão: sinais iguais, positivo',
        body: `Na multiplicação e na divisão a regra é outra, e é a mais cobrada: sinais iguais geram resultado positivo; sinais diferentes, negativo. (−6) × (−4) = +24; (−6) × (+4) = −24; (−36) ÷ (−9) = +4; (+36) ÷ (−9) = −4. Não confunda com a soma: (−6) + (−4) = −10, mas (−6) × (−4) = +24. A FCC coloca os dois resultados como alternativas vizinhas justamente para quem mistura as regras.

Com vários fatores, conte os negativos: quantidade par de fatores negativos → resultado positivo; ímpar → negativo. (−2) × (−3) × (−5): três negativos, resultado negativo; módulos 2 × 3 × 5 = 30, logo −30. Potência é multiplicação repetida: (−3)² = (−3) × (−3) = +9, mas −3² = −(3 × 3) = −9, porque sem parênteses o sinal fica fora da potência. Essa diferença entre (−3)² e −3² é um dos distratores mais usados pela banca.`,
        keyPoints: [
          '× e ÷: sinais iguais → positivo; diferentes → negativo.',
          'Soma é diferente: (−6) + (−4) = −10, mas (−6) × (−4) = +24.',
          '(−3)² = +9; −3² = −9. Os parênteses mudam tudo.',
        ],
      },
      {
        heading: '4. Expressões com inteiros e parênteses',
        body: `A fila das operações continua valendo, agora com sinais. Exemplo: −5 + 3 × (−4) − (−10). Primeiro a multiplicação: 3 × (−4) = −12. A expressão vira −5 + (−12) − (−10) = −5 − 12 + 10 = −7. Outro: (−18) ÷ 3 − 2 × (−5) = −6 − (−10) = −6 + 10 = 4. Quem resolve da esquerda para a direita sem prioridade erra o sinal e o valor ao mesmo tempo — distrator duplo.

Parênteses com sinal na frente: o sinal de menos antes do parêntese troca o sinal de todos os termos de dentro. −(8 − 13) = −8 + 13 = 5; confira pelo caminho direto: 8 − 13 = −5 e o oposto de −5 é 5. Já o sinal de mais mantém: +(8 − 13) = −5. Em questões de "simplifique a expressão", reescreva passo a passo, uma operação por linha; tentar fazer tudo de cabeça é onde o sinal escapa.`,
        codeBlock: `−5 + 3 × (−4) − (−10) = −5 − 12 + 10 = −7
−(8 − 13) = −8 + 13 = 5     (menos fora troca todos os sinais)`,
        keyPoints: [
          'Resolva uma operação por linha, respeitando a fila.',
          'Menos antes do parêntese troca todos os sinais de dentro.',
        ],
      },
      {
        heading: '5. Variações sucessivas: saldo, temperatura, estoque',
        body: `O uso mais comum dos inteiros em prova é a variação acumulada: começa-se de um valor e aplicam-se altas e baixas. Um estoque tinha 320 unidades; saíram 145, entraram 80 e saíram 260: 320 − 145 + 80 − 260 = −5? Calcule: 320 − 145 = 175; 175 + 80 = 255; 255 − 260 = −5. Estoque negativo não existe fisicamente — o sinal indica que faltaram 5 unidades, ou seja, a última saída não pôde ser totalmente atendida. Interpretar o sinal no contexto faz parte da questão.

Temperatura: de −4 °C pela manhã, subiu 9 graus e depois caiu 6: −4 + 9 − 6 = −1 °C. Variação total: +9 − 6 = +3 graus em relação ao início. Distinga "temperatura final" (−1 °C) de "variação" (+3): a FCC pergunta uma e oferece a outra. O mesmo vale para saldo final versus movimentação do dia.`,
        keyPoints: [
          'Some as variações com sinal ao valor inicial, na ordem dada.',
          'Resultado negativo tem significado: falta, dívida, abaixo de zero.',
          'Não confunda valor final com variação total.',
        ],
      },
      {
        heading: '6. Propriedades e o que não vale',
        body: `Comutativa, associativa e distributiva continuam valendo para inteiros: (−4) + 9 = 9 + (−4) = 5; 3 × (−7 + 2) = 3 × (−5) = −15 e também 3 × (−7) + 3 × 2 = −21 + 6 = −15. O elemento neutro da soma é 0 e o da multiplicação é 1; multiplicar por −1 troca o sinal: (−1) × (−8) = 8.

O que NÃO vale: a subtração e a divisão continuam sem comutatividade — 5 − 9 = −4, mas 9 − 5 = 4; (−20) ÷ 5 = −4, mas 5 ÷ (−20) nem é inteiro. Também não vale "cancelar" sinais na soma como se fosse multiplicação: (−8) + (−8) = −16, e não +16. Se uma alternativa tratar soma de negativos como positiva, elimine sem calcular o resto.`,
        keyPoints: [
          'Comutativa e distributiva valem também com negativos.',
          'Subtração e divisão continuam sem comutatividade.',
        ],
      },
    ],
    glossary: [
      { term: 'Módulo', definition: 'Distância do número até o zero na reta; sempre maior ou igual a zero.', example: '|−12| = 12.' },
      { term: 'Oposto (simétrico)', definition: 'Número com mesmo módulo e sinal trocado; a soma dos dois é zero.', example: 'O oposto de −9 é +9.' },
      { term: 'Variação', definition: 'Mudança com sinal aplicada a um valor: positiva para aumento, negativa para queda.', example: 'De 320 para 255, a variação foi −65.' },
      { term: 'Regra de sinais (× e ÷)', definition: 'Sinais iguais dão positivo; sinais diferentes dão negativo.', example: '(−6) × (−4) = 24; (−6) × 4 = −24.' },
    ],
    concreteExample: {
      title: 'Saldo de um fundo ao longo do mês',
      scenario: 'Um fundo começou o mês com saldo de 1.800 reais. Houve um pagamento de 2.350 reais, um repasse de 1.120 reais e uma taxa de 90 reais. Qual o saldo final e qual foi a variação total do mês?',
      resolution: 'Monte com sinais: pagamento e taxa são negativos; repasse, positivo. Saldo final = 1.800 − 2.350 + 1.120 − 90. Passo a passo: 1.800 − 2.350 = −550 (ficou negativo no meio do mês); −550 + 1.120 = 570; 570 − 90 = 480 reais. Variação total = saldo final − saldo inicial = 480 − 1.800 = −1.320 reais, ou somando só as movimentações: −2.350 + 1.120 − 90 = −1.320. Conferência: 1.800 + (−1.320) = 480. A FCC ofereceria 480 e −1.320 como alternativas distintas, conforme a pergunta seja saldo ou variação.',
    },
    trap: 'Três iscas clássicas da FCC: (1) misturar regra da soma com a da multiplicação — (−8) + (−5) = −13, nunca +13; (2) comparar negativos pelo módulo, achando que −9 > −3; (3) (−3)² = 9 contra −3² = −9, e perguntar variação oferecendo o saldo final. Antes de marcar, diga em voz baixa qual operação está fazendo e qual regra de sinal ela usa.',
    activities: [
      {
        id: 'iprev-rlm-base-03-a1', type: 'quiz',
        prompt: 'O valor de (−9) + (−6) − (−4) é:',
        options: ['−11', '11', '−1', '−19'],
        correctIndex: 0,
        feedback: 'Sinais iguais na soma: (−9) + (−6) = −15. Depois, subtrair −4 é somar o oposto: −15 + 4 = −11. O distrator −19 vem de fazer −15 − 4, esquecendo que menos com menos na subtração vira soma.',
      },
      {
        id: 'iprev-rlm-base-03-a2', type: 'quiz',
        prompt: 'Assinale a afirmação correta:',
        options: ['−3² = 9', '(−3)² = 9', '−12 > −5', '(−4) × (−7) = −28'],
        correctIndex: 1,
        feedback: '(−3)² = (−3) × (−3) = +9, pois sinais iguais na multiplicação dão positivo. As demais erram: −12 < −5 (está mais à esquerda), (−4) × (−7) = +28 e −3² = −9, porque sem parênteses o sinal fica fora da potência.',
      },
      {
        id: 'iprev-rlm-base-03-a3', type: 'quiz',
        prompt: 'A temperatura era de −6 °C ao amanhecer, subiu 11 graus até o meio-dia e caiu 8 graus até a noite. A temperatura à noite era de:',
        options: ['−9 °C', '5 °C', '−3 °C', '13 °C'],
        correctIndex: 2,
        feedback: '−6 + 11 = 5 °C ao meio-dia; 5 − 8 = −3 °C à noite. O distrator 5 °C é o valor intermediário do meio-dia, e −9 °C resultaria de somar as quedas ignorando a subida do meio do dia.',
      },
      {
        id: 'iprev-rlm-base-03-a4', type: 'quiz',
        prompt: 'O valor de (−24) ÷ (−6) − 3 × (−2) é:',
        options: ['2', '−10', '−2', '10'],
        correctIndex: 3,
        feedback: 'Divisão e multiplicação primeiro: (−24) ÷ (−6) = +4 (sinais iguais) e 3 × (−2) = −6. A expressão vira 4 − (−6) = 4 + 6 = 10. Quem faz 4 − 6 = −2 esquece que subtrair negativo soma o oposto.',
      },
    ],
  },
  'iprev-rlm-base-04': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1. Fração é divisão: numerador, denominador e leitura',
        body: `Número racional é todo número que pode ser escrito como fração a/b, com b diferente de zero: 3/4, −5/2, 7 (= 7/1), 0,25 (= 1/4). Na fração 3/4, o denominador 4 diz em quantas partes iguais o todo foi dividido e o numerador 3 diz quantas partes foram tomadas. Fração também é divisão: 3/4 = 3 ÷ 4 = 0,75. Essa dupla leitura resolve metade das questões: "3/4 de 240 processos" é (240 ÷ 4) × 3 = 60 × 3 = 180 processos.

Classificação rápida: fração própria tem numerador menor que o denominador (5/8, vale menos que 1); imprópria tem numerador maior ou igual (9/4, vale mais que 1); aparente é imprópria que resulta em inteiro (12/4 = 3). Número misto mistura inteiro e fração: 2 1/3 = 2 + 1/3 = 7/3. Para converter misto em fração: multiplique o inteiro pelo denominador e some o numerador — 2 × 3 + 1 = 7, mantendo o denominador 3.`,
        keyPoints: [
          'Denominador = tamanho das partes; numerador = quantas partes.',
          'a/b de um total = total ÷ b × a.',
          'Misto → fração: inteiro × denominador + numerador, sobre o denominador.',
        ],
      },
      {
        heading: '2. Equivalência, simplificação e comparação',
        body: `Frações equivalentes representam o mesmo valor: 2/3 = 4/6 = 6/9 = 10/15, obtidas multiplicando numerador e denominador pelo mesmo número. Simplificar é o caminho inverso: dividir os dois pelo MDC. 36/48: o MDC de 36 e 48 é 12, logo 36/48 = 3/4. Fração irredutível é a que não simplifica mais (numerador e denominador primos entre si). A FCC costuma pedir a resposta simplificada e oferece a não simplificada como distrator — ou o contrário, conforme o enunciado.

Para comparar frações, iguale os denominadores ou transforme em decimal. 5/8 contra 7/12: denominador comum 24 → 15/24 contra 14/24, logo 5/8 é maior. Em decimal: 5/8 = 0,625 e 7/12 ≈ 0,583. Cuidado com a intuição errada de que "denominador maior = fração maior": 1/8 é menor que 1/4, porque dividir o todo em mais partes torna cada parte menor. Com numeradores iguais, vence o menor denominador.`,
        codeBlock: `Simplificar: 36/48 ÷12/÷12 = 3/4
Comparar: 5/8 = 15/24  >  7/12 = 14/24
Numerador igual: 1/4 > 1/8 (parte maior)`,
        keyPoints: [
          'Simplifique dividindo numerador e denominador pelo MDC.',
          'Numeradores iguais: vence o menor denominador.',
        ],
      },
      {
        heading: '3. Soma e subtração: denominadores iguais primeiro',
        body: `Somar frações exige partes do mesmo tamanho, ou seja, denominadores iguais. Com denominadores iguais, some só os numeradores: 3/10 + 4/10 = 7/10. Com denominadores diferentes, ache o MMC dos denominadores, converta cada fração e então some: 2/3 + 1/4 → MMC(3,4) = 12 → 8/12 + 3/12 = 11/12. Subtração é igual: 5/6 − 1/4 → MMC 12 → 10/12 − 3/12 = 7/12.

O erro mais clássico da matemática escolar — e distrator garantido da FCC — é somar numerador com numerador e denominador com denominador: 2/3 + 1/4 viraria 3/7, que é menor que 2/3 sozinho; somar algo positivo não pode diminuir o resultado, e essa conferência de tamanho desmascara o erro. Com números mistos, converta para fração imprópria antes: 1 1/2 + 2 1/3 = 3/2 + 7/3 = 9/6 + 14/6 = 23/6 = 3 5/6.`,
        keyPoints: [
          'Denominadores diferentes: MMC, converte, depois soma numeradores.',
          'Nunca some denominadores: 2/3 + 1/4 = 11/12, não 3/7.',
          'Confira o tamanho: soma de positivos é maior que cada parcela.',
        ],
      },
      {
        heading: '4. Multiplicação e divisão de frações',
        body: `Multiplicar frações é direto: numerador × numerador, denominador × denominador. 2/3 × 9/10 = 18/30 = 3/5 (simplificando por 6). Antes de multiplicar, simplifique cruzado: em 4/9 × 3/8, o 4 cancela com o 8 (vira 1 e 2) e o 3 com o 9 (vira 1 e 3), resultando 1/6 sem números grandes. Multiplicar por fração própria diminui: 3/4 de 80 = 60, menor que 80 — "de" em problema quase sempre é multiplicação.

Dividir frações é multiplicar pelo inverso da segunda: 3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8. O inverso de 2/5 é 5/2; o inverso de 4 (que é 4/1) é 1/4. Dividir por fração própria aumenta o resultado: 6 ÷ 1/2 = 12, porque em 6 inteiros cabem 12 metades. A FCC testa isso com garrafas e doses: quantos copos de 1/4 de litro saem de 3 litros? 3 ÷ 1/4 = 3 × 4 = 12 copos. Quem multiplica 3 × 1/4 = 3/4 cai no distrator.`,
        codeBlock: `Multiplicação: 2/3 × 9/10 = 18/30 = 3/5
Divisão: 3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8  (inverte a 2ª e multiplica)
3 ÷ 1/4 = 12  (cabem 12 quartos em 3 inteiros)`,
        keyPoints: [
          'Multiplicação: numerador × numerador, denominador × denominador.',
          'Divisão: inverte a segunda fração e multiplica.',
        ],
      },
      {
        heading: '5. Decimais: fração com denominador 10, 100, 1000',
        body: `Número decimal é fração de denominador potência de 10: 0,7 = 7/10; 0,35 = 35/100 = 7/20; 1,25 = 125/100 = 5/4. Converter fração em decimal é dividir: 3/8 = 3 ÷ 8 = 0,375. Nem toda fração vira decimal finito: 1/3 = 0,333... é dízima periódica. A regra: se o denominador (já simplificado) só tem fatores 2 e 5, o decimal termina; com outros fatores (3, 7, 9...), vira dízima.

Operações com decimais pedem alinhar a vírgula na soma e subtração: 4,7 + 2,35 = 7,05 (escreva 4,70 + 2,35). Na multiplicação, multiplique como inteiros e conte as casas: 1,2 × 0,3 → 12 × 3 = 36, com 2 casas decimais → 0,36. Na divisão, iguale as casas multiplicando os dois por 10, 100...: 7,5 ÷ 0,25 = 750 ÷ 25 = 30. Multiplicar por 10, 100, 1000 desloca a vírgula para a direita; dividir, para a esquerda: 3,47 × 100 = 347; 3,47 ÷ 10 = 0,347.`,
        keyPoints: [
          'Soma/subtração de decimais: vírgula embaixo de vírgula.',
          'Multiplicação: some as casas decimais dos fatores.',
          'Divisão: multiplique dividendo e divisor até eliminar as vírgulas.',
        ],
      },
      {
        heading: '6. Problemas: parte do todo, resto e fração da fração',
        body: `Três padrões dominam as questões. Parte do todo: "3/5 dos 450 beneficiários já atualizaram o cadastro" → 450 ÷ 5 × 3 = 270; os que faltam são 450 − 270 = 180, ou diretamente 2/5 de 450 = 180. Repare: se 3/5 fizeram, o resto é 2/5 — a fração complementar sai de 1 − 3/5 = 2/5.

Fração da fração (etapas): "de um lote, 1/3 foi arquivado; do restante, 1/4 foi devolvido; que fração do total foi devolvida?" O restante é 2/3, e 1/4 de 2/3 = 1/4 × 2/3 = 2/12 = 1/6 do total. O erro é aplicar 1/4 sobre o total inicial. Problema inverso: "15 processos correspondem a 3/8 do total; qual o total?" Se 3 partes valem 15, cada parte vale 5 e o total (8 partes) vale 40. Monte sempre: parte conhecida ÷ numerador = valor de uma parte; × denominador = total.`,
        codeBlock: `Parte: 3/5 de 450 = 450 ÷ 5 × 3 = 270 | resto: 2/5 de 450 = 180
Fração da fração: 1/4 de 2/3 = 1/6 do total
Inverso: 3/8 do total = 15 → 1/8 = 5 → total = 40`,
        keyPoints: [
          'Resto é a fração complementar: 1 menos a parte conhecida.',
          'Segunda fração incide sobre o restante, não sobre o total.',
        ],
      },
    ],
    glossary: [
      { term: 'Frações equivalentes', definition: 'Frações diferentes que representam o mesmo valor.', example: '2/3 = 4/6 = 10/15.' },
      { term: 'Fração irredutível', definition: 'Fração que não pode mais ser simplificada.', example: '3/4 é irredutível; 36/48 simplifica para 3/4.' },
      { term: 'Inverso', definition: 'Fração com numerador e denominador trocados; usado na divisão.', example: 'O inverso de 2/5 é 5/2.' },
      { term: 'Dízima periódica', definition: 'Decimal infinito com repetição de algarismos, vindo de frações como 1/3.', example: '1/3 = 0,333...; 2/3 = 0,666...' },
    ],
    concreteExample: {
      title: 'Etapas de análise de um lote de benefícios',
      scenario: 'De um lote de 720 requerimentos, 3/8 foram deferidos de imediato. Do restante, 2/5 foram indeferidos e os demais ficaram em exigência. Quantos requerimentos ficaram em exigência?',
      resolution: 'Etapa 1 — deferidos: 3/8 de 720 = 720 ÷ 8 × 3 = 90 × 3 = 270. Restante: 720 − 270 = 450 (ou 5/8 de 720 = 450). Etapa 2 — indeferidos: 2/5 do restante = 450 ÷ 5 × 2 = 90 × 2 = 180. Etapa 3 — exigência: 450 − 180 = 270. Conferência: 270 + 180 + 270 = 720. Em fração do total, a exigência é 270/720 = 3/8. O erro clássico seria calcular 2/5 de 720 = 288, aplicando a segunda fração sobre o total inicial em vez de sobre o restante.',
    },
    trap: 'Iscas da FCC: (1) somar denominadores (2/3 + 1/4 = 3/7); (2) aplicar a fração da segunda etapa sobre o total inicial, e não sobre o restante; (3) dividir por fração multiplicando direto (3 ÷ 1/4 = 3/4 em vez de 12); (4) achar que denominador maior significa fração maior. Confira sempre o tamanho do resultado: somar aumenta, multiplicar por fração própria diminui, dividir por fração própria aumenta.',
    activities: [
      {
        id: 'iprev-rlm-base-04-a1', type: 'quiz',
        prompt: 'O valor de 5/6 − 1/4 é:',
        options: ['7/12', '4/12', '11/12', '4/2'],
        correctIndex: 0,
        feedback: 'MMC(6,4) = 12: 5/6 = 10/12 e 1/4 = 3/12. Subtraindo os numeradores: 10/12 − 3/12 = 7/12. O distrator 4/12 subtrai os numeradores sem igualar denominadores, e 11/12 é o resultado da soma, não da subtração.',
      },
      {
        id: 'iprev-rlm-base-04-a2', type: 'quiz',
        prompt: 'Um reservatório de 2,4 litros será distribuído em copos de 0,3 litro. O número de copos cheios obtidos é:',
        options: ['0,72', '8', '7,2', '80'],
        correctIndex: 1,
        feedback: 'Divisão de decimais: multiplique os dois por 10 para eliminar as vírgulas: 24 ÷ 3 = 8 copos. O distrator 0,72 é o produto 2,4 × 0,3, erro de quem multiplica em vez de dividir ao repartir em porções menores.',
      },
      {
        id: 'iprev-rlm-base-04-a3', type: 'quiz',
        prompt: 'Em um setor, 4/9 dos servidores trabalham no turno da manhã, o que corresponde a 36 servidores. O total de servidores do setor é:',
        options: ['16', '64', '81', '45'],
        correctIndex: 2,
        feedback: 'Problema inverso: se 4 partes valem 36, cada parte vale 36 ÷ 4 = 9. O total tem 9 partes: 9 × 9 = 81 servidores. Conferindo: 4/9 de 81 = 36. O distrator 16 é 4/9 de 36, aplicando a fração sobre o valor parcial.',
      },
      {
        id: 'iprev-rlm-base-04-a4', type: 'quiz',
        prompt: 'De uma verba, gastou-se 1/5 com material e, do que restou, 1/2 com serviços. A fração da verba que ainda resta é:',
        options: ['7/10', '3/10', '1/5', '2/5'],
        correctIndex: 3,
        feedback: 'Após o material, restam 4/5. Gastar 1/2 do restante é gastar 1/2 × 4/5 = 2/5 da verba, sobrando 4/5 − 2/5 = 2/5. O distrator 3/10 vem de somar 1/5 + 1/2 = 7/10 como gasto, aplicando a segunda fração sobre o total inicial.',
      },
    ],
  },
  'iprev-rlm-base-05': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Razão: comparar duas grandezas por divisão',
        body: `Razão entre a e b é a divisão a/b, lida "a para b". Ela compara grandezas: se um posto tem 24 servidores e 360 processos pendentes, a razão processos/servidor é 360/24 = 15 processos por servidor. A ordem importa: razão de servidores para processos é 24/360 = 1/15, que responde outra pergunta. A FCC troca a ordem nas alternativas; por isso, antes de calcular, escreva o que vai no numerador (o que a pergunta pede "por unidade de quê").

Razões especiais têm nome: velocidade média é distância/tempo (180 km em 3 h → 60 km/h); densidade demográfica é habitantes/área; escala é medida no desenho/medida real. Em todos os casos, a unidade da razão carrega as duas grandezas (km/h, hab/km²) e ajuda a conferir se a ordem está certa. Razão também se simplifica como fração: 24/36 = 2/3, ou seja, para cada 2 de um, há 3 do outro.`,
        keyPoints: [
          'Razão a/b: a ordem dos termos muda o significado.',
          'Escreva as unidades: processos/servidor ≠ servidor/processo.',
          'Simplifique a razão como fração: 24/36 = 2/3.',
        ],
      },
      {
        heading: '2. Proporção: igualdade entre duas razões',
        body: `Proporção é a igualdade de duas razões: a/b = c/d. A propriedade fundamental diz que o produto dos meios é igual ao produto dos extremos — em linguagem de conta, multiplique cruzado: a × d = b × c. É isso que permite achar o termo desconhecido: se 3/5 = x/40, então 5x = 3 × 40 = 120 e x = 24. Conferindo: 24/40 simplifica para 3/5.

Duas grandezas são diretamente proporcionais quando a razão entre elas é constante: dobrando uma, a outra dobra. São inversamente proporcionais quando o produto é constante: dobrando uma, a outra cai pela metade. Reconhecer o tipo é o coração da regra de três (próximo tópico). Aqui, o essencial é montar a proporção com grandezas correspondentes na mesma posição: servidores sobre servidores, dias sobre dias — nunca misturar as posições.`,
        codeBlock: `a/b = c/d   →   a × d = b × c   (multiplicação cruzada)
3/5 = x/40  →   5x = 120  →  x = 24`,
        keyPoints: [
          'Multiplicação cruzada: a × d = b × c.',
          'Grandezas correspondentes ocupam a mesma posição.',
        ],
      },
      {
        heading: '3. Divisão proporcional direta: repartir conforme os pesos',
        body: `Dividir uma quantidade em partes diretamente proporcionais a números dados é repartir respeitando os pesos. Exemplo: dividir 350 processos entre dois servidores na razão 3:4 (o segundo recebe proporcionalmente mais). Some os pesos: 3 + 4 = 7 partes. Valor de cada parte: 350 ÷ 7 = 50. Primeiro: 3 × 50 = 150; segundo: 4 × 50 = 200. Conferência: 150 + 200 = 350 e 150/200 = 3/4.

Com três pesos, o método é o mesmo: dividir 720 reais na razão 2:3:7 → soma 12 partes, cada parte 720 ÷ 12 = 60, parcelas 120, 180 e 420 (soma 720). Os erros clássicos: dividir o total pelo maior peso, ou repartir igualmente ignorando os pesos. Se os pesos vierem como frações (1/2 : 1/3), multiplique todos pelo MMC dos denominadores para virar inteiros: 1/2 : 1/3 = 3:2. E sempre confira: soma das parcelas = total e razão entre parcelas = razão dada.`,
        keyPoints: [
          'Some os pesos, divida o total pela soma, multiplique cada peso.',
          'Confira: parcelas somam o total e mantêm a razão dada.',
          'Pesos fracionários: multiplique pelo MMC para virar inteiros.',
        ],
      },
      {
        heading: '4. Divisão inversamente proporcional',
        body: `Na divisão inversamente proporcional, quem tem peso maior recebe menos — típico quando o critério é tempo, distância ou faltas: um prêmio dividido inversamente ao número de faltas premia quem faltou menos. O truque é inverter os pesos e fazer a divisão direta com os inversos. Dividir 260 reais inversamente a 2 e 3: os inversos são 1/2 e 1/3; multiplicando por 6, viram 3 e 2. Repartindo 260 na razão 3:2: soma 5 partes, cada uma 52; parcelas 156 (para o peso 2) e 104 (para o peso 3). Confira a lógica: quem tinha peso menor (2) recebeu mais (156 > 104) e 156 × 2 = 312 = 104 × 3 — o produto parcela × peso é constante, marca da proporcionalidade inversa.

Com três pesos, inverta todos e limpe os denominadores pelo MMC: inversamente a 2, 3 e 6 → inversos 1/2, 1/3, 1/6 → multiplicando por 6: 3, 2, 1. A FCC adora enunciados em que a palavra "inversamente" aparece uma única vez no meio do texto; quem não lê até o fim faz a divisão direta e encontra o distrator com as parcelas trocadas.`,
        codeBlock: `Inversa a 2 e 3 → direta a 1/2 e 1/3 → direta a 3:2
260 ÷ 5 = 52 por parte → 156 e 104  (156×2 = 104×3 = 312)`,
        callout: 'Na divisão inversa, parcela × peso é constante. Use isso para conferir.',
        keyPoints: [
          'Inverta os pesos e faça a divisão direta com os inversos.',
          'Confira: parcela × peso é constante.',
        ],
      },
      {
        heading: '5. Escala, misturas e razões no cotidiano da prova',
        body: `Escala é razão entre desenho e realidade: 1:50.000 significa que 1 cm no mapa vale 50.000 cm = 500 m no terreno; 4 cm valem 2 km. O erro é esquecer de converter cm para m/km no final. Misturas seguem a mesma lógica de partes: uma solução com água e produto na razão 5:1, para preparar 18 litros, tem 6 partes de 3 litros: 15 litros de água e 3 de produto.

Razão também aparece como comparação parte-todo disfarçada: "a razão entre aprovados e total de candidatos é 3:40" — se houve 1.200 candidatos, aprovados = 1.200 ÷ 40 × 3 = 90. E atenção à razão parte-parte: "aprovados para reprovados na razão 3:37" significa total de 40 partes; com 1.200 candidatos, cada parte vale 30 e os aprovados são 90 — mesmo resultado, caminho diferente. Confundir parte-parte com parte-todo é distrator frequente: some as partes quando a razão compara dois grupos entre si.`,
        keyPoints: [
          'Escala 1:50.000 → 1 cm = 500 m. Converta a unidade no fim.',
          'Razão parte-parte: total = soma das partes.',
          'Razão parte-todo: o denominador já é o total.',
        ],
      },
      {
        heading: '6. Montagem segura: tabela de correspondência',
        body: `Para não trocar termos, monte uma tabelinha com as grandezas em colunas e os valores correspondentes em linhas. Exemplo: "em uma repartição, a razão entre técnicos e analistas é 5:2; há 35 técnicos; quantos analistas?" Tabela: técnicos 5 → 35 (multiplicou por 7); analistas 2 → 2 × 7 = 14. O fator de escala (7) aparece de imediato e dispensa a multiplicação cruzada.

Quando o total é dado em vez de uma parte: técnicos e analistas somam 49, na razão 5:2 → 7 partes, cada uma 49 ÷ 7 = 7; técnicos 35, analistas 14. Os dois caminhos chegam ao mesmo lugar; escolha conforme o dado disponível. Se a questão der a diferença ("há 21 técnicos a mais que analistas, na razão 5:2"), a diferença corresponde a 5 − 2 = 3 partes: cada parte vale 21 ÷ 3 = 7, e os valores são 35 e 14 outra vez. Parte, total ou diferença: identifique a quantas partes o dado corresponde.`,
        keyPoints: [
          'Identifique a quantas partes corresponde o dado: parte, total ou diferença.',
          'O fator de escala aparece comparando a parte conhecida.',
        ],
      },
    ],
    glossary: [
      { term: 'Razão', definition: 'Comparação entre duas grandezas por divisão, a/b.', example: '360 processos para 24 servidores: 15 por servidor.' },
      { term: 'Proporção', definition: 'Igualdade entre duas razões; vale a multiplicação cruzada.', example: '3/5 = 24/40, pois 3 × 40 = 5 × 24 = 120.' },
      { term: 'Divisão proporcional', definition: 'Repartição de um total conforme pesos dados, direta ou inversamente.', example: '350 na razão 3:4 → 150 e 200.' },
      { term: 'Escala', definition: 'Razão entre medida no desenho e medida real correspondente.', example: '1:50.000 → 1 cm no mapa = 500 m reais.' },
    ],
    concreteExample: {
      title: 'Rateio de processos entre três equipes',
      scenario: 'Um total de 840 processos será distribuído entre três equipes proporcionalmente ao número de servidores de cada uma: 5, 7 e 9 servidores. Quantos processos caberão à equipe maior, e qual a razão de processos por servidor?',
      resolution: 'Some os pesos: 5 + 7 + 9 = 21 partes. Valor de cada parte: 840 ÷ 21 = 40 processos. Equipes: 5 × 40 = 200; 7 × 40 = 280; 9 × 40 = 360 processos. A equipe maior recebe 360. Conferência: 200 + 280 + 360 = 840. Processos por servidor: 360 ÷ 9 = 40 (o mesmo nas três equipes, como deve ser numa divisão proporcional ao número de servidores). O distrator típico seria dividir 840 por 3 = 280 para todas, ignorando os tamanhos diferentes das equipes.',
    },
    trap: 'Iscas da FCC: (1) inverter a razão pedida (servidores/processo em vez de processos/servidor); (2) tratar razão parte-parte como parte-todo, esquecendo de somar as partes para achar o total; (3) fazer divisão direta quando o enunciado diz "inversamente proporcional", gerando parcelas trocadas; (4) na escala, esquecer a conversão de cm para m. Confira sempre: as parcelas somam o total? A unidade da resposta é a pedida?',
    activities: [
      {
        id: 'iprev-rlm-base-05-a1', type: 'quiz',
        prompt: 'A razão entre o número de benefícios concedidos e o de requerimentos analisados é 7:20. Se foram analisados 1.400 requerimentos, o número de benefícios concedidos foi:',
        options: ['490', '700', '910', '200'],
        correctIndex: 0,
        feedback: 'Cada parte vale 1.400 ÷ 20 = 70 requerimentos. Concedidos: 7 × 70 = 490. O distrator 910 corresponde às 13 partes não concedidas (13 × 70), e 200 seria 1.400 ÷ 7, invertendo a razão pedida.',
      },
      {
        id: 'iprev-rlm-base-05-a2', type: 'quiz',
        prompt: 'Um valor de 600 reais será dividido entre dois servidores em partes diretamente proporcionais a 3 e 5. A maior parte será de:',
        options: ['300 reais', '375 reais', '400 reais', '225 reais'],
        correctIndex: 1,
        feedback: 'Soma dos pesos: 3 + 5 = 8 partes; cada parte vale 600 ÷ 8 = 75 reais. Partes: 3 × 75 = 225 e 5 × 75 = 375 reais. O distrator 225 é a menor parte, e 300 seria a divisão igualitária que ignora os pesos.',
      },
      {
        id: 'iprev-rlm-base-05-a3', type: 'quiz',
        prompt: 'Um prêmio de 550 reais será dividido entre dois servidores em partes inversamente proporcionais ao número de faltas: 2 faltas e 3 faltas. Quem faltou menos receberá:',
        options: ['220 reais', '275 reais', '330 reais', '366 reais'],
        correctIndex: 2,
        feedback: 'Inversamente a 2 e 3 equivale a diretamente a 1/2 e 1/3, ou seja, à razão 3:2. Soma 5 partes de 550 ÷ 5 = 110: quem faltou menos recebe 3 × 110 = 330 reais e o outro, 220. Fazer a divisão direta trocaria os valores, gerando o distrator 220.',
      },
      {
        id: 'iprev-rlm-base-05-a4', type: 'quiz',
        prompt: 'Em um órgão, a razão entre servidores efetivos e comissionados é 9:4, e há 65 servidores no total. O número de comissionados é:',
        options: ['36', '26', '45', '20'],
        correctIndex: 3,
        feedback: 'Razão parte-parte: o total corresponde a 9 + 4 = 13 partes, cada uma valendo 65 ÷ 13 = 5 servidores. Comissionados: 4 × 5 = 20; efetivos: 9 × 5 = 45. O distrator 45 é o outro grupo, para quem troca os termos da razão.',
      },
    ],
  },
  'iprev-rlm-base-06': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Grandezas direta e inversamente proporcionais',
        body: `Regra de três resolve problemas com duas grandezas relacionadas por proporcionalidade. Antes de qualquer conta, decida o tipo da relação. Direta: quando uma grandeza aumenta, a outra aumenta na mesma proporção — mais servidores no mesmo ritmo, mais processos analisados; mais horas de impressão, mais páginas. Inversa: quando uma aumenta, a outra diminui — mais servidores para a mesma tarefa, menos dias para concluir; maior velocidade, menor tempo de viagem.

O teste é uma pergunta simples: "se eu dobrar a primeira grandeza, o que acontece com a segunda?" Se dobra junto, é direta; se cai pela metade, é inversa. Esse julgamento vem antes da montagem, porque a conta muda conforme o tipo. A FCC escreve enunciados em que a relação parece direta mas é inversa (e vice-versa), e o distrator é exatamente o resultado da montagem errada.`,
        keyPoints: [
          'Direta: dobra uma, dobra a outra (razão constante).',
          'Inversa: dobra uma, a outra cai pela metade (produto constante).',
          'Decida o tipo antes de montar a conta.',
        ],
      },
      {
        heading: '2. Regra de três direta: montar e multiplicar cruzado',
        body: `Exemplo direto: 8 servidores analisam 240 processos em um dia, mantido o ritmo. Quantos processos analisam 11 servidores? Monte a tabela com grandezas em colunas: 8 servidores → 240 processos; 11 servidores → x. Como é direta, a razão se mantém: 8/11 = 240/x, logo 8x = 11 × 240 = 2.640 e x = 330 processos. O atalho mental: cada servidor faz 240 ÷ 8 = 30 processos; 11 × 30 = 330. Achar o valor unitário (por 1) é o método mais seguro para quem está começando.

Outro exemplo: 5 litros de tinta pintam 60 m²; para 84 m², quantos litros? Unitário: 60 ÷ 5 = 12 m² por litro; litros necessários: 84 ÷ 12 = 7 litros. Confira o sentido: mais área pede mais tinta, e 7 > 5, coerente. Se o resultado sair menor que o dado inicial numa relação direta crescente, a montagem foi invertida.`,
        codeBlock: `Direta: 8 serv. → 240 proc. | 11 serv. → x
Unitário: 240 ÷ 8 = 30 por servidor → 11 × 30 = 330 processos`,
        keyPoints: [
          'Ache o valor unitário: quantidade por 1 unidade.',
          'Relação direta crescente: resultado acompanha o sentido do dado.',
        ],
      },
      {
        heading: '3. Regra de três inversa: o produto é constante',
        body: `Exemplo inverso: 6 servidores concluem um mutirão em 10 dias. Com 15 servidores, no mesmo ritmo, em quantos dias concluem? Mais gente, menos dias: relação inversa. O trabalho total é 6 × 10 = 60 "servidor-dias". Com 15 servidores: 60 ÷ 15 = 4 dias. Na montagem formal, inverte-se uma das razões: 6/15 = x/10 → 15x = 60 → x = 4. O método do produto constante (grandeza1 × grandeza2 = trabalho total) evita decorar onde inverter.

Velocidade e tempo também são inversos para distância fixa: um trajeto feito a 60 km/h em 5 horas (300 km) levará, a 75 km/h, 300 ÷ 75 = 4 horas. E torneiras enchendo um tanque: 4 torneiras levam 9 horas; 6 torneiras levam 4 × 9 ÷ 6 = 6 horas. Em todos, multiplique os valores correspondentes para achar o "total de trabalho" e divida pelo novo valor.`,
        codeBlock: `Inversa: produto constante = trabalho total
6 serv. × 10 dias = 60 → 60 ÷ 15 serv. = 4 dias
60 km/h × 5 h = 300 km → 300 ÷ 75 km/h = 4 h`,
        callout: 'Na inversa, não multiplique cruzado direto: iguale os produtos.',
        keyPoints: [
          'Produto constante é o trabalho total: divida pelo novo valor.',
          'Mais gente, menos dias; maior velocidade, menor tempo.',
        ],
      },
      {
        heading: '4. Como não cair na montagem trocada',
        body: `O erro número um é tratar relação inversa como direta. No exemplo do mutirão, a montagem direta daria 6/15 = 10/x → x = 25 dias — mais servidores levando mais tempo, um absurdo que a conferência de sentido desmascara. A FCC coloca esse 25 nas alternativas. Antes de marcar, pergunte: "o resultado faz sentido na história?" Mais gente deve reduzir o prazo; maior velocidade deve reduzir o tempo; mais máquinas devem reduzir as horas.

Segundo erro: misturar unidades. Se um tempo vem em horas e outro em minutos, converta antes: 1 h 30 min = 90 min. Se uma distância vem em km e outra em m, iguale. Terceiro erro: usar na regra de três um valor que não é proporcional ao resto — por exemplo, tempo total que inclui uma etapa fixa (preparação de 2 dias que não depende da equipe). Nesse caso, subtraia a parte fixa, aplique a proporcionalidade ao restante e some a parte fixa no fim.`,
        keyPoints: [
          'Confira o sentido: o resultado é maior/menor como a história exige?',
          'Iguale as unidades antes de montar (h com h, km com km).',
          'Etapa fixa não entra na proporcionalidade: separe-a antes.',
        ],
      },
      {
        heading: '5. Regra de três composta: três ou mais grandezas',
        body: `Quando três grandezas variam juntas, compare cada uma com a grandeza do x, separadamente. Exemplo: 4 impressoras imprimem 6.000 páginas em 5 horas. Quantas páginas imprimem 7 impressoras em 3 horas, no mesmo ritmo? Páginas são diretas com impressoras (mais máquinas, mais páginas) e diretas com horas (mais tempo, mais páginas). Fatores: impressoras 7/4, horas 3/5. Logo x = 6.000 × (7/4) × (3/5) = 6.000 × 21/20 = 6.300 páginas. Conferência pelo unitário: cada impressora faz 6.000 ÷ (4 × 5) = 300 páginas por hora; 7 impressoras em 3 horas: 7 × 3 × 300 = 6.300. Fecha.

Exemplo com inversa no meio: 8 operários constroem um muro de 40 m em 6 dias; em quantos dias 12 operários constroem 60 m? Dias são inversos aos operários (mais gente, menos dias: fator 8/12) e diretos ao comprimento (muro maior, mais dias: fator 60/40). x = 6 × (8/12) × (60/40) = 6 × (2/3) × (3/2) = 6 dias. O método dos fatores dispensa decorar setas: para cada grandeza, multiplique pela razão (novo/antigo) se for direta com o x, ou (antigo/novo) se for inversa.`,
        codeBlock: `Composta: x = valor inicial × fatores
Direta com x → fator novo/antigo | Inversa com x → fator antigo/novo
x = 6 × (8/12) × (60/40) = 6 dias`,
        keyPoints: [
          'Compare cada grandeza separadamente com a do x.',
          'Direta: fator novo/antigo. Inversa: fator antigo/novo.',
        ],
      },
      {
        heading: '6. Proporcionalidade disfarçada: consumo, escala e ritmo',
        body: `Nem todo problema proporcional anuncia "regra de três". Consumo: um veículo faz 12 km com 1 litro; para 450 km, consome 450 ÷ 12 = 37,5 litros. Ritmo de leitura: 45 páginas em 3 dias → 15 por dia → um relatório de 210 páginas leva 14 dias. Escala de mapa também é proporcionalidade direta entre cm no papel e distância real.

O disfarce mais perigoso é o problema que NÃO é proporcional: uma corrida de táxi com bandeirada fixa de 6 reais mais 3 reais por km não é proporcional à distância (dobrar a distância não dobra o preço, por causa da parte fixa). Para 10 km: 6 + 30 = 36 reais; para 20 km: 6 + 60 = 66, e não 72. Se o enunciado tiver valor fixo somado, separe-o antes de qualquer regra de três. A FCC inclui esse tipo para punir a aplicação automática da proporcionalidade.`,
        keyPoints: [
          'Valor fixo somado quebra a proporcionalidade: separe-o antes.',
          'Consumo, ritmo e escala são proporcionalidades diretas.',
        ],
      },
    ],
    glossary: [
      { term: 'Grandezas diretamente proporcionais', definition: 'A razão entre elas é constante: dobrando uma, a outra dobra.', example: 'Servidores e processos analisados no mesmo ritmo.' },
      { term: 'Grandezas inversamente proporcionais', definition: 'O produto entre elas é constante: dobrando uma, a outra cai pela metade.', example: 'Servidores e dias para a mesma tarefa.' },
      { term: 'Valor unitário', definition: 'Quantidade correspondente a 1 unidade da outra grandeza; base do método seguro.', example: '240 processos ÷ 8 servidores = 30 por servidor.' },
      { term: 'Regra de três composta', definition: 'Proporcionalidade com três ou mais grandezas, resolvida por fatores.', example: 'Impressoras, horas e páginas variando juntas.' },
    ],
    concreteExample: {
      title: 'Mutirão de atualização cadastral',
      scenario: 'Uma equipe de 9 servidores atualiza 1.080 cadastros em 6 dias de trabalho, todos no mesmo ritmo. Quantos cadastros uma equipe de 12 servidores atualizaria em 4 dias?',
      resolution: 'É regra de três composta: cadastros são diretos aos servidores e diretos aos dias. Pelo valor unitário: cada servidor atualiza 1.080 ÷ (9 × 6) = 1.080 ÷ 54 = 20 cadastros por dia. Com 12 servidores em 4 dias: 12 × 4 × 20 = 960 cadastros. Pelos fatores: x = 1.080 × (12/9) × (4/6) = 1.080 × (4/3) × (2/3) = 1.080 × 8/9 = 960. Conferência de sentido: mais servidores, mas menos dias; o efeito dos dias (4/6) pesa mais que o dos servidores (12/9), então o total cai de 1.080 para 960 — coerente.',
    },
    trap: 'A isca central da FCC é a relação inversa montada como direta: mais servidores "levando mais dias" aparece como alternativa. Some a isso unidades misturadas (horas e minutos), etapa fixa incluída na proporcionalidade e o táxi com bandeirada tratado como proporcional. Defesas: decidir direta/inversa antes da conta, igualar unidades, separar partes fixas e conferir se o resultado faz sentido na história.',
    activities: [
      {
        id: 'iprev-rlm-base-06-a1', type: 'quiz',
        prompt: 'Se 14 servidores analisam 420 processos por dia, mantido o ritmo, 9 servidores analisarão por dia:',
        options: ['270 processos', '653 processos', '300 processos', '378 processos'],
        correctIndex: 0,
        feedback: 'Relação direta: cada servidor analisa 420 ÷ 14 = 30 processos por dia; 9 × 30 = 270 processos. O resultado deve ser menor que 420, pois há menos servidores — o distrator 653 viria da montagem invertida, que aumentaria a produção com menos gente.',
      },
      {
        id: 'iprev-rlm-base-06-a2', type: 'quiz',
        prompt: 'Uma tarefa é concluída por 8 servidores em 15 dias. Com 12 servidores, no mesmo ritmo, a tarefa será concluída em:',
        options: ['22,5 dias', '10 dias', '12 dias', '7,5 dias'],
        correctIndex: 1,
        feedback: 'Relação inversa: o trabalho total é 8 × 15 = 120 servidor-dias. Com 12 servidores: 120 ÷ 12 = 10 dias. Montar como direta daria 22,5 dias, absurdo de mais gente levando mais tempo — é o distrator clássico da FCC.',
      },
      {
        id: 'iprev-rlm-base-06-a3', type: 'quiz',
        prompt: 'Um veículo consome 18 litros para percorrer 216 km. Para percorrer 300 km, nas mesmas condições, consumirá:',
        options: ['30 litros', '21 litros', '25 litros', '27 litros'],
        correctIndex: 2,
        feedback: 'Relação direta: o consumo por km é 18 ÷ 216 = 1/12 de litro por km (ou 12 km por litro). Para 300 km: 300 ÷ 12 = 25 litros. Conferência: 25 × 12 = 300 km, e o consumo cresce com a distância, como a história exige.',
      },
      {
        id: 'iprev-rlm-base-06-a4', type: 'quiz',
        prompt: 'Cinco máquinas produzem 2.000 peças em 8 horas. Sete máquinas, no mesmo ritmo, produzirão em 6 horas:',
        options: ['2.800 peças', '1.500 peças', '2.450 peças', '2.100 peças'],
        correctIndex: 3,
        feedback: 'Composta direta nas duas grandezas: cada máquina faz 2.000 ÷ (5 × 8) = 50 peças por hora. Sete máquinas em 6 horas: 7 × 6 × 50 = 2.100 peças. Pelos fatores: 2.000 × (7/5) × (6/8) = 2.000 × 42/40 = 2.100. Ignorar a mudança de horas daria 2.800.',
      },
    ],
  },
  'iprev-rlm-base-07': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Porcentagem é fração de denominador 100',
        body: `Porcentagem é uma razão com denominador 100: 15% = 15/100 = 0,15. Calcular 15% de 80 é multiplicar: 0,15 × 80 = 12. As conversões que você precisa ter na ponta da língua: 50% = 1/2; 25% = 1/4; 20% = 1/5; 10% = 1/10; 75% = 3/4; 12,5% = 1/8. Com elas, muitas contas viram divisão simples: 25% de 360 = 360 ÷ 4 = 90; 10% de 730 = 73; 1% de 730 = 7,3 — e 17% de 730 = 7,3 × 17 = 124,1, pelo método do 1%.

A pergunta inversa também aparece: "12 é quantos por cento de 80?" Divida a parte pelo todo: 12 ÷ 80 = 0,15 = 15%. E a terceira forma: "15% de um valor é 12; qual o valor?" Divida pela taxa: 12 ÷ 0,15 = 80. São três perguntas com os mesmos três números (parte, taxa, todo): parte = taxa × todo. Identifique qual dos três falta e isole-o.`,
        keyPoints: [
          'p% de N = (p/100) × N. Guarde: 25% = 1/4, 20% = 1/5, 12,5% = 1/8.',
          'Taxa = parte ÷ todo. Todo = parte ÷ taxa.',
          'Método do 1%: ache 1% e multiplique pela taxa desejada.',
        ],
      },
      {
        heading: '2. Aumento e desconto: o fator multiplicativo',
        body: `Aumentar um valor em 20% é multiplicá-lo por 1,20 (o 1 mantém o valor, o 0,20 acrescenta). Descontar 20% é multiplicar por 0,80. Esse fator multiplicativo é a ferramenta mais importante do tópico: preço de 250 reais com desconto de 12% → 250 × 0,88 = 220 reais. Salário de 3.400 reais com reajuste de 7,5% → 3.400 × 1,075 = 3.655 reais.

O erro clássico é somar ou subtrair a taxa como se fosse valor absoluto, ou aplicar o desconto sobre o preço já descontado quando a pergunta pede o desconto total. E atenção à pergunta: "qual o preço final?" pede o valor após o fator; "qual o valor do desconto?" pede só a parte retirada (250 × 0,12 = 30 reais). A FCC oferece os dois números lado a lado. Leia o que foi pedido: final ou desconto.`,
        codeBlock: `Aumento de p% → multiplique por (1 + p/100)   ex.: +20% → × 1,20
Desconto de p% → multiplique por (1 − p/100)  ex.: −12% → × 0,88
250 × 0,88 = 220 (preço final) | desconto = 250 × 0,12 = 30`,
        keyPoints: [
          'Aumento de p%: × (1 + p/100). Desconto: × (1 − p/100).',
          'Preço final e valor do desconto são respostas diferentes.',
        ],
      },
      {
        heading: '3. Acréscimos e descontos sucessivos: nunca some as taxas',
        body: `Dois aumentos sucessivos de 10% não dão 20%: um valor de 100 vira 110 no primeiro e 121 no segundo (110 × 1,10), total de 21% de aumento. O motivo: a segunda taxa incide sobre a base já atualizada. Com fatores, basta multiplicar: 1,10 × 1,10 = 1,21. Um aumento de 20% seguido de desconto de 20% também não volta ao original: 100 × 1,20 = 120; 120 × 0,80 = 96 — perdeu 4%. O desconto de 20% incide sobre 120 (vale 24), enquanto o aumento incidiu sobre 100 (valia 20).

Descontos sucessivos de 10% e 20%: fator 0,90 × 0,80 = 0,72, ou seja, desconto total de 28%, e não 30%. A ordem não importa no resultado final (multiplicação é comutativa), mas importa para valores intermediários. Sempre que o enunciado disser "sucessivos", "em seguida", "sobre o novo valor", multiplique fatores — somar taxas é o distrator garantido.`,
        keyPoints: [
          'Sucessivos: multiplique os fatores, nunca some as taxas.',
          '+10% e +10% = +21%. +20% depois −20% = −4% no total.',
          'Cada taxa incide sobre a base atualizada.',
        ],
      },
      {
        heading: '4. Variação percentual: a base é o valor inicial',
        body: `Variação percentual compara a mudança com o valor de partida: variação = (valor final − valor inicial) ÷ valor inicial. Se os atendimentos passaram de 800 para 920, a variação é 120 ÷ 800 = 0,15 = +15%. Se caíram de 920 para 800, a variação é −120 ÷ 920 ≈ −13,04% — repare que subir 15% e depois cair o mesmo valor absoluto não é cair 15%, porque a base mudou.

Essa assimetria é muito cobrada: "um benefício subiu de 1.200 para 1.500 reais; qual o percentual de aumento?" → 300 ÷ 1.200 = 25%. Quem divide por 1.500 obtém 20%, o distrator. A regra é inegociável: a base da variação é sempre o valor inicial (o "de" da frase "de X para Y"). O mesmo vale para "quantos por cento A é maior que B": a base é B, o termo de comparação depois do "que".`,
        codeBlock: `Variação % = (final − inicial) ÷ inicial
De 800 para 920: 120 ÷ 800 = +15%
De 920 para 800: −120 ÷ 920 ≈ −13,0%  (bases diferentes!)`,
        keyPoints: [
          'Variação = diferença ÷ valor inicial, sempre.',
          'Subir e cair o mesmo valor absoluto não são percentuais iguais.',
        ],
      },
      {
        heading: '5. Porcentagem em tabelas e composição de um total',
        body: `Em tabelas, porcentagem costuma descrever a composição de um total: se 35% dos beneficiários são aposentados, 45% pensionistas e o restante, outros, o restante é 100% − 35% − 45% = 20%. Com total de 2.400 beneficiários: aposentados 0,35 × 2.400 = 840; pensionistas 0,45 × 2.400 = 1.080; outros 480. Confira somando: 840 + 1.080 + 480 = 2.400.

Cuidado com percentuais de subgrupos: "60% dos servidores são mulheres; dessas, 25% ocupam cargos de chefia; que percentual do total são mulheres chefes?" É porcentagem da porcentagem: 0,60 × 0,25 = 0,15 = 15% do total. Somar 60 + 25 ou tirar 25% do total direto são os erros plantados. A palavra "dessas/desses" indica que a base da segunda taxa é o subgrupo, não o total.`,
        keyPoints: [
          'Partes de um total somam 100%: o restante sai por subtração.',
          '"25% dessas" = 25% do subgrupo: multiplique as taxas.',
          'Confira somando as partes calculadas: devem devolver o total.',
        ],
      },
      {
        heading: '6. Juros simples no limite do edital: só o básico',
        body: `Sem entrar em matemática financeira avançada, o recorte deste tópico alcança o juro simples como aplicação direta de porcentagem: juro = capital × taxa × tempo, com taxa e tempo na mesma unidade. Capital de 2.000 reais a 2% ao mês por 5 meses: juro = 2.000 × 0,02 × 5 = 200 reais; montante = 2.000 + 200 = 2.200 reais. No juro simples, o juro de cada mês é sempre sobre o capital inicial (40 reais por mês), sem incidência sobre juros anteriores.

O erro típico é misturar unidades: taxa mensal com tempo em anos exige converter (2 anos = 24 meses). Outro é confundir juro (200) com montante (2.200) na resposta. Se a questão falar em "juros sobre juros" ou capitalização composta, está fora deste recorte básico — mas a lógica do fator multiplicativo repetido (seção 3) já mostra a ideia: aplicar 2% ao mês por 5 meses com capitalização seria multiplicar por 1,02 cinco vezes.`,
        codeBlock: `Juro simples: J = C × i × t  (taxa e tempo na mesma unidade)
J = 2.000 × 0,02 × 5 = 200 | Montante = 2.000 + 200 = 2.200`,
        keyPoints: [
          'J = C × i × t, com taxa e tempo na mesma unidade.',
          'Montante = capital + juro; não confunda os dois.',
        ],
      },
    ],
    glossary: [
      { term: 'Taxa percentual', definition: 'Razão com denominador 100 que indica a parte em relação ao todo.', example: '15% = 15/100 = 0,15.' },
      { term: 'Fator multiplicativo', definition: 'Número pelo qual se multiplica para aplicar aumento ou desconto de uma só vez.', example: 'Desconto de 12% → fator 0,88.' },
      { term: 'Variação percentual', definition: 'Mudança dividida pelo valor inicial, expressa em %.', example: 'De 800 para 920: +15%.' },
      { term: 'Montante', definition: 'Capital mais os juros acumulados no período.', example: 'Capital 2.000 + juro 200 = montante 2.200.' },
    ],
    concreteExample: {
      title: 'Reajuste seguido de desconto em contribuição',
      scenario: 'Uma contribuição de 480 reais sofreu reajuste de 25% em janeiro. Em março, sobre o novo valor, foi concedido um desconto de 20% para pagamento antecipado. Qual o valor final, e ele é maior, menor ou igual ao inicial?',
      resolution: 'Reajuste: fator 1,25 → 480 × 1,25 = 600 reais. Desconto de 20% sobre 600: fator 0,80 → 600 × 0,80 = 480 reais. O valor final é igual ao inicial — neste caso específico, porque 1,25 × 0,80 = 1,00. Repare que não foi "25 − 20 = 5% de aumento" (que daria 504, o distrator de quem soma taxas): o desconto de 20% incidiu sobre a base maior (600, valendo 120), compensando exatamente o reajuste de 25% sobre 480 (também 120). A lição geral: só os fatores multiplicativos dizem o resultado; taxas sucessivas nunca se somam nem se subtraem.',
    },
    trap: 'Iscas da FCC: (1) somar taxas sucessivas (+10% e +10% virando +20% em vez de +21%); (2) dividir a variação pelo valor final em vez do inicial; (3) responder o valor do desconto quando a pergunta pede o preço final (e vice-versa); (4) aplicar a taxa do subgrupo sobre o total. Defesas: trabalhar com fatores multiplicativos, identificar a base de cada taxa e reler o que a pergunta pede.',
    activities: [
      {
        id: 'iprev-rlm-base-07-a1', type: 'quiz',
        prompt: 'Um produto de 350 reais sofreu desconto de 18%. O preço final é:',
        options: ['287 reais', '332 reais', '413 reais', '63 reais'],
        correctIndex: 0,
        feedback: 'Fator de desconto: 1 − 0,18 = 0,82. Preço final: 350 × 0,82 = 287 reais. O distrator 63 reais é o valor do desconto (350 × 0,18), para quem responde a parte retirada em vez do preço final pedido.',
      },
      {
        id: 'iprev-rlm-base-07-a2', type: 'quiz',
        prompt: 'Um valor sofreu dois aumentos sucessivos de 10% e de 20%. O aumento total, em relação ao valor inicial, foi de:',
        options: ['30%', '32%', '28%', '31%'],
        correctIndex: 1,
        feedback: 'Multiplique os fatores: 1,10 × 1,20 = 1,32, ou seja, aumento total de 32%. Somar as taxas daria 30%, o distrator clássico: a segunda taxa incide sobre a base já aumentada pela primeira, gerando os 2 pontos percentuais extras.',
      },
      {
        id: 'iprev-rlm-base-07-a3', type: 'quiz',
        prompt: 'O número de atendimentos de um posto passou de 640 para 800 em um ano. O aumento percentual foi de:',
        options: ['80%', '20%', '25%', '16%'],
        correctIndex: 2,
        feedback: 'Variação = (800 − 640) ÷ 640 = 160 ÷ 640 = 0,25 = 25%, com base no valor inicial. Dividir por 800 daria 20%, o distrator de quem usa o valor final como base — a base da variação é sempre o ponto de partida.',
      },
      {
        id: 'iprev-rlm-base-07-a4', type: 'quiz',
        prompt: 'Em um órgão, 40% dos servidores têm curso superior. Desses, 30% têm pós-graduação. O percentual de servidores com pós-graduação, em relação ao total, é:',
        options: ['10%', '70%', '30%', '12%'],
        correctIndex: 3,
        feedback: 'É porcentagem do subgrupo: 0,40 × 0,30 = 0,12 = 12% do total. A expressão "desses" mostra que os 30% incidem apenas sobre os 40% com curso superior. Somar 40 + 30 = 70% é o erro plantado nas alternativas.',
      },
    ],
  },
  'iprev-rlm-base-12': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Anatomia de uma tabela: título, cabeçalho, unidade e fonte',
        body: `Toda tabela de prova tem quatro elementos que precisam ser lidos antes dos números: o título (o que está sendo medido, onde e quando), os cabeçalhos de linha e coluna (o que cada número representa), a unidade (reais, mil reais, pessoas, %, toneladas) e a fonte/período. A FCC esconde a unidade no título — "valores em mil reais" — e oferece alternativas sem a conversão: um valor 480 na tabela significa 480.000 reais, e quem marca 480 erra por um fator mil.

Exemplo de leitura: uma tabela "Benefícios concedidos por tipo, 2025" com linhas Aposentadorias 1.240, Pensões 860, Auxílios 390. O total é 1.240 + 860 + 390 = 2.490. Perguntas típicas: qual o total, qual a diferença entre dois tipos (1.240 − 860 = 380), qual a participação percentual de um tipo (860 ÷ 2.490 ≈ 34,5%). Cada pergunta usa os mesmos números de um jeito; identifique a operação antes de olhar as alternativas.`,
        keyPoints: [
          'Leia título, cabeçalhos, unidade e período antes dos números.',
          '"Em mil reais": multiplique por 1.000 ao responder em reais.',
          'Total, diferença e participação são as três perguntas básicas.',
        ],
      },
      {
        heading: '2. Linhas, colunas e o cruzamento certo',
        body: `Em tabela de dupla entrada, cada valor está no cruzamento de uma linha com uma coluna. Exemplo: atendimentos por posto (linhas: Norte, Sul, Centro) e por mês (colunas: jan, fev, mar). Norte: 320, 355, 340; Sul: 280, 260, 295; Centro: 410, 430, 405. "Quantos atendimentos o posto Sul fez em fevereiro?" Cruzamento Sul × fev = 260. "Qual o total de março?" Some a coluna: 340 + 295 + 405 = 1.040. "Qual o total do posto Centro no trimestre?" Some a linha: 410 + 430 + 405 = 1.245.

Os erros são de endereço: ler a linha errada, somar a coluna quando pediram a linha, ou somar tudo. A técnica é apontar fisicamente (com o dedo ou a caneta) a linha e a coluna pedidas antes de anotar o número. E confira totais: a soma das linhas deve igualar a soma das colunas — aqui, total geral = 1.015 + 835 + 1.245 = 3.095 e também 1.010 + 1.045 + 1.040 = 3.095. Se a tabela trouxer a linha/coluna "Total", use-a para conferir sua soma.`,
        codeBlock: `          jan   fev   mar   total
Norte     320   355   340   1.015
Sul       280   260   295     835
Centro    410   430   405   1.245
Total   1.010 1.045 1.040   3.095`,
        keyPoints: [
          'Aponte linha e coluna pedidas antes de anotar o valor.',
          'Soma das linhas = soma das colunas = total geral.',
        ],
      },
      {
        heading: '3. Comparações: diferença, razão e variação entre períodos',
        body: `Comparar dois valores da tabela pode pedir diferença absoluta (subtração), razão (divisão) ou variação percentual (diferença dividida pelo valor inicial). Com os dados do posto Norte: de janeiro (320) para fevereiro (355), a diferença é +35 atendimentos e a variação é 35 ÷ 320 ≈ +10,9%. De fevereiro para março (340): diferença −15, variação −15 ÷ 355 ≈ −4,2%. Repare que a base da variação é o mês de partida, como no tópico de porcentagem.

A FCC distingue "aumentou 35" (absoluto) de "aumentou 10,9%" (relativo) e coloca os dois nas alternativas. Também pergunta "em qual mês houve o maior aumento percentual?" — que nem sempre é o mês do maior aumento absoluto, porque as bases diferem. Calcule as variações uma a uma; não decida no olho. E atenção a períodos acumulados: "total do trimestre" soma os três meses; "média mensal" divide esse total por 3.`,
        keyPoints: [
          'Diferença absoluta ≠ variação percentual: leia qual foi pedida.',
          'Variação usa o período inicial como base.',
          'Maior aumento absoluto pode não ser o maior percentual.',
        ],
      },
      {
        heading: '4. Médias e participações a partir da tabela',
        body: `A média mensal do posto Centro no exemplo é 1.245 ÷ 3 = 415 atendimentos por mês. A participação do posto Centro no total do trimestre é 1.245 ÷ 3.095 ≈ 40,2%. Participação sempre é parte ÷ total do mesmo recorte: se a pergunta é "participação do Sul em março", o denominador é o total de março (1.040), não o do trimestre: 295 ÷ 1.040 ≈ 28,4%. Trocar o denominador é o erro mais comum nesse tipo de questão.

Quando a tabela já traz percentuais, confira a base: uma coluna "% do total" soma 100% (com possíveis arredondamentos, 99,9% ou 100,1% são normais). Se os percentuais forem por linha, cada linha soma 100%; se por coluna, cada coluna. Identificar a direção dos 100% evita interpretar "40% dos atendimentos de março foram no Centro" como "40% dos atendimentos do Centro foram em março" — frases diferentes, números diferentes.`,
        codeBlock: `Média mensal (Centro) = 1.245 ÷ 3 = 415
Participação do Sul em março = 295 ÷ 1.040 ≈ 28,4%  (base: março)
Participação do Centro no trimestre = 1.245 ÷ 3.095 ≈ 40,2%`,
        keyPoints: [
          'Participação usa o total do mesmo recorte da pergunta.',
          'Confira a direção dos 100%: por linha ou por coluna.',
        ],
      },
      {
        heading: '5. Tabelas com valores acumulados e saldos',
        body: `Algumas tabelas trazem valores acumulados no ano: janeiro 320, fevereiro acumulado 675, março acumulado 1.015 (é o posto Norte somando mês a mês). Para recuperar o valor só de março, subtraia os acumulados: 1.015 − 675 = 340. Quem lê o acumulado como se fosse o valor do mês superestima tudo. O cabeçalho costuma dizer "acumulado no ano" — é a palavra que muda a leitura inteira.

Outra forma é a tabela de saldo: entradas e saídas por mês, com saldo final = saldo inicial + entradas − saídas. Se um fundo começou com 500, recebeu 320 e pagou 410 em janeiro, o saldo é 500 + 320 − 410 = 410. Em fevereiro, esse 410 vira o saldo inicial. Questões pedem o saldo após alguns meses ou o mês em que o saldo ficou negativo; monte a sequência mês a mês, sem pular etapas, porque cada saldo alimenta o seguinte.`,
        keyPoints: [
          'Valor do mês = acumulado atual − acumulado anterior.',
          'Saldo final = saldo inicial + entradas − saídas, mês a mês.',
          'A palavra "acumulado" no cabeçalho muda toda a leitura.',
        ],
      },
      {
        heading: '6. O que a tabela não diz: limites da interpretação',
        body: `Tabela mostra apenas o que foi medido, no período e no recorte indicados. Não se pode concluir, por exemplo, que o posto Centro é "mais eficiente" só porque atende mais — a tabela não traz número de servidores nem complexidade dos casos. A FCC inclui alternativas com conclusões que extrapolam os dados ("logo, a demanda continuará crescendo", "portanto, o posto Sul deve ser fechado") para testar se o candidato separa dado de opinião.

Também desconfie de comparações entre tabelas de períodos ou unidades diferentes sem ajuste: comparar arrecadação de 2024 em reais com a de 2025 em mil reais exige converter antes. E valores arredondados geram pequenas divergências em somas e percentuais; se a sua conta der 99,9% em vez de 100%, isso é arredondamento, não erro. Responda apenas com o que os números sustentam.`,
        keyPoints: [
          'Conclusão válida fica dentro do período e do recorte medidos.',
          'Arredondamento explica somas de 99,9% ou 100,1%.',
        ],
      },
    ],
    glossary: [
      { term: 'Tabela de dupla entrada', definition: 'Tabela em que cada valor está no cruzamento de uma linha com uma coluna.', example: 'Postos nas linhas, meses nas colunas.' },
      { term: 'Participação', definition: 'Parte dividida pelo total do mesmo recorte, em geral em %.', example: 'Sul em março: 295 ÷ 1.040 ≈ 28,4%.' },
      { term: 'Valor acumulado', definition: 'Soma dos valores desde o início do período até aquele ponto.', example: 'Acumulado até março: 320 + 355 + 340 = 1.015.' },
      { term: 'Saldo', definition: 'Valor inicial mais entradas menos saídas em um período.', example: '500 + 320 − 410 = 410.' },
    ],
    concreteExample: {
      title: 'Leitura completa de uma tabela de concessões',
      scenario: 'Uma tabela mostra benefícios concedidos por trimestre: 1º tri 1.800; 2º tri 2.070; 3º tri 1.944; 4º tri 2.376. Pergunta-se: qual o total do ano, qual a média trimestral e qual a variação percentual do 1º para o 2º trimestre?',
      resolution: 'Total do ano: 1.800 + 2.070 + 1.944 + 2.376 = 8.190 benefícios. Média trimestral: 8.190 ÷ 4 = 2.047,5 benefícios por trimestre. Variação do 1º para o 2º trimestre: diferença 2.070 − 1.800 = 270; variação = 270 ÷ 1.800 = 0,15 = +15%. Conferências: a média está entre o menor (1.800) e o maior (2.376) trimestres, como deve ser; e 1.800 × 1,15 = 2.070, confirmando os 15%. Os distratores naturais seriam 270 (diferença absoluta no lugar da variação) e 13% (270 ÷ 2.070, base errada).',
    },
    trap: 'Iscas da FCC em tabelas: (1) unidade escondida no título ("em mil reais") ignorada; (2) linha/coluna trocadas na leitura do cruzamento; (3) participação calculada com denominador do recorte errado; (4) valor acumulado lido como valor do mês; (5) conclusão que extrapola os dados. Defesas: ler título e unidade primeiro, apontar linha e coluna, definir a base de cada percentual e responder só o que a tabela sustenta.',
    activities: [
      {
        id: 'iprev-rlm-base-12-a1', type: 'quiz',
        prompt: 'Uma tabela de despesas traz o título "Valores em mil reais" e, na linha "Material de consumo", o número 47. A despesa com material de consumo, em reais, foi de:',
        options: ['47.000 reais', '47 reais', '470 reais', '4.700 reais'],
        correctIndex: 0,
        feedback: 'A unidade do título manda: 47 mil reais = 47 × 1.000 = 47.000 reais. Ignorar o "em mil reais" e responder 47 é o erro clássico que a FCC planta escondendo a unidade no título da tabela.',
      },
      {
        id: 'iprev-rlm-base-12-a2', type: 'quiz',
        prompt: 'Em uma tabela de atendimentos, o posto Norte registrou 320 em janeiro, 355 em fevereiro e 340 em março; o total de todos os postos em março foi 1.040. A participação do posto Norte nos atendimentos de março foi de aproximadamente:',
        options: ['97,7%', '32,7%', '33,5%', '30,8%'],
        correctIndex: 1,
        feedback: 'Participação no recorte de março: 340 ÷ 1.040 ≈ 0,327 = 32,7%. O denominador é o total de março, não o trimestre do posto (1.015), que daria 33,5% — distrator de quem troca a base do percentual.',
      },
      {
        id: 'iprev-rlm-base-12-a3', type: 'quiz',
        prompt: 'Uma tabela traz os valores acumulados no ano de concessões: até fevereiro, 3.870; até março, 5.814. O número de concessões somente em março foi:',
        options: ['2.944', '5.814', '1.944', '9.684'],
        correctIndex: 2,
        feedback: 'Valor do mês = acumulado atual − acumulado anterior: 5.814 − 3.870 = 1.944 concessões em março. Ler 5.814 como valor do mês é confundir acumulado com valor mensal, erro que o cabeçalho "acumulado no ano" tenta induzir.',
      },
      {
        id: 'iprev-rlm-base-12-a4', type: 'quiz',
        prompt: 'Um fundo começou janeiro com saldo de 500 mil reais. Em janeiro, recebeu 320 e pagou 410; em fevereiro, recebeu 280 e pagou 350 (valores em mil reais). O saldo ao fim de fevereiro era:',
        options: ['480 mil reais', '−70 mil reais', '410 mil reais', '340 mil reais'],
        correctIndex: 3,
        feedback: 'Saldo de janeiro: 500 + 320 − 410 = 410. Esse vira o inicial de fevereiro: 410 + 280 − 350 = 340 mil reais. O distrator 410 é o saldo intermediário de janeiro, para quem para na primeira etapa da sequência.',
      },
    ],
  },
  'iprev-rlm-base-13': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Antes dos dados: eixos, escala e unidade',
        body: `Gráfico se lê em três camadas: primeiro o título e a unidade (o que é medido, em quê, quando), depois os eixos e a escala (quanto vale cada marca), só então os valores. A escala é onde a FCC esconde a pegadinha: se cada divisão do eixo vertical vale 200, uma barra até a terceira marca vale 600, e não 3. Se o eixo começa em 400 em vez de zero, diferenças pequenas parecem enormes — o gráfico "amplia" a variação visualmente, embora os números sejam os mesmos.

Exemplo: barras de atendimentos mensais com eixo de 0 a 1.000, marcas de 200 em 200. Uma barra que termina entre 600 e 800, na metade, vale aproximadamente 700. Questões bem feitas colocam o valor exato sobre a barra ou usam alturas que caem nas marcas; quando pedem estimativa, as alternativas são espaçadas. Nunca leia altura "no olho" sem converter pela escala.`,
        keyPoints: [
          'Título e unidade primeiro; escala depois; valores por último.',
          'Eixo que não começa em zero exagera diferenças visuais.',
          'Converta a altura pela escala: marcas valem mais que 1.',
        ],
      },
      {
        heading: '2. Gráfico de barras e colunas: comparar categorias',
        body: `Barras (horizontais) e colunas (verticais) comparam categorias: postos, tipos de benefício, meses. A leitura é altura contra escala. Com colunas de concessões por tipo — aposentadorias 1.240, pensões 860, auxílios 390 — perguntas típicas: maior categoria (aposentadorias), diferença entre duas (1.240 − 860 = 380), total (2.490) e participação (860 ÷ 2.490 ≈ 34,5%). São as mesmas operações da tabela; o gráfico só muda a apresentação.

Cuidado com barras empilhadas: cada segmento vale a diferença entre os topos acumulados. Se uma coluna empilhada vai até 1.000, com o primeiro segmento até 600 e o segundo de 600 a 850, os valores são 600, 250 e 150 — não 600, 850 e 1.000. E em barras agrupadas (dois anos lado a lado por categoria), confira a legenda para não trocar os anos: a FCC alterna a ordem das cores entre categorias para pegar leitura apressada.`,
        codeBlock: `Coluna empilhada até 1.000, marcas em 600 e 850:
segmentos = 600 | 850 − 600 = 250 | 1.000 − 850 = 150`,
        keyPoints: [
          'Segmento de barra empilhada vale a diferença entre topos.',
          'Em barras agrupadas, confira a legenda antes de comparar.',
        ],
      },
      {
        heading: '3. Gráfico de linhas: tendência ao longo do tempo',
        body: `Linhas mostram evolução: o eixo horizontal é o tempo e a inclinação indica crescimento (sobe), queda (desce) ou estabilidade (plana). A inclinação mais forte é a maior variação por período — mas variação absoluta, não percentual. Exemplo: atendimentos de 400 em janeiro, 520 em fevereiro, 560 em março, 560 em abril e 490 em maio. Maior alta: janeiro→fevereiro (+120). Estabilidade: março→abril (0). Queda: abril→maio (−70). Variação percentual de janeiro a fevereiro: 120 ÷ 400 = +30%.

Duas armadilhas: o ponto mais alto do gráfico é o maior valor, mas a maior variação está no trecho mais inclinado — são perguntas diferentes. E linhas que se cruzam indicam troca de liderança entre duas séries: antes do cruzamento uma estava acima, depois a outra. A FCC pergunta "a partir de que mês A superou B?" e a resposta é o primeiro ponto após o cruzamento, não o mês do cruzamento em si, conforme os dados marcados.`,
        keyPoints: [
          'Inclinação = variação; altura = valor. Não confunda as perguntas.',
          'Trecho plano = estabilidade; descida = queda no período.',
          'Cruzamento de linhas = troca de quem está acima.',
        ],
      },
      {
        heading: '4. Gráfico de setores: partes de um todo',
        body: `O gráfico de setores (pizza) mostra composição: cada fatia é uma fração do total, e os percentuais somam 100%. Se aposentadorias ocupam 50% da pizza, pensões 30% e auxílios 20%, e o total é 2.400 benefícios, os valores são 1.200, 720 e 480. O caminho inverso: dada a fatia em valor absoluto, o total sai por divisão — se 30% correspondem a 720, o total é 720 ÷ 0,30 = 2.400.

Quando a fatia vem em ângulo, converta: o círculo inteiro tem 360°, então uma fatia de 90° é 90/360 = 25% do total; 72° é 20%; 108° é 30%. A FCC mistura ângulo e percentual na mesma questão: uma fatia marcada com 126° representa 126 ÷ 360 = 35%. E fatias sem rótulo se acham por diferença: 100% menos a soma das conhecidas. Nunca estime fatia "no olho" se houver ângulo ou percentual para calcular.`,
        codeBlock: `Fatia: percentual = ângulo ÷ 360° × 100
90° = 25% | 72° = 20% | 108° = 30% | 126° = 35%
Total = valor da fatia ÷ seu percentual`,
        keyPoints: [
          'Percentual da fatia = ângulo ÷ 360°.',
          'Total = valor da fatia ÷ seu percentual.',
        ],
      },
      {
        heading: '5. Combinar gráfico com conta: o padrão FCC',
        body: `A questão típica da FCC apresenta o gráfico e pede uma conta sobre os valores lidos: total, média, diferença, variação percentual ou participação. O procedimento é sempre o mesmo: (1) extraia os valores do gráfico para uma listinha, com unidade; (2) identifique a operação pedida; (3) calcule e confira o sentido. Extrair primeiro evita reler o gráfico a cada etapa e trocar valores.

Exemplo: colunas mensais de 320, 355 e 340 atendimentos (jan–mar). Média mensal: (320 + 355 + 340) ÷ 3 = 1.015 ÷ 3 ≈ 338,3. Variação de janeiro a março: (340 − 320) ÷ 320 = 6,25% de aumento — repare que, apesar da queda de fevereiro para março, o trimestre termina acima do início. Quem olha só o último trecho responde "queda" e erra a variação do período inteiro. Defina os extremos do período pedido antes de calcular.`,
        keyPoints: [
          'Extraia os valores para uma lista antes de calcular.',
          'Variação do período usa o primeiro e o último valores.',
          'Média de valores do gráfico: some e divida pela quantidade.',
        ],
      },
      {
        heading: '6. Escalas enganosas e conclusões indevidas',
        body: `Gráfico pode ser tecnicamente correto e visualmente enganoso: eixo vertical começando em 900 faz uma alta de 950 para 1.000 parecer dobrar o valor; barras com larguras diferentes sugerem áreas proporcionais que não existem; pictogramas com ícones ampliados em altura e largura quadruplicam a área para o dobro do valor. Em prova, a defesa é sempre voltar aos números da escala, ignorando a impressão visual.

Também não extrapole: um gráfico de janeiro a maio não autoriza concluir o valor de junho, nem que a tendência "continuará". Alternativas com "necessariamente", "sempre" e projeções futuras costumam ser falsas. O que o gráfico sustenta é descrição do período mostrado: maior, menor, crescimento, queda, estabilidade e as contas sobre esses valores.`,
        keyPoints: [
          'Eixo sem zero exagera a diferença visual: volte aos números.',
          'Gráfico não autoriza projeção para fora do período.',
        ],
      },
    ],
    glossary: [
      { term: 'Escala', definition: 'Correspondência entre a medida no gráfico e o valor real representado.', example: 'Cada marca do eixo vale 200 atendimentos.' },
      { term: 'Gráfico de setores', definition: 'Círculo dividido em fatias proporcionais às partes de um total.', example: 'Fatia de 90° = 25% do total.' },
      { term: 'Tendência', definition: 'Comportamento geral da série: crescimento, queda ou estabilidade.', example: 'Linha subindo de janeiro a março indica crescimento.' },
      { term: 'Barra empilhada', definition: 'Coluna com segmentos sobrepostos; cada um vale a diferença entre topos.', example: 'Topos em 600, 850, 1.000 → segmentos 600, 250, 150.' },
    ],
    concreteExample: {
      title: 'Linhas de atendimento e variação do período',
      scenario: 'Um gráfico de linhas mostra os atendimentos mensais de um posto: janeiro 500, fevereiro 575, março 575, abril 460. Pergunta-se: em que trecho houve estabilidade, qual a maior queda absoluta e qual a variação percentual de janeiro a abril?',
      resolution: 'Estabilidade é trecho plano: fevereiro→março (575 → 575, variação zero). Quedas: março→abril caiu 575 − 460 = 115 atendimentos, a única e maior queda absoluta. Variação de janeiro a abril: (460 − 500) ÷ 500 = −40 ÷ 500 = −0,08 = −8%. Repare nos distratores naturais: +15% é a alta de janeiro a fevereiro (75 ÷ 500), −20% é a queda de março a abril (115 ÷ 575) e −40 é a diferença absoluta, não o percentual. Cada pergunta usa extremos diferentes; defini-los antes de calcular é o que separa o acerto.',
    },
    trap: 'Iscas da FCC em gráficos: (1) eixo que não começa em zero, exagerando a diferença visual; (2) confundir maior valor (ponto mais alto) com maior variação (trecho mais inclinado); (3) ler segmento de barra empilhada pelo topo acumulado; (4) estimar fatia da pizza no olho havendo ângulo para converter; (5) projetar tendência para fora do período. Defesas: ler escala e unidade, extrair os valores em lista e calcular só sobre o período mostrado.',
    activities: [
      {
        id: 'iprev-rlm-base-13-a1', type: 'quiz',
        prompt: 'Em um gráfico de setores sobre 1.800 benefícios, a fatia de pensões corresponde a um ângulo de 72°. O número de pensões é:',
        options: ['360', '720', '288', '450'],
        correctIndex: 0,
        feedback: 'A fatia representa 72 ÷ 360 = 0,20 = 20% do total. Pensões: 0,20 × 1.800 = 360. O distrator 720 trataria a fatia como 40%, e 450 corresponderia a 90° (25%), ângulos diferentes do marcado no gráfico.',
      },
      {
        id: 'iprev-rlm-base-13-a2', type: 'quiz',
        prompt: 'Um gráfico de colunas mostra concessões mensais: janeiro 420, fevereiro 504, março 462. A variação percentual de janeiro para fevereiro foi de:',
        options: ['16,7%', '20%', '12%', '84%'],
        correctIndex: 1,
        feedback: 'Diferença: 504 − 420 = 84. Variação com base em janeiro: 84 ÷ 420 = 0,20 = +20%. O distrator 84% confunde a diferença absoluta com percentual, e 16,7% divide por 504, usando o mês final como base.',
      },
      {
        id: 'iprev-rlm-base-13-a3', type: 'quiz',
        prompt: 'Uma coluna empilhada de atendimentos tem o primeiro segmento até a marca de 700, o segundo até 1.050 e o topo em 1.400. Os valores dos três segmentos são, respectivamente:',
        options: ['350, 350 e 700', '700, 1.050 e 1.400', '700, 350 e 350', '700, 350 e 1.400'],
        correctIndex: 2,
        feedback: 'Cada segmento é a diferença entre topos acumulados: primeiro 700; segundo 1.050 − 700 = 350; terceiro 1.400 − 1.050 = 350. Somando: 700 + 350 + 350 = 1.400, o topo da coluna. Ler os topos como valores dos segmentos é o erro clássico.',
      },
      {
        id: 'iprev-rlm-base-13-a4', type: 'quiz',
        prompt: 'Um gráfico de linhas mostra valores mensais: 300, 370, 330, 390. É correto afirmar que:',
        options: ['O valor final é menor que o inicial.', 'O maior valor ocorreu no segundo mês.', 'Houve queda do terceiro para o quarto mês.', 'A maior alta absoluta foi do primeiro para o segundo mês.'],
        correctIndex: 3,
        feedback: 'Altas: 300→370 = +70 e 330→390 = +60; a maior alta absoluta foi mesmo do primeiro para o segundo mês (+70). O maior valor é 390, no quarto mês (não no segundo); do terceiro para o quarto houve alta, não queda; e o final (390) supera o inicial (300).',
      },
    ],
  },
  'iprev-rlm-logic': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Dedução: concluir só o que as premissas permitem',
        body: `Relações lógicas são questões em que um conjunto de condições (premissas) descreve pessoas, lugares, objetos ou eventos, e você deve deduzir o que necessariamente decorre delas — nem mais, nem menos. A palavra-chave é "necessariamente": uma conclusão só é válida se for verdadeira em todos os cenários compatíveis com as condições. Se existe um arranjo que respeita as premissas mas quebra a conclusão, ela é falsa como dedução, ainda que "pareça provável".

Exemplo mínimo: "Ana chegou antes de Bruno. Carla chegou depois de Bruno." A ordem forçada é Ana, Bruno, Carla — dedução completa. Já com "Ana chegou antes de Bruno. Carla chegou antes de Bruno", sabemos que Bruno é o último dos três, mas a ordem entre Ana e Carla não está determinada: Ana–Carla–Bruno e Carla–Ana–Bruno satisfazem as condições. A FCC oferece "Ana chegou antes de Carla" como alternativa: é possível, mas não necessária, e por isso está errada como conclusão. Distinguir "pode ser" de "tem de ser" é a habilidade central do tópico.`,
        keyPoints: [
          'Conclusão válida = verdadeira em todos os cenários possíveis.',
          '"Pode ser" não é "tem de ser": possível ≠ necessário.',
          'Para derrubar uma conclusão, basta um arranjo contrário válido.',
        ],
      },
      {
        heading: '2. Ordenação: filas, posições e comparações em cadeia',
        body: `Problemas de ordem (fila, classificação, andares, datas) se resolvem encadeando comparações. Se "Davi ficou à frente de Elisa, Elisa à frente de Fábio e Fábio à frente de Gabi", a cadeia Davi–Elisa–Fábio–Gabi está forçada pela transitividade: quem está à frente de quem está à frente de outro também está à frente desse outro. Desenhe a cadeia com setas ou uma linha de posições e vá encaixando cada condição.

Com posições numeradas, use eliminação: cinco servidores em cinco guichês numerados de 1 a 5; "Heitor não está no guichê 1 nem no 5; Íris está imediatamente à direita de Heitor; Jonas está no guichê 3". Jonas fixo no 3. Íris = Heitor + 1. Heitor pode estar em 2 (Íris em 3, ocupado — impossível) ou em 4 (Íris em 5, válido). Logo Heitor está no 4 e Íris no 5, necessariamente. O método é testar as possibilidades restantes e eliminar as que violam alguma condição; o que sobra em todos os testes é a dedução.`,
        codeBlock: `Cadeia: Davi > Elisa > Fábio > Gabi (transitividade)
Guichês: Jonas=3; Íris=Heitor+1; Heitor≠1,5
Heitor=2 → Íris=3 ✗ | Heitor=4 → Íris=5 ✓ (único possível)`,
        keyPoints: [
          'Encadeie comparações pela transitividade.',
          'Teste as posições restantes e elimine as que violam condições.',
        ],
      },
      {
        heading: '3. Tabelas de eliminação: quem faz o quê',
        body: `Quando a relação cruza duas categorias (pessoa × profissão, servidor × setor, nome × cidade), monte uma grade e marque ✓ para o confirmado e ✗ para o impossível. Exemplo: Ana, Bruno e Carla são, em alguma ordem, técnica, analista e arquivista. Condições: Ana não é arquivista; Bruno é analista... com uma condição direta assim, o resto se deduz: Bruno = analista; restam técnica e arquivista para Ana e Carla; como Ana não é arquivista, Ana = técnica e Carla = arquivista.

Em problemas maiores, as condições vêm como negações ("X não trabalha no setor Y") e comparações indiretas. A grade organiza o que já foi eliminado e revela os encaixes forçados: quando uma linha ou coluna sobra com uma única célula livre, ela é o ✓, e isso elimina o restante da linha e da coluna. Trabalhe em rodadas: marque todos os ✗ das condições, procure encaixes forçados, repita. Tentar guardar tudo de cabeça é onde a FCC ganha.`,
        keyPoints: [
          'Grade pessoa × categoria: ✗ para impossível, ✓ para confirmado.',
          'Célula única livre numa linha/coluna = encaixe forçado.',
          'Cada ✓ elimina o resto da sua linha e da sua coluna.',
        ],
      },
      {
        heading: '4. Condições do tipo "se... então" e suas negações',
        body: `Muitas condições têm forma condicional: "Se o processo é urgente, então é analisado no mesmo dia." Dela decorrem duas coisas: processo urgente → mesmo dia (a própria regra) e, pela contrapositiva, não analisado no mesmo dia → não era urgente. O que NÃO decorre: analisado no mesmo dia → era urgente (pode ter sido analisado por outro motivo) e não urgente → não analisado no mesmo dia (idem). Confundir a condicional com sua recíproca é o erro mais cobrado pela FCC em lógica.

A negação de "todos" e "algum" também aparece: negar "todos os processos foram analisados" é "pelo menos um não foi analisado" (não é "nenhum foi"). Negar "algum servidor faltou" é "nenhum servidor faltou". E "nenhum A é B" equivale a "todo A não é B". Em questões de "assinale a negação correta", troque o quantificador (todo ↔ algum) e negue o predicado: "todos compareceram" → "algum não compareceu".`,
        codeBlock: `Se P então Q.  Válido: P→Q e não-Q → não-P (contrapositiva)
Inválido: Q→P e não-P → não-Q (recíproca e inversa)
Negação: "todos foram" → "algum não foi" | "algum faltou" → "nenhum faltou"`,
        callout: 'Da condicional só valem ela mesma e a contrapositiva. A recíproca é a isca.',
        keyPoints: [
          'Só valem a condicional e sua contrapositiva.',
          'Negar \'todos\' é \'algum não\'; negar \'algum\' é \'nenhum\'.',
        ],
      },
      {
        heading: '5. Verdade e mentira: testar hipóteses',
        body: `Problemas de "um deles mente, os outros dizem a verdade" se resolvem testando hipóteses: suponha que fulano é o mentiroso, verifique se todas as declarações ficam coerentes; a hipótese que não gera contradição é a resposta. Exemplo: Ana diz "Bruno quebrou o equipamento"; Bruno diz "não fui eu"; Carla diz "foi Ana". Sabe-se que exatamente um mente e que só uma pessoa quebrou. Teste Ana mentirosa: então Bruno não quebrou; Bruno diz a verdade (não foi ele, coerente); Carla diz a verdade (foi Ana, coerente). Hipótese consistente: Ana mentiu e quebrou o equipamento. Teste Bruno mentiroso: Bruno quebrou; Ana diz a verdade (Bruno quebrou, coerente); Carla diria a verdade, mas afirma que foi Ana — contradição. Logo, a primeira hipótese é a única válida.

O método é mecânico e seguro: uma hipótese por pessoa, verificação declaração a declaração. Não tente "sentir" quem mente; a FCC constrói o problema para só uma hipótese sobreviver ao teste completo.`,
        keyPoints: [
          'Teste cada hipótese de mentiroso até o fim, sem pular declarações.',
          'Contradição elimina a hipótese; a sobrevivente é a resposta.',
          'Confira também as condições do enunciado (exatamente um mente etc.).',
        ],
      },
      {
        heading: '6. Estratégia de prova: desenhar, eliminar, conferir',
        body: `Em prova, o procedimento que funciona é: (1) liste os elementos e as categorias; (2) escolha a representação — linha de posições para ordem, grade para cruzamentos, cadeia de setas para comparações; (3) traduza cada condição para a representação, uma a uma; (4) deduza os encaixes forçados; (5) para cada alternativa, pergunte se ela vale em todos os arranjos restantes ou só em alguns.

Se sobrarem dois arranjos possíveis e a pergunta for "qual é necessariamente verdadeiro", teste a alternativa nos dois: só vale a que se mantém em ambos. Se a pergunta for "qual é possível", basta valer em um. Ler o advérbio da pergunta — necessariamente, possivelmente, certamente, pode-se concluir — decide o critério. Metade dos erros neste tópico é aplicar o critério errado a alternativas corretas sob o outro critério.`,
        keyPoints: [
          'Escolha a representação: linha, grade ou cadeia de setas.',
          '\'Necessariamente\' exige valer em todos os arranjos restantes.',
        ],
      },
      {
        heading: '7. Raciocínio sequencial, verbal e orientação espacial e temporal',
        body: `O edital nomeia ainda três frentes que a FCC cobra em nível médio sem fórmula pesada. Raciocínio sequencial é descobrir a regra que gera uma sequência e aplicá-la ao termo seguinte: números (2, 6, 12, 20, 30 — diferenças 4, 6, 8, 10 crescendo de 2 em 2; o próximo é 42), letras (A, C, F, J — saltos de 2, 3, 4 posições no alfabeto) ou figuras e dias da semana. O método é olhar as diferenças entre termos vizinhos antes de chutar uma fórmula: se a diferença é constante, soma-se sempre o mesmo valor; se cresce regularmente, a regra está no crescimento. Não é progressão formal com termo geral — é padrão reconhecível com poucos termos, e a alternativa errada costuma aplicar a primeira diferença a todos os passos.

Raciocínio verbal é a lógica dentro da linguagem: negar corretamente ("todos os processos foram analisados" nega-se com "algum processo não foi analisado", não com "nenhum foi"), perceber que "algum" em lógica significa "pelo menos um" (pode ser todos), e que trocar a ordem muda o sentido ("todo técnico é servidor" não implica "todo servidor é técnico"). Orientação espacial e temporal pede referencial fixo: numa fila, "à esquerda de" depende de quem olha — desenhe a fila vista de frente e marque a referência do enunciado; num mapa, norte para cima por convenção, leste à direita; virar 90° à direita a partir do norte aponta para o leste. No tempo, conte intervalos, não marcos: de segunda a sexta são 4 dias de diferença, e "daqui a 10 dias" a partir de uma quarta cai num sábado (10 = 7 + 3). Em todas as frentes, o desenho rápido no rascunho — linha, setas, calendário mental — vale mais que a conta de cabeça.`,
        keyPoints: [
          'Sequência: olhe as diferenças entre vizinhos antes de extrapolar.',
          'Negação de "todos" é "algum não"; "algum" = pelo menos um; ordem importa.',
          'Orientação: fixe o referencial e desenhe; no tempo, conte intervalos, não marcos.',
        ],
      },
    ],
    glossary: [
      { term: 'Premissa', definition: 'Condição dada no enunciado, tomada como verdadeira para deduzir.', example: '"Ana chegou antes de Bruno" é uma premissa.' },
      { term: 'Dedução válida', definition: 'Conclusão verdadeira em todos os cenários compatíveis com as premissas.', example: 'De Ana<Bruno e Bruno<Carla deduz-se Ana<Carla.' },
      { term: 'Contrapositiva', definition: 'Forma equivalente da condicional: de "se P então Q" vem "se não Q então não P".', example: 'Não analisado no dia → não era urgente.' },
      { term: 'Transitividade', definition: 'Se A está antes de B e B antes de C, então A está antes de C.', example: 'Cadeias de ordem e de comparação.' },
    ],
    concreteExample: {
      title: 'Escala de plantão com condições cruzadas',
      scenario: 'Três servidores — Lúcia, Mário e Nádia — farão plantão na segunda, quarta e sexta, um em cada dia. Sabe-se que: Mário não faz plantão na sexta; Lúcia faz plantão depois de Mário; Nádia faz plantão na segunda ou na sexta. Quem faz plantão na quarta?',
      resolution: 'Teste as possibilidades. Mário não é sexta: é segunda ou quarta. Se Mário fosse quarta, Lúcia teria de ser depois dele, ou seja, sexta; sobraria segunda para Nádia, o que respeita "segunda ou sexta". Arranjo válido: Nádia–Mário–Lúcia. Se Mário fosse segunda, Lúcia seria quarta ou sexta: com Lúcia na quarta, Nádia ficaria na sexta (válido: Mário–Lúcia–Nádia); com Lúcia na sexta, Nádia ficaria na quarta, mas Nádia só pode segunda ou sexta — inválido. Sobram dois arranjos: Nádia–Mário–Lúcia e Mário–Lúcia–Nádia. Na quarta podem estar Mário ou Lúcia: não está determinado quem faz plantão na quarta. A resposta correta é reconhecer a indeterminação — e a FCC oferece um nome específico como isca para quem para no primeiro arranjo encontrado.',
    },
    trap: 'Iscas da FCC: (1) conclusão apenas possível tratada como necessária — o candidato acha um arranjo e para, sem testar os outros; (2) recíproca da condicional ("foi analisado no dia, logo era urgente"); (3) negação errada de "todos" virando "nenhum"; (4) ignorar o advérbio da pergunta (necessariamente × possivelmente). Defesas: testar todos os arranjos restantes e só aceitar o que vale em todos eles.',
    activities: [
      {
        id: 'iprev-rlm-logic-a1', type: 'quiz',
        prompt: 'Sabe-se que Paulo é mais alto que Rita e que Rita é mais alta que Sara. Pode-se concluir necessariamente que:',
        options: ['Paulo é mais alto que Sara.', 'Rita é a mais alta dos três.', 'Sara e Paulo têm a mesma altura.', 'Sara é mais alta que Paulo.'],
        correctIndex: 0,
        feedback: 'Pela transitividade da comparação: Paulo > Rita e Rita > Sara implicam Paulo > Sara, necessariamente. Rita não é a mais alta (Paulo a supera) e Sara é a mais baixa dos três, o que elimina as demais alternativas.',
      },
      {
        id: 'iprev-rlm-logic-a2', type: 'quiz',
        prompt: 'Quatro pessoas — Caio, Duda, Enzo e Fabi — sentam-se em quatro cadeiras em fila. Caio está imediatamente à esquerda de Duda; Enzo está em uma das pontas; Fabi não está ao lado de Enzo. Se Enzo está na ponta esquerda, a ordem da fila é:',
        options: ['Enzo, Caio, Duda, Fabi', 'Enzo, Fabi, Caio, Duda', 'Enzo, Duda, Caio, Fabi', 'Enzo, Caio, Fabi, Duda'],
        correctIndex: 1,
        feedback: 'Enzo na ponta esquerda; Fabi não pode estar ao lado dele, logo Fabi não é a segunda. Caio imediatamente à esquerda de Duda forma o bloco Caio–Duda, que só cabe nas posições 3–4. Sobra a posição 2 para Fabi: Enzo, Fabi, Caio, Duda. As demais ordens quebram o bloco ou colocam Fabi ao lado de Enzo.',
      },
      {
        id: 'iprev-rlm-logic-a3', type: 'quiz',
        prompt: 'Considere verdadeira a afirmação: "Se o requerimento está completo, então ele é protocolado no mesmo dia." Pode-se concluir que:',
        options: ['Se foi protocolado no mesmo dia, estava completo.', 'Se não estava completo, não foi protocolado no mesmo dia.', 'Se não foi protocolado no mesmo dia, não estava completo.', 'Todo requerimento protocolado estava completo.'],
        correctIndex: 2,
        feedback: 'A única conclusão válida além da própria regra é a contrapositiva: não protocolado no mesmo dia → não estava completo. As demais são a recíproca ou a inversa da condicional, que não decorrem dela: um requerimento pode ser protocolado no dia por outro motivo.',
      },
      {
        id: 'iprev-rlm-logic-a4', type: 'quiz',
        prompt: 'A negação lógica de "Todos os processos da pilha foram analisados" é:',
        options: ['Todos os processos da pilha não foram analisados.', 'Algum processo da pilha foi analisado.', 'Nenhum processo da pilha foi analisado.', 'Algum processo da pilha não foi analisado.'],
        correctIndex: 3,
        feedback: 'Negar "todos foram" é afirmar que pelo menos um não foi: "algum processo não foi analisado". A regra é trocar o quantificador (todo → algum) e negar o predicado. "Nenhum foi analisado" é uma afirmação muito mais forte que a negação pedida.',
      },
    ],
  },
  'iprev-rlm-concepts': {
    readTimeMin: 12,
    sections: [
      {
        heading: '1. Conceito é o conjunto das características essenciais',
        body: `Formar um conceito é identificar as características essenciais que definem uma classe de elementos — aquelas sem as quais o elemento deixa de pertencer à classe. Um triângulo é definido por ter três lados (essencial); ser vermelho, grande ou desenhado no quadro são características acessórias, que podem mudar sem que ele deixe de ser triângulo. Discriminar elementos é testar, para cada caso, se ele possui todas as características essenciais do conceito.

A FCC apresenta uma definição e vários casos, pedindo quais se enquadram. O procedimento é mecânico: liste os requisitos da definição como uma checklist e verifique item a item. Exemplo: define-se "benefício ativo" como aquele que (i) foi concedido, (ii) não foi cessado e (iii) está sendo pago no mês de referência. Um benefício concedido e não cessado, mas suspenso temporariamente sem pagamento no mês, falha no item (iii) e não é ativo pela definição dada — ainda que intuitivamente pareça. Vale a definição do enunciado, não o senso comum.`,
        keyPoints: [
          'Essencial = sem isso, não pertence à classe. Acessório = pode variar.',
          'Transforme a definição em checklist e teste item a item.',
          'Vale a definição do enunciado, mesmo contra a intuição.',
        ],
      },
      {
        heading: '2. Condições necessárias e suficientes',
        body: `Uma característica é necessária quando todo elemento da classe a possui: para ser servidor efetivo, é necessário ter sido aprovado em concurso — mas isso não basta, pois também é preciso nomeação e posse. Uma condição é suficiente quando, sozinha, garante o pertencimento: ter sido nomeado e empossado em cargo efetivo basta para ser servidor efetivo. Confundir necessário com suficiente é o erro central deste tópico e aparece em alternativas como "logo, todo aprovado em concurso é servidor efetivo" — falso, porque a condição era apenas necessária.

Na linguagem das questões: "somente se", "é preciso que" e "sem X não há Y" indicam condição necessária. "Basta que", "é suficiente" e "sempre que X, então Y" indicam suficiência. "Se e somente se" indica as duas coisas: X é necessário e suficiente para Y. Ao ler uma definição, pergunte de cada requisito: ele é exigido de todos (necessário)? Ele sozinho resolve (suficiente)? A resposta decide quais conclusões são válidas.`,
        codeBlock: `Necessária: sem ela, não pertence. (aprovado em concurso p/ ser efetivo)
Suficiente: com ela, pertence garantido. (nomeado + empossado)
"somente se" → necessária | "basta" → suficiente | "se e somente se" → ambas`,
        keyPoints: [
          'Necessária: sem ela não pertence, mas não garante sozinha.',
          '\'Somente se\' indica necessária; \'basta\' indica suficiente.',
        ],
      },
      {
        heading: '3. Classificação: critérios, categorias e casos-limite',
        body: `Classificar é distribuir elementos em categorias segundo um critério. Um bom critério gera categorias mutuamente exclusivas (nenhum elemento em duas ao mesmo tempo) e exaustivas (todo elemento em alguma). Se o critério é "tipo de vínculo: efetivo, comissionado ou temporário", cada servidor cai em exatamente uma categoria — desde que as definições estejam bem fechadas. A FCC testa os casos-limite: o elemento que quase se enquadra, mas falha num detalhe do critério.

Exemplo: classifica-se como "processo prioritário" o que atende a pelo menos dois de três critérios: autor idoso, valor acima de certo limite, risco de prescrição. Um processo de autor idoso, valor baixo e sem risco atende a um só critério: não é prioritário. Outro, de autor não idoso, valor alto e com risco, atende a dois: é prioritário. Contar quantos critérios cada caso satisfaz — sem deixar a simpatia pelo caso decidir — é o método. Quando a regra diz "pelo menos dois", um só não basta, por mais forte que ele pareça.`,
        keyPoints: [
          'Critério bom: categorias exclusivas e exaustivas.',
          'Caso-limite se decide pela checklist, não pela impressão.',
          '"Pelo menos dois de três": conte os critérios atendidos.',
        ],
      },
      {
        heading: '4. Semelhança não é identidade: o que discrimina de verdade',
        body: `Dois elementos podem ser muito parecidos e pertencer a classes diferentes, se diferirem justamente na característica essencial. Dois vínculos com tarefas idênticas podem ser um efetivo e outro temporário: o que os discrimina não é a tarefa (acessória), mas a forma de ingresso e a estabilidade (essenciais). Inversamente, elementos bem diferentes na aparência podem ser da mesma classe se compartilharem o essencial: um benefício de valor alto e outro de valor baixo são ambos "ativos" se concedidos, não cessados e em pagamento.

A FCC explora isso apresentando casos com muitas semelhanças superficiais e uma diferença essencial escondida, ou casos muito diferentes que satisfazem a mesma definição. A defesa é voltar sempre à checklist da definição e ignorar o resto: cor, tamanho, nome, contexto e qualquer atributo que a definição não mencione não entram no julgamento. Se a definição não fala daquilo, aquilo não discrimina.`,
        keyPoints: [
          'Diferença na característica essencial muda a classe.',
          'Atributo que a definição não menciona não discrimina.',
        ],
      },
      {
        heading: '5. Definições com exceções e regras de exclusão',
        body: `Definições de prova frequentemente trazem cláusula de exclusão: "considera-se X todo elemento que satisfaz A e B, exceto quando C". O caso que satisfaz A e B mas também C está fora — e é exatamente ele que a FCC coloca como alternativa tentadora. Exemplo: "é considerado atendimento prioritário o de gestantes, idosos e pessoas com deficiência, exceto nos guichês exclusivos de protocolo, onde vale a ordem de chegada". Uma idosa no guichê de protocolo segue a ordem de chegada, pela exceção.

O mesmo vale para regras com "salvo", "ressalvado", "não se aplica a". Ao montar a checklist, inclua a exceção como item negativo: pertence se (A e B) e não C. E atenção à ordem de leitura: a exceção costuma vir no fim da frase, depois que o candidato já decidiu. Leia a definição inteira antes de classificar qualquer caso.`,
        codeBlock: `Definição com exceção: pertence se (A e B) e NÃO C
Checklist: A? B? C presente? → se C, está fora, mesmo com A e B`,
        callout: 'A exceção vem no fim da frase. Leia a definição inteira antes de julgar os casos.',
        keyPoints: [
          'Exceção entra na checklist como item negativo.',
          'Leia a definição inteira antes de classificar os casos.',
        ],
      },
      {
        heading: '6. Analogias e o critério que se mantém',
        body: `Questões de analogia ("A está para B assim como C está para ?") pedem identificar a relação essencial entre os dois primeiros termos e aplicá-la ao terceiro. "Aposentadoria está para benefício assim como pensão está para ___": a relação é "é um tipo de" (espécie–gênero), e pensão também é um tipo de benefício. Outras relações frequentes: parte–todo (roda–carro), causa–efeito, função (termômetro–temperatura), grau (morno–quente).

O erro é escolher a alternativa pela associação superficial de palavras em vez de pela relação. Método: formule a relação numa frase curta ("X é um tipo de Y", "X serve para medir Y") e teste cada alternativa na mesma frase, na mesma ordem. Se a frase não fizer sentido idêntico, elimine. A ordem importa: "roda está para carro" (parte–todo) é diferente de "carro está para roda" (todo–parte).`,
        keyPoints: [
          'Formule a relação numa frase e teste cada alternativa nela.',
          'A ordem dos termos importa: parte–todo ≠ todo–parte.',
        ],
      },
    ],
    glossary: [
      { term: 'Característica essencial', definition: 'Atributo indispensável para pertencer à classe definida.', example: 'Triângulo: ter três lados.' },
      { term: 'Condição necessária', definition: 'Exigida de todos os elementos da classe, mas que sozinha não garante o pertencimento.', example: 'Aprovação em concurso para ser efetivo.' },
      { term: 'Condição suficiente', definition: 'Que, sozinha, garante o pertencimento à classe.', example: 'Nomeação e posse em cargo efetivo.' },
      { term: 'Caso-limite', definition: 'Elemento próximo da fronteira da definição, que testa o critério exato.', example: 'Atende a um de três critérios quando a regra exige dois.' },
    ],
    concreteExample: {
      title: 'Enquadramento pela definição dada',
      scenario: 'Um edital interno define: "Considera-se servidor em estágio probatório aquele que, aprovado em concurso e empossado em cargo efetivo, ainda não completou três anos de efetivo exercício, exceto o que já era estável em outro cargo público." Avalie: (I) Maria, aprovada, empossada há dois anos, sem cargo anterior; (II) João, aprovado, empossado há um ano, já estável em outro cargo; (III) Paula, aprovada há quatro anos, empossada há dois anos e meio, sem cargo anterior.',
      resolution: 'Checklist: aprovado + empossado em cargo efetivo + menos de três anos de exercício + não ser já estável em outro cargo. (I) Maria satisfaz tudo: está em estágio probatório. (II) João satisfaz os requisitos positivos, mas cai na exceção (já estável em outro cargo): não se enquadra pela definição. (III) Paula foi aprovada há quatro anos, mas o que conta é o tempo de efetivo exercício (dois anos e meio, menos de três): enquadra-se. Repare nas iscas: o caso II testa a cláusula de exceção e o caso III testa a troca entre data de aprovação (acessória) e tempo de exercício (essencial).',
    },
    trap: 'Iscas da FCC: (1) classificar pela semelhança superficial ignorando a característica essencial que falta; (2) tratar condição necessária como suficiente ("aprovado, logo efetivo"); (3) esquecer a cláusula de exceção no fim da definição; (4) usar o senso comum em vez da definição do enunciado. Defesas: checklist item a item, exceção como item negativo e julgamento só pelos atributos que a definição menciona.',
    activities: [
      {
        id: 'iprev-rlm-concepts-a1', type: 'quiz',
        prompt: 'Define-se "documento arquivável" como o que está assinado, datado e já foi digitalizado. Um documento assinado e datado, ainda não digitalizado, é:',
        options: ['Não arquivável, pois falta um requisito essencial.', 'Arquivável, se for importante.', 'Não arquivável apenas se for antigo.', 'Arquivável, pois cumpre os requisitos principais.'],
        correctIndex: 0,
        feedback: 'A definição exige três requisitos cumulativos: assinado, datado e digitalizado. Faltando a digitalização, o documento não se enquadra, ainda que cumpra os outros dois. Importância e idade são características acessórias, que a definição não menciona.',
      },
      {
        id: 'iprev-rlm-concepts-a2', type: 'quiz',
        prompt: 'Para obter a licença, é necessário ter cumprido o estágio probatório. Dessa afirmação conclui-se que:',
        options: ['Quem cumpriu o probatório certamente obterá a licença.', 'Quem não cumpriu o probatório não obterá a licença.', 'A licença é condição para o probatório.', 'Todos os servidores obterão a licença.'],
        correctIndex: 1,
        feedback: 'Condição necessária: sem probatório cumprido, não há licença — é a contrapositiva da regra. Cumprir o probatório não garante a licença, pois podem existir outros requisitos; tratar o necessário como suficiente é o erro das demais alternativas.',
      },
      {
        id: 'iprev-rlm-concepts-a3', type: 'quiz',
        prompt: 'É "processo urgente" o que atende a pelo menos dois destes critérios: prazo vencendo em 5 dias, valor elevado, autor com doença grave. Um processo com valor elevado, prazo de 60 dias e autor sem doença grave é:',
        options: ['Não urgente apenas se o valor for baixo.', 'Urgente, pelo valor elevado.', 'Não urgente, pois atende a um só critério.', 'Urgente, se o autor for idoso.'],
        correctIndex: 2,
        feedback: 'Contando os critérios: valor elevado (sim), prazo curto (não, são 60 dias), doença grave (não). Total: um critério, quando a regra exige pelo menos dois. Logo, não é urgente pela definição, por mais elevado que seja o valor.',
      },
      {
        id: 'iprev-rlm-concepts-a4', type: 'quiz',
        prompt: 'A relação em "termômetro está para temperatura" é a mesma que em:',
        options: ['Livro está para página.', 'Médico está para hospital.', 'Chuva está para nuvem.', 'Balança está para massa.'],
        correctIndex: 3,
        feedback: 'A relação é instrumento–grandeza medida: termômetro mede temperatura; balança mede massa. As demais são causa–efeito ou origem (chuva–nuvem), todo–parte (livro–página) e profissional–local de trabalho (médico–hospital), relações diferentes da original.',
      },
    ],
  },
  'iprev-rlm-weighted-average': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Média simples: repartir o total igualmente',
        body: `Média aritmética simples é a soma dos valores dividida pela quantidade deles: média de 6, 8 e 10 é (6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8. A interpretação é "se o total fosse repartido igualmente, quanto caberia a cada um" — por isso a média fica sempre entre o menor e o maior valor. Se a sua média sair fora desse intervalo, a conta está errada, sem exceção.

A média também se inverte: conhecido o valor médio e a quantidade, recupera-se o total (média × quantidade) e, daí, um valor que falta. Se a média de 4 notas é 7,5, a soma é 30; se três notas são 6, 8 e 9 (soma 23), a quarta é 30 − 23 = 7. A FCC usa muito esse caminho inverso: dá a média desejada e pergunta quanto falta tirar na última prova. Monte sempre a soma total necessária antes de pensar na nota que falta.`,
        keyPoints: [
          'Média = soma ÷ quantidade; fica entre o mínimo e o máximo.',
          'Soma total = média × quantidade (caminho inverso).',
          'Valor que falta = soma necessária − soma dos conhecidos.',
        ],
      },
      {
        heading: '2. Média ponderada: quando os valores têm pesos',
        body: `Na média ponderada, cada valor tem um peso que indica sua importância ou frequência. A fórmula: multiplique cada valor pelo seu peso, some os produtos e divida pela soma dos pesos. Notas 6 (peso 1) e 9 (peso 2): (6 × 1 + 9 × 2) ÷ (1 + 2) = (6 + 18) ÷ 3 = 24 ÷ 3 = 8. Repare que a média ponderada (8) ficou mais perto do 9, que tem peso maior — esse é o comportamento esperado e uma conferência visual: a média ponderada puxa para o valor de maior peso.

Com três valores: provas com notas 5, 7 e 9 e pesos 2, 3 e 5 → (5×2 + 7×3 + 9×5) ÷ 10 = (10 + 21 + 45) ÷ 10 = 76 ÷ 10 = 7,6. A média simples das notas seria 7,0; a ponderada é maior porque a maior nota tem o maior peso. O erro clássico é dividir pela quantidade de valores (3) em vez da soma dos pesos (10): 76 ÷ 3 ≈ 25,3, absurdo fora do intervalo das notas — a conferência de intervalo desmascara na hora.`,
        codeBlock: `Média ponderada = Σ(valor × peso) ÷ Σ(pesos)
(6×1 + 9×2) ÷ 3 = 8 | (5×2 + 7×3 + 9×5) ÷ 10 = 7,6
Divida pela SOMA DOS PESOS, não pela quantidade de valores.`,
        callout: 'A média ponderada fica mais perto do valor de maior peso. Use como conferência.',
        keyPoints: [
          'Divida pela soma dos pesos, não pela quantidade de valores.',
          'O resultado puxa para o valor de maior peso.',
        ],
      },
      {
        heading: '3. Frequências são pesos disfarçados',
        body: `Quando os dados vêm agrupados — "10 servidores ganham 3 mil, 20 ganham 4 mil e 10 ganham 6 mil" — as frequências funcionam como pesos. Salário médio: (10×3 + 20×4 + 10×6) ÷ (10 + 20 + 10) = (30 + 80 + 60) ÷ 40 = 170 ÷ 40 = 4,25 mil reais. A média simples dos três salários (3, 4, 6) seria 13 ÷ 3 ≈ 4,33, que ignora quantas pessoas ganham cada valor — distrator típico.

O mesmo raciocínio vale para médias de grupos com tamanhos diferentes: a turma A, com 30 alunos, teve média 6; a turma B, com 10 alunos, média 9. A média geral não é (6 + 9) ÷ 2 = 7,5, e sim ponderada pelos tamanhos: (30×6 + 10×9) ÷ 40 = (180 + 90) ÷ 40 = 270 ÷ 40 = 6,75 — mais perto da média da turma maior, como deve ser. Sempre que médias de grupos forem combinadas, pondere pelos tamanhos dos grupos.`,
        keyPoints: [
          'Frequência é peso: valor × frequência, dividido pelo total de casos.',
          'Média de grupos: pondere pelos tamanhos, nunca tire média das médias.',
          'O resultado puxa para o grupo maior.',
        ],
      },
      {
        heading: '4. Pesos em percentual e crédito por disciplina',
        body: `Pesos também aparecem como percentuais: uma avaliação composta por prova (60%), trabalho (25%) e participação (15%), com notas 7, 9 e 8, tem média 7×0,60 + 9×0,25 + 8×0,15 = 4,20 + 2,25 + 1,20 = 7,65. Como os percentuais somam 100%, a divisão pela soma dos pesos já está embutida nos decimais. Se os percentuais não somarem 100% (por exemplo, só parte do curso avaliado), divida pela soma deles: notas parciais com pesos 60% e 25% somam 85%, e a média parcial é (4,20 + 2,25) ÷ 0,85 = 6,45 ÷ 0,85 ≈ 7,59.

Em cursos, o peso pode ser a carga horária ou os créditos: disciplinas de 60h com nota 8 e de 30h com nota 6 geram média (60×8 + 30×6) ÷ 90 = (480 + 180) ÷ 90 = 660 ÷ 90 ≈ 7,33. O procedimento não muda: valor vezes peso, soma, divide pela soma dos pesos. Identificar o que funciona como peso no enunciado — frequência, tamanho do grupo, percentual, horas — é a leitura que a questão exige.`,
        codeBlock: `7×0,60 + 9×0,25 + 8×0,15 = 4,20 + 2,25 + 1,20 = 7,65
Pesos não somam 100%? Divida pela soma deles.`,
        keyPoints: [
          'Percentuais que somam 100% embutem a divisão.',
          'Se não somam 100%, divida pela soma dos pesos usados.',
        ],
      },
      {
        heading: '5. Problemas inversos: quanto falta para atingir a média',
        body: `O problema inverso ponderado: um aluno tem notas 6 (peso 2) e 7 (peso 3) e fará uma terceira prova de peso 5; que nota precisa para média final 8? Monte a soma ponderada necessária: média 8 com pesos somando 10 exige total ponderado 80. Já tem 6×2 + 7×3 = 12 + 21 = 33. Faltam 80 − 33 = 47 pontos ponderados, que virão da nota x com peso 5: 5x = 47, x = 9,4. Confira se é atingível: nota máxima 10 daria total 33 + 50 = 83, média 8,3 — logo 9,4 é possível, embora alta.

Se o cálculo pedisse nota acima do máximo, a conclusão seria "impossível atingir a média" — a FCC inclui essa possibilidade como alternativa. O método é sempre: total ponderado necessário = média desejada × soma dos pesos; subtraia o já obtido; divida pelo peso restante. Não tente adivinhar a nota por tentativa: a conta direta é mais rápida e segura.`,
        keyPoints: [
          'Total ponderado necessário = média-alvo × soma dos pesos.',
          'Nota que falta = (necessário − já obtido) ÷ peso restante.',
          'Confira se a nota pedida não passa do máximo possível.',
        ],
      },
      {
        heading: '6. Média, mediana e moda: não confunda as medidas',
        body: `Embora o foco do tópico seja a média ponderada, a FCC costuma misturar as medidas de tendência central nas alternativas. Mediana é o valor central dos dados ordenados: em 3, 5, 7, 9, 20, a mediana é 7, enquanto a média é 44 ÷ 5 = 8,8 — puxada pelo 20. Com quantidade par, a mediana é a média dos dois centrais: em 3, 5, 7, 9, mediana = (5 + 7) ÷ 2 = 6. Moda é o valor mais frequente: em 2, 4, 4, 5, 7, a moda é 4.

A diferença prática: valores extremos deslocam a média, mas quase não afetam a mediana. Por isso, "salário médio" de um órgão com poucos salários altíssimos pode ficar bem acima do salário típico (mediana). Se a questão perguntar pela média ponderada, não entregue a mediana; se perguntar pelo valor central, não entregue a média. Nomear a medida pedida antes de calcular evita a troca.`,
        keyPoints: [
          'Mediana é o valor central ordenado; moda, o mais frequente.',
          'Extremos deslocam a média, quase não afetam a mediana.',
        ],
      },
    ],
    glossary: [
      { term: 'Média ponderada', definition: 'Soma dos produtos valor × peso dividida pela soma dos pesos.', example: 'Notas 6 (peso 1) e 9 (peso 2): média 8.' },
      { term: 'Peso', definition: 'Importância ou frequência de cada valor no cálculo da média.', example: 'Frequência, tamanho do grupo, percentual, carga horária.' },
      { term: 'Mediana', definition: 'Valor central dos dados ordenados; com n par, média dos dois centrais.', example: '3, 5, 7, 9, 20 → mediana 7.' },
      { term: 'Moda', definition: 'Valor que aparece com maior frequência no conjunto.', example: '2, 4, 4, 5, 7 → moda 4.' },
    ],
    concreteExample: {
      title: 'Média de atendimentos de dois postos',
      scenario: 'O posto Norte, com 12 servidores, atende em média 45 pessoas por servidor ao dia. O posto Sul, com 8 servidores, atende em média 60 por servidor. Qual a média geral de atendimentos por servidor nos dois postos juntos?',
      resolution: 'Não é (45 + 60) ÷ 2 = 52,5, porque os postos têm tamanhos diferentes. Pondere pelos servidores: total de atendimentos = 12 × 45 + 8 × 60 = 540 + 480 = 1.020 pessoas por dia. Total de servidores: 12 + 8 = 20. Média geral: 1.020 ÷ 20 = 51 atendimentos por servidor. Conferência: o resultado (51) está entre 45 e 60 e mais perto de 45, a média do posto maior — comportamento esperado da ponderação. O distrator 52,5 é a média simples das médias, erro clássico ao combinar grupos de tamanhos distintos.',
    },
    trap: 'Iscas da FCC: (1) dividir pela quantidade de valores em vez da soma dos pesos; (2) tirar a média das médias ao combinar grupos de tamanhos diferentes; (3) entregar mediana ou moda quando pediram média ponderada; (4) no problema inverso, esquecer de ponderar a nota que falta pelo seu peso. Defesas: conferir se o resultado está entre o mínimo e o máximo e mais perto do valor de maior peso.',
    activities: [
      {
        id: 'iprev-rlm-weighted-average-a1', type: 'quiz',
        prompt: 'Um aluno obteve notas 4, 6 e 10 em provas com pesos 1, 2 e 3, respectivamente. Sua média ponderada é:',
        options: ['7,67', '8,0', '6,0', '6,67'],
        correctIndex: 0,
        feedback: 'Soma ponderada: 4×1 + 6×2 + 10×3 = 4 + 12 + 30 = 46. Soma dos pesos: 1 + 2 + 3 = 6. Média: 46 ÷ 6 ≈ 7,67. O distrator 6,67 é a média simples das notas (20 ÷ 3), que ignora os pesos e fica longe da maior nota, que tem o maior peso.',
      },
      {
        id: 'iprev-rlm-weighted-average-a2', type: 'quiz',
        prompt: 'Em um setor, 15 servidores ganham 4 mil reais e 5 servidores ganham 8 mil reais. O salário médio do setor é:',
        options: ['6 mil reais', '5 mil reais', '4,5 mil reais', '5,5 mil reais'],
        correctIndex: 1,
        feedback: 'Frequências como pesos: (15×4 + 5×8) ÷ 20 = (60 + 40) ÷ 20 = 100 ÷ 20 = 5 mil reais. A média simples dos salários seria 6 mil, distrator que ignora que há três vezes mais servidores ganhando 4 mil — a média correta puxa para esse valor.',
      },
      {
        id: 'iprev-rlm-weighted-average-a3', type: 'quiz',
        prompt: 'A média de 5 números é 12. Quatro deles são 8, 10, 14 e 16. O quinto número é:',
        options: ['14', '60', '12', '10'],
        correctIndex: 2,
        feedback: 'Soma total necessária: 5 × 12 = 60. Soma dos conhecidos: 8 + 10 + 14 + 16 = 48. Quinto número: 60 − 48 = 12. O distrator 60 é a soma total, para quem para na primeira etapa do caminho inverso sem subtrair os valores dados.',
      },
      {
        id: 'iprev-rlm-weighted-average-a4', type: 'quiz',
        prompt: 'Um candidato tem notas 7 (peso 3) e 5 (peso 2). Para atingir média ponderada final 7, com uma terceira prova de peso 5, ele precisa tirar:',
        options: ['7,0', '8,2', '9,0', '7,8'],
        correctIndex: 3,
        feedback: 'Pesos somam 3 + 2 + 5 = 10; total ponderado necessário: 7 × 10 = 70. Já obtido: 7×3 + 5×2 = 21 + 10 = 31. Faltam 70 − 31 = 39 pontos ponderados com peso 5: nota = 39 ÷ 5 = 7,8. Tirar 7,0 daria média (31 + 35) ÷ 10 = 6,6, abaixo do alvo.',
      },
    ],
  },
  'iprev-rlm-dispersion': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Por que a média não basta: medir o espalhamento',
        body: `Dois conjuntos podem ter a mesma média e comportamentos bem diferentes. Conjunto A: 48, 50, 52 (média 50). Conjunto B: 20, 50, 80 (média 50). No A, os valores estão colados na média; no B, estão espalhados. Medidas de dispersão quantificam esse espalhamento: amplitude, desvio médio, variância e desvio padrão. Quanto maiores, mais heterogêneo é o conjunto; quanto menores, mais concentrado em torno da média.

A amplitude é a mais simples: maior menos menor. Em A: 52 − 48 = 4. Em B: 80 − 20 = 60. Ela usa só os extremos, por isso é sensível a um único valor discrepante e ignora o miolo dos dados. A FCC a usa como distrator: quem confunde amplitude com desvio padrão marca o valor errado. As medidas que usam todos os dados são o desvio médio, a variância e o desvio padrão, construídos a partir dos desvios em relação à média.`,
        keyPoints: [
          'Mesma média, dispersões diferentes: média não descreve o espalhamento.',
          'Amplitude = maior − menor; usa só os extremos.',
          'Dispersão maior = dados mais heterogêneos.',
        ],
      },
      {
        heading: '2. Desvios em relação à média',
        body: `O desvio de um valor é a diferença entre ele e a média: desvio = valor − média. Para o conjunto 4, 6, 8, 10, 12, a média é 40 ÷ 5 = 8. Desvios: 4−8 = −4; 6−8 = −2; 8−8 = 0; 10−8 = 2; 12−8 = 4. Repare que os desvios somam zero: −4 −2 +0 +2 +4 = 0. Isso sempre acontece — os desvios positivos cancelam os negativos — e por isso não dá para medir dispersão pela média simples dos desvios, que seria sempre zero.

Para transformar desvios em medida de espalhamento, eliminam-se os sinais de duas maneiras: usando o valor absoluto (desvio médio) ou elevando ao quadrado (variância). As duas medem a mesma ideia — distância típica até a média — com pesos diferentes para os valores afastados: o quadrado penaliza muito mais os desvios grandes. Entender essa origem comum evita decorar fórmulas soltas.`,
        codeBlock: `Dados: 4, 6, 8, 10, 12 → média = 8
Desvios: −4, −2, 0, +2, +4 → soma = 0 (sempre!)
Dispersão: elimine o sinal com |desvio| ou desvio²`,
        keyPoints: [
          'Desvio = valor − média; os desvios somam sempre zero.',
          'Dispersão elimina o sinal com módulo ou quadrado.',
        ],
      },
      {
        heading: '3. Desvio médio: a distância média até a média',
        body: `Desvio médio é a média dos valores absolutos dos desvios. No exemplo anterior: desvios absolutos 4, 2, 0, 2, 4; soma 12; desvio médio = 12 ÷ 5 = 2,4. Interpretação direta: em média, cada valor está a 2,4 unidades de distância da média. É a medida mais intuitiva das três e aparece em questões que pedem o cálculo completo com poucos dados.

Outro exemplo: tempos de atendimento em minutos: 10, 12, 14, 16, 18. Média = 70 ÷ 5 = 14. Desvios absolutos: 4, 2, 0, 2, 4 — os mesmos de antes, desvio médio 2,4 minutos. Repare: somar uma constante a todos os dados (aqui, +6 em relação ao exemplo anterior) desloca a média junto e não muda a dispersão. Já multiplicar todos os dados por uma constante multiplica a dispersão pelo mesmo fator: dobrar os tempos dobra o desvio médio. Essas duas propriedades aparecem em questões conceituais da FCC.`,
        keyPoints: [
          'Desvio médio = média dos |desvios|: distância típica até a média.',
          'Somar constante a todos: média muda, dispersão não.',
          'Multiplicar todos por k: dispersão multiplica por |k|.',
        ],
      },
      {
        heading: '4. Variância: a média dos quadrados dos desvios',
        body: `Variância é a média dos quadrados dos desvios. Para 4, 6, 8, 10, 12 (média 8): desvios −4, −2, 0, 2, 4; quadrados 16, 4, 0, 4, 16; soma 40; variância = 40 ÷ 5 = 8. A unidade da variância é a unidade dos dados ao quadrado: se os dados são minutos, a variância é 8 minutos² — unidade sem interpretação prática direta, o que motiva o desvio padrão.

O quadrado faz os desvios grandes pesarem desproporcionalmente: um desvio 4 contribui 16, quatro vezes mais que um desvio 2 (contribui 4), embora seja só o dobro da distância. Por isso a variância reage fortemente a valores extremos. Cálculo alternativo, útil com números maiores: variância = média dos quadrados dos valores menos o quadrado da média. Conferindo: quadrados dos dados 16, 36, 64, 100, 144; média = 360 ÷ 5 = 72; média ao quadrado = 64; variância = 72 − 64 = 8. Mesmo resultado, caminho mais curto quando os dados são grandes.`,
        codeBlock: `Variância = média dos (desvios)²
Desvios −4,−2,0,2,4 → quadrados 16,4,0,4,16 → 40 ÷ 5 = 8
Atalho: média dos quadrados − quadrado da média = 72 − 64 = 8`,
        keyPoints: [
          'Variância tem unidade ao quadrado e penaliza desvios grandes.',
          'Atalho: média dos quadrados − quadrado da média.',
        ],
      },
      {
        heading: '5. Desvio padrão: a raiz da variância, na unidade original',
        body: `Desvio padrão é a raiz quadrada da variância, o que devolve a medida à unidade original dos dados. No exemplo, variância 8 → desvio padrão = √8 ≈ 2,83. Compare com o desvio médio (2,4): são próximos, mas o desvio padrão é um pouco maior, porque o quadrado penaliza os desvios grandes. Interpretação: os valores se afastam da média, tipicamente, cerca de 2,83 unidades.

Exemplo com números redondos: dados 2, 4, 4, 4, 5, 5, 7, 9. Média = 40 ÷ 8 = 5. Desvios: −3, −1, −1, −1, 0, 0, 2, 4. Quadrados: 9, 1, 1, 1, 0, 0, 4, 16; soma 32; variância = 32 ÷ 8 = 4; desvio padrão = √4 = 2. Se todos os valores fossem iguais, desvios seriam zero e variância e desvio padrão também zero — dispersão nula. A relação para guardar: desvio padrão = √variância e variância = (desvio padrão)². A FCC troca os dois nas alternativas; confira qual foi pedido.`,
        keyPoints: [
          'Desvio padrão = √variância; volta à unidade dos dados.',
          'Variância = (desvio padrão)²; unidade ao quadrado.',
          'Dados todos iguais → dispersão zero.',
        ],
      },
      {
        heading: '6. Comparar dispersões e o coeficiente de variação',
        body: `Comparar desvio padrão entre conjuntos com médias muito diferentes pode enganar: um desvio de 10 sobre média 50 é proporcionalmente maior que desvio de 10 sobre média 500. O coeficiente de variação resolve isso: CV = desvio padrão ÷ média, geralmente em %. Conjunto A: média 50, desvio padrão 10 → CV = 20%. Conjunto B: média 500, desvio padrão 10 → CV = 2%. Em termos relativos, A é muito mais disperso, embora os desvios absolutos sejam iguais.

Em questões conceituais, a FCC pergunta qual conjunto é "mais homogêneo" (menor dispersão relativa) ou qual medida aumenta quando um valor extremo entra nos dados (variância e desvio padrão aumentam bastante; a mediana quase não se move). Também cobra que desvio padrão nunca é negativo — é raiz quadrada de uma média de quadrados — e que variância zero significa todos os valores iguais à média. Elimine alternativas que violem esses fatos antes de calcular.`,
        codeBlock: `Coeficiente de variação: CV = desvio padrão ÷ média
Média 50, DP 10 → CV 20% | Média 500, DP 10 → CV 2% (mais homogêneo)`,
        keyPoints: [
          'CV = desvio padrão ÷ média, para comparar escalas distintas.',
          'Desvio padrão nunca é negativo; zero significa dados iguais.',
        ],
      },
    ],
    glossary: [
      { term: 'Amplitude', definition: 'Diferença entre o maior e o menor valor do conjunto.', example: '20, 50, 80 → amplitude 60.' },
      { term: 'Desvio médio', definition: 'Média dos valores absolutos dos desvios em relação à média.', example: '4, 6, 8, 10, 12 → desvio médio 2,4.' },
      { term: 'Variância', definition: 'Média dos quadrados dos desvios; unidade ao quadrado.', example: 'Mesmo conjunto → variância 8.' },
      { term: 'Desvio padrão', definition: 'Raiz quadrada da variância, na unidade original dos dados.', example: 'Variância 4 → desvio padrão 2.' },
    ],
    concreteExample: {
      title: 'Regularidade de dois atendentes',
      scenario: 'Os tempos de atendimento (minutos) de dois servidores em 5 casos foram: servidor A: 8, 9, 10, 11, 12; servidor B: 4, 7, 10, 13, 16. Ambos têm média 10 minutos. Calcule a variância e o desvio padrão de cada um e diga quem é mais regular.',
      resolution: 'Servidor A: desvios em relação a 10: −2, −1, 0, 1, 2; quadrados: 4, 1, 0, 1, 4; soma 10; variância = 10 ÷ 5 = 2; desvio padrão = √2 ≈ 1,41 minuto. Servidor B: desvios: −6, −3, 0, 3, 6; quadrados: 36, 9, 0, 9, 36; soma 90; variância = 90 ÷ 5 = 18; desvio padrão = √18 ≈ 4,24 minutos. Mesma média, mas B é muito mais disperso: A é o mais regular, com tempos concentrados em torno dos 10 minutos. Repare que a variância de B (18) é 9 vezes a de A (2), enquanto o desvio padrão é 3 vezes maior — a raiz quadrada comprime a diferença, e confundir as duas medidas distorce a comparação.',
    },
    trap: 'Iscas da FCC: (1) entregar a variância quando pediram o desvio padrão (esquecer a raiz) ou o contrário; (2) confundir amplitude com desvio padrão; (3) achar que somar constante aos dados altera a dispersão; (4) comparar dispersões absolutas entre conjuntos de médias muito diferentes sem o coeficiente de variação; (5) desvio padrão negativo nas alternativas. Defesas: nomear a medida pedida, conferir a unidade e lembrar que dispersão é sempre maior ou igual a zero.',
    activities: [
      {
        id: 'iprev-rlm-dispersion-a1', type: 'quiz',
        prompt: 'Para o conjunto de dados 3, 5, 7, 9, 11, o desvio médio é:',
        options: ['2,4', '8', '2,83', '4'],
        correctIndex: 0,
        feedback: 'Média = 35 ÷ 5 = 7. Desvios: −4, −2, 0, 2, 4; absolutos somam 4+2+0+2+4 = 12. Desvio médio = 12 ÷ 5 = 2,4. O distrator 8 é a variância desse conjunto e 2,83 o desvio padrão — medidas vizinhas que a FCC troca nas alternativas.',
      },
      {
        id: 'iprev-rlm-dispersion-a2', type: 'quiz',
        prompt: 'Um conjunto de dados tem variância igual a 49. Seu desvio padrão é:',
        options: ['24,5', '7', '2.401', '49'],
        correctIndex: 1,
        feedback: 'Desvio padrão é a raiz quadrada da variância: √49 = 7, na unidade original dos dados. O distrator 2.401 é 49², para quem eleva ao quadrado em vez de extrair a raiz, invertendo a relação entre as duas medidas.',
      },
      {
        id: 'iprev-rlm-dispersion-a3', type: 'quiz',
        prompt: 'Somando-se 10 a cada valor de um conjunto de dados, é correto afirmar que:',
        options: ['Nenhuma das duas medidas se altera.', 'A média e o desvio padrão aumentam 10.', 'A média aumenta 10 e o desvio padrão não se altera.', 'A média não se altera e o desvio padrão aumenta 10.'],
        correctIndex: 2,
        feedback: 'Somar uma constante desloca todos os valores e a média junto: os desvios em relação à nova média ficam iguais, logo variância e desvio padrão não mudam. A média aumenta exatamente os 10 somados. Dispersão mede espalhamento interno, não posição do conjunto.',
      },
      {
        id: 'iprev-rlm-dispersion-a4', type: 'quiz',
        prompt: 'Dois conjuntos têm médias e desvios padrão: A (média 40, DP 8) e B (média 200, DP 20). Em termos relativos, o conjunto mais disperso é:',
        options: ['Ambos têm a mesma dispersão relativa.', 'Não é possível comparar.', 'B, pois seu desvio padrão é maior.', 'A, pois seu coeficiente de variação é maior.'],
        correctIndex: 3,
        feedback: 'Coeficiente de variação: A: 8 ÷ 40 = 20%; B: 20 ÷ 200 = 10%. Relativamente, A é mais disperso, embora o desvio absoluto de B seja maior. Comparar só o desvio padrão entre médias muito diferentes é o erro que o CV corrige.',
      },
    ],
  },
  'iprev-rlm-graphs': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Histograma: frequências por intervalos de classe',
        body: `Histograma representa a distribuição de uma variável contínua agrupada em intervalos (classes): tempos de espera, faixas de renda, idades. No eixo horizontal ficam os intervalos (0–10, 10–20, 20–30 minutos) e as barras são coladas umas nas outras, porque os intervalos são contínuos — diferente do gráfico de colunas de categorias, em que as barras são separadas. A altura de cada barra é a frequência da classe: quantos casos caíram naquele intervalo.

Exemplo: tempos de espera de 100 pessoas: 0–10 min: 15 pessoas; 10–20: 35; 20–30: 30; 30–40: 20. Total: 15 + 35 + 30 + 20 = 100. A classe mais frequente (modal) é 10–20 minutos. Quantas esperaram menos de 20 minutos? 15 + 35 = 50, metade. Quantas esperaram 30 minutos ou mais? 20. As perguntas somam classes vizinhas; o cuidado é com as fronteiras: "menos de 20" inclui as classes 0–10 e 10–20, sem contar a de 20–30.`,
        codeBlock: `Espera (min): 0–10 | 10–20 | 20–30 | 30–40
Pessoas:        15  |   35  |   30  |   20     (total 100)
Menos de 20 min: 15 + 35 = 50 | Classe modal: 10–20`,
        keyPoints: [
          'Histograma: barras coladas, intervalos contínuos no eixo horizontal.',
          'Altura da barra = frequência da classe.',
          'Perguntas de "menos de X" somam as classes até X, sem a seguinte.',
        ],
      },
      {
        heading: '2. Classes de larguras diferentes: cuidado com a área',
        body: `Quando as classes têm larguras diferentes, a altura da barra deixa de ser diretamente a frequência: o que representa a frequência é a área da barra (altura × largura). Exemplo: classes 0–10 (frequência 20), 10–30 (frequência 30) e 30–60 (frequência 30). As larguras são 10, 20 e 30. As densidades (frequência ÷ largura) são 2, 1,5 e 1 por unidade. Um histograma correto desenha as alturas proporcionais às densidades; quem lê a altura como frequência conclui errado que a primeira classe é a menor em concentração — na verdade é a mais densa.

Em prova de nível médio, o mais comum é classes de mesma largura, em que altura e frequência são proporcionais e a leitura é direta. Mas a FCC pode incluir uma classe final aberta ou mais larga ("60 anos ou mais", "acima de 5 salários") para testar a atenção. Se as larguras diferirem, compare densidades, não alturas — e desconfie de conclusões tiradas só do desenho.`,
        keyPoints: [
          'Classes de larguras diferentes: frequência é a área, não a altura.',
          'Densidade = frequência ÷ largura da classe.',
          'Classes iguais: altura proporcional à frequência, leitura direta.',
        ],
      },
      {
        heading: '3. Forma da distribuição: simetria e concentração',
        body: `O formato do histograma conta uma história. Distribuição simétrica: barras espelhadas em torno do centro, média e mediana próximas. Assimétrica à direita (cauda longa para valores altos): típica de rendas — muitos valores baixos e poucos muito altos; a média fica acima da mediana, puxada pela cauda. Assimétrica à esquerda: cauda para valores baixos, média abaixo da mediana.

Também se lê concentração: barras altas e estreitas em torno de uma classe indicam dados homogêneos; barras baixas e espalhadas indicam heterogeneidade — é a versão visual da dispersão do tópico anterior. Duas distribuições com a mesma média podem ter histogramas muito diferentes, e a FCC pergunta qual é mais dispersa ou onde está a classe modal. Responda pelo desenho e pelas frequências, sem inventar valores dentro das classes: do histograma não se sabe o valor exato de cada caso, só quantos caíram em cada intervalo.`,
        keyPoints: [
          'Cauda à direita: média > mediana (ex.: renda).',
          'Barras concentradas = dados homogêneos; espalhadas = heterogêneos.',
          'Histograma não revela valores individuais, só contagens por classe.',
        ],
      },
      {
        heading: '4. Setores e infográficos: composição e pictogramas',
        body: `O gráfico de setores reaparece aqui combinado a infográficos: cada fatia é uma fração do total, com percentual = ângulo ÷ 360°. Num infográfico sobre composição de beneficiários — aposentados 55%, pensionistas 35%, outros 10% — com total de 4.000, os valores são 2.200, 1.400 e 400. Se uma fatia vem só com o ângulo de 126°, ela vale 35% e, sobre 4.000, 1.400 casos. O procedimento é o mesmo do tópico de gráficos; o infográfico só acrescenta elementos visuais que não devem distrair da conta.

Pictogramas usam ícones repetidos: cada ícone vale uma quantidade indicada na legenda (por exemplo, cada figura = 500 beneficiários). O erro é contar ícones sem multiplicar pelo valor da legenda, ou tratar meio ícone como um inteiro: 7,5 ícones × 500 = 3.750. E quando o pictograma amplia o tamanho do ícone em vez de repetir, a área cresce com o quadrado da ampliação — dobrar altura e largura quadruplica a área para o dobro do valor, distorção visual clássica. Volte sempre à legenda e aos números.`,
        codeBlock: `Setor: % = ângulo ÷ 360° | 126° = 35% → 0,35 × 4.000 = 1.400
Pictograma: valor = nº de ícones × valor da legenda
7,5 ícones × 500 = 3.750`,
        keyPoints: [
          'Pictograma: ícones × valor da legenda, incluindo meios ícones.',
          'Ícone ampliado distorce pela área: volte aos números.',
        ],
      },
      {
        heading: '5. Frequências acumuladas e percentuais por classe',
        body: `Do histograma saem frequências relativas e acumuladas. No exemplo dos tempos de espera (15, 35, 30, 20 em 100 pessoas), as frequências relativas são 15%, 35%, 30% e 20%. A acumulada até 20 minutos é 15% + 35% = 50%; até 30 minutos, 80%. Perguntas como "que percentual esperou mais de 20 minutos?" respondem-se pelo complementar: 100% − 50% = 50% (ou somando 30% + 20%).

Com total diferente de 100, converta: se 240 pessoas foram observadas e 60 caíram na classe 10–20, a frequência relativa é 60 ÷ 240 = 25%. E o caminho inverso: classe com 25% de 240 são 60 pessoas. A FCC alterna dar frequências absolutas e pedir percentuais, ou dar percentuais e pedir absolutos, sempre com o total como ponte. Identifique o que está no gráfico e o que a pergunta pede antes de calcular.`,
        keyPoints: [
          'Frequência relativa = frequência da classe ÷ total.',
          'Acumulada soma as classes até o ponto indicado.',
          '"Mais de X" pode sair pelo complementar: 100% − acumulada até X.',
        ],
      },
      {
        heading: '6. Leitura crítica: fonte, recorte e o que não se conclui',
        body: `Infográficos de prova trazem fonte, período e população de referência — e as alternativas erradas costumam extrapolar esses limites: concluir sobre outro ano, outra região ou outro grupo que não o pesquisado. Um histograma de tempos de espera de um posto em março não descreve o ano inteiro nem os demais postos. A conclusão válida fica dentro do recorte mostrado.

Também confira se os percentuais somam 100% (arredondamentos à parte) e se as classes cobrem todo o intervalo sem buracos ou sobreposições: classes 0–10, 10–20, 20–30 cobrem de 0 a 30 sem repetir fronteiras, assumindo a convenção de que o limite superior pertence à classe seguinte. Se uma alternativa atribuir um valor exato a um indivíduo ("o maior tempo foi 38 minutos") a partir de um histograma cuja última classe é 30–40, ela inventa dado: só se sabe que houve casos entre 30 e 40.`,
        keyPoints: [
          'Conclusão válida respeita fonte, período e população.',
          'Histograma não revela valor exato de indivíduo.',
        ],
      },
    ],
    glossary: [
      { term: 'Histograma', definition: 'Gráfico de barras coladas com frequências de intervalos de classe de variável contínua.', example: 'Tempos de espera agrupados de 10 em 10 minutos.' },
      { term: 'Classe modal', definition: 'Intervalo com a maior frequência no histograma.', example: '10–20 minutos, com 35 pessoas.' },
      { term: 'Frequência relativa', definition: 'Frequência da classe dividida pelo total, em geral em %.', example: '60 de 240 = 25%.' },
      { term: 'Pictograma', definition: 'Gráfico que usa ícones repetidos, cada um valendo uma quantidade da legenda.', example: 'Cada ícone = 500 beneficiários.' },
    ],
    concreteExample: {
      title: 'Histograma de idades de beneficiários',
      scenario: 'Um histograma mostra as idades de 400 beneficiários: 20–40 anos: 40 pessoas; 40–60: 160; 60–80: 150; 80–100: 50. Pergunta-se: qual a classe modal, quantos têm menos de 60 anos e que percentual tem 60 anos ou mais?',
      resolution: 'Classe modal é a de maior frequência: 40–60 anos, com 160 pessoas. Menos de 60 anos: somam-se as classes 20–40 e 40–60: 40 + 160 = 200 pessoas. Com 60 anos ou mais: 150 + 50 = 200 pessoas, que sobre o total de 400 representam 200 ÷ 400 = 50%. Conferência: 40 + 160 + 150 + 50 = 400, o total informado. Repare que a distribuição é quase simétrica em torno dos 60 anos — metade abaixo, metade acima — e que nenhuma conclusão sobre idades exatas individuais pode ser tirada, apenas contagens por faixa.',
    },
    trap: 'Iscas da FCC: (1) ler altura como frequência quando as classes têm larguras diferentes (vale a área/densidade); (2) incluir a classe seguinte nas perguntas de "menos de X"; (3) contar ícones do pictograma sem multiplicar pelo valor da legenda; (4) atribuir valor exato a indivíduo a partir da classe do histograma; (5) extrapolar fonte, período ou população do infográfico. Defesas: conferir larguras e legenda, somar classes com atenção às fronteiras e concluir só dentro do recorte.',
    activities: [
      {
        id: 'iprev-rlm-graphs-a1', type: 'quiz',
        prompt: 'Um histograma de tempos de espera (minutos) de 200 pessoas mostra: 0–10: 30; 10–20: 70; 20–30: 60; 30–40: 40. O percentual de pessoas que esperaram menos de 20 minutos é:',
        options: ['50%', '65%', '15%', '35%'],
        correctIndex: 0,
        feedback: 'Menos de 20 minutos soma as classes 0–10 e 10–20: 30 + 70 = 100 pessoas. Sobre o total de 200: 100 ÷ 200 = 50%. O distrator 35% considera só a classe 10–20 (70 ÷ 200), esquecendo a primeira classe na soma acumulada.',
      },
      {
        id: 'iprev-rlm-graphs-a2', type: 'quiz',
        prompt: 'Em um infográfico, cada ícone de pessoa representa 250 beneficiários. Uma categoria é representada por 6,5 ícones. O número de beneficiários dessa categoria é:',
        options: ['1.500', '1.625', '1.750', '650'],
        correctIndex: 1,
        feedback: 'Valor = ícones × valor da legenda: 6,5 × 250 = 1.625 beneficiários. O meio ícone vale metade de 250, ou seja, 125, somado a 6 × 250 = 1.500. Ignorar o meio ícone ou a legenda são os erros plantados nas alternativas vizinhas.',
      },
      {
        id: 'iprev-rlm-graphs-a3', type: 'quiz',
        prompt: 'Um histograma tem classes de larguras diferentes: 0–10 com frequência 20 e 10–30 com frequência 30. Comparando as densidades de frequência, é correto afirmar que:',
        options: ['Não se pode comparar densidades.', 'A classe 10–30 é mais densa, pois tem maior frequência.', 'A classe 0–10 é mais densa: 2 por unidade contra 1,5.', 'As densidades são iguais.'],
        correctIndex: 2,
        feedback: 'Densidade = frequência ÷ largura: 0–10: 20 ÷ 10 = 2 por unidade; 10–30: 30 ÷ 20 = 1,5 por unidade. A primeira classe é mais densa, embora tenha frequência menor — com larguras diferentes, é a área da barra que representa a frequência.',
      },
      {
        id: 'iprev-rlm-graphs-a4', type: 'quiz',
        prompt: 'Um gráfico de setores sobre 2.400 processos mostra a fatia "em análise" com ângulo de 90° e a fatia "concluídos" com 50% do total. O número de processos nas demais situações é:',
        options: ['1.200', '400', '800', '600'],
        correctIndex: 3,
        feedback: 'Em análise: 90 ÷ 360 = 25% de 2.400 = 600. Concluídos: 50% de 2.400 = 1.200. Restantes: 2.400 − 600 − 1.200 = 600 processos (os outros 25%). O distrator 1.200 repete o valor dos concluídos para quem não completa a subtração do total.',
      },
    ],
  },
};
