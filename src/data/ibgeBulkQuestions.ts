import { Question, SubjectId } from '../types';
import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';

type Seed = {
  prompt: string;
  answer: string;
  wrong: [string, string, string, string];
  explanation: string;
};

const EXAM_INFO = {
  banca: 'Fundação Cesgranrio',
  orgao: 'IBGE',
  ano: 2026,
  cargo: 'Recenseador - 12º Censo Agro',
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
    banca: 'Treino autoral ampliado - Edital IBGE 03/2026',
    statement: seed.prompt,
    options,
    correctIndex,
    explanation: seed.explanation,
    examInfo: EXAM_INFO,
  };
}

function portugueseSeed(index: number): Seed {
  const topicIndex = index % IBGE_RECENSEADOR_TOPICS.portugues.length;
  const topic = IBGE_RECENSEADOR_TOPICS.portugues[topicIndex];
  const version = Math.floor(index / IBGE_RECENSEADOR_TOPICS.portugues.length) + 1;

  switch (topicIndex) {
    case 0:
      return {
        prompt: `Leia o aviso da operação ${version}: “O recenseador confirmou o mapa, mas pesquisou também uma unidade citada pelo morador.” Qual conclusão está mais segura?`,
        answer: 'A unidade deve ser considerada em campo e apurada pelos procedimentos, mesmo que não estivesse no roteiro inicial.',
        wrong: ['O relato do morador substitui a entrevista.', 'Todo endereço citado é automaticamente recenseável.', 'O mapa perde sua validade após o aviso.', 'A unidade deve ser incluída sem confirmação.'],
        explanation: 'A unidade pode ser nova ou não estar prevista, mas o achado exige verificação em campo e aplicação do protocolo.',
      };
    case 1:
      return {
        prompt: `No contexto da orientação ${version}, a palavra “restrito” em “acesso restrito” é melhor interpretada como:`,
        answer: 'Limitado por uma condição operacional.',
        wrong: ['Livre em qualquer horário.', 'Amplo e irrestrito.', 'Proibido em todo o território.', 'Irrelevante para o trajeto.'],
        explanation: 'O sentido deve ser construído pelo contexto: “restrito” indica limitação, não ausência absoluta ou liberdade.',
      };
    case 2:
      return {
        prompt: `Assinale a pontuação adequada para o aviso ${version}:`,
        answer: 'Antes de sair, confira o mapa e o descritivo.',
        wrong: ['Antes, de sair confira o mapa e o descritivo.', 'Antes de sair confira, o mapa e o descritivo.', 'Antes de sair, confira o mapa, e o descritivo.', 'Antes de sair confira o mapa, e o descritivo.'],
        explanation: 'A oração adverbial deslocada é separada por vírgula; não se usa vírgula entre o verbo e seus complementos.',
      };
    case 3:
      return {
        prompt: `Na instrução ${version}, “localize o acesso; depois, confirme o endereço” expressa que:`,
        answer: 'A localização antecede a confirmação e ambas são etapas distintas.',
        wrong: ['O endereço confirma automaticamente a localização.', 'A segunda ação deve ocorrer antes da primeira.', 'As ações são alternativas sem relação temporal.', 'A pontuação transforma as ações em consequência e causa.'],
        explanation: 'O ponto e vírgula separa partes coerentes e a sequência “depois” estabelece a progressão operacional.',
      };
    case 4:
      return {
        prompt: `Qual grafia está correta no relatório da situação ${version}?`,
        answer: 'A equipe registrou a descrição do trajeto e manteve discrição.',
        wrong: ['A equipe registrou a discrição do trajeto e manteve descrição.', 'A equipe registrou a descrissão do trajeto e manteve discrição.', 'A equipe registrou a descrição do trajeto e manteve discrissão.', 'A equipe registrou a descreção do trajeto e manteve discrição.'],
        explanation: '“Descrição” indica ato de descrever; “discrição” indica reserva e bom senso.',
      };
    case 5:
      return {
        prompt: `Na palavra “geográfica”, usada na orientação ${version}, a sílaba tônica é:`,
        answer: '“grá”, pois a palavra é proparoxítona.',
        wrong: ['“fi”, pois é paroxítona.', '“ge”, pois é monossílaba.', '“ca”, pois é oxítona.', '“o”, pois é um hiato tônico.'],
        explanation: 'Geográfica é proparoxítona (ge-o-grá-fi-ca); todas as proparoxítonas são acentuadas.',
      };
    case 6:
      return {
        prompt: `Na frase ${version}, “foram entregues os novos mapas”, a palavra “novos” pertence a qual classe?`,
        answer: 'Adjetivo, pois caracteriza os mapas.',
        wrong: ['Advérbio, pois modifica “foram”.', 'Preposição, pois liga dois termos.', 'Conjunção, pois une orações.', 'Verbo, pois indica uma ação.'],
        explanation: '“Novos” atribui uma qualidade ao substantivo “mapas” e, por isso, funciona como adjetivo.',
      };
    case 7:
      return {
        prompt: `Assinale a concordância correta para o registro ${version}:`,
        answer: 'Mais de um setor foi conferido e muitos endereços foram atualizados.',
        wrong: ['Mais de um setor foram conferidos e muitos endereços foi atualizado.', 'Mais de um setor foi conferidos e muitos endereços foi atualizados.', 'Mais de um setor foram conferido e muitos endereços foram atualizado.', 'Mais de um setor foi conferido e muitos endereço foi atualizados.'],
        explanation: 'A expressão “mais de um” admite verbo no singular; “muitos endereços” exige plural.',
      };
    case 8:
      return {
        prompt: `Qual construção está correta segundo a regência no procedimento ${version}?`,
        answer: 'A equipe obedeceu às orientações e informou os dados à supervisora.',
        wrong: ['A equipe obedeceu as orientações e informou a supervisora aos dados.', 'A equipe obedeceu pelos procedimentos e informou de dados à supervisora.', 'A equipe obedeceu às orientações e informou a supervisora dos dados.', 'A equipe obedeceu das orientações e informou à supervisora aos dados.'],
        explanation: 'Obedecer rege “a”; informar admite informar dados a alguém ou informar alguém sobre dados.',
      };
    case 9:
      return {
        prompt: `Transforme para a voz passiva analítica: “A supervisora revisou o mapa do setor ${version}.”`,
        answer: 'O mapa do setor foi revisado pela supervisora.',
        wrong: ['A supervisora foi revisada pelo mapa do setor.', 'Revisou-se a supervisora pelo mapa do setor.', 'O mapa do setor reviu a supervisora.', 'A supervisora revisava-se no mapa do setor.'],
        explanation: 'Na passiva, o objeto direto torna-se sujeito paciente e o agente aparece com “por/pela”.',
      };
    default:
      return {
        prompt: `Na frase “A recenseadora informou que o mapa dela estava incompleto” (${version}), a ambiguidade pode ser eliminada por:`,
        answer: 'A recenseadora informou que o mapa da própria recenseadora estava incompleto.',
        wrong: ['Ela informou que seu mapa estava incompleto.', 'A equipe disse que o mapa dela estava incompleto.', 'A supervisora informou que ela estava incompleta.', 'O mapa dela informou que a recenseadora estava incompleta.'],
        explanation: 'A repetição nominal identifica o referente e elimina a ambiguidade do possessivo.',
      };
  }
}

function rlmSeed(index: number): Seed {
  const topicIndex = index % IBGE_RECENSEADOR_TOPICS.rlm.length;
  const n = 12 + (index % 18);
  const k = 2 + (index % 7);

  switch (topicIndex) {
    case 0: {
      const answer = n * k;
      return { prompt: `Em ${n} blocos de formulários, cada bloco contém ${k} formulários. Quantos formulários existem ao todo?`, answer: `${answer} formulários.`, wrong: [`${n + k} formulários.`, `${answer - n} formulários.`, `${answer + k} formulários.`, `${n * k + 10} formulários.`], explanation: `Multiplique a quantidade de blocos pela quantidade de cada bloco: ${n} × ${k} = ${answer}.` };
    }
    case 1: {
      const visited = n * k;
      return { prompt: `Uma equipe realizou ${n} visitas por dia durante ${k} dias. Quantas visitas realizou ao todo?`, answer: `${visited}.`, wrong: [`${n + k}.`, `${visited - n}.`, `${visited + k}.`, `${n * (k + 1)}.`], explanation: `O total é ${n} × ${k} = ${visited} visitas.` };
    }
    case 2:
      return { prompt: `Uma variação foi de −${n} unidades e depois de +${k} unidades. Qual é o resultado líquido?`, answer: `${k - n} unidades.`, wrong: [`${n + k} unidades.`, `${n - k} unidades.`, `${n} unidades.`, `+${k} unidades.`], explanation: `Some os sinais: −${n} + ${k} = ${k - n}.` };
    case 3: {
      const total = n * 8;
      const part = total * k / 8;
      return { prompt: `Uma equipe concluiu ${k}/8 de ${total} registros. Quantos registros concluiu?`, answer: `${part}.`, wrong: [`${total / k}.`, `${total - part}.`, `${part + k}.`, `${part + 8}.`], explanation: `${k}/8 de ${total} é ${part}: ${total} ÷ 8 × ${k}.` };
    }
    case 4: {
      const total = (n + k + 12) * 12;
      const ratio = n;
      const result = (ratio * total) / (n + k + 12);
      return { prompt: `Uma cota de ${total} visitas será dividida na razão ${n}:${k}:12. Quanto receberá a parte correspondente a ${n}?`, answer: `${result}.`, wrong: [`${k * 12}.`, `${total - result + 1}.`, `${result + k}.`, `${total / n}.`], explanation: `Cada parte vale ${total} ÷ ${n + k + 12}; a parte ${n} corresponde ao valor informado.` };
    }
    case 5: {
      const people = k;
      const other = k + 2;
      const days = other * n;
      const result = people * n;
      return { prompt: `${people} agentes concluem uma etapa em ${days} dias no mesmo ritmo. Quanto tempo levarão ${other} agentes?`, answer: `${result} dias.`, wrong: [`${days + k} dias.`, `${days - k} dias.`, `${people + other} dias.`, `${days * k} dias.`], explanation: `Mais agentes reduzem o tempo na razão inversa: ${people} × ${days} ÷ ${other} = ${result}.` };
    }
    case 6: {
      const base = 10000 * k;
      const first = n % 30;
      const next = k * 5;
      const final = base * (100 + first) / 100 * (100 - next) / 100;
      return { prompt: `Um índice de ${base} sobe ${first}% e depois cai ${next}% sobre o novo valor. Qual é o resultado final?`, answer: `${final}.`, wrong: [`${base}.`, `${base + first}.`, `${base - next}.`, `${base * (100 + first - next) / 100}.`], explanation: `Aumentos sucessivos são multiplicados pelas novas bases: ${base} × (100+${first})/100 × (100−${next})/100 = ${final}.` };
    }
    case 7: {
      const x = n + k;
      const result = k * x - n;
      return { prompt: `Resolva ${k}x − ${n} = ${result}.`, answer: `x = ${x}.`, wrong: [`x = ${n}.`, `x = ${k}.`, `x = ${result}.`, `x = ${x + 1}.`], explanation: `Isole x: ${k}x = ${n + result}; então x = ${x}.` };
    }
    case 8: {
      const km = n / 10;
      const meters = k * 100;
      const final = km * 1000 + meters;
      return { prompt: `Uma equipe percorreu ${km.toFixed(1).replace('.', ',')} km e depois ${meters} m. Qual é a distância total em metros?`, answer: `${final} m.`, wrong: [`${km * 100 + meters} m.`, `${final + 100} m.`, `${n * 1000 + meters} m.`, `${meters} m.`], explanation: `Converta quilômetros em metros antes de somar: ${km.toFixed(1).replace('.', ',')} km = ${km * 1000} m; total ${final} m.` };
    }
    case 9: {
      const width = k;
      const length = n;
      const area = width * length;
      const perimeter = 2 * (width + length);
      return { prompt: `Um terreno retangular mede ${length} m por ${width} m. Quais são, respectivamente, a área e o perímetro?`, answer: `${area} m² e ${perimeter} m.`, wrong: [`${perimeter} m² e ${area} m.`, `${area} m e ${perimeter} m².`, `${width + length} m² e ${area} m.`, `${area + perimeter} m² e ${width * 2} m.`], explanation: `Área = ${length} × ${width} = ${area} m²; perímetro = 2 × (${length}+${width}) = ${perimeter} m.` };
    }
    case 10: {
      const volume = n * k * 2;
      return { prompt: `Uma caixa mede ${n} m, ${k} m e 2 m. Qual é seu volume?`, answer: `${volume} m³.`, wrong: [`${n * k} m³.`, `${n + k + 2} m³.`, `${volume * 1000} m³.`, `${volume / 2} m².`], explanation: `Volume = comprimento × largura × altura = ${n} × ${k} × 2 = ${volume} m³.` };
    }
    case 11: {
      const a = n;
      const b = k * 10;
      const c = n + k;
      const total = a + b + c;
      return { prompt: `Uma tabela registra ${a}, ${b} e ${c} unidades nas regiões Norte, Sul e Centro-Oeste. Qual é o total?`, answer: `${total}.`, wrong: [`${a + b}.`, `${b + c}.`, `${total + 1}.`, `${n * k * c}.`], explanation: `Some os valores das três regiões: ${a}+${b}+${c}=${total}.` };
    }
    case 12: {
      const before = n * 100;
      const after = before + n * k * 10;
      const variation = (after - before) / before * 100;
      return { prompt: `Em um gráfico, a produção passou de ${before} para ${after} unidades. Qual foi o aumento percentual?`, answer: `${variation}%.`, wrong: [`${k * 5}%.`, `${after / before * 100}%.`, `${variation + 7}%.`, `${k}%.`], explanation: `O aumento foi ${after-before}; percentual = ${after-before} ÷ ${before} × 100 = ${variation}%.` };
    }
    default: {
      const cm = k;
      const km = cm * n / 100;
      return { prompt: `Em um mapa na escala 1:${n * 1000}, um percurso mede ${cm} cm. Qual é a distância aproximada no terreno?`, answer: `${km.toFixed(2).replace('.', ',')} km.`, wrong: [`${cm / n} km.`, `${n / cm} km.`, `${cm * n} km.`, `${km * 10} km.`], explanation: `${cm} cm × ${n * 1000} = ${cm * n * 1000} cm, o que corresponde a ${km.toFixed(2).replace('.', ',')} km.` };
    }
  }
}

function technicalSeed(index: number): Seed {
  const topicIndex = index % IBGE_RECENSEADOR_TOPICS.ibge_tecnicos.length;
  const topic = IBGE_RECENSEADOR_TOPICS.ibge_tecnicos[topicIndex];
  const version = Math.floor(index / IBGE_RECENSEADOR_TOPICS.ibge_tecnicos.length) + 1;

  const cases: Record<number, Omit<Seed, 'prompt'> & { promptPrefix: string }> = {
    0: { promptPrefix: `No caso ${version}, um levantamento amostral estima uma característica`, answer: 'enquanto o Censo Agro busca o universo delimitado pelos conceitos.', wrong: ['e o censo também cobre apenas uma amostra.', 'e ambos têm necessariamente o mesmo universo.', 'mas o censo só investiga grandes produtores.', 'e a amostra elimina conceitos estatísticos.'], explanation: 'Censo investiga o universo definido; pesquisa amostral observa uma parcela.' },
    1: { promptPrefix: `Na operação ${version}, uma questão faz referência ao ano de 2026`, answer: 'enquanto a coleta é realizada em 2027 e a cada variável aplica-se sua referência oficial.', wrong: ['e todo dado deve ser alterado para 2027.', 'e a data de referência desaparece.', 'mas o período deve ser registrado como apenas um dia.', 'e a pergunta sobrevive como dado administrativo.'], explanation: 'Coleta e período de referência são recortes distintos; o instrumento informa como aplicar cada um.' },
    2: { promptPrefix: `Na situação ${version}, o recenseador recebe orientação contraditória no setor`, answer: 'ele consulta o ACS e mantém o procedimento definido pela supervisão.', wrong: ['ele redefine o setor por conta própria.', 'ele pede ao produtor que substitua o ACS.', 'ele encerra a cobertura sem registrar.', 'ele escolhe o limite mais curto.'], explanation: 'A supervisão de campo cabe ao ACS e a decisão operacional não é pessoal.' },
    3: { promptPrefix: `No expediente ${version}, o recenseador permaneceu no posto`, answer: 'isso não substitui a cobertura do setor nem comprova que a área foi percorrida.', wrong: ['isso encerra o setor automaticamente.', 'isso transfere a área ao posto.', 'isso elimina unidades pendentes.', 'isso autoriza coletar fora do setor.'], explanation: 'Posto censitário é base de apoio; setor é área territorial de coleta.' },
    4: { promptPrefix: `Os instrumentos divergiram no caso ${version}`, answer: 'a equipe deve confrontá-los, registrar a inconsistência e solicitar orientação.', wrong: ['a equipe deve redesenhar o limite sozinha.', 'a imagem mais bonita prevalece sempre.', 'o GPS substitui o descritivo.', 'a lista prevalece sem conferir o terreno.'], explanation: 'Mapa, descritivo, DMC e manual são complementares e divergências vão à supervisão.' },
    5: { promptPrefix: `Uma unidade nova apareceu no percurso ${version}`, answer: 'ela deve ser verificada e tratada conforme o protocolo da lista prévia.', wrong: ['ela deve ser ignorada por não estar antes na lista.', 'ela deve ser estimada sem visita.', 'ela deve criar novo setor automaticamente.', 'ela deve ser transferida ao posto.'], explanation: 'Lista prévia não é definitiva e não impede a inclusão de unidade encontrada em campo.' },
    6: { promptPrefix: `No mapa da situação ${version}, a escala é 1:50.000 e o segmento mede 4 cm`, answer: 'o segmento representa aproximadamente 2 km no terreno.', wrong: ['o segmento representa 4 m.', 'o segmento representa 20 km.', 'o segmento representa 200 km.', 'a escala não permite conversão.'], explanation: '4 × 50.000 cm = 200.000 cm = 2.000 m = 2 km.' },
    7: { promptPrefix: `A descrição oficial diverge da estrada observada na situação ${version}`, answer: 'o recenseador registra o fato e aguarda orientação sem alterar o perímetro.', wrong: ['o recenseador muda o limite para o caminho atual.', 'o informante redefine o setor.', 'o GPS cria novo descritivo.', 'o recenseador exclui os endereços próximos.'], explanation: 'Limites oficiais não são alterados unilateralmente por mudança aparente no terreno.' },
    8: { promptPrefix: `Um endereço foi associado ao geocódigo errado na situação ${version}`, answer: 'existe risco de omissão ou duplicidade territorial que deve ser corrigido pela cadeia operacional.', wrong: ['há somente uma troca de nome sem consequência.', 'o número vira automaticamente coordenada.', 'o município muda a população de referência.', 'o setor passa a ser urbano.'], explanation: 'Geocódigo identifica o território estatístico e deve corresponder ao endereço/área.' },
    9: { promptPrefix: `Uma área parece rural, mas é usada apenas como lazer na situação ${version}`, answer: 'não pode ser recenseada apenas pela aparência; os critérios de exploração devem ser aplicados.', wrong: ['é estabelecimento por estar fora da cidade.', 'é unidade recenseável porque tem cerca.', 'deve ser dividida em setores.', 'deve ser incluída pela maior área aparente.'], explanation: 'Situação urbana/rural e classificação de unidade são conceitos distintos.' },
    10: { promptPrefix: `Uma AIO atravessa mais de um setor na situação ${version}`, answer: 'o recorte operacional é considerado sem substituir os limites e a cobertura dos setores.', wrong: ['toda a AIO vira um único setor.', 'cada unidade é contada em cada setor.', 'os limites oficiais deixam de valer.', 'não é possível coletar dentro da AIO.'], explanation: 'AIO pode organizar o acesso; setor continua sendo a unidade territorial estatística.' },
    11: { promptPrefix: `O endereço rural não possui número oficial na situação ${version}`, answer: 'deve-se usar uma forma local que individualize a unidade e uma referência fixa útil.', wrong: ['deve-se copiar o endereço do vizinho.', 'deve-se criar um CEP fictício.', 'deve-se usar o nome de uma pessoa como referência principal.', 'deve-se deixar todos os campos vazios.'], explanation: 'O padrão CNEFE exige identificação útil sem inventar dados ou criar duplicidade.' },
    12: { promptPrefix: `A latitude registrada na situação ${version} é negativa`, answer: 'isso indica posição ao sul do Equador, dependendo do sistema e formato da coordenada.', wrong: ['indica posição ao norte do Equador.', 'indica longitude negativa obrigatória.', 'não permite nenhuma leitura territorial.', 'indica ponto no Hemisfério Leste.'], explanation: 'Em coordenadas decimais usuais, latitude negativa corresponde ao hemisfério sul.' },
    13: { promptPrefix: `Uma horta produz alimento para consumo familiar e vende o excedente na situação ${version}`, answer: 'a unidade deve ser investigada pelos critérios de exploração, sem excluir a subsistência.', wrong: ['deve ser excluída por vender pouco.', 'deve ser dividida em unidade de venda e unidade familiar.', 'deve ser considerada apenas comércio.', 'deve ser ignorada por não usar área própria.'], explanation: 'Subsistência e venda podem coexistir; a classificação depende da atividade e das regras censitárias.' },
    14: { promptPrefix: `Um comércio revende peixe, mas não cria nem engorda animais na situação ${version}`, answer: 'a revenda isolada não caracteriza aquicultura.', wrong: ['o estabelecimento é aquícola por ter tanques.', 'a atividade é lavoura permanente.', 'todo comércio vira produção agropecuária.', 'o endereço deixa de ser urbano.'], explanation: 'A atividade efetivamente investigada distingue produção de mera comercialização.' },
    15: { promptPrefix: `Um extrativista coleta frutos sem área própria na situação ${version}`, answer: 'a atividade pode ser recenseada aplicando-se o tratamento de produtor sem área.', wrong: ['ele é excluído por não possuir propriedade.', 'é necessário criar área fictícia.', 'a coleta vale como estabelecimento em todos os municípios visitados.', 'a atividade deve ser registrada como comércio.'], explanation: 'Produtor sem área tem tratamento específico quando realiza atividade produtiva.' },
    16: { promptPrefix: `Uma unidade ocupa áreas em dois setores na situação ${version}`, answer: 'a localização deve seguir as regras oficiais de sede, continuidade e área ocupada.', wrong: ['a unidade deve ser contada integralmente em ambos os setores.', 'vale sempre o setor com maior população.', 'a unidade pode escolher o setor livremente.', 'a área descontínua sempre forma unidade separada.'], explanation: 'Áreas em setores distintos exigem aplicação conjunta das regras do manual para evitar duplicidade.' },
    17: { promptPrefix: `No expediente ${version}, alguém pede acesso a respostas individualizadas`, answer: 'o recenseador deve preservar o sigilo e seguir as normas de confidencialidade', wrong: ['o recenseador deve divulgar se o pedido for de outro setor.', 'o recenseador deve compartilhar credenciais.', 'o recenseador deve usar nome de pessoa no endereço.', 'o recenseador deve substituir respostas por médias.'], explanation: 'Sigilo estatístico e confidencialidade são obrigações da coleta; acesso indevido não é permitido.' },
    18: { promptPrefix: `No questionário ${version}, surge uma crítica automática de inconsistência`, answer: 'deve confirmar com o informante e sanar a pendência conforme o DMC e a supervisão', wrong: ['deve substituir a resposta por estimativa.', 'deve ignorar a crítica para agilizar a coleta.', 'deve copiar a resposta de outro estabelecimento.', 'deve apagar todas as respostas.'], explanation: 'Consistência e críticas automáticas exigem verificação e tratamento operacional, não preenchimento por estimativa.' },
  };
  const seed = cases[topicIndex];
  return {
    prompt: `${seed.promptPrefix}. Qual é a conduta correta?`,
    answer: seed.answer,
    wrong: seed.wrong,
    explanation: seed.explanation,
  };
}

export const IBGE_BULK_QUESTIONS: Question[] = [
  ...Array.from({ length: 100 }, (_, i) => {
    const topicIndex = i % IBGE_RECENSEADOR_TOPICS.portugues.length;
    const topic = IBGE_RECENSEADOR_TOPICS.portugues[topicIndex];
    return makeQuestion(
      i,
      'portugues',
      topic.id,
      topic.title,
      'IBGE-BULK-PT',
      portugueseSeed(i),
      i % 3 === 0 ? 'dificil' : i % 2 === 0 ? 'medio' : 'facil'
    );
  }),
  ...Array.from({ length: 100 }, (_, i) => {
    const topicIndex = i % IBGE_RECENSEADOR_TOPICS.rlm.length;
    const topic = IBGE_RECENSEADOR_TOPICS.rlm[topicIndex];
    return makeQuestion(
      i,
      'rlm',
      topic.id,
      topic.title,
      'IBGE-BULK-MAT',
      rlmSeed(i),
      i % 3 === 0 ? 'dificil' : i % 2 === 0 ? 'medio' : 'facil'
    );
  }),
  ...Array.from({ length: 100 }, (_, i) => {
    const topicIndex = i % IBGE_RECENSEADOR_TOPICS.ibge_tecnicos.length;
    const topic = IBGE_RECENSEADOR_TOPICS.ibge_tecnicos[topicIndex];
    return makeQuestion(
      i,
      'ibge_tecnicos',
      topic.id,
      topic.title,
      'IBGE-BULK-CT',
      technicalSeed(i),
      i % 3 === 0 ? 'dificil' : i % 2 === 0 ? 'medio' : 'facil'
    );
  }),
];
