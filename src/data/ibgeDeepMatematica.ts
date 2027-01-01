import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Matemática (MAT 1–14) para o IBGE Recenseador
 * (Censo Agro 2027, Edital 03/2026, Cesgranrio). Cada tópico ensina o
 * conceito do zero, com contas resolvidas passo a passo e atividades
 * de fixação próprias, com distratores baseados nos erros clássicos.
 */
export const IBGE_DEEP_MATEMATICA: IbgeDeepContentMap = {
  'ibge-rec-mat-01': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1. Naturais e as quatro operações sem medo',
        body: `Números naturais são os números de contagem: 0, 1, 2, 3, 4, ... (algumas bancas começam do 1; para a Cesgranrio, o essencial é operar bem com eles). As quatro operações são adição (juntar), subtração (tirar ou comparar), multiplicação (somar parcelas iguais) e divisão (repartir ou descobrir quantas vezes um número cabe em outro). Multiplicar 6 × 8 é somar o 6 oito vezes ou o 8 seis vezes: 48. Dividir 48 ÷ 6 pergunta "quantos grupos de 6 cabem em 48?": 8 grupos.

Na divisão, três nomes importam: dividendo (o que é repartido), divisor (em quantos grupos ou de que tamanho) e quociente (o resultado), além do resto quando a divisão não é exata. Em 50 ÷ 6, o quociente é 8 e o resto é 2, porque 8 × 6 = 48 e 50 − 48 = 2. A conferência é sempre: divisor × quociente + resto = dividendo, ou seja, 6 × 8 + 2 = 50. Se o resto for maior ou igual ao divisor, você parou cedo demais: ainda cabia mais um grupo.`,
        keyPoints: [
          'Divisão: divisor × quociente + resto = dividendo.',
          'O resto é sempre menor que o divisor.',
          'Multiplicação é soma de parcelas iguais; divisão é o caminho inverso.',
        ],
      },
      {
        heading: '2. Ordem das operações: quem resolve primeiro',
        body: `Quando uma expressão mistura operações, existe uma fila obrigatória: primeiro parênteses (depois colchetes e chaves), em seguida potências e raízes, depois multiplicações e divisões (na ordem em que aparecem, da esquerda para a direita) e por último adições e subtrações (também da esquerda para a direita). Ignorar essa fila é o erro número um de quem está fraco em matemática — e a Cesgranrio adora colocar uma expressão assim logo no início da prova.

Veja 3 + 4 × 5 − 6 ÷ 2. Primeiro as multiplicações e divisões: 4 × 5 = 20 e 6 ÷ 2 = 3. A expressão vira 3 + 20 − 3. Agora soma e subtração da esquerda para a direita: 3 + 20 = 23 e 23 − 3 = 20. Quem faz "na ordem em que lê" calcula (3 + 4) × 5 = 35 e erra. Com parênteses, eles mandam: (3 + 4) × 5 = 7 × 5 = 35 — os parênteses mudam o resultado de propósito.`,
        codeBlock: `3 + 4 × 5 − 6 ÷ 2
= 3 + 20 − 3        (multiplicação e divisão primeiro)
= 23 − 3 = 20       (soma e subtração depois)`,
        callout: 'Pegadinha clássica: resolver da esquerda para a direita sem respeitar a prioridade da multiplicação e da divisão.',
      },
      {
        heading: '3. Propriedades que encurtam a conta',
        body: `Três propriedades fazem você calcular de cabeça o que os outros fazem no papel. A comutativa diz que a ordem não altera soma nem produto: 7 + 15 = 15 + 7 e 4 × 9 = 9 × 4 — mas NÃO vale para subtração e divisão: 15 − 7 ≠ 7 − 15. A associativa permite reagrupar: (2 + 8) + 13 = 2 + (8 + 13); na prática, junte primeiro os números que formam dezenas redondas: 37 + 25 + 3 = (37 + 3) + 25 = 65. A distributiva liga multiplicação e soma: 6 × 13 = 6 × (10 + 3) = 60 + 18 = 78.

O elemento neutro da soma é o 0 (9 + 0 = 9) e o da multiplicação é o 1 (9 × 1 = 9). Multiplicar por 0 sempre dá 0, e dividir por 0 não existe. Essas propriedades aparecem disfarçadas em questões de "qual expressão tem o mesmo valor?" — reconhecer a distributiva evita fazer quatro contas completas.`,
        keyPoints: [
          'Comutativa e associativa: valem para soma e multiplicação, não para subtração/divisão.',
          'Distributiva: 6 × 13 = 6 × 10 + 6 × 3 = 78.',
          'Divisão por zero não existe; multiplicação por zero dá zero.',
        ],
      },
      {
        heading: '4. Múltiplos e divisores: os dois lados da mesma moeda',
        body: `Um múltiplo de um número é o resultado de multiplicá-lo por um natural: os múltiplos de 6 são 0, 6, 12, 18, 24, 30, ... (tabuada do 6). Um divisor de um número é quem o divide sem deixar resto: os divisores de 24 são 1, 2, 3, 4, 6, 8, 12 e 24, porque 24 ÷ 1 = 24, 24 ÷ 2 = 12, 24 ÷ 3 = 8, 24 ÷ 4 = 6 e daí em diante os pares se repetem ao contrário. Note a relação: se 24 é múltiplo de 6, então 6 é divisor de 24.

Para listar divisores sem esquecer nenhum, trabalhe em pares: teste 1, 2, 3, ... e anote o parceiro. Para 36: 1×36, 2×18, 3×12, 4×9, 6×6 — pare quando os pares começam a se repetir. Divisores de 36: 1, 2, 3, 4, 6, 9, 12, 18, 36 (nove divisores). Número primo é o que tem exatamente dois divisores: 1 e ele mesmo (2, 3, 5, 7, 11, 13...). O 1 não é primo, e o 2 é o único primo par.`,
        keyPoints: [
          'Múltiplos: infinitos (tabuada). Divisores: finitos (pares que multiplicam o número).',
          'Primo = exatamente 2 divisores. O 1 não é primo; o 2 é o único primo par.',
        ],
      },
      {
        heading: '5. Critérios de divisibilidade: teste sem dividir',
        body: `Critérios de divisibilidade dizem se a divisão é exata só olhando o número. Por 2: termina em 0, 2, 4, 6 ou 8. Por 5: termina em 0 ou 5. Por 10: termina em 0. Por 3: a soma dos algarismos é múltiplo de 3 — 4.725: 4 + 7 + 2 + 5 = 18, que é múltiplo de 3, logo 4.725 é divisível por 3 (4.725 ÷ 3 = 1.575). Por 9: a soma dos algarismos é múltiplo de 9 — no mesmo 4.725, a soma 18 é múltiplo de 9, então também é divisível por 9 (4.725 ÷ 9 = 525).

Por 4: os dois últimos algarismos formam número divisível por 4 — 1.316 termina em 16, e 16 ÷ 4 = 4, logo 1.316 ÷ 4 = 329. Por 6: divisível por 2 E por 3 ao mesmo tempo. Por exemplo, 738 é par e 7 + 3 + 8 = 18 (múltiplo de 3), então 738 ÷ 6 = 123. Esses critérios aceleram a simplificação de frações e a fatoração, que vêm a seguir.`,
        codeBlock: `Divisível por 3 ou 9 → some os algarismos
4.725 → 4+7+2+5 = 18 → divisível por 3 e por 9
Divisível por 6 → par E divisível por 3`,
      },
      {
        heading: '6. MDC e MMC: quando usar cada um',
        body: `O MDC (máximo divisor comum) é o maior número que divide dois ou mais números ao mesmo tempo. Ele aparece quando você quer repartir em grupos iguais os maiores possíveis, cortar em pedaços iguais os maiores possíveis. Para MDC(36, 48): divisores de 36 são 1, 2, 3, 4, 6, 9, 12, 18, 36; divisores de 48 são 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Os comuns são 1, 2, 3, 4, 6, 12 — o maior é 12. Logo, 36 e 48 podem ser repartidos em grupos de até 12 sem sobra.

O MMC (mínimo múltiplo comum) é o menor múltiplo que dois números têm em comum (sem contar o zero). Ele aparece em encontros que se repetem: dois ônibus que saem a cada 12 e 18 minutos voltam a sair juntos no MMC. Múltiplos de 12: 12, 24, 36, 48... Múltiplos de 18: 18, 36, 54... O primeiro comum é 36, logo MMC(12, 18) = 36. Um atalho útil: MDC × MMC = produto dos números. Confira: MDC(12, 18) = 6 e 6 × 36 = 216 = 12 × 18. Se a sua conta não fechar essa igualdade, errou em algum lugar.`,
        keyPoints: [
          'MDC: repartir/cortar no maior tamanho igual possível.',
          'MMC: próximo encontro de ciclos que se repetem.',
          'Conferência: MDC(a,b) × MMC(a,b) = a × b.',
        ],
        callout: 'A banca troca os papéis: problema de "maior grupo sem sobra" é MDC, mesmo que o enunciado fale em "juntar". Problema de "daqui a quanto tempo coincidem" é MMC.',
      },
    ],
    glossary: [
      { term: 'Múltiplo', definition: 'Resultado de multiplicar um número por um natural.', example: 'Múltiplos de 7: 0, 7, 14, 21, 28...' },
      { term: 'Divisor', definition: 'Número que divide outro sem deixar resto.', example: '8 é divisor de 40 porque 40 ÷ 8 = 5.' },
      { term: 'Número primo', definition: 'Número maior que 1 com exatamente dois divisores: 1 e ele mesmo.', example: '13 é primo; 15 não é (divisível por 3 e 5).' },
      { term: 'MDC', definition: 'Maior divisor comum a dois ou mais números.', example: 'MDC(36, 48) = 12.' },
      { term: 'MMC', definition: 'Menor múltiplo comum (diferente de zero) de dois ou mais números.', example: 'MMC(12, 18) = 36.' },
    ],
    concreteExample: {
      title: 'Grupos iguais sem sobra no posto censitário',
      scenario: 'Um supervisor precisa montar equipes com 36 recenseadores e 48 formulários de um tipo especial, de modo que cada equipe tenha o mesmo número de recenseadores e o mesmo número de formulários, usando tudo sem sobra e com o maior número possível de equipes. Quantas equipes serão formadas?',
      resolution: `Passo 1 — reconheça o tipo: repartir duas quantidades em grupos iguais, o maior número de grupos possível, é problema de MDC. Passo 2 — calcule MDC(36, 48). Divisores comuns de 36 e 48: 1, 2, 3, 4, 6, 12. O maior é 12. Passo 3 — interprete: serão 12 equipes. Cada uma terá 36 ÷ 12 = 3 recenseadores e 48 ÷ 12 = 4 formulários. Verificação: 12 × 3 = 36 e 12 × 4 = 48 — usou tudo, sem sobra, e nenhum número maior que 12 divide 36 e 48 ao mesmo tempo.`,
    },
    trap: 'A Cesgranrio mistura MDC e MMC no mesmo enunciado e oferece o outro como alternativa. Pergunte-se: "estou repartindo algo que já existe (MDC) ou esperando ciclos coincidirem (MMC)?" Repartir 36 e 48 dá 12 equipes; quem calcula MMC(36, 48) = 144 encontra uma alternativa pronta esperando o erro.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-01-1',
        type: 'quiz',
        prompt: 'O valor da expressão 3 + 4 × 5 − 6 ÷ 2 é:',
        options: ['32', '20', '17', '14'],
        correctIndex: 1,
        feedback: 'Resolução: multiplicação e divisão primeiro: 4 × 5 = 20 e 6 ÷ 2 = 3. Fica 3 + 20 − 3 = 20. Erros: 32 vem de fazer (3 + 4) × 5 − 3, ignorando a prioridade; 17 vem de esquecer a divisão e fazer 3 + 20 − 6; 14 vem de somar tudo na ordem de leitura com sinais trocados.',
      },
      {
        id: 'fix-ibge-rec-mat-01-2',
        type: 'quiz',
        prompt: 'Um supervisor quer repartir 36 questionários e 48 mapas em pacotes iguais, sem sobra, usando a maior quantidade possível de pacotes. O número de pacotes é o MDC de 36 e 48, que vale:',
        options: ['6', '24', '12', '144'],
        correctIndex: 2,
        feedback: 'Resolução: divisores de 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Divisores de 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Comuns: 1, 2, 3, 4, 6, 12; o maior é 12. Erros: 6 é um divisor comum, mas não o maior; 24 divide 48, mas não divide 36; 144 é o MMC, a troca clássica de conceito.',
      },
      {
        id: 'fix-ibge-rec-mat-01-3',
        type: 'quiz',
        prompt: 'Dois ônibus saem do terminal a cada 12 minutos e a cada 18 minutos, respectivamente. Se saíram juntos às 8h, voltarão a sair juntos depois de:',
        options: ['6 minutos', '24 minutos', '72 minutos', '36 minutos'],
        correctIndex: 3,
        feedback: 'Resolução: é o MMC de 12 e 18. Múltiplos de 12: 12, 24, 36, 48... Múltiplos de 18: 18, 36, 54... Primeiro comum: 36 minutos. Erros: 6 é o MDC (troca de conceito); 24 é múltiplo de 12, mas não de 18; 72 é múltiplo comum, mas não o menor.',
      },
      {
        id: 'fix-ibge-rec-mat-01-4',
        type: 'quiz',
        prompt: 'O maior número natural menor que 100 que é divisível por 6 e por 8 ao mesmo tempo é:',
        options: ['96', '88', '98', '72'],
        correctIndex: 0,
        feedback: 'Resolução: divisível por 6 e por 8 significa múltiplo do MMC(6, 8) = 24. Múltiplos de 24: 24, 48, 72, 96, 120... O maior abaixo de 100 é 96 (96 ÷ 6 = 16 e 96 ÷ 8 = 12). Erros: 88 é divisível por 8, mas não por 6; 98 não é divisível por nenhum dos dois; 72 é múltiplo de 24, mas não é o maior abaixo de 100.',
      },
    ],
  },
  'ibge-rec-mat-02': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Traduzir o enunciado: cada palavra vira uma operação',
        body: `Problema com números naturais é, antes de tudo, leitura. Algumas expressões denunciam a operação: "ao todo", "juntos", "soma" pedem adição; "a mais que", "a menos que", "diferença", "quanto falta" pedem subtração; "cada um", "por grupo", "fileiras de" com total desconhecido pedem multiplicação; "repartir igualmente", "quantos grupos", "quantos cabem" pedem divisão. Mas cuidado: a palavra sozinha não decide — quem decide é a relação entre o que você sabe e o que a pergunta pede.

Exemplo: "Cada uma das 6 equipes visitou 8 unidades. Quantas unidades foram visitadas ao todo?" Total desconhecido, grupos iguais: 6 × 8 = 48. Já "48 unidades foram visitadas por 6 equipes, igualmente. Quantas cada equipe visitou?" Agora o total é conhecido e falta o tamanho do grupo: 48 ÷ 6 = 8. Mesmos números, operações opostas. Antes de calcular, diga em voz alta: "o que eu procuro é o total, a parte ou o número de grupos?"`,
        keyPoints: [
          'Total desconhecido com grupos iguais → multiplicação.',
          'Total conhecido, falta a parte ou o nº de grupos → divisão.',
          '"Quanto falta / diferença" → subtração.',
        ],
      },
      {
        heading: '2. Problemas em duas etapas: monte a fila de contas',
        body: `A maioria das questões da Cesgranrio tem duas ou três etapas: primeiro calcule uma quantidade intermediária, depois use esse resultado. O erro típico é parar na primeira conta e marcar o valor intermediário, que a banca coloca como alternativa. Exemplo: "7 equipes deveriam visitar 36 estabelecimentos cada uma, mas 18 visitas foram canceladas. Quantas visitas foram realizadas?" Etapa 1: total previsto 7 × 36 = 252. Etapa 2: 252 − 18 = 234 visitas realizadas. A alternativa 252 está lá esperando quem parou no meio.

Estratégia: sublinhe a pergunta final e escreva o plano em uma linha antes de calcular: "previsto − canceladas". Só depois faça as contas. Se o plano tem duas operações e você fez uma, ainda não terminou.`,
        codeBlock: `Previsto: 7 × 36 = 252 visitas
Realizadas: 252 − 18 = 234 visitas`,
        callout: 'A alternativa mais tentadora costuma ser o resultado da primeira etapa. Confira se você respondeu à pergunta final, não à intermediária.',
      },
      {
        heading: '3. Divisão com resto: o resto também é resposta',
        body: `Nem toda divisão é exata, e em problema de verdade o resto tem significado. "250 mudas serão plantadas em fileiras de 18. Quantas fileiras completas e quantas mudas sobram?" Divida: 250 ÷ 18. Como 13 × 18 = 234 e 14 × 18 = 252 (passa de 250), são 13 fileiras completas e sobram 250 − 234 = 16 mudas. Verificação: 13 × 18 + 16 = 234 + 16 = 250, e o resto 16 é menor que o divisor 18, como deve ser.

Às vezes a pergunta exige arredondar para cima: "840 formulários serão guardados em caixas de 35. Quantas caixas são necessárias?" 840 ÷ 35 = 24 exatas. Mas se fossem 850 formulários, 850 ÷ 35 = 24 com resto 10 — e essas 10 também precisam de caixa, logo são 25 caixas. Pergunte: "o resto pode ficar de fora ou precisa ser acomodado?" Ônibus, caixas e viagens quase sempre pedem uma unidade a mais.`,
        keyPoints: [
          'Resto = dividendo − (divisor × quociente); sempre menor que o divisor.',
          'Se o resto precisa ser acomodado (caixas, ônibus), some 1 ao quociente.',
        ],
      },
      {
        heading: '4. Comparação e diferença: quem tem mais, quanto a mais',
        body: `"Quanto a mais" é subtração entre o maior e o menor. Se o município A registrou 1.248 estabelecimentos e o B registrou 876, A tem 1.248 − 876 = 372 a mais que B. Faça a conta com calma alinhando as ordens: 1.248 − 876. Unidades: 8 − 6 = 2. Dezenas: 4 − 7 não dá, empresta 1 centena: 14 − 7 = 7. Centenas: restaram 1 (eram 2, emprestou 1): 1 − 8 não dá, empresta 1 milhar: 11 − 8 = 3. Milhares: 0. Resultado: 372. Confira somando de volta: 876 + 372 = 1.248. ✓

Cuidado com a comparação invertida: "B tem quantos a menos que A?" é a mesma conta, 372. E "quantas vezes mais" já não é diferença, é divisão: 1.200 é quantas vezes 300? 1.200 ÷ 300 = 4 vezes. Diferença responde "quanto a mais" (subtração); razão responde "quantas vezes" (divisão). A banca troca as duas expressões de propósito.`,
        callout: '"Quanto a mais" = subtração. "Quantas vezes mais" = divisão. São perguntas diferentes com respostas diferentes.',
      },
      {
        heading: '5. Estimar antes, conferir depois',
        body: `Antes de calcular, estime a ordem de grandeza: 7 × 36 está perto de 7 × 40 = 280, então um resultado como 2.520 ou 25 está certamente errado. Depois de calcular, confira pela operação inversa: se 840 ÷ 35 = 24, então 24 × 35 deve dar 840 (24 × 30 = 720, 24 × 5 = 120, 720 + 120 = 840 ✓). Se a soma deu 234, subtraia uma parcela e veja se volta a outra.

Também confira a unidade da resposta: a pergunta pede "quantas caixas", a resposta é número de caixas, não de formulários. E pergunte se o resultado faz sentido no contexto: ninguém visita −5 estabelecimentos nem usa meia caixa quando a pergunta é quantas caixas comprar. Trinta segundos de conferência salvam a questão inteira.`,
        keyPoints: [
          'Estime arredondando: 7 × 36 ≈ 280, não 2.520.',
          'Confira pela operação inversa e pela unidade pedida.',
        ],
      },
    ],
    glossary: [
      { term: 'Total', definition: 'Quantidade inteira, soma de todas as partes.', example: '6 equipes × 8 visitas = 48 visitas no total.' },
      { term: 'Diferença', definition: 'Resultado de subtrair o menor do maior; responde "quanto a mais".', example: '1.248 − 876 = 372 de diferença.' },
      { term: 'Resto', definition: 'O que sobra numa divisão não exata; menor que o divisor.', example: '250 ÷ 18 = 13, resto 16.' },
      { term: 'Estimativa', definition: 'Cálculo aproximado com números redondos para prever a ordem de grandeza.', example: '7 × 36 ≈ 7 × 40 = 280.' },
    ],
    concreteExample: {
      title: 'Caixas de formulários para o posto',
      scenario: 'Um posto censitário recebeu 840 formulários que serão guardados em caixas com capacidade para 35 formulários cada. Quantas caixas serão necessárias?',
      resolution: `Passo 1 — identifique: total conhecido (840), tamanho do grupo conhecido (35), procura-se o número de grupos: divisão. Passo 2 — calcule 840 ÷ 35. Simplifique dividindo os dois por 5: 168 ÷ 7 = 24. Passo 3 — verifique se há resto: 24 × 35 = 840, resto zero, então não é preciso caixa extra. Resposta: 24 caixas. Verificação pela inversa: 24 × 35 = 24 × 30 + 24 × 5 = 720 + 120 = 840 ✓. Estimativa: 35 × 20 = 700 e 35 × 25 = 875, logo a resposta entre 20 e 25 faz sentido.`,
    },
    trap: 'A Cesgranrio coloca o resultado da primeira etapa entre as alternativas e muda a pergunta no fim do enunciado ("quantas restaram?", "quantas faltam?"). Quem calcula o total e marca sem reler a pergunta cai. Releia sempre a última frase antes de marcar.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-02-1',
        type: 'quiz',
        prompt: 'Sete equipes deveriam visitar 36 estabelecimentos cada uma, mas 18 visitas foram canceladas. Quantas visitas foram efetivamente realizadas?',
        options: ['252', '270', '234', '216'],
        correctIndex: 2,
        feedback: 'Resolução em duas etapas: total previsto 7 × 36 = 252; realizadas 252 − 18 = 234. Erros: 252 é só a primeira etapa (parou no meio); 270 soma as canceladas em vez de subtrair (252 + 18); 216 é 6 × 36, como se uma equipe inteira tivesse sido cancelada.',
      },
      {
        id: 'fix-ibge-rec-mat-02-2',
        type: 'quiz',
        prompt: 'Um posto recebeu 840 formulários para guardar em caixas de 35 formulários cada. Quantas caixas serão necessárias?',
        options: ['20', '28', '805', '24'],
        correctIndex: 3,
        feedback: 'Resolução: número de grupos = 840 ÷ 35. Dividindo os dois por 5: 168 ÷ 7 = 24 caixas, sem resto (24 × 35 = 840). Erros: 20 e 28 são estimativas sem conta exata; 805 é 840 − 35, subtração no lugar da divisão.',
      },
      {
        id: 'fix-ibge-rec-mat-02-3',
        type: 'quiz',
        prompt: 'O município A registrou 1.248 estabelecimentos agropecuários e o município B registrou 876. Quantos estabelecimentos A registrou a mais que B?',
        options: ['372', '2.124', '432', '362'],
        correctIndex: 0,
        feedback: 'Resolução: "quanto a mais" é diferença: 1.248 − 876 = 372. Confira: 876 + 372 = 1.248 ✓. Erros: 2.124 é a soma dos dois; 432 e 362 são erros de empréstimo na subtração (esquecer de diminuir a ordem seguinte ao emprestar).',
      },
      {
        id: 'fix-ibge-rec-mat-02-4',
        type: 'quiz',
        prompt: 'Um produtor vai plantar 250 mudas em fileiras completas de 18 mudas. Quantas fileiras completas ele forma e quantas mudas sobram?',
        options: ['14 fileiras e sobram 2', '13 fileiras e sobram 16', '12 fileiras e sobram 34', '13 fileiras e sobram 6'],
        correctIndex: 1,
        feedback: 'Resolução: 13 × 18 = 234 e 14 × 18 = 252 > 250, logo são 13 fileiras completas e sobram 250 − 234 = 16 mudas. Verificação: 13 × 18 + 16 = 250 ✓ e o resto 16 < 18. Erros: 14 fileiras exigiriam 252 mudas; resto 34 é impossível porque é maior que o divisor 18 (cabia outra fileira); resto 6 é erro de conta em 250 − 234.',
      },
    ],
  },
  'ibge-rec-mat-03': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Para que servem os números negativos',
        body: `Inteiros são os naturais mais os negativos: ..., −3, −2, −1, 0, 1, 2, 3, ... Eles aparecem onde existe um ponto de referência e dois sentidos: temperatura abaixo de zero (−4 °C), saldo devedor (−R$ 200), altitude abaixo do nível do mar, variação negativa de produção. O sinal indica o sentido; o número indica a distância até o zero. Essa distância chama-se módulo ou valor absoluto: |−7| = 7 e |7| = 7.

Na reta numérica, os números crescem da esquerda para a direita. Por isso −2 é MAIOR que −5 (está mais à direita, mais perto do zero), embora 5 seja maior que 2 em módulo. Pense em temperatura: −2 °C é mais quente que −5 °C. E em dívida: dever 2 é melhor que dever 5. Ordenando: −8 < −3 < 0 < 4 < 9.`,
        keyPoints: [
          'Módulo é a distância até o zero: |−7| = 7.',
          'Entre negativos, o maior é o de menor módulo: −2 > −5.',
        ],
        callout: 'Comparar negativos como se fossem positivos (−8 > −3 "porque 8 > 3") é o erro clássico. Na reta, quem está à direita é maior.',
      },
      {
        heading: '2. Somar e subtrair inteiros: pense em saldo',
        body: `Somar um positivo é ganhar; somar um negativo é perder. Calcule −8 + 15: você devia 8 e ganhou 15; paga a dívida e sobram 7, logo −8 + 15 = +7. Regra prática para sinais diferentes: subtraia os módulos (15 − 8 = 7) e fique com o sinal do maior módulo (positivo). Para sinais iguais, some os módulos e conserve o sinal: −6 + (−9) = −15 (devia 6, perdeu mais 9).

Subtrair é somar o oposto: a − b = a + (−b). Assim, 5 − 12 = 5 + (−12) = −7. E −4 − (−9) = −4 + 9 = +5: tirar uma dívida de 9 melhora seu saldo em 9. O sinal de menos antes de parênteses troca o sinal de dentro: −(−9) = +9. Exemplo completo: −8 + 15 − 6. Da esquerda para a direita: −8 + 15 = 7; 7 − 6 = 1.`,
        codeBlock: `Sinais iguais: some os módulos, conserve o sinal  (−6) + (−9) = −15
Sinais diferentes: subtraia os módulos, sinal do maior  −8 + 15 = +7
Subtrair = somar o oposto  −4 − (−9) = −4 + 9 = +5`,
      },
      {
        heading: '3. Multiplicar e dividir: a regra dos sinais',
        body: `Na multiplicação e na divisão, a regra é uma só: sinais iguais dão resultado positivo; sinais diferentes dão resultado negativo. Então (+6) × (+4) = 24, (−6) × (−4) = 24, (+6) × (−4) = −24 e (−6) × (+4) = −24. Na divisão é idêntico: (−36) ÷ 4 = −9, (−36) ÷ (−4) = 9, 36 ÷ (−4) = −9.

Por que menos com menos dá mais? Pense em tirar dívidas: retirar 4 dívidas de 6 reais melhora o saldo em 24: (−4) × (−6) = +24. Na prática, decore a tabela e aplique sem hesitar. Atenção: essa regra é da multiplicação/divisão. Na soma, −6 + (−4) = −10, e não +10. Misturar as duas regras é a pegadinha mais comum do tópico.`,
        keyPoints: [
          'Multiplicação/divisão: iguais → positivo; diferentes → negativo.',
          'Soma de dois negativos continua negativa: −6 + (−4) = −10.',
        ],
        callout: '"Menos com menos dá mais" só vale multiplicando e dividindo. Somando, dois negativos dão um negativo maior em módulo.',
      },
      {
        heading: '4. Expressões com inteiros e parênteses',
        body: `A ordem das operações continua valendo, agora com sinais. Calcule (−6) × (−4) + (−18). Primeiro a multiplicação: (−6) × (−4) = +24. Depois a soma: 24 + (−18) = 24 − 18 = 6. Outro: −36 ÷ 4 − (−5). Divisão primeiro: −36 ÷ 4 = −9. Depois −9 − (−5) = −9 + 5 = −4. Repare nos dois sinais seguidos "− (−5)": viram soma.

Com parênteses: 3 × (−2 + 7) − 10. Dentro dos parênteses: −2 + 7 = 5. Multiplicação: 3 × 5 = 15. Subtração: 15 − 10 = 5. Escreva cada etapa em uma linha; tentar fazer tudo de cabeça com sinais é onde o erro mora.`,
        codeBlock: `(−6) × (−4) + (−18) = +24 − 18 = 6
−36 ÷ 4 − (−5) = −9 + 5 = −4`,
      },
      {
        heading: '5. Variações: subir e descer a partir de um ponto',
        body: `Problemas de variação são somas de inteiros disfarçadas. "A temperatura era −4 °C, subiu 9 graus e depois caiu 7. Qual a temperatura final?" Subir é somar, cair é subtrair: −4 + 9 − 7. Primeiro −4 + 9 = 5; depois 5 − 7 = −2 °C. O mesmo raciocínio vale para saldo bancário, estoque (entrada positiva, saída negativa) e produção (aumento positivo, queda negativa).

Também aparece a variação total entre dois valores: de −3 para +8, a variação é 8 − (−3) = 11. Ou seja, para ir de um número a outro, subtraia o inicial do final. Se a produção caiu de 50 para 38 toneladas, a variação é 38 − 50 = −12 toneladas — o sinal negativo já diz que foi queda.`,
        keyPoints: [
          'Subir/ganhar = somar; cair/perder = subtrair.',
          'Variação = valor final − valor inicial (o sinal indica o sentido).',
        ],
      },
    ],
    glossary: [
      { term: 'Número inteiro', definition: 'Natural, zero ou negativo: ..., −2, −1, 0, 1, 2, ...', example: '−7, 0 e 12 são inteiros.' },
      { term: 'Módulo', definition: 'Distância do número até o zero na reta numérica.', example: '|−9| = 9.' },
      { term: 'Oposto', definition: 'Número com mesmo módulo e sinal trocado.', example: 'O oposto de −5 é +5.' },
      { term: 'Reta numérica', definition: 'Linha onde os números crescem da esquerda para a direita, com o zero no meio.', example: '−3 está à esquerda de 0; 4 está à direita.' },
    ],
    concreteExample: {
      title: 'Saldo da conta do produtor',
      scenario: 'Um produtor tinha saldo de −R$ 350 (devendo). Ele depositou R$ 900 da venda da colheita e depois pagou uma conta de R$ 720. Qual o saldo final?',
      resolution: `Passo 1 — traduza: saldo inicial −350, depósito +900, pagamento −720. Passo 2 — calcule em etapas: −350 + 900 = +550 (pagou a dívida de 350 e sobraram 550). Passo 3: 550 − 720 = −170. Resposta: saldo de −R$ 170, ou seja, voltou a dever R$ 170. Verificação: somando tudo, −350 + 900 − 720 = 550 − 720 = −170 ✓. Faz sentido: entrou 900, saiu 720, líquido +180; partindo de −350, chega-se a −170.`,
    },
    trap: 'A banca mistura soma e multiplicação de negativos na mesma expressão para você aplicar "menos com menos dá mais" onde não deve. Em (−6) + (−4) o resultado é −10; em (−6) × (−4) é +24. Identifique a operação antes de decidir o sinal.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-03-1',
        type: 'quiz',
        prompt: 'O valor de −8 + 15 − 6 é:',
        options: ['−1', '13', '1', '−29'],
        correctIndex: 2,
        feedback: 'Resolução: −8 + 15 = +7 (subtrai os módulos, sinal do maior). Depois 7 − 6 = 1. Erros: −1 inverte o sinal final; 13 ignora o sinal do −6 (7 + 6); −29 soma todos os módulos como negativos (8 + 15 + 6).',
      },
      {
        id: 'fix-ibge-rec-mat-03-2',
        type: 'quiz',
        prompt: 'O valor de (−6) × (−4) + (−18) é:',
        options: ['−42', '6', '42', '−6'],
        correctIndex: 1,
        feedback: 'Resolução: multiplicação primeiro, sinais iguais dão positivo: (−6) × (−4) = +24. Depois 24 + (−18) = 24 − 18 = 6. Erros: −42 trata o produto como −24 e soma −18; 42 soma 24 + 18 ignorando o sinal; −6 acerta o produto mas erra a soma final.',
      },
      {
        id: 'fix-ibge-rec-mat-03-3',
        type: 'quiz',
        prompt: 'Numa madrugada, a temperatura era de −4 °C. Pela manhã subiu 9 graus e à tarde caiu 7 graus. A temperatura final foi de:',
        options: ['2 °C', '12 °C', '−20 °C', '−2 °C'],
        correctIndex: 3,
        feedback: 'Resolução: −4 + 9 − 7. Primeiro −4 + 9 = 5; depois 5 − 7 = −2 °C. Erros: 2 °C perde o sinal; 12 °C soma a queda em vez de subtrair (−4 + 9 + 7); −20 °C subtrai tudo (−4 − 9 − 7).',
      },
      {
        id: 'fix-ibge-rec-mat-03-4',
        type: 'quiz',
        prompt: 'O valor de −36 ÷ 4 − (−5) é:',
        options: ['−4', '−14', '4', '14'],
        correctIndex: 0,
        feedback: 'Resolução: divisão primeiro, sinais diferentes dão negativo: −36 ÷ 4 = −9. Depois −9 − (−5) = −9 + 5 = −4. Erros: −14 faz −9 − 5, sem trocar o sinal do parênteses; 4 e 14 perdem o sinal do quociente.',
      },
    ],
  },
  'ibge-rec-mat-04': {
    readTimeMin: 18,
    sections: [
      {
        heading: '1. O que é uma fração, sem mistério',
        body: `Fração é uma divisão indicada e também uma parte de um todo. Em 3/4, o denominador (4, embaixo) diz em quantas partes iguais o todo foi dividido, e o numerador (3, em cima) diz quantas dessas partes foram tomadas. Se uma pizza foi cortada em 4 fatias iguais e você pegou 3, pegou 3/4 da pizza. O denominador nunca pode ser zero.

Frações equivalentes representam a mesma quantidade com números diferentes: 1/2 = 2/4 = 3/6 = 50/100. Você obtém uma equivalente multiplicando (ou dividindo) numerador e denominador pelo mesmo número. Simplificar é o caminho inverso: dividir os dois pelo maior divisor comum. 18/24: ambos divisíveis por 6, logo 18/24 = 3/4. Fração irredutível é a que não simplifica mais, como 3/4 e 5/7. Simplifique sempre que possível — números menores, contas mais fáceis e a resposta da prova quase sempre está na forma simplificada.`,
        keyPoints: [
          'Denominador = em quantas partes o todo foi dividido; numerador = quantas foram tomadas.',
          'Simplificar: divida numerador e denominador pelo mesmo número.',
          '18/24 = 3/4 (dividiu os dois por 6).',
        ],
      },
      {
        heading: '2. Somar e subtrair: denominadores iguais primeiro',
        body: `Só se somam frações com o mesmo denominador, porque só dá para juntar pedaços do mesmo tamanho. Com denominadores iguais, some os numeradores e conserve o denominador: 2/7 + 3/7 = 5/7. Com denominadores diferentes, primeiro transforme em equivalentes com denominador comum — o MMC dos denominadores. Para 3/4 + 2/5: MMC(4, 5) = 20. Converta: 3/4 = 15/20 (multiplicou por 5) e 2/5 = 8/20 (multiplicou por 4). Some: 15/20 + 8/20 = 23/20, que é maior que 1 (equivale a 1 inteiro e 3/20).

Na subtração é igual: 5/6 − 1/4. MMC(6, 4) = 12. 5/6 = 10/12 e 1/4 = 3/12. Resultado: 10/12 − 3/12 = 7/12. O erro clássico é somar numerador com numerador e denominador com denominador: 3/4 + 2/5 viraria 5/9, que é até menor que 3/4 sozinho — impossível ao somar algo positivo. Use esse teste de bom senso para se proteger.`,
        codeBlock: `3/4 + 2/5 → denominador comum 20
3/4 = 15/20   e   2/5 = 8/20
15/20 + 8/20 = 23/20`,
        callout: 'Somar denominadores (3/4 + 2/5 = 5/9) é o erro mais comum em frações. Denominador comum primeiro, sempre.',
      },
      {
        heading: '3. Multiplicar e dividir frações',
        body: `Multiplicar é direto: numerador vezes numerador, denominador vezes denominador. 2/3 × 3/5 = 6/15, que simplifica dividindo por 3: 2/5. Antes de multiplicar, cancele fatores comuns entre qualquer numerador e qualquer denominador: em 4/9 × 3/8, o 4 cancela com o 8 (vira 1 e 2) e o 3 cancela com o 9 (vira 1 e 3), restando 1/6. Cancelar antes evita números grandes.

Dividir frações é multiplicar pela inversa da segunda: 7/8 ÷ 7/4 = 7/8 × 4/7. Cancelando o 7 com o 7 e o 4 com o 8: 1/2. Faz sentido: quantas vezes 7/4 (que é 1,75) cabe em 7/8 (0,875)? Meia vez. Guarde a frase: "na divisão, conserva a primeira e inverte a segunda". Quem inverte a primeira, ou multiplica direto sem inverter, encontra distratores prontos nas alternativas.`,
        keyPoints: [
          'Multiplicação: cima × cima, baixo × baixo (cancele antes).',
          'Divisão: conserva a primeira, inverte a segunda e multiplica.',
        ],
      },
      {
        heading: '4. Fração de uma quantidade: o uso mais cobrado',
        body: `"3/4 de 20 registros" significa dividir 20 em 4 partes iguais e tomar 3: 20 ÷ 4 = 5 por parte, 3 × 5 = 15 registros. A conta direta é multiplicar: 3/4 × 20 = 60/4 = 15. A palavra "de" em matemática quase sempre indica multiplicação. Outro exemplo: 5/6 de 240 estabelecimentos: 240 ÷ 6 = 40; 5 × 40 = 200. Ou direto: 5 × 240 = 1.200; 1.200 ÷ 6 = 200.

O caminho inverso também cai: "15 registros correspondem a 3/4 do total; qual é o total?" Se 3 partes valem 15, cada parte vale 5, e o total (4 partes) vale 20. Em conta: 15 ÷ 3 × 4 = 20. Identifique se a fração age sobre um total conhecido (multiplique) ou se o valor dado já é a parte (divida pelo numerador e multiplique pelo denominador).`,
        codeBlock: `5/6 de 240 → 240 ÷ 6 = 40 por parte → 5 × 40 = 200
Inverso: 15 é 3/4 do total → 15 ÷ 3 = 5 por parte → 4 × 5 = 20`,
      },
      {
        heading: '5. Decimais: frações com denominador 10, 100, 1000',
        body: `Todo decimal é uma fração disfarçada: 0,7 = 7/10; 0,25 = 25/100 = 1/4; 1,75 = 175/100 = 7/4. E toda fração vira decimal dividindo numerador por denominador: 3/4 = 3 ÷ 4 = 0,75; 1/3 = 0,333... (dízima periódica). As equivalências que você deve saber de cor: 1/2 = 0,5; 1/4 = 0,25; 3/4 = 0,75; 1/5 = 0,2; 1/10 = 0,1; 1/8 = 0,125.

Nas operações com decimais, alinhe a vírgula na soma e subtração: 2,5 + 1,75 = 4,25. Na multiplicação, multiplique como inteiros e conte as casas decimais dos dois fatores: 2,5 × 0,4: 25 × 4 = 100, com duas casas decimais no total (uma de cada fator) → 1,00 = 1. Assim, 2,5 × 0,4 + 1,75 = 1 + 1,75 = 2,75. Na divisão, iguale as casas multiplicando os dois por 10, 100...: 4,8 ÷ 0,6 = 48 ÷ 6 = 8.`,
        keyPoints: [
          '1/2 = 0,5; 1/4 = 0,25; 3/4 = 0,75; 1/5 = 0,2; 1/8 = 0,125.',
          'Multiplicar decimais: conte o total de casas decimais dos fatores.',
        ],
      },
      {
        heading: '6. Comparar frações: qual é maior?',
        body: `Para comparar frações de denominadores diferentes, iguale os denominadores ou transforme em decimais. Qual é maior, 5/8 ou 2/3? Denominador comum 24: 5/8 = 15/24 e 2/3 = 16/24, logo 2/3 é maior. Em decimal: 5/8 = 0,625 e 2/3 ≈ 0,667, mesma conclusão. Outro atalho: com numeradores iguais, maior denominador significa pedaços menores, fração menor: 1/5 < 1/3. Com denominadores iguais, maior numerador vence: 7/9 > 5/9.

Em problemas de prova, comparar aparece como "qual município concluiu a maior fração das visitas?" — cada um com seu total. Transforme tudo para decimal ou para o mesmo denominador antes de decidir; comparar só os numeradores é a armadilha.`,
      },
    ],
    glossary: [
      { term: 'Numerador', definition: 'Número de cima da fração: quantas partes foram tomadas.', example: 'Em 3/4, o numerador é 3.' },
      { term: 'Denominador', definition: 'Número de baixo: em quantas partes iguais o todo foi dividido.', example: 'Em 3/4, o denominador é 4.' },
      { term: 'Fração equivalente', definition: 'Fração que representa a mesma quantidade com outros números.', example: '2/4 = 1/2 = 0,5.' },
      { term: 'Fração irredutível', definition: 'Fração que não pode mais ser simplificada.', example: '3/4 é irredutível; 6/8 simplifica para 3/4.' },
      { term: 'Dízima periódica', definition: 'Decimal infinito com repetição de algarismos.', example: '1/3 = 0,333...' },
    ],
    concreteExample: {
      title: 'Visitas concluídas no setor',
      scenario: 'Um recenseador precisa visitar 240 estabelecimentos. Na primeira semana concluiu 5/6 deles. Quantos estabelecimentos foram visitados e quantos faltam?',
      resolution: `Passo 1 — fração de quantidade: 5/6 de 240. Divida pelo denominador: 240 ÷ 6 = 40 por parte. Multiplique pelo numerador: 5 × 40 = 200 visitados. Passo 2 — faltam 240 − 200 = 40. Verificação: a fração que falta é 1 − 5/6 = 1/6, e 1/6 de 240 = 40 ✓. Também confira a ordem de grandeza: 5/6 é quase o todo, então 200 de 240 faz sentido; uma resposta como 48 (que seria 1/5) estaria errada.`,
    },
    trap: 'Dois clássicos: somar frações somando também os denominadores (3/4 + 2/5 = 5/9) e, na divisão, inverter a fração errada ou não inverter nenhuma. Antes de marcar, teste o bom senso: somar algo positivo não pode diminuir o resultado.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-04-1',
        type: 'quiz',
        prompt: 'O valor de 3/4 + 2/5 é:',
        options: ['5/9', '23/20', '5/20', '23/9'],
        correctIndex: 1,
        feedback: 'Resolução: denominador comum MMC(4,5) = 20. 3/4 = 15/20 e 2/5 = 8/20. Soma: 23/20. Erros: 5/9 soma numeradores e denominadores; 5/20 soma numeradores sem converter; 23/9 acerta o numerador convertido mas soma os denominadores.',
      },
      {
        id: 'fix-ibge-rec-mat-04-2',
        type: 'quiz',
        prompt: 'De 240 estabelecimentos de um setor, 5/6 já foram visitados. O número de estabelecimentos visitados é:',
        options: ['48', '288', '200', '192'],
        correctIndex: 2,
        feedback: 'Resolução: 5/6 de 240 = 240 ÷ 6 × 5 = 40 × 5 = 200. Erros: 48 é 1/5 de 240 (trocou a fração); 288 é 240 × 6/5, fração invertida; 192 é 4/5 de 240.',
      },
      {
        id: 'fix-ibge-rec-mat-04-3',
        type: 'quiz',
        prompt: 'O valor de 7/8 ÷ 7/4 é:',
        options: ['49/32', '2', '7/32', '1/2'],
        correctIndex: 3,
        feedback: 'Resolução: conserva a primeira e inverte a segunda: 7/8 × 4/7. Cancelando 7 com 7 e 4 com 8: 1/2. Erros: 49/32 multiplica sem inverter; 2 inverte a primeira em vez da segunda; 7/32 mistura as operações.',
      },
      {
        id: 'fix-ibge-rec-mat-04-4',
        type: 'quiz',
        prompt: 'O valor de 2,5 × 0,4 + 1,75 é:',
        options: ['2,75', '11,75', '1,75', '3,75'],
        correctIndex: 0,
        feedback: 'Resolução: multiplicação primeiro: 2,5 × 0,4. Como inteiros, 25 × 4 = 100; com duas casas decimais no total, 1,00 = 1. Depois 1 + 1,75 = 2,75. Erros: 11,75 faz 25 × 0,4 = 10, esquecendo a vírgula do 2,5; 1,75 ignora a multiplicação; 3,75 erra o produto como 2.',
      },
    ],
  },
  'ibge-rec-mat-05': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Razão: comparar duas grandezas por divisão',
        body: `Razão é a comparação entre duas grandezas por meio de uma divisão. Se num setor há 40 estabelecimentos de pecuária e 10 de agricultura, a razão entre pecuária e agricultura é 40/10 = 4, ou seja, 4 para 1: para cada estabelecimento de agricultura, há 4 de pecuária. Escrevemos 4:1, 4/1 ou "4 para 1". A ordem importa: razão de agricultura para pecuária é 10/40 = 1/4, ou 1:4.

Razões se simplificam como frações: 40:10 dividindo os dois por 10 vira 4:1. Uma razão muito presente no campo é a densidade: 120 estabelecimentos em 30 km² dão razão 120/30 = 4 estabelecimentos por km². Sempre que vir "por" (por km², por dia, por equipe), há uma razão escondida. E confira as unidades: razão entre 2 km e 500 m exige converter antes — 2.000 m para 500 m = 4:1, e não 2:500.`,
        keyPoints: [
          'Razão a:b = a ÷ b. A ordem dos termos importa.',
          'Simplifique dividindo os dois termos pelo mesmo número.',
          'Converta para a mesma unidade antes de montar a razão.',
        ],
      },
      {
        heading: '2. Proporção: duas razões iguais',
        body: `Proporção é a igualdade entre duas razões: 2/3 = 4/6 = 10/15. Os termos extremos são o primeiro e o último (2 e 15); os meios são os do meio (3 e 10). A propriedade fundamental: o produto dos extremos é igual ao produto dos meios — 2 × 15 = 30 e 3 × 10 = 30. É essa propriedade que permite achar um termo desconhecido, a famosa "multiplicação cruzada".

Exemplo: x/12 = 5/3. Multiplicando cruzado: 3 × x = 12 × 5 = 60, logo x = 60 ÷ 3 = 20. Verificação: 20/12 simplifica dividindo por 4: 5/3 ✓. Outro: 4/9 = 12/x. Cruzado: 4x = 108, x = 27. Confira: 12/27 simplifica por 3: 4/9 ✓. Monte a proporção com grandezas correspondentes na mesma posição: se o numerador de um lado é "visitas", o do outro lado também deve ser "visitas".`,
        codeBlock: `x/12 = 5/3
3x = 12 × 5 = 60
x = 20`,
        callout: 'Ao montar a proporção, correspondência é tudo: numeradores da mesma grandeza, denominadores da mesma grandeza. Inverter um lado só é o erro clássico.',
      },
      {
        heading: '3. Divisão em partes proporcionais: o método das partes',
        body: `Dividir uma quantidade em partes proporcionais a 3 e 5 significa repartir de modo que uma parte tenha 3 "pedaços iguais" e a outra tenha 5. O método: some os termos da razão (3 + 5 = 8 partes), divida o total pelo número de partes para achar o valor de cada parte, e multiplique. Para dividir 160 na razão 3:5: total de partes 8; cada parte vale 160 ÷ 8 = 20; as parcelas são 3 × 20 = 60 e 5 × 20 = 100. Verificação: 60 + 100 = 160 ✓ e 60:100 simplifica para 3:5 ✓.

Com três termos é igual: dividir 450 na razão 2:3:5. Partes: 2 + 3 + 5 = 10; cada parte vale 450 ÷ 10 = 45; parcelas: 90, 135 e 225. Soma: 90 + 135 + 225 = 450 ✓. Esse método resolve prêmios divididos por desempenho, custos rateados por área, equipes distribuídas por tamanho de setor — tudo que a Cesgranrio contextualiza com o Censo.`,
        codeBlock: `Dividir 160 na razão 3:5
Partes: 3 + 5 = 8 → cada parte = 160 ÷ 8 = 20
Parcelas: 3 × 20 = 60 e 5 × 20 = 100 (soma = 160 ✓)`,
        keyPoints: [
          'Some os termos da razão, divida o total, multiplique cada termo.',
          'Confira sempre: a soma das parcelas devolve o total.',
        ],
      },
      {
        heading: '4. Da razão para o total (e do total para a razão)',
        body: `Às vezes o enunciado dá uma das parcelas e pede o total ou a outra parcela. "Numa turma, a razão entre homens e mulheres é 4:7 e há 140 mulheres. Quantos são os homens e qual o total?" Cada parte vale 140 ÷ 7 = 20 pessoas. Homens: 4 × 20 = 80. Total: 80 + 140 = 220 (ou 11 partes × 20 = 220). Repare que não foi preciso montar equação: ache o valor da parte a partir do termo conhecido.

O erro típico aqui é tratar a razão como fração do total: dizer que mulheres são 7/4 do total, ou calcular 4/7 de 140 para os homens (dá 80 por coincidência neste caso, mas o raciocínio quebra quando pedem o total). Mulheres são 7 partes de um total de 11, ou seja, 7/11 do total: 7/11 de 220 = 140 ✓. Guarde: termo da razão dividido pela soma dos termos é a fração do total.`,
      },
      {
        heading: '5. Razões do dia a dia do recenseador',
        body: `Produtividade é razão: 96 visitas em 8 dias = 12 visitas por dia. Se outro recenseador fez 105 visitas em 7 dias, são 15 por dia — mais produtivo, embora a diferença bruta (105 contra 96) pareça pequena. Comparar razões, e não valores absolutos, é a habilidade que a banca testa em tabelas de produtividade.

Consumo também: um veículo fez 390 km com 30 litros, razão 390/30 = 13 km por litro. Velocidade média: 180 km em 3 horas = 60 km/h. Em todos os casos, a receita é a mesma: divida a primeira grandeza pela segunda, respeitando a ordem pedida ("km por litro" é km ÷ litros; "litros por km" seria o inverso). Leia o "por" do enunciado para não inverter a divisão.`,
        keyPoints: [
          '"A por B" = A ÷ B. A ordem do enunciado manda.',
          'Compare produtividade por razão, não pelo total bruto.',
        ],
      },
    ],
    glossary: [
      { term: 'Razão', definition: 'Comparação entre duas grandezas por divisão, escrita a:b ou a/b.', example: '40 estabelecimentos para 10: razão 4:1.' },
      { term: 'Proporção', definition: 'Igualdade entre duas razões.', example: '2/3 = 10/15.' },
      { term: 'Meios e extremos', definition: 'Numa proporção a/b = c/d, meios são b e c; extremos são a e d. Produto dos meios = produto dos extremos.', example: 'Em 2/3 = 10/15: 3 × 10 = 2 × 15 = 30.' },
      { term: 'Parte proporcional', definition: 'Parcela obtida repartindo um total conforme uma razão.', example: '160 na razão 3:5 gera 60 e 100.' },
    ],
    concreteExample: {
      title: 'Rateio do combustível entre três equipes',
      scenario: 'Três equipes dividirão R$ 450 de combustível proporcionalmente às distâncias que percorrerão, na razão 2:3:5. Quanto recebe a equipe do meio (termo 3)?',
      resolution: `Passo 1 — some os termos: 2 + 3 + 5 = 10 partes. Passo 2 — valor de cada parte: 450 ÷ 10 = R$ 45. Passo 3 — equipe do meio: 3 × 45 = R$ 135. Verificação completa: as outras recebem 2 × 45 = R$ 90 e 5 × 45 = R$ 225; somando, 90 + 135 + 225 = 450 ✓. E a razão 90:135:225, dividindo tudo por 45, volta a 2:3:5 ✓.`,
    },
    trap: 'Tratar um termo da razão como fração do total. Na razão 4:7, as mulheres não são 7/4 do total nem 4/7: são 7 partes de 11, ou seja, 7/11 do total. Some os termos antes de pensar em fração do todo.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-05-1',
        type: 'quiz',
        prompt: 'Uma quantia de R$ 160 será dividida entre duas pessoas na razão 3:5. A maior parte vale:',
        options: ['R$ 60', 'R$ 96', 'R$ 100', 'R$ 80'],
        correctIndex: 2,
        feedback: 'Resolução: partes 3 + 5 = 8; cada parte 160 ÷ 8 = 20; maior parte 5 × 20 = R$ 100 (a menor é 60, e 60 + 100 = 160 ✓). Erros: 60 é a menor parte; 96 é 3/5 de 160, tratando a razão como fração; 80 é a metade, divisão igual sem proporção.',
      },
      {
        id: 'fix-ibge-rec-mat-05-2',
        type: 'quiz',
        prompt: 'Na proporção x/12 = 5/3, o valor de x é:',
        options: ['7,2', '15', '36', '20'],
        correctIndex: 3,
        feedback: 'Resolução: multiplicação cruzada: 3x = 12 × 5 = 60, logo x = 20. Confira: 20/12 simplifica por 4 e dá 5/3 ✓. Erros: 7,2 vem de inverter um lado (x/12 = 3/5); 15 soma 12 + 3; 36 multiplica 12 × 3 sem dividir.',
      },
      {
        id: 'fix-ibge-rec-mat-05-3',
        type: 'quiz',
        prompt: 'R$ 450 serão divididos entre três equipes na razão 2:3:5. A equipe correspondente ao termo 3 receberá:',
        options: ['R$ 90', 'R$ 135', 'R$ 225', 'R$ 150'],
        correctIndex: 1,
        feedback: 'Resolução: partes 2 + 3 + 5 = 10; cada parte 450 ÷ 10 = 45; termo 3 recebe 3 × 45 = R$ 135. Erros: 90 é a parte do termo 2; 225 é a do termo 5; 150 é a divisão igualitária (450 ÷ 3), ignorando a razão.',
      },
      {
        id: 'fix-ibge-rec-mat-05-4',
        type: 'quiz',
        prompt: 'Num grupo de 220 pessoas, a razão entre homens e mulheres é 4:7. O número de mulheres é:',
        options: ['80', '110', '157', '140'],
        correctIndex: 3,
        feedback: 'Resolução: partes 4 + 7 = 11; cada parte 220 ÷ 11 = 20; mulheres 7 × 20 = 140 (homens 80; 80 + 140 = 220 ✓). Erros: 80 é o número de homens; 110 é a metade; 157 aproxima 5/7 de 220, razão mal montada.',
      },
    ],
  },
  'ibge-rec-mat-06': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Grandezas proporcionais: o que cresce junto',
        body: `Duas grandezas são diretamente proporcionais quando, ao multiplicar uma por um número, a outra também multiplica pelo mesmo número. Se 4 dias de trabalho rendem 32 visitas no mesmo ritmo, o dobro de dias (8) rende o dobro de visitas (64), e metade dos dias (2) rende metade (16). A razão entre elas é constante: 32/4 = 8 visitas por dia, sempre.

São inversamente proporcionais quando uma multiplica e a outra divide pelo mesmo número: 8 recenseadores concluem um setor em 15 dias; com o dobro de recenseadores (16), o tempo cai pela metade (7,5 dias), mantido o ritmo. Aqui o produto é constante: 8 × 15 = 120 "recenseador-dias" de trabalho total. Identificar qual dos dois casos é o problema é metade da questão — a conta depois é curta.`,
        keyPoints: [
          'Direta: as duas crescem juntas; a razão é constante.',
          'Inversa: uma cresce, a outra diminui; o produto é constante.',
        ],
      },
      {
        heading: '2. Como decidir: direta ou inversa em 10 segundos',
        body: `Faça a pergunta-teste: "se eu aumentar a primeira grandeza, a segunda aumenta ou diminui?" Mais dias de trabalho → mais visitas: direta. Mais recenseadores → menos dias para terminar: inversa. Mais velocidade → menos tempo de viagem: inversa. Mais litros de combustível → mais quilômetros: direta. Responda com a lógica do mundo real antes de olhar os números.

Cuidado com pares que parecem proporcionais mas não são: idade e altura de uma criança crescem juntas, mas não proporcionalmente (dobrar a idade não dobra a altura). Na prova, o enunciado costuma dizer "no mesmo ritmo", "mantida a velocidade", "trabalhando igualmente" — são os sinais de que a proporcionalidade vale. Sem ritmo constante, não há regra de três.`,
        callout: 'Decida direta/inversa pela lógica ("mais X gera mais ou menos Y?"), nunca pela posição dos números no enunciado.',
      },
      {
        heading: '3. Regra de três direta: monte e multiplique cruzado',
        body: `Problema: 6 dias de coleta rendem 84 visitas; quantas visitas em 10 dias, no mesmo ritmo? Monte a tabela com grandezas correspondentes na mesma coluna e chame de x o desconhecido. Como é direta, a proporção é 6/10 = 84/x. Multiplicando cruzado: 6x = 10 × 84 = 840, logo x = 140 visitas. Verificação pelo ritmo: 84 ÷ 6 = 14 visitas por dia; 14 × 10 = 140 ✓.

Outro: um veículo percorre 65 km com 5 litros. Com 12 litros, percorre x: 5/12 = 65/x → 5x = 780 → x = 156 km. Pelo consumo: 65 ÷ 5 = 13 km/L; 13 × 12 = 156 ✓. Resolver "pelo ritmo unitário" (quanto por 1) é uma conferência rápida e, muitas vezes, o caminho mais seguro para quem se confunde na montagem.`,
        codeBlock: `6 dias → 84 visitas
10 dias → x visitas   (direta)
6/10 = 84/x → 6x = 840 → x = 140`,
      },
      {
        heading: '4. Regra de três inversa: inverta uma das razões',
        body: `Problema: 8 recenseadores concluem a coleta em 15 dias. Em quantos dias 12 recenseadores concluem, no mesmo ritmo? Mais gente, menos tempo: inversa. Na inversa, monte a proporção invertendo uma das razões: 8/12 = x/15. Cruzado: 12x = 8 × 15 = 120, logo x = 10 dias. Verificação pelo produto constante: trabalho total 8 × 15 = 120 recenseador-dias; com 12 recenseadores, 120 ÷ 12 = 10 dias ✓.

Outro: a 60 km/h, uma viagem dura 4 horas. A 80 km/h, quanto dura? Distância: 60 × 4 = 240 km. Tempo a 80 km/h: 240 ÷ 80 = 3 horas. Quem trata como direta faz 60/80 = 4/x e obtém x ≈ 5,33 horas — ou seja, ir mais rápido demoraria mais, absurdo que o bom senso denuncia. Sempre pergunte se a resposta faz sentido: mais velocidade, menos tempo.`,
        codeBlock: `8 recenseadores → 15 dias
12 recenseadores → x dias   (inversa: inverta uma razão)
8/12 = x/15 → 12x = 120 → x = 10 dias`,
        keyPoints: [
          'Inversa: inverta uma das razões antes de multiplicar cruzado.',
          'Confira pelo produto constante: 8 × 15 = 12 × 10 = 120.',
        ],
      },
      {
        heading: '5. Erros de montagem e como se proteger',
        body: `Os três erros que mais derrubam candidatos: (1) tratar inversa como direta — proteja-se com a pergunta-teste e o bom senso do resultado; (2) trocar a correspondência, colocando dias sob visitas — proteja-se escrevendo a unidade ao lado de cada número na tabela; (3) esquecer de converter unidades, misturando horas com minutos ou metros com quilômetros na mesma coluna — converta tudo antes de montar.

Exemplo do erro 3: "Uma máquina imprime 300 formulários em 2 horas. Quantos imprime em 50 minutos?" Converta: 2 horas = 120 minutos. Direta: 120/50 = 300/x → 120x = 15.000 → x = 125 formulários. Quem não converte faz 2/50 = 300/x e chega a 7.500, número absurdo para 50 minutos — de novo, a estimativa denuncia.`,
      },
    ],
    glossary: [
      { term: 'Grandezas diretamente proporcionais', definition: 'Quando uma multiplica por um fator, a outra multiplica pelo mesmo fator.', example: 'Dobrar os dias dobra as visitas: 4 dias/32 visitas → 8 dias/64 visitas.' },
      { term: 'Grandezas inversamente proporcionais', definition: 'Quando uma multiplica por um fator, a outra divide pelo mesmo fator.', example: 'Dobrar os recenseadores reduz o prazo à metade.' },
      { term: 'Regra de três', definition: 'Método para achar um quarto valor conhecendo três valores em relação proporcional.', example: '6 dias/84 visitas → 10 dias/140 visitas.' },
      { term: 'Ritmo unitário', definition: 'Valor de uma grandeza para 1 unidade da outra.', example: '84 visitas em 6 dias = 14 visitas por dia.' },
    ],
    concreteExample: {
      title: 'Reforço de equipe para fechar o setor',
      scenario: 'Com 8 recenseadores trabalhando no mesmo ritmo, um setor seria concluído em 15 dias. O supervisor reforçou a equipe para 12 recenseadores. Em quantos dias o setor será concluído?',
      resolution: `Passo 1 — direta ou inversa? Mais recenseadores, menos dias: inversa. Passo 2 — trabalho total constante: 8 × 15 = 120 recenseador-dias. Passo 3 — com 12 recenseadores: 120 ÷ 12 = 10 dias. Verificação: 12 × 10 = 120 ✓, mesmo trabalho total. Bom senso: a equipe cresceu 50% (de 8 para 12) e o prazo caiu de 15 para 10 dias — redução coerente. Se você tivesse tratado como direta, acharia 22,5 dias, ou seja, mais gente demorando mais: impossível.`,
    },
    trap: 'A Cesgranrio apresenta problema inverso com números que "pedem" a conta direta e coloca o resultado direto como alternativa. Antes de montar, responda: "aumentando uma grandeza, a outra aumenta ou diminui?" Se diminui, inverta uma razão — e desconfie de qualquer resultado que viole o bom senso.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-06-1',
        type: 'quiz',
        prompt: 'Mantido o ritmo, 6 dias de coleta rendem 84 visitas. Em 10 dias, serão realizadas:',
        options: ['50,4 visitas', '140 visitas', '90 visitas', '168 visitas'],
        correctIndex: 1,
        feedback: 'Resolução: direta (mais dias, mais visitas). Ritmo: 84 ÷ 6 = 14 visitas/dia; em 10 dias, 14 × 10 = 140. Pela proporção: 6/10 = 84/x → 6x = 840 → x = 140. Erros: 50,4 trata como inversa; 90 soma 84 + 6; 168 dobra o valor como se fossem 12 dias.',
      },
      {
        id: 'fix-ibge-rec-mat-06-2',
        type: 'quiz',
        prompt: 'Oito recenseadores concluem um setor em 15 dias. Com 12 recenseadores, no mesmo ritmo, o setor será concluído em:',
        options: ['22,5 dias', '12 dias', '10 dias', '20 dias'],
        correctIndex: 2,
        feedback: 'Resolução: inversa (mais gente, menos tempo). Trabalho total: 8 × 15 = 120; com 12 recenseadores, 120 ÷ 12 = 10 dias. Erros: 22,5 trata como direta (mais gente demorando mais — absurdo); 12 e 20 são chutes sem o produto constante.',
      },
      {
        id: 'fix-ibge-rec-mat-06-3',
        type: 'quiz',
        prompt: 'Um veículo percorre 65 km com 5 litros de combustível. Com 12 litros, mantido o consumo, percorrerá:',
        options: ['156 km', '27 km', '780 km', '125 km'],
        correctIndex: 0,
        feedback: 'Resolução: direta. Consumo: 65 ÷ 5 = 13 km/L; com 12 L, 13 × 12 = 156 km. Erros: 27 aproxima o cálculo inverso; 780 multiplica 65 × 12 sem dividir pelos 5 litros; 125 usa 5 litros como se fossem 5 km/L (25 × 5).',
      },
      {
        id: 'fix-ibge-rec-mat-06-4',
        type: 'quiz',
        prompt: 'A 60 km/h, uma viagem entre dois municípios dura 4 horas. A 80 km/h, a mesma viagem durará:',
        options: ['5 horas e 20 minutos', '4 horas', '2 horas', '3 horas'],
        correctIndex: 3,
        feedback: 'Resolução: inversa (mais velocidade, menos tempo). Distância: 60 × 4 = 240 km. Tempo a 80 km/h: 240 ÷ 80 = 3 horas. Erros: 5h20 trata como direta — ir mais rápido demorando mais não faz sentido; 4 horas ignora a mudança de velocidade; 2 horas divide o tempo pela metade sem base.',
      },
    ],
  },
  'ibge-rec-mat-07': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1. Porcentagem é fração de denominador 100',
        body: `O símbolo % significa "por cento", ou seja, dividido por 100. Assim, 15% = 15/100 = 0,15. Dizer que 15% dos estabelecimentos são de agricultura é dizer que, de cada 100 estabelecimentos, 15 são de agricultura. Toda porcentagem tem duas partes: a taxa (o número antes do %) e a base (o todo sobre o qual ela incide). Identificar a base é o coração de qualquer questão de porcentagem.

As conversões que você precisa ter na ponta da língua: 50% = 1/2 = 0,5; 25% = 1/4 = 0,25; 75% = 3/4 = 0,75; 20% = 1/5 = 0,2; 10% = 1/10 = 0,1; 5% = 0,05; 1% = 0,01. Com elas, muita conta vira mental: 25% de 240 é um quarto de 240, ou seja, 60.`,
        keyPoints: [
          'x% = x/100. Ex.: 15% = 0,15.',
          'Toda porcentagem incide sobre uma base — identifique-a primeiro.',
          '25% = 1/4; 50% = 1/2; 10% = 1/10; 20% = 1/5.',
        ],
      },
      {
        heading: '2. Calcular a porcentagem de um valor',
        body: `Para achar p% de um valor, multiplique o valor por p/100. Exemplo: 15% de 240. Conta: 240 × 15/100 = 240 × 0,15. Faça 240 × 15 = 3.600 e divida por 100: 36. Outro caminho, decompondo: 10% de 240 = 24 e 5% de 240 = 12; somando, 36. Decompor em 10% + 5%, ou 20% − 5%, acelera muito a conta de cabeça.

Outro exemplo: 8% de 350 estabelecimentos. 350 × 8 = 2.800; dividido por 100: 28. Verificação de bom senso: 10% de 350 é 35, então 8% deve ser um pouco menos que 35 — 28 está coerente. Sempre compare com 10% (basta deslocar a vírgula) para validar o resultado.`,
        codeBlock: `15% de 240 = 240 × 15/100 = 3.600/100 = 36
Atalho: 10% de 240 = 24; 5% de 240 = 12; 24 + 12 = 36`,
      },
      {
        heading: '3. Aumento e desconto: o fator multiplicativo',
        body: `Aumentar um valor em 20% é ficar com 100% + 20% = 120% dele, ou seja, multiplicar por 1,20. Descontar 20% é ficar com 80%, multiplicar por 0,80. Esse número é o fator multiplicativo, e ele resolve a questão em uma multiplicação só. Exemplo: produto de R$ 350 com desconto de 20%: 350 × 0,80 = R$ 280. (Conferindo pelo caminho longo: desconto de 20% de 350 = 70; 350 − 70 = 280 ✓.)

Aumento de 10% sobre R$ 200: 200 × 1,10 = R$ 220. Desconto de 15% sobre R$ 80: 80 × 0,85 = R$ 68. Guarde a receita: aumento de p% → multiplique por (1 + p/100); desconto de p% → multiplique por (1 − p/100). O fator também permite o caminho inverso: se após desconto de 20% o preço ficou R$ 280, o original era 280 ÷ 0,80 = R$ 350.`,
        keyPoints: [
          'Aumento de p%: multiplique por 1 + p/100 (ex.: +20% → ×1,20).',
          'Desconto de p%: multiplique por 1 − p/100 (ex.: −20% → ×0,80).',
          'Para voltar ao valor original, divida pelo fator.',
        ],
      },
      {
        heading: '4. Aumentos e descontos sucessivos: a base muda',
        body: `Aqui mora a pegadinha mais famosa da Cesgranrio. Um preço de R$ 200 sofre aumento de 10% e depois desconto de 10%. Não volta a R$ 200! Primeiro: 200 × 1,10 = 220. Depois o desconto de 10% incide sobre 220 (a nova base): 220 × 0,90 = 198. Resultado final: R$ 198, ou seja, 1% abaixo do início. As taxas não se cancelam porque as bases são diferentes.

Com fatores, é só multiplicar: 1,10 × 0,90 = 0,99, ou seja, o valor final é 99% do inicial. Dois aumentos sucessivos de 10%: 1,10 × 1,10 = 1,21 — aumento total de 21%, não 20%. Dois descontos de 20%: 0,80 × 0,80 = 0,64 — desconto total de 36%, não 40%. Nunca some taxas sucessivas; multiplique os fatores.`,
        codeBlock: `R$ 200 → +10% → 200 × 1,10 = 220 → −10% → 220 × 0,90 = 198
Fatores: 1,10 × 0,90 = 0,99 (perda de 1% no total)`,
        callout: 'Taxas sucessivas não se somam nem se cancelam: cada uma incide sobre a base atualizada. Multiplique os fatores.',
      },
      {
        heading: '5. Achar a taxa: que porcentagem um valor é do outro',
        body: `Para descobrir que porcentagem uma parte representa do todo, divida a parte pelo todo e multiplique por 100. Se 45 de 180 estabelecimentos foram visitados, a fração é 45/180 = 1/4 = 0,25, ou seja, 25%. Outro: 36 de 240 = 36/240 = 0,15 = 15% — note que é o caminho inverso do exemplo da seção 2.

Variação percentual segue a mesma lógica, mas a base é o valor inicial: a produção subiu de 200 para 230 toneladas. Aumento absoluto: 30. Taxa: 30/200 = 0,15 = 15% de aumento. Se caiu de 200 para 170, a queda é 30/200 = 15%. Atenção: subir de 200 para 230 é +15%, mas descer de 230 para 200 é −30/230 ≈ −13%. A base muda, a taxa muda — a banca explora exatamente isso.`,
        keyPoints: [
          'Taxa = parte ÷ todo × 100.',
          'Variação percentual: divida a variação pelo valor INICIAL.',
        ],
      },
      {
        heading: '6. Porcentagem em tabelas e gráficos',
        body: `Em tabelas do IBGE, porcentagens costumam vir com a base indicada no título ou na nota: "% do total do município", "% em relação ao ano anterior". Antes de comparar duas porcentagens, verifique se as bases são as mesmas: 30% de um município de 1.000 estabelecimentos são 300; 20% de outro com 2.000 são 400. A porcentagem menor representa mais estabelecimentos em número absoluto.

Também desconfie de somas: se as parcelas de um gráfico de setores somam 100%, cada fatia é parte do mesmo todo. Se uma tabela mostra crescimento de 10% num ano e 10% no seguinte, o crescimento acumulado é 21% (fatores multiplicados), não 20%. Ler a base e multiplicar fatores resolve a maioria das questões de porcentagem com dados reais.`,
      },
    ],
    glossary: [
      { term: 'Taxa percentual', definition: 'Número que acompanha o símbolo %, indicando partes em cada 100.', example: 'Em 15% de 240, a taxa é 15%.' },
      { term: 'Base', definition: 'Valor total sobre o qual a porcentagem incide.', example: 'Em 15% de 240, a base é 240.' },
      { term: 'Fator multiplicativo', definition: 'Número pelo qual se multiplica para aplicar aumento ou desconto de uma vez.', example: 'Desconto de 20% → fator 0,80.' },
      { term: 'Variação percentual', definition: 'Variação dividida pelo valor inicial, expressa em %.', example: 'De 200 para 230: +30/200 = +15%.' },
    ],
    concreteExample: {
      title: 'Preço da saca com aumento e desconto',
      scenario: 'A saca de um produto custava R$ 200. Houve um aumento de 10% e, no mês seguinte, um desconto de 10% sobre o novo preço. Qual o preço final?',
      resolution: `Passo 1 — aumento: fator 1,10. 200 × 1,10 = R$ 220. Passo 2 — desconto sobre a nova base (220): fator 0,90. 220 × 0,90 = R$ 198. Resposta: R$ 198. Verificação pelos fatores: 1,10 × 0,90 = 0,99; 99% de 200 = 198 ✓. Note que o desconto foi de R$ 22 (10% de 220), maior que o aumento de R$ 20 (10% de 200) — por isso o preço final ficou abaixo do inicial. Quem soma as taxas (+10 − 10 = 0) responde R$ 200 e erra.`,
    },
    trap: 'Porcentagem sobre a base errada: somar taxas sucessivas, achar que +10% e −10% se cancelam, ou calcular a variação dividindo pelo valor final em vez do inicial. Em toda questão, pergunte: "porcentagem de quê?" A resposta é a base — e ela muda a cada etapa.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-07-1',
        type: 'quiz',
        prompt: '15% de 240 estabelecimentos correspondem a:',
        options: ['15 estabelecimentos', '24 estabelecimentos', '36 estabelecimentos', '51 estabelecimentos'],
        correctIndex: 2,
        feedback: 'Resolução: 240 × 15/100 = 3.600/100 = 36. Atalho: 10% de 240 = 24 e 5% = 12; 24 + 12 = 36. Erros: 15 confunde a taxa com a quantidade; 24 é só 10%; 51 soma 36 + 15.',
      },
      {
        id: 'fix-ibge-rec-mat-07-2',
        type: 'quiz',
        prompt: 'Um equipamento de R$ 350 foi vendido com desconto de 20%. O preço pago foi:',
        options: ['R$ 70', 'R$ 330', 'R$ 420', 'R$ 280'],
        correctIndex: 3,
        feedback: 'Resolução: desconto de 20% → fator 0,80. 350 × 0,80 = R$ 280. Conferindo: 20% de 350 = 70 de desconto; 350 − 70 = 280 ✓. Erros: 70 é o valor do desconto, não o preço final; 330 subtrai 20 reais em vez de 20%; 420 aplica aumento em vez de desconto.',
      },
      {
        id: 'fix-ibge-rec-mat-07-3',
        type: 'quiz',
        prompt: 'Um preço de R$ 200 sofreu aumento de 10% e, depois, desconto de 10% sobre o novo preço. O preço final é:',
        options: ['R$ 200', 'R$ 198', 'R$ 202', 'R$ 180'],
        correctIndex: 1,
        feedback: 'Resolução: 200 × 1,10 = 220; depois 220 × 0,90 = 198. As taxas não se cancelam porque a base muda: o aumento foi de R$ 20 e o desconto, de R$ 22. Erros: 200 supõe cancelamento; 202 inverte a ordem do efeito; 180 aplica só o desconto sobre o preço original.',
      },
      {
        id: 'fix-ibge-rec-mat-07-4',
        type: 'quiz',
        prompt: 'De 180 estabelecimentos de um setor, 45 já foram visitados. O percentual visitado é:',
        options: ['20%', '25%', '35%', '45%'],
        correctIndex: 1,
        feedback: 'Resolução: taxa = parte ÷ todo = 45/180 = 1/4 = 0,25 = 25%. Erros: 20% e 35% são estimativas sem a divisão; 45% confunde a quantidade visitada (45) com a taxa.',
      },
    ],
  },
  'ibge-rec-mat-08': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Incógnita: um número escondido com nome',
        body: `Equação do 1º grau é uma igualdade com um número desconhecido, representado por uma letra (geralmente x). Em x + 7 = 19, a pergunta é: "que número, somado a 7, dá 19?" A resposta, x = 12, chama-se solução ou raiz. O "1º grau" significa que o x aparece com expoente 1 (sem x²). Resolver é descobrir esse número de forma organizada, sem chute.

A ideia central é a balança: os dois lados da igualdade pesam o mesmo. Tudo que você fizer de um lado, faça do outro, e a balança continua equilibrada. Para isolar o x em x + 7 = 19, subtraia 7 dos dois lados: x + 7 − 7 = 19 − 7, ou seja, x = 12. Verificação: substituindo, 12 + 7 = 19 ✓.`,
        keyPoints: [
          'Equação é uma balança: o que faz de um lado, faz do outro.',
          'Sempre verifique substituindo a solução na equação original.',
        ],
      },
      {
        heading: '2. Isolar o x: operações inversas',
        body: `Cada operação tem sua inversa: soma ↔ subtração, multiplicação ↔ divisão. Para desfazer o que está junto do x, aplique a inversa nos dois lados. Exemplos em escada: x − 9 = 14 → some 9: x = 23. 4x = 36 → divida por 4: x = 9. x/5 = 7 → multiplique por 5: x = 35. Combinando: 3x + 7 = 34. Primeiro desfaça a soma: 3x = 34 − 7 = 27. Depois desfaça a multiplicação: x = 27 ÷ 3 = 9. Verificação: 3 × 9 + 7 = 27 + 7 = 34 ✓.

A ordem é inversa à de montar a expressão: o x foi multiplicado por 3 e depois somado 7; para isolar, desfaça primeiro a soma, depois a multiplicação. A frase "passa para o outro lado trocando o sinal" é um atalho dessa ideia — funciona, mas entenda o porquê: você está aplicando a operação inversa nos dois lados.`,
        codeBlock: `3x + 7 = 34
3x = 34 − 7 = 27    (desfaz a soma)
x = 27 ÷ 3 = 9      (desfaz a multiplicação)
Verificação: 3 × 9 + 7 = 34 ✓`,
        callout: 'Erro clássico: em 3x + 7 = 34, dividir 34 por 3 direto, esquecendo o +7. Desfaça primeiro o que está somado/subtraído.',
      },
      {
        heading: '3. X dos dois lados e parênteses',
        body: `Quando o x aparece nos dois lados, junte os termos com x de um lado e os números do outro. Exemplo: 5(x − 2) = 3x + 14. Primeiro elimine os parênteses com a distributiva: 5x − 10 = 3x + 14. Passe o 3x para a esquerda subtraindo: 5x − 3x − 10 = 14, ou seja, 2x − 10 = 14. Some 10: 2x = 24. Divida por 2: x = 12. Verificação: lado esquerdo 5 × (12 − 2) = 5 × 10 = 50; lado direito 3 × 12 + 14 = 36 + 14 = 50 ✓.

Outro exemplo: 2x + 9 = x + 20. Subtraia x dos dois lados: x + 9 = 20. Subtraia 9: x = 11. Verificação: 2 × 11 + 9 = 31 e 11 + 20 = 31 ✓. A distributiva é onde mora o erro de sinal: 5(x − 2) = 5x − 10, e não 5x − 2. Multiplique o número de fora por TODOS os termos de dentro.`,
        keyPoints: [
          'Distributiva: 5(x − 2) = 5x − 10 (multiplica todos os termos).',
          'Junte x de um lado, números do outro, com operações inversas.',
        ],
      },
      {
        heading: '4. Traduzir problema em equação',
        body: `A parte difícil não é resolver, é montar. Traduções úteis: "um número" → x; "o dobro de um número" → 2x; "um número mais 7" → x + 7; "três a menos que um número" → x − 3; "a metade de um número" → x/2; "números consecutivos" → x e x + 1. Exemplo: "A soma de dois números consecutivos é 47. Qual é o maior?" Monte: x + (x + 1) = 47 → 2x + 1 = 47 → 2x = 46 → x = 23. O maior é x + 1 = 24. Verificação: 23 + 24 = 47 ✓. Note: a pergunta pede o maior, não o x — leia até o fim.

Outro: "Um retângulo tem largura x e comprimento 6 m maior que a largura. O perímetro é 52 m. Qual o comprimento?" Comprimento = x + 6. Perímetro = 2 × (largura + comprimento) = 2(x + x + 6) = 52 → 2x + 6 = 26 → 2x = 20 → x = 10. Comprimento: 10 + 6 = 16 m. Verificação: 2 × (10 + 16) = 52 ✓.`,
        codeBlock: `Consecutivos: x + (x + 1) = 47 → 2x = 46 → x = 23, maior = 24
Retângulo: 2(x + x + 6) = 52 → x = 10, comprimento = 16`,
      },
      {
        heading: '5. Problemas de repartição e idades',
        body: `Repartição com relação entre as partes: "João tem o dobro de estabelecimentos que Maria, e juntos têm 36. Quantos tem cada um?" Maria: x; João: 2x. Equação: x + 2x = 36 → 3x = 36 → x = 12. Maria tem 12, João tem 24. Verificação: 12 + 24 = 36 e 24 é o dobro de 12 ✓. É o mesmo raciocínio da divisão proporcional da razão 1:2 — a equação é outra roupa para a mesma ideia.

Idades: "Um pai tem 40 anos e o filho, 12. Daqui a quantos anos o pai terá o dobro da idade do filho?" Daqui a x anos: pai 40 + x, filho 12 + x. Equação: 40 + x = 2(12 + x) → 40 + x = 24 + 2x → 40 − 24 = 2x − x → x = 16. Verificação: daqui a 16 anos, pai 56 e filho 28; 56 é o dobro de 28 ✓. O truque é somar x às duas idades — o tempo passa para os dois.`,
        keyPoints: [
          'Defina x como a menor parte; expresse as outras em função de x.',
          'Em idades futuras, some x a todas as idades.',
        ],
      },
    ],
    glossary: [
      { term: 'Incógnita', definition: 'Valor desconhecido representado por uma letra, geralmente x.', example: 'Em 3x + 7 = 34, a incógnita é x.' },
      { term: 'Equação', definition: 'Igualdade que contém uma incógnita.', example: 'x + 7 = 19.' },
      { term: 'Solução (raiz)', definition: 'Valor que torna a igualdade verdadeira.', example: 'x = 12 é a solução de x + 7 = 19.' },
      { term: 'Operação inversa', definition: 'Operação que desfaz outra: soma/subtração, multiplicação/divisão.', example: 'Para desfazer +7, subtraia 7 dos dois lados.' },
    ],
    concreteExample: {
      title: 'Dois setores, um com o triplo de visitas',
      scenario: 'Dois setores somam 96 visitas pendentes. O setor B tem o triplo das visitas do setor A. Quantas visitas pendentes tem cada setor?',
      resolution: `Passo 1 — defina: setor A = x; setor B = 3x. Passo 2 — monte: x + 3x = 96 → 4x = 96 → x = 24. Passo 3 — interprete: A tem 24 visitas e B tem 3 × 24 = 72. Verificação: 24 + 72 = 96 ✓ e 72 é o triplo de 24 ✓. Bom senso: B concentra 3/4 do total, e 72 é de fato 3/4 de 96.`,
    },
    trap: 'Responder o valor de x quando a pergunta pede outra quantidade (o maior número, o comprimento, a parte do outro). A banca coloca o x como primeira alternativa. Depois de resolver, releia a pergunta e calcule o que foi pedido de fato.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-08-1',
        type: 'quiz',
        prompt: 'A solução da equação 3x + 7 = 34 é:',
        options: ['7', '11', '9', '13'],
        correctIndex: 2,
        feedback: 'Resolução: desfaça a soma: 3x = 34 − 7 = 27. Desfaça a multiplicação: x = 27 ÷ 3 = 9. Verificação: 3 × 9 + 7 = 34 ✓. Erros: 11 aproxima 34 ÷ 3 ignorando o +7; 13 e 7 vêm de somar o 7 em vez de subtrair.',
      },
      {
        id: 'fix-ibge-rec-mat-08-2',
        type: 'quiz',
        prompt: 'A solução da equação 5(x − 2) = 3x + 14 é:',
        options: ['2', '12', '6', '24'],
        correctIndex: 1,
        feedback: 'Resolução: distributiva: 5x − 10 = 3x + 14. Junte os x: 2x = 24. Logo x = 12. Verificação: 5 × 10 = 50 e 3 × 12 + 14 = 50 ✓. Erros: 24 para em 2x = 24 sem dividir; 2 e 6 vêm de erros na distributiva (5x − 2) ou nos sinais ao passar termos.',
      },
      {
        id: 'fix-ibge-rec-mat-08-3',
        type: 'quiz',
        prompt: 'A soma de dois números naturais consecutivos é 47. O maior deles é:',
        options: ['23', '22', '47', '24'],
        correctIndex: 3,
        feedback: 'Resolução: x + (x + 1) = 47 → 2x = 46 → x = 23. O maior é 23 + 1 = 24. Verificação: 23 + 24 = 47 ✓. Erros: 23 é o menor (responder o x sem reler a pergunta); 22 e 47 não satisfazem a soma com o consecutivo.',
      },
      {
        id: 'fix-ibge-rec-mat-08-4',
        type: 'quiz',
        prompt: 'Um terreno retangular tem largura x e comprimento 6 m maior que a largura. Se o perímetro é 52 m, o comprimento mede:',
        options: ['10 m', '13 m', '16 m', '20 m'],
        correctIndex: 2,
        feedback: 'Resolução: perímetro = 2(x + x + 6) = 52 → 2x + 6 = 26 → 2x = 20 → x = 10 (largura). Comprimento: 10 + 6 = 16 m. Verificação: 2 × (10 + 16) = 52 ✓. Erros: 10 é a largura, não o comprimento; 13 é um quarto do perímetro; 20 para em 2x = 20.',
      },
    ],
  },
  'ibge-rec-mat-09': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1. Comprimento: a escada do sistema métrico',
        body: `As unidades de comprimento formam uma escada em que cada degrau vale 10 vezes o anterior: quilômetro (km), hectômetro (hm), decâmetro (dam), metro (m), decímetro (dm), centímetro (cm), milímetro (mm). Descer a escada (para unidade menor) multiplica por 10 a cada degrau; subir divide por 10. Na prática, você usará quase só km, m, cm e mm: 1 km = 1.000 m; 1 m = 100 cm = 1.000 mm; 1 cm = 10 mm.

Exemplos: 2,75 km em metros: descer 3 degraus (km → m) é multiplicar por 1.000: 2.750 m. 350 cm em metros: subir 2 degraus, dividir por 100: 3,5 m. 0,45 m em centímetros: 0,45 × 100 = 45 cm. Regra de bolso: converter para unidade menor aumenta o número; para unidade maior, diminui. Se o seu resultado fez o contrário, você inverteu a operação.`,
        codeBlock: `km — hm — dam — m — dm — cm — mm
Descer (unidade menor): ×10 por degrau
Subir (unidade maior): ÷10 por degrau
2,75 km = 2.750 m    350 cm = 3,5 m`,
        keyPoints: [
          '1 km = 1.000 m; 1 m = 100 cm; 1 cm = 10 mm.',
          'Unidade menor → número maior; unidade maior → número menor.',
        ],
      },
      {
        heading: '2. Massa e capacidade: gramas, quilos e litros',
        body: `Massa segue a mesma escada de 10 em 10: 1 tonelada (t) = 1.000 kg; 1 kg = 1.000 g; 1 g = 1.000 mg. Assim, 2,4 kg = 2.400 g e 850 g = 0,85 kg. Para somar medidas em unidades diferentes, converta antes: 4,2 kg + 850 g. Em gramas: 4.200 g + 850 g = 5.050 g (ou 5,05 kg). Somar 4,2 + 850 direto é o erro que a banca espera.

Capacidade: 1 litro (L) = 1.000 mililitros (mL). E a ponte com volume: 1 L = 1 dm³ e 1 m³ = 1.000 L. Um tanque de 2 m³ guarda 2.000 litros. Uma garrafa de 500 mL é meio litro (0,5 L). Em produção agropecuária, toneladas e quilos dominam: uma colheita de 3,5 t são 3.500 kg.`,
        keyPoints: [
          '1 t = 1.000 kg; 1 kg = 1.000 g.',
          '1 L = 1.000 mL = 1 dm³; 1 m³ = 1.000 L.',
          'Converta para a mesma unidade antes de somar.',
        ],
      },
      {
        heading: '3. Área: cada degrau vale 100, não 10',
        body: `Unidades de área são quadradas: m², cm², km². Como a área multiplica comprimento por comprimento, cada degrau da escada vale 10 × 10 = 100. Assim, 1 m² = 100 dm² = 10.000 cm², e 1 km² = 1.000.000 m². Converter 3 m² para cm² é multiplicar por 10.000: 30.000 cm² — e não por 100, que é o erro clássico de quem usa a escada do comprimento.

No campo, a unidade rei é o hectare (ha): 1 ha = 10.000 m², a área de um quadrado de 100 m de lado. Logo, 3,5 ha = 35.000 m², e um terreno de 20.000 m² tem 2 ha. Também vale: 1 km² = 100 ha. Quando o enunciado mistura hectares e metros quadrados, converta tudo para uma unidade só antes de qualquer conta.`,
        codeBlock: `Área: cada degrau ×100 (não ×10)
1 m² = 10.000 cm²
1 ha = 10.000 m² → 3,5 ha = 35.000 m²`,
        callout: 'Na conversão de área, o fator é 100 por degrau (10²). Usar 10 é a pegadinha mais frequente do tópico.',
      },
      {
        heading: '4. Volume: cada degrau vale 1.000',
        body: `Volume é comprimento ao cubo, então cada degrau vale 10³ = 1.000: 1 m³ = 1.000 dm³ = 1.000.000 cm³. Como 1 dm³ = 1 litro, temos 1 m³ = 1.000 litros. Um reservatório de 1,5 m³ guarda 1.500 litros. E 250 litros ocupam 0,25 m³.

Exemplo completo: uma caixa-d'água de 2 m × 1,5 m × 1 m tem volume 3 m³, ou seja, 3.000 litros. Se o consumo diário é de 500 litros, ela dura 3.000 ÷ 500 = 6 dias. Repare na cadeia: calcule o volume em m³, converta para litros, só então divida. Misturar m³ com litros sem converter gera respostas 1.000 vezes maiores ou menores — e a alternativa errada estará lá.`,
        keyPoints: [
          'Volume: cada degrau ×1.000 (10³).',
          '1 m³ = 1.000 L; 1 L = 1 dm³.',
        ],
      },
      {
        heading: '5. Tempo: a exceção da base 60',
        body: `Tempo não segue a escada decimal: 1 hora = 60 minutos, 1 minuto = 60 segundos, 1 dia = 24 horas. Converter 2h45min para minutos: 2 × 60 + 45 = 165 minutos. O erro clássico é ler 2h45 como 2,45 horas ou como 245 minutos. No sentido inverso, 200 minutos são 200 ÷ 60 = 3 horas com resto 20, ou seja, 3h20min.

E 1,5 hora é 1 hora e meia: 90 minutos, não 1h50min. Para converter decimal de hora em minutos, multiplique a parte decimal por 60: 0,5 × 60 = 30 minutos; 2,25 h = 2h + 0,25 × 60 = 2h15min. Em problemas de velocidade e jornada de coleta, essa conversão aparece o tempo todo — domine-a.`,
        codeBlock: `2h45min = 2 × 60 + 45 = 165 min
1,5 h = 90 min (não é 1h50!)
200 min = 3h20min`,
        callout: 'Tempo é base 60: 2h45min são 165 minutos, nunca 245. E 1,5 h = 1h30min.',
      },
      {
        heading: '6. Método geral para qualquer conversão',
        body: `Diante de qualquer conversão, faça três perguntas: (1) Estou indo para unidade maior ou menor? Menor → número maior (multiplique); maior → número menor (divida). (2) Qual o fator? Comprimento 10 por degrau, área 100, volume 1.000, tempo 60. (3) O resultado faz sentido? 2,75 km são quase 3 km, logo em metros deve ser perto de 3.000 — 2.750 faz sentido; 275 ou 27.500, não.

Esse teste de bom senso pega quase todos os erros de vírgula. E quando o problema mistura unidades numa soma ou comparação (4,2 kg + 850 g; qual é maior, 1,2 km ou 1.150 m?), converta tudo para a mesma unidade primeiro: 1,2 km = 1.200 m > 1.150 m. Comparar 1,2 com 1.150 direto é a armadilha.`,
      },
    ],
    glossary: [
      { term: 'Hectare (ha)', definition: 'Unidade de área agrária igual a 10.000 m² (quadrado de 100 m de lado).', example: '3,5 ha = 35.000 m².' },
      { term: 'Tonelada (t)', definition: 'Unidade de massa igual a 1.000 kg.', example: '2,5 t = 2.500 kg.' },
      { term: 'Metro cúbico (m³)', definition: 'Volume de um cubo de 1 m de aresta; equivale a 1.000 litros.', example: 'Tanque de 2 m³ = 2.000 L.' },
      { term: 'Conversão', definition: 'Troca da unidade de uma medida mantendo a quantidade.', example: '2,75 km = 2.750 m.' },
    ],
    concreteExample: {
      title: 'Área da propriedade em hectares',
      scenario: 'Uma propriedade tem 3,5 hectares de área plantada. O formulário pede a área em metros quadrados. Que valor deve ser registrado?',
      resolution: `Passo 1 — relação: 1 ha = 10.000 m². Passo 2 — multiplique: 3,5 × 10.000 = 35.000 m². Verificação de bom senso: 3,5 ha é um quadrado de quase 187 m de lado (187 × 187 ≈ 35.000), plausível para uma pequena propriedade. Se você tivesse multiplicado por 1.000, obteria 3.500 m² — área de um lote urbano, incompatível com 3,5 hectares. A estimativa denuncia o fator errado.`,
    },
    trap: 'Usar o fator do comprimento (10) em área e volume. Área muda de 100 em 100 por degrau, volume de 1.000 em 1.000. E no tempo, tratar hora como decimal: 2h45min = 165 min, não 245 min nem 2,45 h.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-09-1',
        type: 'quiz',
        prompt: 'Uma estrada de terra tem 2,75 km de extensão. Em metros, essa extensão é:',
        options: ['275 m', '27,5 m', '2.750 m', '27.500 m'],
        correctIndex: 2,
        feedback: 'Resolução: 1 km = 1.000 m, logo 2,75 × 1.000 = 2.750 m. Erros: 275 multiplica por 100; 27,5 multiplica por 10; 27.500 multiplica por 10.000. Bom senso: quase 3 km ≈ quase 3.000 m.',
      },
      {
        id: 'fix-ibge-rec-mat-09-2',
        type: 'quiz',
        prompt: 'Uma área plantada de 3,5 hectares corresponde, em metros quadrados, a:',
        options: ['3.500 m²', '35.000 m²', '350 m²', '350.000 m²'],
        correctIndex: 1,
        feedback: 'Resolução: 1 ha = 10.000 m², logo 3,5 × 10.000 = 35.000 m². Erros: 3.500 usa fator 1.000; 350 usa 100; 350.000 usa 100.000. Lembre: hectare é quadrado de 100 m de lado.',
      },
      {
        id: 'fix-ibge-rec-mat-09-3',
        type: 'quiz',
        prompt: 'Um produtor colheu 4,2 kg de sementes num dia e 850 g no dia seguinte. O total colhido, em gramas, é:',
        options: ['1.270 g', '4.900 g', '5.050 g', '42.850 g'],
        correctIndex: 2,
        feedback: 'Resolução: converta antes de somar: 4,2 kg = 4.200 g. Total: 4.200 + 850 = 5.050 g. Erros: 1.270 soma 420 + 850 (converteu 4,2 kg como 420 g); 4.900 erra a soma; 42.850 trata 4,2 kg como 42.000 g.',
      },
      {
        id: 'fix-ibge-rec-mat-09-4',
        type: 'quiz',
        prompt: 'Uma jornada de coleta durou 2 horas e 45 minutos. Em minutos, essa duração é:',
        options: ['245 minutos', '125 minutos', '285 minutos', '165 minutos'],
        correctIndex: 3,
        feedback: 'Resolução: tempo é base 60: 2 × 60 + 45 = 120 + 45 = 165 minutos. Erros: 245 apenas junta os números (2 e 45); 125 usa 2 × 40 + 45; 285 usa 4 × 60 + 45. Nunca trate hora como decimal.',
      },
    ],
  },
  'ibge-rec-mat-10': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Perímetro: o comprimento do contorno',
        body: `Perímetro é a soma dos lados de uma figura — o comprimento da cerca ao redor do terreno, do fio ao redor do canteiro. Mede-se em unidades de comprimento: m, cm, km. Para um retângulo de 8 m por 5 m: perímetro = 8 + 5 + 8 + 5 = 26 m. Como os lados opostos são iguais, vale o atalho 2 × (8 + 5) = 26 m. Para o quadrado de lado L: perímetro = 4L. Para o triângulo: some os três lados.

Problema típico: cercar um terreno retangular de 20 m por 15 m deixando um portão de 3 m sem cerca. Perímetro total: 2 × (20 + 15) = 70 m. Descontando o portão: 70 − 3 = 67 m de cerca. A banca adora o detalhe do portão, da parede que dispensa cerca, do lado encostado no rio. Leia o enunciado procurando o que NÃO entra no contorno.`,
        keyPoints: [
          'Perímetro = soma dos lados (unidade de comprimento).',
          'Retângulo: P = 2 × (comprimento + largura). Quadrado: P = 4L.',
          'Desconte portões e lados sem cerca quando o enunciado disser.',
        ],
      },
      {
        heading: '2. Área do retângulo e do quadrado',
        body: `Área mede a superfície — quantos quadradinhos de 1 m × 1 m cabem dentro da figura. Mede-se em unidades quadradas: m², cm², ha. Retângulo de 8 m por 5 m: cabem 8 colunas por 5 fileiras de quadradinhos, total 8 × 5 = 40 m². Fórmula: área = comprimento × largura. Quadrado de lado L: área = L × L = L². Quadrado de 9 m de lado: 81 m².

Não confunda os dois: o mesmo retângulo 8 × 5 tem área 40 m² e perímetro 26 m. São grandezas diferentes, com unidades diferentes, e a Cesgranrio coloca uma como alternativa da outra. Antes de calcular, pergunte: "o problema fala de cercar/contornar (perímetro) ou de cobrir/plantar/pavimentar (área)?"`,
        codeBlock: `Retângulo 8 m × 5 m:
Área = 8 × 5 = 40 m²
Perímetro = 2 × (8 + 5) = 26 m`,
        callout: 'Área × perímetro é a troca mais cobrada do tópico. Confira a unidade: m² é área, m é perímetro.',
      },
      {
        heading: '3. Área do triângulo: metade do retângulo',
        body: `Um triângulo é metade de um retângulo de mesma base e altura (a diagonal divide o retângulo em dois triângulos iguais). Por isso: área do triângulo = (base × altura) ÷ 2. Triângulo de base 14 m e altura 9 m: 14 × 9 = 126; dividido por 2: 63 m². Esquecer de dividir por 2 é o erro número um — e 126 estará entre as alternativas.

A altura é a distância perpendicular da base até o vértice oposto, não o comprimento do lado inclinado. Se o enunciado der base 10, lado inclinado 13 e altura 12, use base e altura: 10 × 12 ÷ 2 = 60. O lado inclinado serve para perímetro, não para área. Identifique qual medida é a altura antes de multiplicar.`,
        keyPoints: [
          'Área do triângulo = base × altura ÷ 2.',
          'Altura é perpendicular à base; lado inclinado não é altura.',
        ],
      },
      {
        heading: '4. Do perímetro para a área (e vice-versa)',
        body: `Às vezes o enunciado dá o perímetro e pede a área. Quadrado com perímetro 36 m: cada lado mede 36 ÷ 4 = 9 m; área = 9 × 9 = 81 m². Retângulo com perímetro 52 m e comprimento 6 m maior que a largura: já resolvemos com equação — largura 10, comprimento 16, área 160 m². O caminho é sempre: ache os lados primeiro, depois calcule o que foi pedido.

No sentido inverso: quadrado de área 144 m² tem lado 12 m (porque 12 × 12 = 144) e perímetro 48 m. Retângulo de área 40 m² e largura 5 m: comprimento = 40 ÷ 5 = 8 m. Conhecer os quadrados perfeitos (5² = 25, 6² = 36, 7² = 49, 8² = 64, 9² = 81, 10² = 100, 11² = 121, 12² = 144) agiliza essas idas e voltas.`,
        keyPoints: [
          'Perímetro do quadrado ÷ 4 = lado; lado² = área.',
          'Área do retângulo ÷ um lado = outro lado.',
        ],
      },
      {
        heading: '5. Figuras compostas e áreas com desconto',
        body: `Terrenos reais raramente são retângulos perfeitos. A técnica é decompor em retângulos e triângulos conhecidos, ou calcular a área total e subtrair o pedaço que falta. Exemplo: terreno de 20 m × 15 m com uma casa de 8 m × 6 m no meio; área livre para plantio = área total − casa = 300 − 48 = 252 m².

Outro: um canteiro em L pode ser dividido em dois retângulos: um de 10 × 4 = 40 m² e outro de 6 × 3 = 18 m², total 58 m². Desenhe a figura no rascunho, marque as medidas e confira se todas as medidas necessárias estão dadas ou podem ser deduzidas (lado que falta = total − parte conhecida). O desenho evita somar pedaço repetido ou esquecer um trecho.`,
      },
      {
        heading: '6. Unidades e bom senso nas respostas',
        body: `Área sempre em unidade quadrada, perímetro em unidade simples. Se os lados estão em metros, a área sai em m²; para hectares, divida por 10.000: um terreno de 200 m × 150 m tem 30.000 m² = 3 ha. Se os lados vêm em unidades diferentes (2 km por 500 m), converta antes: 2.000 m × 500 m = 1.000.000 m² = 1 km² = 100 ha.

Teste de bom senso: a área de um retângulo 12 × 7 deve estar entre 10 × 7 = 70 e 15 × 7 = 105 — 84 está no intervalo. E o perímetro do mesmo retângulo, 38, é bem menor que a área numericamente quando os lados são grandes; se sua "área" deu menor que o perímetro com lados grandes, provavelmente você calculou o perímetro.`,
      },
    ],
    glossary: [
      { term: 'Perímetro', definition: 'Soma dos lados de uma figura; comprimento do contorno.', example: 'Retângulo 8 × 5: perímetro 26 m.' },
      { term: 'Área', definition: 'Medida da superfície, em unidades quadradas.', example: 'Retângulo 8 × 5: área 40 m².' },
      { term: 'Base e altura (triângulo)', definition: 'Base é um lado; altura é a distância perpendicular da base ao vértice oposto.', example: 'Base 14, altura 9: área = 14 × 9 ÷ 2 = 63 m².' },
      { term: 'Figura composta', definition: 'Figura que pode ser dividida em retângulos e triângulos conhecidos.', example: 'Terreno em L = dois retângulos somados.' },
    ],
    concreteExample: {
      title: 'Cerca e plantio no mesmo terreno',
      scenario: 'Um terreno retangular de 20 m por 15 m será cercado, deixando um portão de 3 m sem cerca, e toda a área será plantada. Quantos metros de cerca e qual a área de plantio?',
      resolution: `Passo 1 — cerca é perímetro menos portão: 2 × (20 + 15) = 70 m; 70 − 3 = 67 m de cerca. Passo 2 — plantio é área: 20 × 15 = 300 m². Verificação: as unidades confirmam — cerca em metros (comprimento), plantio em metros quadrados (superfície). Se alguém respondesse 300 m de cerca, teria calculado a área no lugar do perímetro: a troca clássica que a banca oferece como alternativa.`,
    },
    trap: 'Trocar área por perímetro (e vice-versa) e esquecer de dividir por 2 na área do triângulo. Some a isso o portão/parede que deve ser descontado do perímetro. Pergunte sempre: "cercar ou cobrir?" e confira a unidade da resposta.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-10-1',
        type: 'quiz',
        prompt: 'Um canteiro retangular mede 12 m de comprimento por 7 m de largura. Sua área é:',
        options: ['38 m²', '19 m²', '84 m²', '96 m²'],
        correctIndex: 2,
        feedback: 'Resolução: área do retângulo = comprimento × largura = 12 × 7 = 84 m². Erros: 38 é o perímetro, 2 × (12 + 7); 19 é a soma dos lados; 96 multiplica 12 × 8. Confira a unidade: área em m².',
      },
      {
        id: 'fix-ibge-rec-mat-10-2',
        type: 'quiz',
        prompt: 'Um terreno triangular tem base de 14 m e altura de 9 m. Sua área é:',
        options: ['126 m²', '63 m²', '46 m²', '23 m²'],
        correctIndex: 1,
        feedback: 'Resolução: área do triângulo = base × altura ÷ 2 = 14 × 9 ÷ 2 = 126 ÷ 2 = 63 m². Erros: 126 esquece de dividir por 2 (é a área do retângulo); 46 e 23 somam base e altura em vez de multiplicar.',
      },
      {
        id: 'fix-ibge-rec-mat-10-3',
        type: 'quiz',
        prompt: 'Um curral quadrado tem perímetro de 36 m. Sua área é:',
        options: ['36 m²', '72 m²', '144 m²', '81 m²'],
        correctIndex: 3,
        feedback: 'Resolução: lado = perímetro ÷ 4 = 36 ÷ 4 = 9 m. Área = 9 × 9 = 81 m². Erros: 36 repete o perímetro; 72 dobra o perímetro; 144 eleva 12 ao quadrado, dividindo o perímetro por 3 em vez de 4.',
      },
      {
        id: 'fix-ibge-rec-mat-10-4',
        type: 'quiz',
        prompt: 'Para cercar um terreno retangular de 20 m por 15 m, deixando um portão de 3 m sem cerca, serão necessários:',
        options: ['70 m de cerca', '67 m de cerca', '300 m de cerca', '73 m de cerca'],
        correctIndex: 1,
        feedback: 'Resolução: perímetro = 2 × (20 + 15) = 70 m. Descontando o portão: 70 − 3 = 67 m. Erros: 70 esquece o portão; 300 é a área (20 × 15), grandeza errada; 73 soma o portão em vez de subtrair.',
      },
    ],
  },
  'ibge-rec-mat-11': {
    readTimeMin: 13,
    sections: [
      {
        heading: '1. Volume: quanto cabe dentro',
        body: `Volume mede o espaço ocupado por um sólido — quanto cabe dentro de uma caixa, de um tanque, de um silo. Mede-se em unidades cúbicas: m³, cm³, ou em litros quando se trata de líquidos. A unidade básica é o cubo de 1 m de aresta: 1 m³. Imagine quantos cubinhos de 1 cm cabem numa caixa: é essa contagem, em três dimensões, que o volume faz.

A diferença para a área: área conta quadradinhos numa superfície (duas dimensões); volume conta cubinhos no espaço (três dimensões). Por isso a unidade é cúbica (m³) e não quadrada (m²). Se a sua resposta de volume saiu em m², algo está errado antes mesmo da conta.`,
        keyPoints: [
          'Volume = espaço interno, em unidades cúbicas (m³, cm³) ou litros.',
          'Área é 2 dimensões (m²); volume é 3 dimensões (m³).',
        ],
      },
      {
        heading: '2. Prisma retangular: comprimento × largura × altura',
        body: `A caixa em forma de paralelepípedo (prisma retangular) é o sólido mais cobrado: volume = comprimento × largura × altura. Caixa de 4 m × 3 m × 2 m: a base tem 4 × 3 = 12 m²; empilhando 2 m de altura, volume = 12 × 2 = 24 m³. Pense em camadas: cada camada de 1 m de altura tem o volume da área da base; multiplique pelo número de camadas (a altura).

A fórmula geral de qualquer prisma é: volume = área da base × altura. Para base triangular de área 10 m² e comprimento (altura do prisma) 5 m: volume = 50 m³. O cubo é o caso especial em que todas as arestas são iguais: cubo de aresta 6 cm tem volume 6 × 6 × 6 = 216 cm³. Não confunda com a área de uma face (36 cm²) — a banca coloca as duas lado a lado.`,
        codeBlock: `Caixa 4 m × 3 m × 2 m:
Base = 4 × 3 = 12 m²
Volume = 12 × 2 = 24 m³
Cubo de aresta 6: 6³ = 216`,
        callout: 'Cubo de aresta 6: volume 216, área da face 36, soma das arestas 72. A banca oferece os três números.',
      },
      {
        heading: '3. Volume e litros: a conversão que decide a questão',
        body: `A ponte é: 1 m³ = 1.000 litros e 1 litro = 1 dm³ = 1.000 cm³. Tanque de 5 m × 2 m × 1,5 m: volume = 5 × 2 × 1,5 = 15 m³, que equivalem a 15 × 1.000 = 15.000 litros. Se a pergunta pede litros e você responde 15, errou por um fator de 1.000 — e as alternativas 15, 150, 1.500 e 15.000 estarão todas lá para testar exatamente isso.

No sentido inverso: uma caixa-d'água de 500 litros tem volume de 0,5 m³. Um balde de 20 litros ocupa 20 dm³. Antes de calcular, veja em que unidade a resposta é pedida e converta no final (ou no início, se as medidas vierem em cm e a resposta em litros: calcule em cm³ e divida por 1.000).`,
        keyPoints: [
          '1 m³ = 1.000 L; 1 L = 1.000 cm³.',
          'Confira a unidade pedida: m³ e litros diferem por 1.000×.',
        ],
      },
      {
        heading: '4. Achar a dimensão que falta',
        body: `Conhecendo o volume e duas dimensões, ache a terceira dividindo. Um tanque tem volume de 180 m³, comprimento 12 m e largura 5 m. Qual a altura? Base = 12 × 5 = 60 m². Altura = volume ÷ base = 180 ÷ 60 = 3 m. Verificação: 12 × 5 × 3 = 180 ✓. O erro clássico é dividir só por uma dimensão: 180 ÷ 12 = 15, esquecendo a largura.

O mesmo vale para encher/esvaziar: um tanque de 15.000 litros enchendo a 500 litros por hora leva 15.000 ÷ 500 = 30 horas. E para empacotar: quantas caixinhas de 0,5 m³ cabem num depósito de 24 m³? 24 ÷ 0,5 = 48 caixinhas — desde que as dimensões permitam o encaixe, detalhe que enunciados mais elaborados podem explorar.`,
        codeBlock: `Volume 180 m³, base 12 m × 5 m = 60 m²
Altura = 180 ÷ 60 = 3 m`,
      },
      {
        heading: '5. Silos, tanques e o contexto agropecuário',
        body: `No Censo Agro, volume aparece em silos de grãos, tanques de leite, reservatórios de água e caçambas. Um silo em forma de prisma de base retangular 3 m × 2 m e altura 4 m guarda 24 m³ de grãos. Se cada metro cúbico de milho pesa cerca de 750 kg, são 24 × 750 = 18.000 kg = 18 toneladas. Repare na cadeia de conversões: volume → massa → toneladas.

Também aparece o volume de terra escavada, de adubo, de ração. O método é sempre o mesmo: identifique as três dimensões (convertendo para a mesma unidade antes), multiplique, e converta o resultado para a unidade pedida. Medidas em cm com resposta em litros, ou em m com resposta em litros, são as combinações preferidas da banca.`,
      },
    ],
    glossary: [
      { term: 'Volume', definition: 'Medida do espaço ocupado por um sólido, em unidades cúbicas.', example: 'Caixa 4 × 3 × 2 m: volume 24 m³.' },
      { term: 'Prisma retangular', definition: 'Sólido em forma de caixa, com faces retangulares (paralelepípedo).', example: 'Um tanque de 5 × 2 × 1,5 m.' },
      { term: 'Aresta', definition: 'Lado de um sólido; no cubo, todas as arestas são iguais.', example: 'Cubo de aresta 6 cm: volume 216 cm³.' },
      { term: 'Capacidade', definition: 'Volume interno expresso em litros.', example: '15 m³ = 15.000 L de capacidade.' },
    ],
    concreteExample: {
      title: 'Capacidade do tanque de leite',
      scenario: 'Um tanque retangular de 5 m de comprimento, 2 m de largura e 1,5 m de altura será usado para armazenar leite. Qual sua capacidade em litros?',
      resolution: `Passo 1 — volume em m³: 5 × 2 × 1,5 = 10 × 1,5 = 15 m³. Passo 2 — converta para litros: 15 × 1.000 = 15.000 litros. Verificação de bom senso: um tanque de 5 m de comprimento é grande; 15 mil litros é plausível para uma propriedade leiteira média, enquanto 15 litros seria um balde. A ordem de grandeza confirma a conversão.`,
    },
    trap: 'Esquecer a conversão m³ ↔ litros (fator 1.000) e confundir volume do cubo (aresta³) com área da face (aresta²). Confira sempre a unidade pedida e quantas dimensões você multiplicou: volume exige três.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-11-1',
        type: 'quiz',
        prompt: 'Uma caixa em forma de prisma retangular mede 4 m × 3 m × 2 m. Seu volume é:',
        options: ['9 m³', '12 m³', '20 m³', '24 m³'],
        correctIndex: 3,
        feedback: 'Resolução: volume = 4 × 3 × 2 = 24 m³. Erros: 9 soma as dimensões; 12 multiplica só duas (4 × 3, área da base); 20 soma produtos de pares. Volume exige as três dimensões multiplicadas.',
      },
      {
        id: 'fix-ibge-rec-mat-11-2',
        type: 'quiz',
        prompt: 'Um tanque de 5 m × 2 m × 1,5 m tem capacidade, em litros, de:',
        options: ['15 litros', '150 litros', '1.500 litros', '15.000 litros'],
        correctIndex: 3,
        feedback: 'Resolução: volume = 5 × 2 × 1,5 = 15 m³. Convertendo: 15 × 1.000 = 15.000 litros. Erros: 15 esquece a conversão; 150 e 1.500 erram o fator (é 1.000 litros por m³, não 10 nem 100).',
      },
      {
        id: 'fix-ibge-rec-mat-11-3',
        type: 'quiz',
        prompt: 'Um cubo tem aresta de 6 cm. Seu volume é:',
        options: ['36 cm³', '72 cm³', '216 cm³', '18 cm³'],
        correctIndex: 2,
        feedback: 'Resolução: volume do cubo = aresta³ = 6 × 6 × 6 = 216 cm³. Erros: 36 é a área de uma face (6²); 72 é a soma das 12 arestas (12 × 6); 18 é 3 × 6. Volume multiplica três dimensões.',
      },
      {
        id: 'fix-ibge-rec-mat-11-4',
        type: 'quiz',
        prompt: 'Um reservatório retangular tem volume de 180 m³, comprimento de 12 m e largura de 5 m. Sua altura é:',
        options: ['15 m', '3 m', '9 m', '30 m'],
        correctIndex: 1,
        feedback: 'Resolução: base = 12 × 5 = 60 m². Altura = volume ÷ base = 180 ÷ 60 = 3 m. Verificação: 12 × 5 × 3 = 180 ✓. Erros: 15 divide só pelo comprimento (180 ÷ 12); 30 divide só por 6; 9 não satisfaz a multiplicação.',
      },
    ],
  },
  'ibge-rec-mat-12': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Anatomia de uma tabela: leia antes de calcular',
        body: `Toda tabela tem título (o que ela mostra), cabeçalhos de linhas e colunas (o que cada número significa), unidade (toneladas? mil toneladas? %), período e fonte. A Cesgranrio testa se você lê essas informações ou se sai calculando com o primeiro número que vê. Antes de qualquer conta, responda: "o que cada linha representa? E cada coluna? Em que unidade estão os valores?"

Considere a tabela de produção de milho, em toneladas: município A produziu 1.200 t em 2024 e 1.500 t em 2025; município B, 900 t e 1.080 t; município C, 2.000 t e 1.800 t. Linhas são municípios, colunas são anos, unidade é tonelada. Com esse mapa mental, qualquer pergunta vira localizar a célula certa: produção de B em 2025 é o cruzamento da linha B com a coluna 2025: 1.080 t.`,
        codeBlock: `Produção de milho (toneladas)
Município | 2024  | 2025
A         | 1.200 | 1.500
B         |   900 | 1.080
C         | 2.000 | 1.800`,
        keyPoints: [
          'Leia título, cabeçalhos, unidade e período antes de calcular.',
          'Cada valor é o cruzamento de uma linha com uma coluna.',
        ],
      },
      {
        heading: '2. Comparar e somar: as operações básicas da tabela',
        body: `Com a tabela acima: qual foi a produção total dos três municípios em 2025? Some a coluna 2025: 1.500 + 1.080 + 1.800 = 4.380 toneladas. Quem soma a coluna errada (2024) obtém 1.200 + 900 + 2.000 = 4.100 — alternativa pronta para o distraído. Qual município mais produziu em 2024? C, com 2.000 t. E em 2025? Também C, com 1.800 t, embora tenha caído.

Diferenças: em 2025, quanto C produziu a mais que A? 1.800 − 1.500 = 300 t. Em 2024, a diferença era 2.000 − 1.200 = 800 t. Note como a banca pode pedir a diferença num ano e oferecer a do outro ano como alternativa. Circule o ano pedido no enunciado antes de olhar a tabela.`,
        callout: 'Somar a coluna do ano errado é o erro mais comum em tabelas. Circule no enunciado o ano/linha/coluna pedidos.',
      },
      {
        heading: '3. Variação absoluta e variação percentual',
        body: `Variação absoluta é a diferença simples: A cresceu 1.500 − 1.200 = 300 t; B cresceu 1.080 − 900 = 180 t; C caiu 1.800 − 2.000 = −200 t. Variação percentual divide a variação pelo valor inicial: A: 300/1.200 = 25% de aumento. B: 180/900 = 20%. C: −200/2.000 = −10% (queda de 10%).

Repare: A cresceu mais que B tanto em toneladas (300 > 180) quanto em percentual (25% > 20%). Mas nem sempre é assim: um município pequeno pode crescer pouco em toneladas e muito em percentual. Se a pergunta é "maior crescimento percentual", calcule as taxas; se é "maior aumento em toneladas", compare as diferenças. A banca troca as duas perguntas usando a mesma tabela.`,
        keyPoints: [
          'Variação absoluta = final − inicial (em toneladas, pessoas etc.).',
          'Variação percentual = variação ÷ valor inicial × 100.',
          'Maior aumento absoluto nem sempre é o maior percentual.',
        ],
      },
      {
        heading: '4. Totais, médias e participação no total',
        body: `Média é total dividido pela quantidade de itens: produção média por município em 2025 = 4.380 ÷ 3 = 1.460 t. Participação no total é parte dividida pelo total: em 2025, A responde por 1.500/4.380 ≈ 34,2% da produção dos três. Quando a tabela já traz uma linha ou coluna de "Total", use-a para conferir suas somas — e desconfie se a sua soma não bater com o total impresso: você leu alguma célula errada.

Cuidado com unidades compostas: se o título diz "produção (mil toneladas)" e a célula mostra 1,5, são 1.500 toneladas. Tabelas do IBGE usam muito "mil", "milhões" e "%" no cabeçalho. Ignorar o "mil" gera respostas 1.000 vezes menores — e a alternativa correspondente estará lá.`,
        callout: 'Confira a unidade do cabeçalho: "mil toneladas" multiplica cada célula por 1.000.',
      },
      {
        heading: '5. Combinar informações: questões em duas etapas',
        body: `Questões mais elaboradas combinam células: "Se em 2026 o município A crescer novamente 25% sobre 2025, quanto produzirá?" Base 2025: 1.500 × 1,25 = 1.875 t. Ou: "Quantos por cento a produção total de 2025 superou a de 2024?" Totais: 2024 = 4.100; 2025 = 4.380. Variação: 280; taxa: 280/4.100 ≈ 6,8%. O método é montar as quantidades intermediárias com calma, anotando o que cada número representa.

Também aparecem tabelas com dados faltando, em que o total permite deduzir a célula vazia: se o total de 2025 é 4.380 e A + B = 2.580, então C = 4.380 − 2.580 = 1.800. Trate como equação simples: total menos partes conhecidas. Anote cada etapa; em tabela, o erro raramente é de conta — é de leitura.`,
      },
    ],
    glossary: [
      { term: 'Cabeçalho', definition: 'Linha/coluna que identifica o que os números representam.', example: 'Colunas "2024" e "2025"; linhas com os municípios.' },
      { term: 'Célula', definition: 'Cruzamento de uma linha com uma coluna; guarda um valor.', example: 'Produção de B em 2025: 1.080 t.' },
      { term: 'Variação absoluta', definition: 'Diferença entre valor final e inicial, na unidade da tabela.', example: 'A: 1.500 − 1.200 = +300 t.' },
      { term: 'Participação', definition: 'Parte dividida pelo total, geralmente em %.', example: 'A em 2025: 1.500/4.380 ≈ 34,2%.' },
    ],
    concreteExample: {
      title: 'Lendo a tabela de produção de milho',
      scenario: 'Na tabela da seção 1 (produção de milho em toneladas: A 1.200→1.500; B 900→1.080; C 2.000→1.800, de 2024 para 2025), qual município teve o maior crescimento percentual e de quanto foi?',
      resolution: `Passo 1 — variação absoluta de cada um: A: +300 t; B: +180 t; C: −200 t (queda, fora da disputa). Passo 2 — divida pelo valor inicial: A: 300/1.200 = 0,25 = 25%. B: 180/900 = 0,20 = 20%. Passo 3 — compare: A cresceu 25%, mais que os 20% de B. Resposta: município A, com 25% de crescimento. Verificação: 1.200 × 1,25 = 1.500 ✓ e 900 × 1,20 = 1.080 ✓.`,
    },
    trap: 'Ler a coluna/linha errada, ignorar a unidade do cabeçalho ("mil toneladas") e confundir maior aumento absoluto com maior aumento percentual. Circule o que a pergunta pede e confira a unidade antes de calcular.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-12-1',
        type: 'quiz',
        prompt: 'Produção de milho (t): A — 2024: 1.200, 2025: 1.500; B — 2024: 900, 2025: 1.080; C — 2024: 2.000, 2025: 1.800. O aumento da produção do município A, em toneladas, foi de:',
        options: ['200 t', '300 t', '2.700 t', '500 t'],
        correctIndex: 1,
        feedback: 'Resolução: variação = final − inicial = 1.500 − 1.200 = 300 t. Erros: 200 é a queda de C em módulo; 2.700 soma os dois anos de A; 500 subtrai valores de municípios diferentes.',
      },
      {
        id: 'fix-ibge-rec-mat-12-2',
        type: 'quiz',
        prompt: 'Produção de milho (t): A — 2024: 1.200, 2025: 1.500; B — 2024: 900, 2025: 1.080; C — 2024: 2.000, 2025: 1.800. A produção total dos três municípios em 2025 foi de:',
        options: ['4.100 t', '4.280 t', '4.380 t', '4.480 t'],
        correctIndex: 2,
        feedback: 'Resolução: some a coluna 2025: 1.500 + 1.080 + 1.800 = 4.380 t. Erros: 4.100 é o total de 2024 (coluna errada); 4.280 e 4.480 são erros de soma. Circule o ano pedido antes de somar.',
      },
      {
        id: 'fix-ibge-rec-mat-12-3',
        type: 'quiz',
        prompt: 'Produção de milho (t): A — 2024: 1.200, 2025: 1.500; B — 2024: 900, 2025: 1.080; C — 2024: 2.000, 2025: 1.800. O crescimento percentual do município B foi de:',
        options: ['15%', '18%', '25%', '20%'],
        correctIndex: 3,
        feedback: 'Resolução: variação de B = 1.080 − 900 = 180 t. Taxa = 180/900 = 0,20 = 20%. Erros: 25% é o crescimento de A; 18% divide 180 por 1.000; 15% usa base errada. Variação percentual divide pelo valor inicial.',
      },
      {
        id: 'fix-ibge-rec-mat-12-4',
        type: 'quiz',
        prompt: 'Produção de milho (t): A — 2024: 1.200, 2025: 1.500; B — 2024: 900, 2025: 1.080; C — 2024: 2.000, 2025: 1.800. Em 2025, quantas toneladas C produziu a mais que A?',
        options: ['800 t', '300 t', '3.300 t', '200 t'],
        correctIndex: 1,
        feedback: 'Resolução: em 2025, C = 1.800 e A = 1.500; diferença = 300 t. Erros: 800 é a diferença em 2024 (2.000 − 1.200), ano errado; 3.300 soma os dois; 200 é a queda de C entre os anos.',
      },
    ],
  },
  'ibge-rec-mat-13': {
    readTimeMin: 14,
    sections: [
      {
        heading: '1. Os três gráficos que a prova usa',
        body: `Gráfico de barras (ou colunas) compara categorias: visitas por dia da semana, produção por município. A altura de cada barra é o valor. Gráfico de linhas mostra evolução no tempo: produção ano a ano, temperatura ao longo do dia; a inclinação indica crescimento (sobe), queda (desce) ou estabilidade (plana). Gráfico de setores (pizza) mostra partes de um todo em porcentagem: cada fatia é uma fração de 100%.

Antes de ler qualquer valor, identifique: título, o que está em cada eixo, a unidade e a escala (de quanto em quanto são as marcas). Um gráfico de barras de visitas com marcas de 10 em 10 exige estimar valores entre marcas; a Cesgranrio costuma rotular os valores ou usar marcas que permitem leitura exata. Se a barra passa um pouco do 50 e as marcas são de 10, o valor está entre 50 e 60 — use as alternativas para decidir.`,
        keyPoints: [
          'Barras: comparar categorias. Linhas: evolução no tempo. Setores: partes do todo.',
          'Leia título, eixos, unidade e escala antes dos valores.',
        ],
      },
      {
        heading: '2. Ler valores e somar: gráfico de barras',
        body: `Considere as visitas de uma equipe por dia: segunda 40, terça 55, quarta 50, quinta 75, sexta 60. Total da semana: 40 + 55 + 50 + 75 + 60. Some em pares: 40 + 60 = 100; 55 + 50 = 105; 100 + 105 + 75 = 280 visitas. Média diária: 280 ÷ 5 = 56 visitas por dia. O dia mais produtivo foi quinta (75) e o menos, segunda (40).

Diferenças e comparações saem direto: quinta teve 75 − 40 = 35 visitas a mais que segunda. Em percentual, de segunda para sexta: subiu de 40 para 60, aumento de 20 sobre base 40, ou seja, 50%. Repare que o gráfico só entrega os valores; as operações são as mesmas de sempre — soma, média, diferença, porcentagem. O trabalho é ler os números certos.`,
        codeBlock: `Visitas: seg 40, ter 55, qua 50, qui 75, sex 60
Total = 280; média = 280 ÷ 5 = 56 por dia`,
      },
      {
        heading: '3. Gráfico de linhas: tendência e variação',
        body: `No gráfico de linhas, cada ponto é um valor num instante, e os segmentos ligam os pontos. Segmento subindo = crescimento; descendo = queda; horizontal = estabilidade. Quanto mais inclinado, mais rápida a variação. Exemplo: produção de 100 t em 2021, 120 t em 2022, 120 t em 2023 e 90 t em 2024. Cresceu de 2021 para 2022 (+20 t, +20%), ficou estável até 2023 e caiu em 2024 (−30 t, −25% sobre 120).

Perguntas típicas: "em que período houve queda?", "qual o maior valor e quando?", "qual a variação entre o primeiro e o último ano?" (90 − 100 = −10 t, ou −10%). Não confunda o valor num ano com a variação entre anos: a altura do ponto é o valor; a diferença de alturas é a variação.`,
        keyPoints: [
          'Altura do ponto = valor; diferença de alturas = variação.',
          'Inclinação maior = variação mais rápida.',
        ],
      },
      {
        heading: '4. Gráfico de setores: porcentagem do todo',
        body: `Na pizza, cada fatia é uma porcentagem do total, e todas somam 100%. Se um gráfico mostra que 35% dos 400 estabelecimentos entrevistados são de pecuária, são 0,35 × 400 = 140 estabelecimentos. Se outra fatia marca 25%, são 100 estabelecimentos. Para achar a fatia que falta, subtraia de 100%: fatias de 35%, 25% e 15% deixam 100 − 75 = 25% para a última.

O ângulo da fatia também pode ser cobrado: a pizza inteira tem 360°, então 25% correspondem a 90° (um quarto de volta), 50% a 180° (metade) e 10% a 36°. Se uma fatia ocupa exatamente metade do círculo, ela é 50% mesmo sem rótulo. Use essas referências visuais para estimar fatias sem número.`,
        codeBlock: `35% de 400 = 0,35 × 400 = 140
Fatia que falta: 100% − (35% + 25% + 15%) = 25%
Ângulo: 25% de 360° = 90°`,
      },
      {
        heading: '5. Escala do eixo: a armadilha visual',
        body: `Nem todo eixo vertical começa em zero. Se um gráfico de barras mostra valores 90 e 100 com o eixo começando em 80, a barra do 100 parece o dobro da do 90 — mas a diferença real é de apenas 10, cerca de 11%. A Cesgranrio pode testar se você lê os números ou se deixa enganar pelo tamanho visual. Sempre leia os valores no eixo, nunca compare só pelo comprimento da barra sem ver onde o eixo começa.

Também confira o intervalo entre marcas: marcas de 0, 20, 40, 60 significam que cada espaço vale 20; uma barra na metade entre 40 e 60 vale 50. E em gráficos com dois eixos ou duas séries (duas linhas, barras agrupadas), identifique a legenda: qual cor é qual ano/município. Trocar as séries é erro de leitura, não de conta — e é o mais comum.`,
        callout: 'Eixo que não começa em zero exagera diferenças. Leia os números do eixo, não só o tamanho das barras.',
      },
    ],
    glossary: [
      { term: 'Gráfico de barras', definition: 'Compara valores de categorias pela altura das barras.', example: 'Visitas por dia da semana.' },
      { term: 'Gráfico de linhas', definition: 'Mostra a evolução de uma grandeza ao longo do tempo.', example: 'Produção anual de 2021 a 2024.' },
      { term: 'Gráfico de setores', definition: 'Mostra partes de um todo em porcentagem (pizza).', example: '35% pecuária, 25% agricultura...' },
      { term: 'Escala do eixo', definition: 'Intervalo entre as marcas do eixo e seu valor inicial.', example: 'Marcas de 20 em 20, começando em 0.' },
      { term: 'Legenda', definition: 'Identifica o que cada cor/série do gráfico representa.', example: 'Azul = 2024, verde = 2025.' },
    ],
    concreteExample: {
      title: 'Semana de visitas no gráfico de barras',
      scenario: 'Um gráfico de barras mostra as visitas da equipe: segunda 40, terça 55, quarta 50, quinta 75 e sexta 60. Qual foi a média diária de visitas e qual o aumento percentual de segunda para sexta?',
      resolution: `Passo 1 — total: 40 + 55 + 50 + 75 + 60 = 280 visitas. Passo 2 — média: 280 ÷ 5 = 56 visitas por dia. Passo 3 — aumento de segunda (40) para sexta (60): variação de 20 sobre base 40, ou seja, 20/40 = 50% de aumento. Verificação: 40 × 1,50 = 60 ✓. Note que a média (56) está entre o menor (40) e o maior (75) valor, como deve ser — média fora desse intervalo denunciaria erro de soma.`,
    },
    trap: 'Comparar barras pelo tamanho visual sem ler a escala (eixo que não começa em zero), trocar as séries da legenda e confundir valor com variação no gráfico de linhas. Leia título, eixos, escala e legenda antes de qualquer número.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-13-1',
        type: 'quiz',
        prompt: 'Um gráfico de barras mostra as visitas da equipe: segunda 40, terça 55, quarta 50, quinta 75, sexta 60. O total de visitas da semana foi:',
        options: ['240', '260', '280', '300'],
        correctIndex: 2,
        feedback: 'Resolução: 40 + 55 + 50 + 75 + 60 = 280. Somando em pares: (40 + 60) + (55 + 50) + 75 = 100 + 105 + 75 = 280. Erros: 240 esquece um dia; 260 e 300 são erros de soma ou de leitura de uma barra.',
      },
      {
        id: 'fix-ibge-rec-mat-13-2',
        type: 'quiz',
        prompt: 'Visitas da equipe: segunda 40, terça 55, quarta 50, quinta 75, sexta 60. A média diária de visitas foi:',
        options: ['50', '56', '60', '70'],
        correctIndex: 1,
        feedback: 'Resolução: total 280 ÷ 5 dias = 56 visitas por dia. Erros: 50 é o valor de quarta; 60 é o de sexta; 70 divide o total por 4. A média deve ficar entre o menor (40) e o maior (75) valor.',
      },
      {
        id: 'fix-ibge-rec-mat-13-3',
        type: 'quiz',
        prompt: 'Visitas da equipe: segunda 40, terça 55, quarta 50, quinta 75, sexta 60. O aumento percentual das visitas de segunda para sexta foi de:',
        options: ['20%', '33%', '50%', '60%'],
        correctIndex: 2,
        feedback: 'Resolução: de 40 para 60, variação de 20 sobre a base inicial 40: 20/40 = 0,50 = 50%. Verificação: 40 × 1,50 = 60 ✓. Erros: 20% confunde a variação absoluta (20) com a taxa; 33% divide 20 pelo valor final 60; 60% confunde o valor final com a taxa.',
      },
      {
        id: 'fix-ibge-rec-mat-13-4',
        type: 'quiz',
        prompt: 'Num gráfico de setores sobre 400 estabelecimentos entrevistados, a fatia da pecuária corresponde a 35%. O número de estabelecimentos de pecuária é:',
        options: ['35', '120', '140', '260'],
        correctIndex: 2,
        feedback: 'Resolução: 35% de 400 = 0,35 × 400 = 140. Erros: 35 confunde a taxa com a quantidade; 120 é 30% de 400; 260 é o restante (65% de 400), ou seja, quem não é pecuária.',
      },
    ],
  },
  'ibge-rec-mat-14': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1. Escala: quantas vezes o mapa encolheu o terreno',
        body: `Escala é a razão entre a medida no mapa e a medida real, na mesma unidade. Escala 1:50.000 significa que 1 cm no mapa corresponde a 50.000 cm no terreno. Convertendo: 50.000 cm = 500 m = 0,5 km. Ou seja, cada centímetro do mapa vale meio quilômetro real. Quanto maior o segundo número, maior a área representada e menor o detalhe: 1:1.000.000 mostra um estado inteiro; 1:10.000 mostra um bairro ou um setor censitário com detalhe.

A conta central: distância real = distância no mapa × denominador da escala (mantendo a unidade). Mediu 6 cm num mapa 1:50.000: distância real = 6 × 50.000 = 300.000 cm. Convertendo para km: 300.000 cm = 3.000 m = 3 km. Guarde a cadeia de conversão: cm → m divide por 100; m → km divide por 1.000; cm → km divide por 100.000.`,
        codeBlock: `Escala 1:50.000 → 1 cm no mapa = 50.000 cm = 500 m reais
6 cm no mapa → 6 × 50.000 = 300.000 cm = 3 km`,
        keyPoints: [
          'Distância real = medida no mapa × denominador da escala.',
          'cm → km: divida por 100.000.',
          'Escala maior (1:10.000) = mais detalhe, área menor.',
        ],
      },
      {
        heading: '2. O caminho inverso: do terreno para o mapa',
        body: `Para saber quanto uma distância real mede no mapa, divida pelo denominador da escala — depois de converter para a mesma unidade. Uma estrada de 4,5 km num mapa 1:25.000: primeiro converta 4,5 km para cm: 4,5 km = 4.500 m = 450.000 cm. Depois divida: 450.000 ÷ 25.000 = 18 cm no mapa. Verificação: 18 × 25.000 = 450.000 cm = 4,5 km ✓.

Atalho útil: em escala 1:25.000, cada centímetro vale 250 m, ou 0,25 km. Então 4,5 km ÷ 0,25 km/cm = 18 cm. Calcular "quanto vale 1 cm" em km ou m costuma ser o caminho mais rápido e menos sujeito a erro de zeros. Faça isso sempre no início da questão: 1:50.000 → 1 cm = 0,5 km; 1:100.000 → 1 cm = 1 km; 1:20.000 → 1 cm = 200 m.`,
        keyPoints: [
          'Medida no mapa = distância real ÷ denominador (mesma unidade).',
          'Atalho: calcule quanto vale 1 cm (ex.: 1:25.000 → 1 cm = 250 m).',
        ],
      },
      {
        heading: '3. Escala gráfica, legenda e orientação',
        body: `Além da escala numérica (1:50.000), muitos mapas trazem escala gráfica: uma barrinha dividida em trechos rotulados (0, 1, 2, 3 km). Você mede a distância no mapa com régua ou com um pedaço de papel e compara com a barrinha. Se o trecho de 1 km da barrinha mede 2 cm e a distância entre dois pontos mede 7 cm, são 7 ÷ 2 = 3,5 km. A vantagem: se o mapa for ampliado ou reduzido na impressão, a barrinha muda junto e continua válida — a escala numérica, não.

Legenda explica símbolos: estrada pavimentada, estrada de terra, rio, limite de setor, sede de município. Orientação é dada pela rosa dos ventos ou seta do norte: com o norte para cima, leste fica à direita, sul embaixo, oeste à esquerda. Para o recenseador, cruzar mapa do setor, descritivo de limites e legenda é o que evita coletar fora da área atribuída.`,
        keyPoints: [
          'Escala gráfica continua válida se o mapa for ampliado/reduzido.',
          'Norte para cima: leste à direita, oeste à esquerda.',
          'Legenda define símbolos de vias, rios e limites.',
        ],
      },
      {
        heading: '4. Área no mapa: a escala vai ao quadrado',
        body: `Aqui está a pegadinha mais sofisticada do tópico. A escala vale para comprimentos; para áreas, o fator é o quadrado da escala. Um quadrado de 2 cm de lado num mapa 1:10.000: cada lado real mede 2 × 10.000 = 20.000 cm = 200 m. A área real é 200 × 200 = 40.000 m² = 4 hectares. Quem multiplica a área do mapa (4 cm²) pelo denominador uma vez só obtém 40.000 cm² = 4 m², errando por um fator enorme.

O método seguro: converta primeiro os lados para a medida real, depois calcule a área com as medidas reais. Nunca aplique a escala linear direto sobre a área. O mesmo cuidado vale ao contrário: para desenhar no mapa um terreno de 200 m × 300 m em escala 1:10.000, os lados no papel serão 2 cm × 3 cm.`,
        codeBlock: `Quadrado de 2 cm no mapa 1:10.000
Lado real: 2 × 10.000 = 20.000 cm = 200 m
Área real: 200 × 200 = 40.000 m² = 4 ha`,
        callout: 'Área usa a escala ao quadrado. Converta os lados primeiro, calcule a área depois.',
      },
      {
        heading: '5. Rotas e distâncias em trechos',
        body: `Distâncias em rota somam trechos. Num mapa 1:20.000, um percurso tem dois trechos medidos de 3 cm e 5 cm. Total no mapa: 8 cm. Como 1 cm vale 200 m nessa escala, a distância real é 8 × 200 = 1.600 m = 1,6 km. Ou pela conta completa: 8 × 20.000 = 160.000 cm = 1,6 km. Some os trechos no mapa antes de converter, ou converta cada um e some — o resultado é o mesmo.

Cuidado com distância em linha reta versus distância pela estrada: o mapa permite medir a reta entre dois pontos, mas o deslocamento real segue as vias, geralmente mais longo. Se o enunciado fala em "percurso" ou "trajeto pela estrada", some os trechos do caminho; se fala em "distância entre os pontos", meça a reta. E sempre confira a escala indicada naquele mapa específico — cada mapa da questão pode ter a sua.`,
        keyPoints: [
          'Some os trechos da rota antes ou depois de converter.',
          'Linha reta ≠ distância pela estrada. Leia o que foi pedido.',
        ],
      },
    ],
    glossary: [
      { term: 'Escala', definition: 'Razão entre a medida no mapa e a medida real correspondente.', example: '1:50.000 → 1 cm = 500 m reais.' },
      { term: 'Escala gráfica', definition: 'Barrinha no mapa com trechos rotulados em distância real.', example: 'Trecho de 2 cm rotulado "1 km".' },
      { term: 'Legenda', definition: 'Quadro que explica os símbolos usados no mapa.', example: 'Linha azul = rio; linha tracejada = limite do setor.' },
      { term: 'Rosa dos ventos', definition: 'Símbolo que indica as direções: norte, sul, leste, oeste.', example: 'Seta N apontando para o topo do mapa.' },
      { term: 'Croqui', definition: 'Desenho simplificado de uma área, nem sempre em escala exata.', example: 'Croqui do setor com as estradas principais.' },
    ],
    concreteExample: {
      title: 'Distância até a sede do município',
      scenario: 'Num mapa de escala 1:50.000, a distância em linha reta entre um estabelecimento e a sede do município mede 6 cm. Qual a distância real, em quilômetros?',
      resolution: `Passo 1 — quanto vale 1 cm: 50.000 cm = 500 m = 0,5 km. Passo 2 — multiplique: 6 × 0,5 = 3 km. Verificação pela conta completa: 6 × 50.000 = 300.000 cm; dividindo por 100.000 (cm → km), 3 km ✓. Bom senso: num mapa municipal, 6 cm representando 3 km é razoável; 30 km ou 0,3 km denunciariam erro de conversão.`,
    },
    trap: 'Aplicar a escala linear sobre área (o correto é converter os lados e depois calcular a área, efeito quadrado) e errar a conversão cm → km por um zero. Calcule quanto vale 1 cm na unidade da resposta antes de multiplicar.',
    activities: [
      {
        id: 'fix-ibge-rec-mat-14-1',
        type: 'quiz',
        prompt: 'Num mapa de escala 1:50.000, dois pontos distam 6 cm. A distância real entre eles é:',
        options: ['0,3 km', '3 km', '30 km', '300 km'],
        correctIndex: 1,
        feedback: 'Resolução: 1 cm vale 50.000 cm = 0,5 km. Logo 6 cm valem 6 × 0,5 = 3 km. Pela conta completa: 6 × 50.000 = 300.000 cm = 3 km. Erros: 0,3, 30 e 300 são erros de conversão de cm para km (divida por 100.000).',
      },
      {
        id: 'fix-ibge-rec-mat-14-2',
        type: 'quiz',
        prompt: 'Uma estrada de 4,5 km será desenhada num mapa de escala 1:25.000. No mapa, ela medirá:',
        options: ['11,25 cm', '45 cm', '18 cm', '180 cm'],
        correctIndex: 2,
        feedback: 'Resolução: 1 cm vale 25.000 cm = 250 m = 0,25 km. Medida no mapa: 4,5 ÷ 0,25 = 18 cm. Verificação: 18 × 25.000 = 450.000 cm = 4,5 km ✓. Erros: 11,25 multiplica em vez de dividir; 45 e 180 erram a conversão de km para cm.',
      },
      {
        id: 'fix-ibge-rec-mat-14-3',
        type: 'quiz',
        prompt: 'Num mapa de escala 1:10.000, um terreno quadrado é representado por um quadrado de 2 cm de lado. A área real do terreno é:',
        options: ['400 m²', '20.000 m²', '200 m²', '40.000 m²'],
        correctIndex: 3,
        feedback: 'Resolução: lado real = 2 × 10.000 = 20.000 cm = 200 m. Área = 200 × 200 = 40.000 m² (4 ha). Erros: 400 aplica a escala uma vez sobre a área; 20.000 é o lado em cm, não a área; 200 é o lado em metros. Área usa a escala ao quadrado: converta os lados primeiro.',
      },
      {
        id: 'fix-ibge-rec-mat-14-4',
        type: 'quiz',
        prompt: 'Num mapa de escala 1:20.000, um percurso tem dois trechos medidos de 3 cm e 5 cm. A distância real do percurso é:',
        options: ['0,8 km', '16 km', '1,6 km', '160 km'],
        correctIndex: 2,
        feedback: 'Resolução: total no mapa = 3 + 5 = 8 cm. Nessa escala, 1 cm vale 20.000 cm = 200 m. Distância real: 8 × 200 = 1.600 m = 1,6 km. Erros: 0,8 usa só metade do percurso; 16 e 160 erram a conversão para km.',
      },
    ],
  },
};
