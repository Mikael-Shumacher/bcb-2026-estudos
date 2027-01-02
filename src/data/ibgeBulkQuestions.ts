import { Question, SubjectId } from '../types';
import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';

/**
 * Treino complementar do IBGE Recenseador.
 *
 * Histórico: este arquivo gerava 100 questões por disciplina repetindo os
 * mesmos poucos modelos com um número falso de "versão/registro/situação N"
 * no enunciado — na prática, a mesma questão 5–9 vezes, algumas com dois
 * gabaritos defensáveis e, em Conhecimentos Técnicos, alternativas que eram
 * fragmentos de frase. Isso foi removido: ficam apenas questões únicas,
 * revisadas uma a uma (Português e Técnicos) e, em Matemática, dois
 * exercícios paramétricos por tópico com valores limpos e resolução completa.
 * A cobertura por tópico é garantida por ibgeVerticalizedQuestions (2/tópico)
 * e ibgeChallengeQuestions (1/tópico, nível difícil).
 */

type Seed = {
  prompt: string;
  answer: string;
  wrong: [string, string, string, string];
  explanation: string;
};

const EXAM_INFO = {
  banca: 'Cesgranrio (padrão autoral)',
  orgao: 'IBGE',
  ano: 2027,
  cargo: 'Recenseador — 12º Censo Agro',
  contestId: 'ibge-apm-2026',
};

function makeQuestion(
  index: number,
  subjectId: SubjectId,
  topicId: string,
  topicTitle: string,
  prefix: string,
  seed: Seed,
  difficulty: 'facil' | 'medio' | 'dificil' = 'medio'
): Question {
  const correctIndex = index % 5;
  const options = [...seed.wrong];
  options.splice(correctIndex, 0, seed.answer);
  return {
    id: `${prefix}-${String(index + 1).padStart(3, '0')}`,
    subjectId,
    topicId,
    topicTitle,
    difficulty,
    source: 'curada',
    banca: 'Treino autoral — Edital IBGE 03/2026',
    statement: seed.prompt,
    options,
    correctIndex,
    explanation: seed.explanation,
    examInfo: EXAM_INFO,
  };
}

// Uma questão revisada por tópico de Língua Portuguesa (LP 1–LP 11).
const PORTUGUESE_SEEDS: Seed[] = [
  {
    prompt: 'Leia o aviso: “O recenseador confirmou o mapa, mas pesquisou também uma unidade citada pelo morador.” Qual conclusão está mais segura?',
    answer: 'A unidade deve ser verificada em campo e tratada pelos procedimentos, mesmo que não estivesse no roteiro inicial.',
    wrong: ['O relato do morador substitui a entrevista com o produtor.', 'Todo endereço citado por um morador é automaticamente recenseável.', 'O mapa perde a validade depois do aviso do morador.', 'A unidade deve ser incluída sem nenhuma confirmação em campo.'],
    explanation: 'O texto mostra apuração de uma unidade fora do roteiro inicial. Isso não dispensa a verificação nem garante o enquadramento: a lista e o mapa orientam, mas a cobertura exige conferir a unidade encontrada e aplicar o protocolo.',
  },
  {
    prompt: 'No trecho “área de acesso restrito”, a palavra “restrito” é melhor interpretada como:',
    answer: 'Limitado por uma condição.',
    wrong: ['Livre em qualquer horário.', 'Amplo e sem nenhuma limitação.', 'Proibido em todo o território nacional.', 'Irrelevante para o trajeto da equipe.'],
    explanation: 'Pelo contexto, “restrito” indica limitação de acesso. Não significa proibição absoluta em qualquer lugar nem liberdade total: o sentido da palavra é decidido pela frase em que ela aparece.',
  },
  {
    prompt: 'Assinale a alternativa com a pontuação adequada:',
    answer: 'Antes de sair, confira o mapa e o descritivo.',
    wrong: ['Antes, de sair confira o mapa e o descritivo.', 'Antes de sair confira, o mapa e o descritivo.', 'Antes de sair, confira o mapa, e o descritivo.', 'Antes de sair confira o mapa, e o descritivo.'],
    explanation: 'A oração adverbial deslocada (“antes de sair”) é separada por vírgula. Não se usa vírgula entre o verbo “confira” e seus complementos (“o mapa e o descritivo”), nem antes do “e” que liga dois complementos simples.',
  },
  {
    prompt: 'Na instrução “localize o acesso; depois, confirme o endereço”, a relação entre as duas ações é de:',
    answer: 'Sequência: a localização antecede a confirmação, em etapas distintas.',
    wrong: ['Causa: confirmar o endereço é o motivo de localizar o acesso.', 'Alternância: deve-se fazer apenas uma das duas ações.', 'Conclusão: a confirmação decorre logicamente da localização.', 'Oposição: a segunda ação contradiz a primeira.'],
    explanation: 'O advérbio “depois” marca a ordem temporal das etapas. Não há causa, conclusão nem oposição: são duas ações em sequência operacional. O ponto e vírgula separa as etapas e “depois” ordena as ações no tempo. Não há relação de causa, conclusão ou oposição entre localizar o acesso e confirmar o endereço.',
  },
  {
    prompt: 'Qual frase está grafada corretamente?',
    answer: 'A equipe registrou a descrição do trajeto e manteve discrição.',
    wrong: ['A equipe registrou a discrição do trajeto e manteve descrição.', 'A equipe registrou a descrissão do trajeto e manteve discrição.', 'A equipe registrou a descrição do trajeto e manteve discrissão.', 'A equipe registrou a descreção do trajeto e manteve discrição.'],
    explanation: '“Descrição” (com e) é o ato de descrever; “discrição” (com i) é reserva, cuidado. As formas com “ss” ou “eção” não existem na ortografia oficial.',
  },
  {
    prompt: 'Na palavra “geográfica”, a sílaba tônica é:',
    answer: '“grá”, pois a palavra é proparoxítona.',
    wrong: ['“fi”, pois a palavra é paroxítona.', '“ge”, pois a palavra é oxítona.', '“ca”, pois a última sílaba é a mais forte.', '“o”, pois há um hiato tônico.'],
    explanation: 'Separando: ge-o-grá-fi-ca. A sílaba mais forte é a antepenúltima (“grá”), o que classifica a palavra como proparoxítona — e toda proparoxítona é acentuada.',
  },
  {
    prompt: 'Na frase “foram entregues os novos mapas”, a palavra “novos” pertence a qual classe?',
    answer: 'Adjetivo, pois caracteriza o substantivo “mapas”.',
    wrong: ['Advérbio, pois modifica o verbo “foram”.', 'Preposição, pois liga dois termos da frase.', 'Conjunção, pois une duas orações.', 'Verbo, pois indica uma ação.'],
    explanation: '“Novos” atribui uma qualidade a “mapas” e concorda com ele em gênero e número: é adjetivo. A classe de uma palavra se decide pela função que ela exerce na frase.',
  },
  {
    prompt: 'Assinale a frase com concordância correta:',
    answer: 'Mais de um setor foi conferido e muitos endereços foram atualizados.',
    wrong: ['Mais de um setor foram conferidos e muitos endereços foi atualizado.', 'Mais de um setor foi conferidos e muitos endereços foi atualizados.', 'Mais de um setor foram conferido e muitos endereços foram atualizado.', 'Mais de um setor foi conferido e muitos endereço foi atualizados.'],
    explanation: 'A expressão “mais de um” leva o verbo ao singular (“foi conferido”). Já “muitos endereços”, sujeito no plural, exige “foram atualizados”, com particípio também no plural.',
  },
  {
    prompt: 'Qual construção está correta segundo a regência verbal?',
    answer: 'A equipe obedeceu às orientações e informou os dados à supervisora.',
    wrong: ['A equipe obedeceu as orientações e informou a supervisora aos dados.', 'A equipe obedeceu pelos procedimentos e informou de dados à supervisora.', 'A equipe obedeceu das orientações e informou à supervisora aos dados.', 'A equipe obedeceu nas orientações e informou os dados na supervisora.'],
    explanation: '“Obedecer” é verbo transitivo indireto: obedece-se A algo — daí “às orientações” (a + as). “Informar” admite informar algo a alguém: “informou os dados à supervisora”. As demais trocam as preposições exigidas.',
  },
  {
    prompt: 'Transforme para a voz passiva analítica: “A supervisora revisou o mapa do setor.”',
    answer: 'O mapa do setor foi revisado pela supervisora.',
    wrong: ['A supervisora foi revisada pelo mapa do setor.', 'Revisou-se a supervisora pelo mapa do setor.', 'O mapa do setor reviu a supervisora.', 'A supervisora revisava-se no mapa do setor.'],
    explanation: 'Na passiva analítica, o objeto direto (“o mapa do setor”) vira sujeito paciente, o verbo vai para “ser + particípio” (“foi revisado”, concordando com “mapa”) e o agente aparece com “pela”.',
  },
  {
    prompt: 'Na frase “A recenseadora informou que o mapa dela estava incompleto”, a ambiguidade pode ser eliminada por:',
    answer: 'A recenseadora informou que o mapa da própria recenseadora estava incompleto.',
    wrong: ['Ela informou que seu mapa estava incompleto.', 'A equipe disse que o mapa dela estava incompleto.', 'A supervisora informou que ela estava incompleta.', 'O mapa dela informou que a recenseadora estava incompleta.'],
    explanation: 'O possessivo “dela” não deixa claro de quem é o mapa. Repetir o referente (“da própria recenseadora”) elimina a ambiguidade; as outras opções mantêm ou aumentam a confusão.',
  },
];

// Uma questão revisada por tópico de Conhecimentos Técnicos (CT 1–CT 19).
const TECHNICAL_SEEDS: Seed[] = [
  {
    prompt: 'Uma pesquisa amostral estima uma característica da produção rural a partir de uma parcela de unidades. Em relação a ela, o Censo Agro se diferencia porque:',
    answer: 'busca recensear o universo de unidades delimitado pelos seus conceitos, e não apenas uma amostra.',
    wrong: ['também cobre apenas uma amostra, mas com questionário maior.', 'investiga somente os grandes produtores de cada município.', 'dispensa conceitos padronizados, pois cada equipe define os seus.', 'substitui a entrevista por estimativas dos recenseadores.'],
    explanation: 'Censo e pesquisa amostral têm desenhos distintos: o censo mira o universo definido (todas as unidades que atendem aos critérios); a pesquisa observa uma parcela para estimar o todo.',
  },
  {
    prompt: 'A coleta do 12º Censo Agro ocorre em 2027, mas o período de referência é o ano de 2026. Diante de uma pergunta sobre a produção do estabelecimento, o recenseador deve:',
    answer: 'registrar a informação referente a 2026, aplicando a referência oficial de cada variável do questionário.',
    wrong: ['registrar apenas o que existir no dia da entrevista, em 2027.', 'atualizar todos os dados de 2026 para a situação de 2027.', 'tratar o período de referência como um único dia do ano.', 'usar o mês de maior produção como referência de todas as variáveis.'],
    explanation: 'Coleta (2027), período de referência (01/01 a 31/12/2026) e data de referência (31/12/2026) são recortes diferentes. Cada variável do questionário indica qual referência se aplica a ela.',
  },
  {
    prompt: 'O recenseador recebe uma orientação contraditória sobre o limite do setor e fica em dúvida sobre como proceder. A conduta correta é:',
    answer: 'consultar o ACS, supervisor direto do trabalho de campo, e seguir o procedimento definido pela supervisão.',
    wrong: ['redefinir o limite do setor por conta própria e comunicar depois.', 'pedir ao produtor entrevistado que decida qual limite vale.', 'encerrar a cobertura do setor sem registrar a dúvida.', 'escolher o limite mais curto para terminar o trabalho mais cedo.'],
    explanation: 'A supervisão direta do recenseador cabe ao ACS. Dúvida operacional se resolve pela cadeia de supervisão, nunca por decisão pessoal sobre limites ou cobertura.',
  },
  {
    prompt: 'Um recenseador passou o expediente no posto censitário, mas uma parte do seu setor ainda não foi percorrida. Sobre essa situação, é correto afirmar que:',
    answer: 'a permanência no posto não substitui a cobertura do setor nem comprova que a área foi percorrida.',
    wrong: ['o setor é considerado encerrado pelo tempo de permanência no posto.', 'a área não percorrida é transferida automaticamente ao posto.', 'as unidades pendentes deixam de existir para o censo.', 'o recenseador passa a poder coletar fora do seu setor.'],
    explanation: 'Posto censitário é base operacional de apoio; setor é a área territorial de coleta. Um não substitui o outro: a cobertura exige percorrer e registrar o setor atribuído.',
  },
  {
    prompt: 'O mapa do setor, o descritivo e a lista de endereços do DMC divergem sobre um acesso. Para reduzir o risco de omissão ou duplicidade, a equipe deve:',
    answer: 'confrontar os instrumentos, registrar a inconsistência e solicitar orientação antes de alterar a cobertura.',
    wrong: ['redesenhar o limite do setor sozinha, seguindo o instrumento mais recente.', 'seguir sempre a imagem de satélite, por ser a mais atual.', 'usar apenas o GPS, que substitui mapa e descritivo.', 'priorizar a lista prévia sem conferir a situação no terreno.'],
    explanation: 'Mapa, descritivo, MME, DMC e manual são complementares. Divergência entre instrumentos se registra e se esclarece com a supervisão; nenhum deles, isolado, autoriza mudar limites.',
  },
  {
    prompt: 'Durante o percurso, o recenseador encontra um estabelecimento produtivo que não consta da lista prévia do DMC. A conduta correta é:',
    answer: 'verificar a unidade em campo e incluí-la conforme o protocolo de atualização da lista.',
    wrong: ['ignorá-la, porque só entram unidades que já estavam na lista.', 'estimar seus dados sem fazer a abordagem.', 'criar um novo setor só para essa unidade.', 'transferir a unidade para o posto censitário.'],
    explanation: 'A lista prévia reúne unidades conhecidas, mas não é definitiva. Unidade nova encontrada em campo deve ser visitada, verificada e registrada — ignorá-la gera omissão.',
  },
  {
    prompt: 'Em um mapa na escala 1:50.000, um segmento mede 4 cm. A distância correspondente no terreno é de, aproximadamente:',
    answer: '2 km.',
    wrong: ['200 m.', '4 km.', '20 km.', '200 km.'],
    explanation: 'Na escala 1:50.000, cada centímetro do mapa vale 50.000 cm no terreno. Logo, 4 × 50.000 cm = 200.000 cm = 2.000 m = 2 km. A conta é a mesma do tópico de escala: medida do mapa vezes o denominador, com conversão de centímetros para metros e quilômetros no fim. Quatro centímetros viram 2 km de terreno.',
  },
  {
    prompt: 'A estrada indicada no descritivo como limite do setor parece ter mudado de traçado. Diante da divergência, o recenseador deve:',
    answer: 'registrar o fato e aguardar orientação, sem alterar o perímetro por conta própria.',
    wrong: ['mover o limite do setor para o traçado atual da estrada.', 'deixar o informante mais antigo da área redefinir o setor.', 'gerar um novo descritivo a partir do GPS.', 'excluir os endereços próximos ao limite divergente.'],
    explanation: 'Os limites oficiais vêm do mapa e do descritivo. Mudança aparente no terreno é inconsistência a relatar à supervisão — o recenseador não redesenha perímetro.',
  },
  {
    prompt: 'Um endereço foi associado ao geocódigo de outro setor. O principal risco dessa inconsistência é:',
    answer: 'omissão ou duplicidade territorial, com a unidade atribuída à área errada de coleta.',
    wrong: ['a troca automática da atividade declarada pelo produtor.', 'a conversão errada de metros para quilômetros no questionário.', 'a mudança do período de referência da coleta.', 'a classificação automática da unidade como produtor sem área.'],
    explanation: 'O geocódigo identifica unicamente o setor. Endereço com geocódigo errado pode ser coletado duas vezes ou nenhuma, comprometendo a cobertura territorial.',
  },
  {
    prompt: 'Uma área com aparência rural é usada apenas como lazer pela família, sem produção para venda ou sustento. Sobre o seu enquadramento, é correto afirmar que:',
    answer: 'não pode ser recenseada só pela aparência; valem os critérios de exploração e finalidade.',
    wrong: ['é estabelecimento agropecuário por estar fora da cidade.', 'é unidade recenseável porque possui cerca e construções.', 'deve ser dividida em dois setores para facilitar a coleta.', 'deve ser incluída por ter área maior que a dos vizinhos.'],
    explanation: 'Situação rural e aparência não definem unidade recenseável. O que conta é a existência de exploração agropecuária, florestal ou aquícola com finalidade produtiva, apurada na abordagem.',
  },
  {
    prompt: 'Uma Área de Interesse Operacional (AIO) de povo ou comunidade tradicional atravessa mais de um setor censitário. A forma correta de conciliar os dois recortes é:',
    answer: 'considerar a AIO no planejamento do acesso, mantendo os limites e a cobertura de cada setor.',
    wrong: ['transformar toda a AIO em um único setor censitário.', 'contar cada unidade uma vez em cada setor atravessado.', 'suspender os limites oficiais enquanto durar a coleta na AIO.', 'deixar de coletar nas unidades situadas dentro da AIO.'],
    explanation: 'A AIO é recorte operacional de acesso e articulação; ela não substitui o setor, que continua sendo a unidade territorial estatística de coleta.',
  },
  {
    prompt: 'Um endereço rural não possui número oficial. Segundo o padrão do CNEFE, o registro mais adequado é:',
    answer: 'usar a forma local que individualize a unidade, com ponto de referência fixo e útil.',
    wrong: ['copiar o endereço completo do vizinho mais próximo.', 'criar um CEP fictício para completar o cadastro.', 'usar o nome de uma pessoa como referência principal.', 'deixar todos os componentes do endereço em branco.'],
    explanation: 'Sem forma oficial, usa-se a forma local que individualize a unidade. Referência deve ser fixa, visível e útil — nunca nome de pessoa, dado inventado ou cópia de outro endereço.',
  },
  {
    prompt: 'A latitude registrada para um estabelecimento é negativa. No sistema decimal usual, isso indica posição:',
    answer: 'ao sul da linha do Equador.',
    wrong: ['ao norte da linha do Equador.', 'obrigatoriamente com longitude também negativa.', 'no hemisfério leste de Greenwich.', 'sobre a linha do Equador.'],
    explanation: 'Latitude mede a posição em relação ao Equador: positiva ao norte, negativa ao sul. Longitude é outra coordenada, em relação a Greenwich, e seu sinal não decorre do da latitude.',
  },
  {
    prompt: 'Uma horta produz alimento para o consumo da família e vende apenas o excedente. Antes de classificar a unidade, a avaliação correta é:',
    answer: 'investigar a exploração pelos critérios censitários, pois subsistência e venda podem coexistir.',
    wrong: ['excluir a unidade, porque a venda é pequena.', 'dividir a horta em duas unidades, uma de venda e outra familiar.', 'classificar a unidade apenas como comércio.', 'ignorar a unidade por não haver área própria registrada.'],
    explanation: 'Produção para subsistência conta para o censo e pode coexistir com venda do excedente. Tamanho e valor, sozinhos, não decidem o enquadramento.',
  },
  {
    prompt: 'Um comércio revende peixes comprados de terceiros, sem criar nem engordar animais. Essa atividade, isoladamente:',
    answer: 'não caracteriza aquicultura, pois não há produção ou criação.',
    wrong: ['é aquicultura, porque o produto vendido é peixe.', 'é lavoura permanente, por envolver produto natural.', 'torna o comerciante produtor sem área automaticamente.', 'faz o endereço deixar de ser considerado urbano.'],
    explanation: 'O censo investiga exploração/produção. Revenda sem criação é comércio, não aquicultura — assim como um pesque-pague só entra se houver criação/engorda.',
  },
  {
    prompt: 'Um extrativista coleta frutos de mata nativa em áreas de terceiros, sem área própria ou ocupada. Para o Censo Agro, essa situação:',
    answer: 'pode ser recenseada com o tratamento de produtor sem área, registrando a atividade.',
    wrong: ['deve ser excluída, porque não há propriedade da terra.', 'exige a criação de uma área fictícia no questionário.', 'deve ser registrada uma vez em cada município visitado.', 'deve ser classificada como atividade comercial.'],
    explanation: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência. Ausência de propriedade não significa ausência de produção censitária.',
  },
  {
    prompt: 'Uma unidade produtiva ocupa áreas em dois setores censitários distintos. Para localizá-la sem duplicar o registro, deve-se:',
    answer: 'aplicar as regras oficiais de sede, continuidade e área ocupada previstas no manual.',
    wrong: ['contar a unidade integralmente nos dois setores.', 'usar sempre o setor de maior população.', 'deixar o produtor escolher livremente o setor.', 'tratar toda área descontínua como unidade separada, sem apurar critérios.'],
    explanation: 'Áreas em setores diferentes seguem regras próprias (em geral, o setor da sede; sem sede, o da maior parte das terras). Contar nos dois gera duplicidade.',
  },
  {
    prompt: 'Um morador pede ao recenseador acesso às respostas individualizadas de um vizinho entrevistado. A conduta correta é:',
    answer: 'preservar o sigilo e a confidencialidade, sem divulgar respostas individualizadas.',
    wrong: ['divulgar, se o pedido vier de outro setor censitário.', 'compartilhar as credenciais do DMC para a consulta.', 'usar o nome da pessoa como referência no endereço.', 'substituir as respostas por médias do município.'],
    explanation: 'Sigilo estatístico é obrigação da coleta: as informações são registradas fielmente no DMC e protegidas contra divulgação individualizada, conforme a legislação e as normas internas.',
  },
  {
    prompt: 'Durante a entrevista, o DMC apresenta uma crítica automática de inconsistência entre respostas. O recenseador deve:',
    answer: 'confirmar a divergência com o informante e sanar a pendência conforme o sistema e a supervisão.',
    wrong: ['substituir a resposta por uma estimativa própria.', 'ignorar a crítica para agilizar a coleta.', 'copiar a resposta de outro estabelecimento parecido.', 'apagar todas as respostas já registradas.'],
    explanation: 'Críticas e regras de consistência existem para serem tratadas com o informante e pela supervisão. Estimar, copiar ou ignorar compromete a qualidade do dado.',
  },
];

/**
 * Matemática: dois exercícios por tópico (MAT 1–MAT 14), com parâmetros
 * escolhidos para contas limpas e resolução comentada passo a passo.
 * `round` 0 e 1 geram variantes com números diferentes, nunca a mesma conta.
 */
function rlmSeed(topicIndex: number, round: 0 | 1): Seed {
  switch (topicIndex) {
    case 0: {
      const [total, bloco] = round === 0 ? [144, 12] : [180, 15];
      const answer = total / bloco;
      return {
        prompt: `Uma equipe tem ${total} formulários e quer separá-los em blocos iguais de ${bloco} formulários, sem sobras. Quantos blocos serão formados?`,
        answer: `${answer} blocos.`,
        wrong: [`${answer - 2} blocos.`, `${answer + 2} blocos.`, `${answer + 4} blocos.`, `${total - bloco} blocos.`],
        explanation: `Divida o total pelo tamanho de cada bloco: ${total} ÷ ${bloco} = ${answer}. Conferindo: ${answer} × ${bloco} = ${total}, sem sobra — ${bloco} é divisor de ${total}. Se a divisão não fosse exata, sobraria formulário e os blocos não seriam todos iguais.`,
      };
    }
    case 1: {
      const [dia, dias] = round === 0 ? [18, 6] : [24, 5];
      const total = dia * dias;
      return {
        prompt: `Uma equipe realiza ${dia} visitas por dia, sempre no mesmo ritmo. Quantas visitas realiza em ${dias} dias?`,
        answer: `${total} visitas.`,
        wrong: [`${dia + dias} visitas.`, `${total - dia} visitas.`, `${total + dias} visitas.`, `${dia * (dias + 1)} visitas.`],
        explanation: `O total é a multiplicação do ritmo diário pelo número de dias: ${dia} × ${dias} = ${total} visitas. Somar ${dia} + ${dias} mistura grandezas diferentes: são ${dia} visitas repetidas em ${dias} dias, ou seja, grupos iguais que pedem multiplicação.`,
      };
    }
    case 2: {
      const [queda, subida] = round === 0 ? [9, 4] : [7, 12];
      const result = subida - queda;
      return {
        prompt: `Um saldo de pendências variou −${queda} unidades em um dia e +${subida} unidades no dia seguinte. Qual foi a variação líquida nos dois dias?`,
        answer: `${result > 0 ? '+' : ''}${result} unidades.`,
        wrong: [`${queda + subida} unidades.`, `${queda - subida} unidades.`, `−${queda} unidades.`, `+${subida} unidades.`],
        explanation: `Some os números com sinal: −${queda} + ${subida} = ${result}. Na reta numérica, partir de −${queda} e andar ${subida} para a direita termina em ${result}. O sinal do resultado é o sinal da variação de maior módulo, pois as duas se compensam parcialmente.`,
      };
    }
    case 3: {
      const [num, den, total] = round === 0 ? [3, 8, 240] : [5, 6, 180];
      const part = (total / den) * num;
      return {
        prompt: `Uma equipe concluiu ${num}/${den} de ${total} registros. Quantos registros foram concluídos?`,
        answer: `${part}.`,
        wrong: [`${total - part}.`, `${part - total / den}.`, `${part + den}.`, `${total / num}.`],
        explanation: `Fração de quantidade: divida pelo denominador e multiplique pelo numerador. ${total} ÷ ${den} = ${total / den}; ${total / den} × ${num} = ${part}. O valor ${total - part} é o que ainda falta, não o concluído.`,
      };
    }
    case 4: {
      const [a, b, c, total] = round === 0 ? [2, 3, 5, 200] : [3, 4, 5, 240];
      const parte = total / (a + b + c);
      const maior = parte * c;
      return {
        prompt: `Uma cota de ${total} visitas será dividida entre três equipes na razão ${a}:${b}:${c}. Quantas visitas recebe a equipe com a maior parte?`,
        answer: `${maior}.`,
        wrong: [`${parte * a}.`, `${parte * b}.`, `${maior + parte}.`, `${maior + 2 * parte}.`],
        explanation: `A razão soma ${a} + ${b} + ${c} = ${a + b + c} partes; cada parte vale ${total} ÷ ${a + b + c} = ${parte}. A maior parte tem ${c} partes: ${c} × ${parte} = ${maior}. O passo decisivo é achar o valor de uma parte antes de multiplicar pelo termo pedido.`,
      };
    }
    case 5: {
      const [agentes, dias, novos] = round === 0 ? [6, 15, 10] : [8, 12, 12];
      const result = (agentes * dias) / novos;
      return {
        prompt: `${agentes} agentes concluem uma etapa em ${dias} dias, trabalhando no mesmo ritmo. Em quantos dias ${novos} agentes concluiriam a mesma etapa?`,
        answer: `${result} dias.`,
        wrong: [`${dias + 3} dias.`, `${dias} dias.`, `${result + 3} dias.`, `${novos + dias} dias.`],
        explanation: `É grandeza inversa: mais agentes, menos dias. O trabalho total é ${agentes} × ${dias} = ${agentes * dias} agente-dias; dividindo por ${novos} agentes: ${agentes * dias} ÷ ${novos} = ${result} dias. Tratar como proporção direta aumentaria o prazo com mais gente, o que não faz sentido.`,
      };
    }
    case 6: {
      const [base, sobe, cai] = round === 0 ? [200, 20, 20] : [500, 10, 10];
      const final = (base * (100 + sobe) * (100 - cai)) / 10000;
      return {
        prompt: `Um índice de ${base} sobe ${sobe}% e, depois, cai ${cai}% sobre o novo valor. Qual é o valor final?`,
        answer: `${final}.`,
        wrong: [`${base}.`, `${base + sobe}.`, `${base - cai}.`, `${final + 10}.`],
        explanation: `Taxas sucessivas incidem sobre bases diferentes. Subida: ${base} × ${(100 + sobe) / 100} = ${(base * (100 + sobe)) / 100}. Queda sobre o novo valor: ${(base * (100 + sobe)) / 100} × ${(100 - cai) / 100} = ${final}. Por isso não volta ao valor inicial.`,
      };
    }
    case 7: {
      const [k, n, x] = round === 0 ? [3, 7, 12] : [4, 9, 15];
      const rhs = k * x - n;
      return {
        prompt: `Resolva a equação ${k}x − ${n} = ${rhs}.`,
        answer: `x = ${x}.`,
        wrong: [`x = ${n}.`, `x = ${k}.`, `x = ${x + 1}.`, `x = ${rhs}.`],
        explanation: `Isole o termo com x somando ${n} aos dois lados: ${k}x = ${rhs} + ${n} = ${k * x}. Divida por ${k}: x = ${x}. Conferindo: ${k} × ${x} − ${n} = ${rhs}. Isolar o x desfaz as operações na ordem inversa: primeiro a soma, depois a multiplicação.`,
      };
    }
    case 8: {
      const [km, metros] = round === 0 ? [2.5, 750] : [1.8, 450];
      const total = km * 1000 + metros;
      const kmTxt = String(km).replace('.', ',');
      return {
        prompt: `Uma equipe percorreu ${kmTxt} km e, depois, mais ${metros} m. Qual foi a distância total, em metros?`,
        answer: `${total.toLocaleString('pt-BR')} m.`,
        wrong: [`${(km * 100 + metros).toLocaleString('pt-BR')} m.`, `${(total + 250).toLocaleString('pt-BR')} m.`, `${metros} m.`, `${(km * 1000).toLocaleString('pt-BR')} m.`],
        explanation: `Converta antes de somar: ${kmTxt} km = ${km * 1000} m. Total: ${km * 1000} + ${metros} = ${total} m. Multiplicar km por 100 (em vez de 1.000) é o erro clássico aqui. Só se somam medidas na mesma unidade, por isso a conversão vem antes da soma.`,
      };
    }
    case 9: {
      const [comp, larg] = round === 0 ? [16, 9] : [14, 8];
      const area = comp * larg;
      const perimetro = 2 * (comp + larg);
      return {
        prompt: `Um terreno retangular mede ${comp} m de comprimento por ${larg} m de largura. Quais são, respectivamente, sua área e seu perímetro?`,
        answer: `${area} m² e ${perimetro} m.`,
        wrong: [`${perimetro} m² e ${area} m.`, `${area} m e ${perimetro} m².`, `${comp + larg} m² e ${area} m.`, `${area + perimetro} m² e ${larg * 2} m.`],
        explanation: `Área = comprimento × largura = ${comp} × ${larg} = ${area} m² (superfície, unidade quadrada). Perímetro = 2 × (${comp} + ${larg}) = ${perimetro} m (contorno, unidade de comprimento).`,
      };
    }
    case 10: {
      const [a, b, c] = round === 0 ? [3, 2, 2] : [4, 3, 2];
      const volume = a * b * c;
      return {
        prompt: `Uma caixa retangular mede ${a} m × ${b} m × ${c} m. Qual é o seu volume?`,
        answer: `${volume} m³.`,
        wrong: [`${a * b} m³.`, `${a + b + c} m³.`, `${volume * 10} m³.`, `${volume / 2} m².`],
        explanation: `Volume de prisma retangular = comprimento × largura × altura = ${a} × ${b} × ${c} = ${volume} m³. Somar as medidas ou usar m² confunde volume com perímetro/área.`,
      };
    }
    case 11: {
      const valores = round === 0 ? [42, 58, 65] : [35, 47, 58];
      const soma = valores[0] + valores[1] + valores[2];
      return {
        prompt: `Uma tabela registra ${valores[0]}, ${valores[1]} e ${valores[2]} estabelecimentos em três regiões, e a unidade da tabela é “dezenas”. Qual é o total de estabelecimentos?`,
        answer: `${(soma * 10).toLocaleString('pt-BR')}.`,
        wrong: [`${soma}.`, `${(soma * 100).toLocaleString('pt-BR')}.`, `${valores[0] + valores[1]}.`, `${(soma * 10 + 100).toLocaleString('pt-BR')}.`],
        explanation: `Some os valores: ${valores[0]} + ${valores[1]} + ${valores[2]} = ${soma}. Como a unidade é dezenas, multiplique por 10: ${soma} × 10 = ${soma * 10} estabelecimentos. Ler a unidade da tabela é parte da questão.`,
      };
    }
    case 12: {
      const [antes, depois] = round === 0 ? [320, 400] : [250, 300];
      const aumento = depois - antes;
      const pct = (aumento / antes) * 100;
      return {
        prompt: `Em um gráfico, a produção passou de ${antes} para ${depois} unidades. Qual foi o aumento percentual?`,
        answer: `${pct}%.`,
        wrong: [`${pct - 5}%.`, `${aumento}%.`, `${(depois / antes) * 100}%.`, `${pct + 10}%.`],
        explanation: `O aumento absoluto foi ${depois} − ${antes} = ${aumento}. O percentual compara com o valor inicial: ${aumento} ÷ ${antes} = ${pct / 100} = ${pct}%. Dividir pelo valor final é o erro mais comum.`,
      };
    }
    default: {
      const [escala, cm] = round === 0 ? [50000, 6] : [25000, 8];
      const km = (escala * cm) / 100000;
      const kmTxt = String(km).replace('.', ',');
      return {
        prompt: `Em um mapa na escala 1:${escala.toLocaleString('pt-BR')}, um percurso mede ${cm} cm. Qual é a distância aproximada no terreno?`,
        answer: `${kmTxt} km.`,
        wrong: [`${String(km / 10).replace('.', ',')} km.`, `${cm} km.`, `${km * 10} km.`, `${escala / 1000} km.`],
        explanation: `Multiplique a medida do mapa pelo denominador da escala: ${cm} × ${escala.toLocaleString('pt-BR')} = ${(cm * escala).toLocaleString('pt-BR')} cm. Convertendo: ${(cm * escala).toLocaleString('pt-BR')} cm = ${(cm * escala) / 100} m = ${kmTxt} km. Errar o denominador da escala ou a conversão de centímetros para metros gera os distratores.`,
      };
    }
  }
}

export const IBGE_BULK_QUESTIONS: Question[] = [
  ...PORTUGUESE_SEEDS.map((seed, i) => {
    const topic = IBGE_RECENSEADOR_TOPICS.portugues[i];
    return makeQuestion(i, 'portugues', topic.id, topic.title, 'IBGE-BULK-PT', seed, 'medio');
  }),
  ...IBGE_RECENSEADOR_TOPICS.rlm.flatMap((topic, topicIndex) =>
    ([0, 1] as const).map((round) =>
      makeQuestion(
        topicIndex * 2 + round,
        'rlm',
        topic.id,
        topic.title,
        'IBGE-BULK-MAT',
        rlmSeed(topicIndex, round),
        round === 0 ? 'facil' : 'medio'
      )
    )
  ),
  ...TECHNICAL_SEEDS.map((seed, i) => {
    const topic = IBGE_RECENSEADOR_TOPICS.ibge_tecnicos[i];
    return makeQuestion(i, 'ibge_tecnicos', topic.id, topic.title, 'IBGE-BULK-CT', seed, 'medio');
  }),
];
