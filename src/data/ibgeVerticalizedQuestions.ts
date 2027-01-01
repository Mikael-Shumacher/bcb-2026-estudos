import { Question, SubjectId } from '../types';
import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';

type Seed = { prompt: string; answer: string; wrong: [string, string, string, string]; explanation: string };
type Group = { subjectId: SubjectId; topics: typeof IBGE_RECENSEADOR_TOPICS.portugues; items: Seed[][] };

// Questões autorais com enunciados e raciocínios próprios; cada par cobre dois ângulos do tópico.
const groups: Group[] = [
  { subjectId: 'portugues', topics: IBGE_RECENSEADOR_TOPICS.portugues, items: [
    [
      { prompt: 'Uma orientação informa: “Registre o endereço encontrado e, se ele não constar da lista, inclua-o no dispositivo.” Qual é a finalidade principal da segunda parte?', answer: 'Evitar a omissão de um endereço novo.', wrong: ['Substituir a entrevista por uma estimativa.', 'Confirmar que todo endereço é estabelecimento agropecuário.', 'Excluir os endereços já conhecidos.', 'Alterar o limite do setor de coleta.'], explanation: 'A orientação manda incluir uma unidade encontrada que ainda não conste da lista, evitando omissões.' },
      { prompt: 'O texto diz que o mapa “apoia” o percurso, mas não afirma que ele substitui a verificação em campo. Qual conclusão respeita o texto?', answer: 'O mapa ajuda a planejar o percurso, e a situação observada ainda precisa ser conferida.', wrong: ['O mapa garante que todos os endereços continuam atualizados.', 'A verificação em campo é dispensável quando há mapa.', 'O mapa determina sozinho se existe produção agropecuária.', 'Todo ponto desenhado corresponde a uma unidade recenseável.'], explanation: 'A conclusão preserva o alcance de “apoia” e não acrescenta uma garantia que o texto não oferece.' },
    ],
    [
      { prompt: 'Na frase “o acesso ao ramal é restrito durante a cheia”, a palavra “restrito” significa, nesse contexto:', answer: 'Limitado.', wrong: ['Amplo.', 'Público.', 'Rápido.', 'Permanente.'], explanation: '“Restrito” indica limitação de acesso; a situação descrita impede ou reduz a circulação.' },
      { prompt: 'Complete com o par que preserva o sentido: “A equipe fez a ___ do trajeto; agiu com ___ ao tratar informação pessoal.”', answer: 'descrição — discrição.', wrong: ['discrição — descrição.', 'descrição — descrição.', 'discrição — discrição.', 'direção — distinção.'], explanation: 'Descrição é o ato de descrever; discrição é reserva e cuidado ao lidar com informação.' },
    ],
    [
      { prompt: 'Em “Antes de transmitir, confira: endereço, coordenada e situação da visita”, os dois-pontos introduzem:', answer: 'Uma enumeração dos itens a conferir.', wrong: ['Uma pergunta direta.', 'A fala de um personagem.', 'Uma oposição entre ideias.', 'A separação entre sujeito e verbo.'], explanation: 'Os dois-pontos anunciam a lista que especifica o verbo “confira”.' },
      { prompt: 'Assinale a pontuação adequada:', answer: 'O recenseador, após conferir o mapa, iniciou o percurso.', wrong: ['O recenseador, iniciou o percurso após conferir o mapa.', 'O recenseador iniciou, o percurso após conferir o mapa.', 'O recenseador iniciou o percurso, após, conferir o mapa.', 'O recenseador iniciou o percurso após, conferir o mapa.'], explanation: 'A oração adverbial intercalada pode vir entre vírgulas; não se separa sujeito de verbo.' },
    ],
    [
      { prompt: 'Qual sequência apresenta uma ordem operacional coerente?', answer: 'Localizar o acesso, conferir o endereço, realizar a abordagem e registrar a visita.', wrong: ['Registrar a visita, procurar o endereço, abordar e conferir o acesso.', 'Abordar, transmitir, localizar o setor e só então conferir o endereço.', 'Conferir respostas, encerrar o setor, localizar o acesso e iniciar a visita.', 'Transmitir os dados, estimar o endereço e depois consultar o mapa.'], explanation: 'A sequência começa pela localização e conferência e termina com o registro da visita.' },
      { prompt: '“O acesso estava alagado; portanto, a equipe comunicou a supervisão.” O conectivo “portanto” expressa:', answer: 'Conclusão ou consequência.', wrong: ['Oposição.', 'Causa apresentada depois do efeito.', 'Alternância.', 'Condição hipotética.'], explanation: 'A comunicação é apresentada como consequência da dificuldade de acesso.' },
    ],
    [
      { prompt: 'Assinale a frase com grafia correta:', answer: 'A descrição do percurso foi anexada ao relatório.', wrong: ['A discrição do percurso foi anexada ao relatório.', 'A descrissão do percurso foi anexada ao relatório.', 'A descrição do percursso foi anexada ao relatório.', 'A descripção do percurso foi anexada ao relatório.'], explanation: '“Descrição” é escrita com ç e significa ato de descrever.' },
      { prompt: 'Qual alternativa usa corretamente “por que” em uma pergunta direta?', answer: 'Por que o endereço não apareceu na lista?', wrong: ['O endereço não apareceu por quê a lista estava antiga.', 'A equipe explicou o porque da mudança.', 'Não sabemos porquê o mapa foi atualizado.', 'O por que da visita foi registrado no campo.'], explanation: 'Em pergunta direta, “por que” separado introduz a razão questionada.' },
    ],
    [
      { prompt: 'A palavra “município” recebe acento porque é:', answer: 'Paroxítona terminada em ditongo.', wrong: ['Oxítona terminada em “o”.', 'Proparoxítona.', 'Monossílabo tônico terminado em “i”.', 'Paroxítona terminada em “a”.'], explanation: 'A sílaba tônica é “cí”; a palavra é paroxítona terminada em ditongo.' },
      { prompt: 'Em “geográfica”, a regra que justifica o acento é:', answer: 'Todas as proparoxítonas são acentuadas.', wrong: ['Toda palavra terminada em “a” é acentuada.', 'Toda paroxítona recebe acento.', 'O acento marca hiato entre vogais.', 'A palavra é monossílabo tônico.'], explanation: '“Geográfica” tem a antepenúltima sílaba tônica, portanto é proparoxítona.' },
    ],
    [
      { prompt: 'Em “os novos mapas foram entregues”, a palavra “novos” é:', answer: 'Adjetivo, pois caracteriza “mapas”.', wrong: ['Advérbio, pois modifica “foram”.', 'Pronome relativo, pois retoma uma oração.', 'Verbo, pois indica ação.', 'Preposição, pois liga dois termos.'], explanation: '“Novos” atribui uma característica ao substantivo “mapas”.' },
      { prompt: 'Em “A equipe percorreu cuidadosamente o setor”, “cuidadosamente” indica:', answer: 'O modo como a equipe percorreu o setor.', wrong: ['Quem realizou o percurso.', 'Qual setor foi percorrido.', 'Uma quantidade de setores.', 'Uma ligação de posse.'], explanation: 'O advérbio “cuidadosamente” modifica o verbo e indica modo.' },
    ],
    [
      { prompt: 'Assinale a frase correta:', answer: 'Havia muitos endereços pendentes.', wrong: ['Haviam muitos endereços pendentes.', 'Fazem dois dias que a equipe chegou.', 'Existe dúvidas sobre o trajeto.', 'A lista e o mapa foi revisado.'], explanation: '“Haver” com sentido de existir é impessoal e permanece no singular.' },
      { prompt: 'Complete corretamente: “As coordenadas ___ conferidas, e a equipe ___ ao posto.”', answer: 'foram — retornou.', wrong: ['foi — retornaram.', 'foram — retornaram.', 'foi — retornou.', 'foram — retornarão ontem.'], explanation: '“Foram” concorda com “coordenadas”; “retornou” concorda com o núcleo singular “equipe”.' },
    ],
    [
      { prompt: 'Assinale a construção de acordo com a regência formal:', answer: 'O recenseador obedeceu às orientações do manual.', wrong: ['O recenseador obedeceu as orientações do manual.', 'O recenseador preferiu mais o mapa do que o croqui.', 'O recenseador assistiu o treinamento, no sentido de ver.', 'O procedimento é compatível ao manual.'], explanation: '“Obedecer” rege a preposição “a”; com “as orientações”, ocorre a contração “às”.' },
      { prompt: 'Na frase “A equipe informou o supervisor sobre a inconsistência”, a construção:', answer: 'Está adequada: informar alguém sobre algo.', wrong: ['Exige “informou ao supervisor a sobre inconsistência”.', 'Deveria ser “informou o supervisor da inconsistência” obrigatoriamente.', 'Não pode ter complemento de pessoa.', 'Usa “sobre” para indicar finalidade, portanto está errada.'], explanation: '“Informar alguém sobre algo” é uma construção correta; também há outras regências possíveis.' },
    ],
    [
      { prompt: 'Passe para a voz passiva: “A equipe atualizou a lista de endereços.”', answer: 'A lista de endereços foi atualizada pela equipe.', wrong: ['A equipe foi atualizada pela lista de endereços.', 'Atualizou-se pela equipe a lista de endereços foi.', 'A lista atualizou a equipe de endereços.', 'A lista de endereços tinha atualizado a equipe.'], explanation: 'O objeto direto “a lista” torna-se sujeito paciente na passiva analítica.' },
      { prompt: 'Em “Os mapas serão conferidos amanhã”, o verbo está:', answer: 'Na voz passiva analítica e no futuro do presente.', wrong: ['Na voz ativa e no pretérito perfeito.', 'Na voz reflexiva e no presente.', 'Na voz passiva sintética e no imperativo.', 'Na voz ativa e no futuro do pretérito.'], explanation: '“Serão conferidos” forma a passiva analítica; “serão” está no futuro do presente.' },
    ],
    [
      { prompt: 'Em “O endereço que foi confirmado consta no DMC”, o pronome “que” retoma:', answer: 'O endereço.', wrong: ['O DMC.', 'O recenseador.', 'A confirmação.', 'A equipe.'], explanation: 'O pronome relativo “que” retoma o antecedente “endereço”.' },
      { prompt: 'Qual frase evita ambiguidade sobre quem deve levar o mapa?', answer: 'A supervisora entregou o mapa à recenseadora para que ela o conferisse.', wrong: ['Ela entregou o mapa para ela conferir.', 'A supervisora falou com a recenseadora quando ela chegou.', 'A equipe entregou seu mapa para ela.', 'A supervisora entregou o mapa à recenseadora e ela ficou com ele.'], explanation: 'A frase explicita os referentes: “ela” é a recenseadora e “o” retoma “mapa”.' },
    ],
  ] },
  { subjectId: 'rlm', topics: IBGE_RECENSEADOR_TOPICS.rlm, items: [
    [
      { prompt: 'Uma equipe tem 36 formulários e quer separá-los em blocos iguais, sem sobras. Qual quantidade abaixo pode ser o número de formulários por bloco?', answer: '6.', wrong: ['5.', '7.', '8.', '10.'], explanation: '36 é divisível por 6: cada uma das 6 partes contém 6 formulários.' },
      { prompt: 'Calcule 18 + 4 × (12 − 7).', answer: '38.', wrong: ['110.', '58.', '22.', '90.'], explanation: 'Primeiro os parênteses: 12 − 7 = 5; depois 4 × 5 = 20; por fim 18 + 20 = 38.' },
    ],
    [
      { prompt: 'Se 7 equipes visitam 9 unidades cada, quantas unidades são visitadas ao todo?', answer: '63.', wrong: ['16.', '56.', '72.', '79.'], explanation: 'Grupos iguais pedem multiplicação: são 7 grupos de 9 unidades, logo 7 × 9 = 63 no total.' },
      { prompt: 'Uma rota tem 84 km e foi dividida igualmente em 6 trechos. Qual é a extensão de cada trecho?', answer: '14 km.', wrong: ['12 km.', '16 km.', '78 km.', '504 km.'], explanation: 'Dividir o percurso em trechos iguais é uma divisão: 84 ÷ 6 = 14 km por trecho. Conferindo: 14 × 6 = 84 km.' },
    ],
    [
      { prompt: 'Um saldo de deslocamento varia −12 km pela manhã e +7 km à tarde, em relação ao ponto inicial. Qual é a variação final?', answer: '−5 km.', wrong: ['+19 km.', '−19 km.', '+5 km.', '−84 km.'], explanation: '−12 + 7 = −5; a variação líquida permanece negativa.' },
      { prompt: 'O produto (−6) × (−4) é:', answer: '+24.', wrong: ['−24.', '+10.', '−10.', '+2.'], explanation: 'Na multiplicação de dois números negativos, os sinais iguais produzem resultado positivo.' },
    ],
    [
      { prompt: 'Três quartos de 28 questionários correspondem a:', answer: '21 questionários.', wrong: ['7 questionários.', '18 questionários.', '24 questionários.', '25 questionários.'], explanation: 'Fração de quantidade: divida pelo denominador e multiplique pelo numerador. 28 ÷ 4 = 7 (cada quarto); 7 × 3 = 21 (três quartos).' },
      { prompt: 'Uma equipe concluiu 2/5 de 150 visitas. Quantas visitas concluiu?', answer: '60.', wrong: ['30.', '50.', '75.', '120.'], explanation: 'Fração de quantidade: 150 ÷ 5 = 30 (cada quinto); tomando 2 quintos, 30 × 2 = 60.' },
    ],
    [
      { prompt: 'Uma verba de R$ 90 mil será dividida na razão 2:3 entre duas equipes. Quais valores correspondem às partes?', answer: 'R$ 36 mil e R$ 54 mil.', wrong: ['R$ 30 mil e R$ 60 mil.', 'R$ 40 mil e R$ 50 mil.', 'R$ 45 mil e R$ 45 mil.', 'R$ 18 mil e R$ 72 mil.'], explanation: 'A razão tem 5 partes; cada parte vale R$ 18 mil. Assim, 2 partes = 36 e 3 partes = 54.' },
      { prompt: 'Divida 72 em partes diretamente proporcionais a 1 e 2.', answer: '24 e 48.', wrong: ['18 e 54.', '36 e 36.', '12 e 60.', '30 e 42.'], explanation: 'São 3 partes ao todo; cada parte vale 24. Logo, 1 parte = 24 e 2 partes = 48.' },
    ],
    [
      { prompt: 'Mantido o mesmo ritmo, 5 recenseadores visitam 200 endereços em um dia. Quantos endereços 8 recenseadores visitam?', answer: '320.', wrong: ['250.', '280.', '300.', '400.'], explanation: 'A relação é direta: 200 ÷ 5 = 40 por recenseador; 8 × 40 = 320.' },
      { prompt: 'Quatro pessoas concluem um trabalho em 12 dias. No mesmo ritmo, oito pessoas levariam:', answer: '6 dias.', wrong: ['3 dias.', '8 dias.', '16 dias.', '24 dias.'], explanation: 'Pessoas e tempo são inversamente proporcionais: dobrar a equipe reduz o tempo pela metade.' },
    ],
    [
      { prompt: 'Em uma área com 240 unidades, 15% foram visitadas. Quantas unidades isso representa?', answer: '36.', wrong: ['15.', '24.', '30.', '40.'], explanation: 'Porcentagem é fração de 100: 15% = 0,15. Então 15% de 240 = 0,15 × 240 = 36.' },
      { prompt: 'Um equipamento de R$ 800 teve desconto de 10%. Qual é o preço após o desconto?', answer: 'R$ 720.', wrong: ['R$ 710.', 'R$ 780.', 'R$ 790.', 'R$ 880.'], explanation: 'Desconto de 10%: calcule a taxa sobre o preço (10% de 800 = 80) e subtraia: 800 − 80 = R$ 720.' },
    ],
    [
      { prompt: 'Se 3x − 5 = 16, qual é o valor de x?', answer: '7.', wrong: ['3.', '5.', '11.', '21.'], explanation: '3x = 21; dividindo os dois membros por 3, x = 7.' },
      { prompt: 'Um número somado a 18 resulta em 53. Qual equação representa a situação e qual é a solução?', answer: 'x + 18 = 53; x = 35.', wrong: ['18x = 53; x = 35.', 'x − 18 = 53; x = 35.', 'x + 53 = 18; x = 71.', '53x = 18; x = 35.'], explanation: 'Retirando 18 dos dois lados: x = 53 − 18 = 35.' },
    ],
    [
      { prompt: 'Uma estrada rural tem 2,75 km. Essa distância equivale a:', answer: '2.750 m.', wrong: ['275 m.', '27.500 m.', '2,75 m.', '27,5 m.'], explanation: 'Cada quilômetro tem 1.000 metros: 2,75 × 1.000 = 2.750 m.' },
      { prompt: 'Uma área de 3 m² corresponde a quantos centímetros quadrados?', answer: '30.000 cm².', wrong: ['300 cm².', '3.000 cm².', '300.000 cm².', '30 cm².'], explanation: '1 m² = 10.000 cm²; portanto, 3 m² = 30.000 cm².' },
    ],
    [
      { prompt: 'Um retângulo de 12 m por 7 m tem área e perímetro, respectivamente, iguais a:', answer: '84 m² e 38 m.', wrong: ['38 m² e 84 m.', '19 m² e 38 m.', '84 m² e 19 m.', '76 m² e 84 m.'], explanation: 'Área = 12 × 7 = 84 m²; perímetro = 2 × (12 + 7) = 38 m.' },
      { prompt: 'Um terreno quadrado tem lado de 9 m. Qual é seu perímetro?', answer: '36 m.', wrong: ['18 m.', '27 m.', '81 m.', '90 m.'], explanation: 'O perímetro do quadrado é 4 × lado: 4 × 9 = 36 m.' },
    ],
    [
      { prompt: 'Uma caixa retangular mede 5 m × 3 m × 2 m. Qual é seu volume?', answer: '30 m³.', wrong: ['10 m³.', '16 m³.', '30 m².', '60 m³.'], explanation: 'O volume do prisma retangular é comprimento × largura × altura: 5 × 3 × 2 = 30 m³.' },
      { prompt: 'Um reservatório comporta 2,4 m³. Quantos litros correspondem a esse volume?', answer: '2.400 litros.', wrong: ['24 litros.', '240 litros.', '24.000 litros.', '240.000 litros.'], explanation: '1 m³ equivale a 1.000 litros; 2,4 m³ correspondem a 2.400 litros.' },
    ],
    [
      { prompt: 'Uma tabela informa 120 toneladas em 2025 e 150 toneladas em 2026. Qual foi o aumento absoluto?', answer: '30 toneladas.', wrong: ['20 toneladas.', '25 toneladas.', '30%.', '270 toneladas.'], explanation: 'Aumento absoluto = 150 − 120 = 30 toneladas; não confundir com aumento percentual.' },
      { prompt: 'Antes de comparar dois valores de produção apresentados em uma tabela, deve-se primeiro:', answer: 'Confirmar que as unidades e os períodos são comparáveis.', wrong: ['Ignorar o cabeçalho e comparar apenas os números.', 'Somar valores de unidades diferentes sem conversão.', 'Desconsiderar a fonte e a legenda.', 'Escolher sempre o maior valor como tendência.'], explanation: 'Cabeçalho, unidade e período determinam o que cada número representa e se a comparação é válida.' },
    ],
    [
      { prompt: 'Em um gráfico de barras, a barra de 2026 é duas vezes mais alta que a de 2025. Se ambas usam a mesma escala, isso indica que:', answer: 'O valor representado em 2026 é o dobro do de 2025.', wrong: ['O valor aumentou necessariamente 200 unidades.', 'O valor de 2025 é o dobro do de 2026.', 'A escala não influencia a leitura.', 'Os dois valores são iguais.'], explanation: 'Com escalas iguais, a altura relativa das barras compara diretamente os valores.' },
      { prompt: 'Um gráfico de linhas apresenta eixo vertical iniciado em 90, embora os dados variem entre 95 e 100. Qual cuidado é adequado?', answer: 'Observar o início e os intervalos do eixo antes de avaliar visualmente a variação.', wrong: ['Concluir que houve variação de 100%.', 'Ignorar os valores e comparar apenas as cores.', 'Supor que o eixo começa em zero.', 'Somar os rótulos do eixo como se fossem observações.'], explanation: 'Um eixo truncado pode ampliar visualmente pequenas diferenças; a escala precisa ser lida.' },
    ],
    [
      { prompt: 'Em um mapa na escala 1:25.000, 4 cm representam no terreno:', answer: '1 km.', wrong: ['100 m.', '250 m.', '2,5 km.', '10 km.'], explanation: '4 cm × 25.000 = 100.000 cm, equivalentes a 1.000 m ou 1 km.' },
      { prompt: 'Um croqui mostra uma estrada pontilhada e um rio em azul. Para identificar corretamente os símbolos, o leitor deve consultar:', answer: 'A legenda do croqui.', wrong: ['Apenas o título.', 'A escala numérica, que define o significado dos símbolos.', 'A direção norte, que substitui a legenda.', 'A coordenada de um ponto aleatório.'], explanation: 'A legenda explica o significado convencional dos símbolos desenhados.' },
    ],
  ] },
  { subjectId: 'ibge_tecnicos', topics: IBGE_RECENSEADOR_TOPICS.ibge_tecnicos, items: [
    [
      { prompt: 'Qual diferença caracteriza um censo em relação a uma pesquisa amostral?', answer: 'O censo investiga todas as unidades do universo definido; a amostral observa uma parcela.', wrong: ['O censo trata apenas de municípios; a amostral, apenas de estados.', 'O censo não usa conceitos padronizados.', 'A pesquisa amostral sempre entrevista mais unidades.', 'O censo coleta somente informações geográficas.'], explanation: 'A distinção central é a cobertura do universo, que é completa no censo e parcial na amostra.' },
      { prompt: 'Por que o Censo Agro produz informações úteis para o planejamento público?', answer: 'Porque permite conhecer e comparar características da estrutura e produção agropecuária.', wrong: ['Porque determina automaticamente preços e políticas para cada produtor.', 'Porque substitui todos os registros administrativos.', 'Porque mede somente a população urbana.', 'Porque divulga respostas individuais identificadas.'], explanation: 'Os dados agregados ajudam a descrever a realidade rural e apoiar análises e planejamento.' },
    ],
    [
      { prompt: 'No 12º Censo Agro, a coleta está prevista para 2027 e o período de referência indicado é:', answer: 'De 1º de janeiro a 31 de dezembro de 2026.', wrong: ['De 1º de janeiro a 31 de dezembro de 2027.', 'Somente o dia 31 de dezembro de 2027.', 'Os cinco anos anteriores à entrevista.', 'O período entre a inscrição e a prova.'], explanation: 'A coleta ocorre em 2027, mas o período de referência abrange o ano civil de 2026.' },
      { prompt: 'Qual é a diferença entre data de referência e período de referência no conteúdo do edital?', answer: 'A data é um marco pontual (31/12/2026); o período cobre 01/01 a 31/12/2026.', wrong: ['A data é o ano da coleta, e o período é o dia da entrevista.', 'Os dois termos indicam exclusivamente o ano de 2027.', 'A data vale para a produção, e o período só para endereço.', 'Não há diferença: os termos são sempre intercambiáveis.'], explanation: 'Data de referência é um ponto no tempo; período de referência é um intervalo.' },
    ],
    [
      { prompt: 'Um recenseador identifica dúvida sobre o limite de seu setor. Qual conduta está alinhada à estrutura de supervisão?', answer: 'Relatar a dúvida ao ACS e seguir a orientação operacional.', wrong: ['Redesenhar o limite no mapa por conta própria.', 'Pedir ao informante que escolha o setor.', 'Ignorar o limite e entrevistar em qualquer área.', 'Alterar o geocódigo para fechar a coleta.'], explanation: 'O ACS supervisiona diretamente a coleta; limites e procedimentos devem seguir a orientação oficial.' },
      { prompt: 'Qual função corresponde ao recenseador na operação censitária?', answer: 'Realizar a coleta das informações em campo.', wrong: ['Gerir o posto censitário e toda a operação municipal.', 'Definir sozinho os conceitos do questionário.', 'Auditar exclusivamente os resultados nacionais.', 'Aprovar alterações na divisão territorial.'], explanation: 'A função central do recenseador é coletar informações, seguindo treinamento e procedimentos.' },
    ],
    [
      { prompt: 'O setor censitário é, para o trabalho de campo:', answer: 'Um recorte territorial de coleta atribuído ao recenseador.', wrong: ['A base administrativa onde toda a equipe permanece.', 'Um município inteiro em qualquer situação.', 'Uma lista de produtores sem localização territorial.', 'Uma divisão criada pelo recenseador durante a entrevista.'], explanation: 'O setor é a unidade territorial de coleta; o posto é a base de apoio operacional.' },
      { prompt: 'Qual afirmação distingue corretamente posto censitário e setor?', answer: 'O posto apoia e gerencia a equipe; o setor define a área territorial de coleta.', wrong: ['O posto é sempre o limite geográfico do setor.', 'O setor é a sala administrativa, e o posto é a unidade de coleta.', 'Ambos são nomes diferentes para o município.', 'O posto substitui mapa, descritivo e percurso.'], explanation: 'São conceitos distintos: base operacional de apoio versus recorte territorial de coleta.' },
    ],
    [
      { prompt: 'Ao planejar um percurso rural, qual conjunto de instrumentos deve ser usado em conjunto?', answer: 'Mapa do setor, descritivo, MME e recursos do DMC, conforme orientação do manual.', wrong: ['Somente a imagem de satélite, sem conferir os limites.', 'Apenas a lista prévia, mesmo que haja endereços novos.', 'Só o GPS automático, sem revisar o mapa.', 'Unicamente o questionário, antes de localizar a unidade.'], explanation: 'Cada instrumento tem função complementar; a conferência combinada apoia cobertura e localização.' },
      { prompt: 'Qual é o papel do DMC na operação?', answer: 'Apoiar o registro e apresentar recursos como questionário, mapas e endereços.', wrong: ['Definir por conta própria quem é unidade recenseável.', 'Substituir o treinamento e o manual.', 'Alterar os limites oficiais quando houver sinal fraco.', 'Garantir que toda informação registrada seja verdadeira.'], explanation: 'O dispositivo auxilia a coleta, mas o recenseador deve aplicar conceitos e conferir os dados.' },
    ],
    [
      { prompt: 'Durante o percurso, a equipe encontra um estabelecimento que não aparece na lista prévia. O procedimento adequado é:', answer: 'Verificar a unidade e incluí-la conforme os critérios e o protocolo.', wrong: ['Ignorá-la porque a lista já foi carregada.', 'Criar uma segunda cópia de um endereço próximo.', 'Registrar produção estimada sem abordagem.', 'Alterar o limite do setor para incorporá-la.'], explanation: 'A lista prévia não é exaustiva; unidades encontradas em campo precisam ser tratadas conforme o protocolo.' },
      { prompt: 'Um endereço da lista não foi localizado na primeira tentativa. O que deve orientar a atualização?', answer: 'A verificação em campo e os procedimentos de registro previstos para a situação.', wrong: ['A exclusão automática sem qualquer conferência.', 'A substituição por um endereço escolhido pelo informante.', 'A permanência obrigatória como unidade confirmada.', 'A mudança de setor pelo próprio recenseador.'], explanation: 'A lista deve refletir a situação verificada; a atualização não deve ser automática nem baseada em suposição.' },
    ],
    [
      { prompt: 'Em escala 1:50.000, uma distância de 3 cm no mapa corresponde a:', answer: '1,5 km no terreno.', wrong: ['150 m.', '500 m.', '3 km.', '15 km.'], explanation: '3 × 50.000 = 150.000 cm = 1.500 m = 1,5 km.' },
      { prompt: 'Uma imagem de satélite parece mostrar uma estrada fora do limite desenhado no mapa. O recenseador deve:', answer: 'Conferir mapa e descritivo e comunicar a divergência à supervisão.', wrong: ['Redesenhar o setor com base somente na imagem.', 'Ignorar todos os limites oficiais.', 'Usar o GPS como autoridade para mudar o geocódigo.', 'Coletar em qualquer lado da estrada sem registrar a dúvida.'], explanation: 'Imagem e GPS são apoios; não autorizam alteração unilateral do limite oficial.' },
    ],
    [
      { prompt: 'O descritivo indica o ponto inicial e o percurso do perímetro, mas um marco não foi encontrado. Qual é a conduta correta?', answer: 'Registrar a inconsistência e buscar orientação da supervisão.', wrong: ['Criar um novo perímetro aproximado.', 'Coletar no setor vizinho para compensar.', 'Desconsiderar todos os pontos restantes.', 'Pedir que um morador redefina o limite oficial.'], explanation: 'Dúvida territorial deve ser comunicada; o recenseador não redesenha o setor por iniciativa própria.' },
      { prompt: 'Uma área está indicada como excluída do setor no descritivo. O recenseador deve:', answer: 'Respeitar a exclusão e não incluí-la na coleta daquele setor.', wrong: ['Incluí-la se estiver perto do trajeto.', 'Transferi-la para o próprio setor no DMC.', 'Contá-la duas vezes para garantir cobertura.', 'Apagar a indicação do descritivo.'], explanation: 'A cobertura deve seguir os limites e exclusões oficiais para evitar sobreposição ou omissão.' },
    ],
    [
      { prompt: 'Qual afirmação descreve o geocódigo do setor?', answer: 'É um identificador territorial que permite reconhecer unicamente o setor.', wrong: ['É o número pessoal do informante.', 'É a quantidade de estabelecimentos no município.', 'É a escala usada para medir distâncias.', 'É o nome informal de uma estrada.'], explanation: 'O geocódigo reúne referências territoriais e identifica o setor de forma padronizada.' },
      { prompt: 'Qual relação entre distrito e setor está correta?', answer: 'Distrito é uma subdivisão municipal; setor é unidade territorial estatística de coleta.', wrong: ['Distrito e setor são sinônimos em qualquer contexto.', 'Setor é sempre maior que o estado.', 'Distrito é parte do DMC, e setor é um tipo de endereço.', 'Setor define a divisão política do país.'], explanation: 'Os termos pertencem a níveis e finalidades diferentes da organização territorial.' },
    ],
    [
      { prompt: 'A classificação urbana ou rural de um setor e seu tipo servem para:', answer: 'Descrever características territoriais relevantes para a organização da coleta.', wrong: ['Determinar automaticamente se há estabelecimento agropecuário.', 'Substituir os critérios de recenseabilidade.', 'Definir a resposta do produtor sobre sua atividade.', 'Alterar a divisão municipal.'], explanation: 'Situação e tipo caracterizam o setor, mas não bastam para decidir se uma unidade atende aos critérios.' },
      { prompt: 'Uma unidade está em setor urbano e mantém produção agropecuária. O enquadramento deve:', answer: 'Ser verificado pelos critérios de recenseabilidade, sem excluir apenas por estar em área urbana.', wrong: ['Ser excluído automaticamente por estar na cidade.', 'Ser incluído automaticamente por ter produção.', 'Ser decidido pela aparência do endereço.', 'Ser transferido para o setor rural mais próximo.'], explanation: 'Localização urbana não decide sozinha; é preciso verificar atividade, finalidade e demais critérios.' },
    ],
    [
      { prompt: 'Ao acessar território de povo ou comunidade tradicional, a equipe deve:', answer: 'Planejar o acesso e articular a abordagem com as instâncias e lideranças pertinentes.', wrong: ['Entrar sem comunicação prévia para acelerar a coleta.', 'Inferir pertencimento pela aparência.', 'Substituir a resposta do morador por cadastro externo.', 'Exigir que a liderança responda por todos os domicílios.'], explanation: 'A abordagem requer respeito, articulação e atenção aos procedimentos próprios de acesso.' },
      { prompt: 'Como deve ser registrado o pertencimento declarado por um informante?', answer: 'De forma respeitosa, sem o recenseador corrigir ou julgar a autodeclaração.', wrong: ['Conforme a impressão pessoal do recenseador.', 'Somente após validação por vizinhos.', 'De acordo com a aparência observada.', 'Com uma categoria escolhida pela liderança para todos.'], explanation: 'A autodeclaração deve ser registrada conforme os procedimentos da operação, sem julgamento do coletor.' },
    ],
    [
      { prompt: 'Um estabelecimento rural não possui número na entrada. Qual referência é mais adequada para individualizar o endereço?', answer: 'Uma referência fixa, visível e útil para localizar o acesso.', wrong: ['O nome completo de uma pessoa que mora nas proximidades.', 'Uma descrição genérica como “perto de algum sítio”.', 'Um ponto temporário que pode desaparecer no dia seguinte.', 'A coordenada de outro estabelecimento.'], explanation: 'O ponto de referência deve ajudar a localizar a unidade e não expor dados pessoais.' },
      { prompt: 'Ao registrar um endereço no CNEFE, a equipe deve priorizar:', answer: 'A forma oficial disponível e, na ausência dela, uma forma local que individualize a unidade.', wrong: ['Apelidos de pessoas como substitutos do logradouro.', 'A omissão de complementos e modificadores em todos os casos.', 'A criação de nomes oficiais pelo recenseador.', 'A repetição do mesmo ponto de referência para todo o setor.'], explanation: 'O registro deve ser padronizado, aproveitando a forma oficial e usando referência local quando necessário.' },
    ],
    [
      { prompt: 'No registro de localização da unidade, latitude e longitude indicam, respectivamente:', answer: 'Posição ao norte/sul do Equador e a leste/oeste de Greenwich.', wrong: ['Distância e altitude.', 'Leste/oeste de Greenwich e norte/sul do Equador.', 'Apenas a escala e a legenda do mapa.', 'O limite municipal e o número do setor.'], explanation: 'Latitude se relaciona ao Equador; longitude, ao meridiano de Greenwich.' },
      { prompt: 'O ponto automático do GPS ficou no meio de uma estrada, longe da entrada do estabelecimento. O recenseador deve:', answer: 'Conferir e registrar o ponto de acesso correto segundo o procedimento de campo.', wrong: ['Aceitar o ponto sem verificação porque o GPS é sempre exato.', 'Mover o limite do setor até o ponto automático.', 'Registrar a coordenada da sede municipal.', 'Apagar o endereço e encerrar a entrevista.'], explanation: 'A coordenada deve representar a localização operacional pertinente, conferida com mapa e terreno.' },
    ],
    [
      { prompt: 'Uma família mantém pequena produção de hortaliças principalmente para consumo próprio. O fato de não vender a produção:', answer: 'Não exclui automaticamente a unidade; subsistência também pode ser finalidade recenseável.', wrong: ['Exclui sempre a unidade do Censo Agro.', 'Transforma automaticamente a horta em atividade de lazer.', 'Dispensa a verificação dos critérios do questionário.', 'Faz a produção ser contada como comércio.'], explanation: 'A finalidade pode ser venda ou subsistência; o enquadramento depende dos critérios da operação.' },
      { prompt: 'Qual informação isolada não basta para decidir se uma unidade é recenseável?', answer: 'O tamanho aparente ou o valor da produção, sem apurar atividade e critérios.', wrong: ['A existência de exploração agropecuária, florestal ou aquícola.', 'A finalidade de venda ou subsistência.', 'As respostas obtidas na abordagem conforme o questionário.', 'A aplicação dos critérios técnicos definidos para o censo.'], explanation: 'A aparência, o tamanho ou o valor não substituem a investigação dos critérios de enquadramento.' },
    ],
    [
      { prompt: 'Um local compra peixes para revendê-los, mas não cria nem engorda os animais. Pelo exemplo do material, a atividade:', answer: 'Não se enquadra como criação aquícola apenas por comercializar peixes.', wrong: ['É sempre aquicultura por envolver peixe.', 'É recenseável por estar perto de um rio.', 'Deve ser registrada como lavoura permanente.', 'Substitui o levantamento de outros estabelecimentos.'], explanation: 'Comércio de revenda, sem criação ou engorda, não equivale por si só à atividade aquícola investigada.' },
      { prompt: 'Uma propriedade tem animais de estimação e uma horta exclusivamente recreativa, sem exploração produtiva. O recenseador deve:', answer: 'Aplicar os critérios e não classificar como estabelecimento apenas pela aparência rural.', wrong: ['Incluir automaticamente por haver animais.', 'Registrar produção estimada para preencher o questionário.', 'Tratar todo quintal como unidade agropecuária.', 'Abrir uma unidade para cada espécie de animal.'], explanation: 'Lazer isolado não configura exploração recenseável; a finalidade e a atividade precisam ser verificadas.' },
    ],
    [
      { prompt: 'Uma pessoa coleta frutos nativos em áreas de terceiros, sem manter área própria ou ocupada. A ausência de terra própria:', answer: 'Não elimina a possibilidade de enquadramento como produtor sem área.', wrong: ['Impede qualquer investigação censitária.', 'Converte a atividade em comércio automaticamente.', 'Obriga a equipe a atribuir uma área fictícia.', 'Faz o caso pertencer ao setor da residência do recenseador.'], explanation: 'O produtor sem área pode exercer atividade produtiva sem manter área própria ou ocupada.' },
      { prompt: 'No caso de produtor sem área, o registro deve:', answer: 'Seguir o tratamento previsto no questionário e no manual para essa situação.', wrong: ['Ser omitido por falta de propriedade.', 'Ser duplicado em cada local onde houve coleta.', 'Usar uma área estimada pelo recenseador.', 'Ser classificado como unidade urbana sem entrevista.'], explanation: 'A operação prevê tratamento específico; não se deve excluir nem inventar uma área.' },
    ],
    [
      { prompt: 'Um estabelecimento possui terras em dois setores e uma sede identificável. Segundo a regra resumida no material, a referência territorial será:', answer: 'O setor em que está localizada a sede.', wrong: ['O setor com menor área.', 'O setor escolhido pelo informante a cada visita.', 'Os dois setores, contando a mesma unidade duas vezes.', 'O setor do posto censitário.'], explanation: 'Quando há áreas em mais de um setor, a sede orienta a localização; sem sede, aplica-se a regra específica da maior parte das terras.' },
      { prompt: 'Duas áreas não contíguas pertencem ao mesmo produtor. Qual conclusão é adequada?', answer: 'A reunião em um estabelecimento depende de todos os critérios do manual, não apenas do produtor comum.', wrong: ['Sempre formam um estabelecimento único.', 'Nunca podem integrar um mesmo estabelecimento.', 'Devem ser contadas duas vezes por estarem separadas.', 'A decisão depende somente do município onde ficam.'], explanation: 'Áreas descontínuas exigem análise conjunta dos critérios oficiais de exploração e organização.' },
    ],
    [
      { prompt: 'Durante a coleta, qual procedimento protege o sigilo das informações?', answer: 'Preservar o sigilo e a confidencialidade, registrando fielmente as informações no DMC.', wrong: ['Divulgar respostas individualizadas para comprovar a visita.', 'Compartilhar credenciais com outro recenseador.', 'Usar nome de pessoa como referência do endereço.', 'Substituir respostas por médias municipais.'], explanation: 'O edital exige sigilo das informações registradas e proteção da confidencialidade; o registro fiel não autoriza divulgação.' },
      { prompt: 'Como registrar um ponto de referência sem violar o sigilo estatístico?', answer: 'Usar uma referência fixa, visível e útil, sem identificar pessoas no endereço.', wrong: ['Usar o nome completo do produtor como ponto de referência.', 'Divulgar o questionário para a comunidade.', 'Omitir todas as informações para preservar sigilo.', 'Compartilhar os dados com outro setor sem autorização.'], explanation: 'A apostila orienta referência útil para localização e veda identificar pessoas nos componentes do endereço.' },
    ],
    [
      { prompt: 'O DMC aponta inconsistência entre uma resposta e outra informação do questionário. Qual conduta está correta?', answer: 'Confirmar a divergência com o informante e seguir as críticas, fluxos e orientação da supervisão.', wrong: ['Corrigir a resposta por estimativa.', 'Ignorar a inconsistência para agilizar a coleta.', 'Substituir a resposta por média do setor.', 'Apagar todas as respostas anteriores.'], explanation: 'O recenseador deve observar regras de consistência e sanar pendências conforme o sistema e a supervisão, sem estimar dados.' },
      { prompt: 'Como tratar uma pendência de consistência sem inventar informações?', answer: 'Registrar a pendência e saná-la conforme o DMC e a supervisão, sem inventar dados.', wrong: ['Preencher com uma média para fechar o questionário.', 'Usar informação de terceiro sem confirmação.', 'Alterar o limite do setor para resolver a divergência.', 'Excluir todas as respostas inconsistentes.'], explanation: 'Consistência e críticas automáticas exigem verificação e tratamento operacional, não preenchimentos por estimativa.' },
    ],
  ] },
];

const questions: Question[] = [];
for (const group of groups) {
  group.topics.forEach((topic, topicIndex) => {
    for (const [version, seed] of group.items[topicIndex].entries()) {
      const correctIndex = (topicIndex + version * 2) % 5;
      const options = [...seed.wrong];
      options.splice(correctIndex, 0, seed.answer);
      questions.push({
        id: `IBGE-VERT-${topic.id}-${version + 1}`,
        subjectId: group.subjectId,
        topicId: topic.id,
        topicTitle: topic.title,
        difficulty: version === 0 ? 'medio' : 'facil',
        source: 'curada',
        banca: 'Treino autoral — Edital IBGE 03/2026',
        statement: seed.prompt,
        options,
        correctIndex,
        explanation: seed.explanation,
        examInfo: { banca: 'Fundação Cesgranrio', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador — 12º Censo Agro', contestId: 'ibge-apm-2026' },
      });
    }
  });
}

export const IBGE_VERTICALIZED_QUESTIONS = questions;
