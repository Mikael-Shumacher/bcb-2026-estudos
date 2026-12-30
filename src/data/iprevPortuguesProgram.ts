import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';
import { GeneralSeed, generalTopic, makeGeneralTopic } from './iprevGeneralTypes';

const base = IBGE_RECENSEADOR_TOPICS.portugues.map((item, index) =>
  generalTopic(
    'portugues',
    `G1.${index + 1}`,
    `iprev-pt-base-${item.id.split('-').pop()}`,
    item.title,
    item.details,
    item.details,
    `Aplique ${item.title.toLowerCase()} a um texto novo e identifique o conceito pedido.`,
    `Revise o enunciado e justifique cada alternativa sem acrescentar informações.`
  )
);

const extra: GeneralSeed[] = [
  generalTopic('portugues', 'G1.12', 'iprev-pt-denotative', 'Denotação e conotação', 'Sentido básico e sentido expressivo das palavras no contexto.', 'A denotação apresenta o sentido básico; a conotação produz valoração ou efeito expressivo pelo contexto. A mesma palavra pode mudar de sentido conforme a frase.', 'Em “a prova foi um bolo”, há uso conotativo de facilidade.', 'Não ignore o efeito de sentido nem trate toda figura como erro.'),
  generalTopic('portugues', 'G1.13', 'iprev-pt-speech', 'Discurso direto, indireto e indireto livre', 'Formas de representar a fala de outra pessoa.', 'O direto cita as palavras entre aspas; o indireto relata o conteúdo; o indireto livre mistura a voz do personagem à narração sem aspas.', '“O servidor disse que verificaria o documento” é indireto.', 'Preserve tempo verbal, pessoa e sentido ao transformar a fala.'),
  generalTopic('portugues', 'G1.14', 'iprev-pt-intertext', 'Intertextualidade', 'Relação de diálogo entre textos.', 'Há intertextualidade quando um texto retoma, cita ou dialoga com outro texto ou expressão conhecida.', 'Retomar “governo digital” de um discurso anterior cria uma referência intertextual.', 'Repetir uma palavra não basta; procure a relação significativa.'),
  generalTopic('portugues', 'G1.15', 'iprev-pt-figures', 'Figuras de linguagem', 'Metáfora, metonímia, hipérbole e personificação.', 'Esses recursos produzem efeitos de sentido por comparação, substitutação, exagero ou atribuição de características humanas.', 'Chamar o atendimento lento de “caracol” é metáfora.', 'Identifique o recurso e o efeito, não apenas a palavra usada.'),
  generalTopic('portugues', 'G1.16', 'iprev-pt-word-formation', 'Elementos estruturais e formação de palavras', 'Raiz, prefixos, sufixos, derivação e composição.', 'Prefixos antecedem a raiz e sufixos vêm depois. Derivação forma uma nova família; composição une elementos para formar outra palavra.', 'Em “desorganização”, “des-” é prefixo e “-ação” forma o substantivo.', 'Analise a classe e a função dos elementos.'),
  generalTopic('portugues', 'G1.17', 'iprev-pt-flexion', 'Flexão nominal e flexão verbal', 'Variações de gênero, número, pessoa, tempo, modo e voz.', 'A flexão nominal altera formas de nomes, determinantes e adjetivos; a verbal altera formas do verbo conforme pessoa, número, tempo, modo e voz.', 'Em “as unidades foram registradas”, há concordância no feminino plural.', 'Diferencie flexão da palavra de concordância entre termos.'),
  generalTopic('portugues', 'G1.18', 'iprev-pt-tense', 'Tempos, modos e correlação verbal', 'Presente, passado, futuro e modos indicativo, subjuntivo e imperativo.', 'Os tempos e modos indicam quando e como ocorre a ação. A correlação exige coerência entre as orações.', 'Em uma condição passada, revise se o subjuntivo e o tempo do verbo principal estão coerentes.', 'Não misture tempos sem justificar a relação sintática.'),
  generalTopic('portugues', 'G1.19', 'iprev-pt-connectives', 'Conectivos e relações semânticas', 'Adição, adversidade, concessão, causa, consequência, condição e finalidade.', 'Conectivos como “embora”, “caso”, “a fim de que” e “portanto” indicam relações diferentes entre as ideias.', '“Embora o acesso fosse difícil, a equipe concluiu a coleta” exprime concessão.', 'Trocar o conectivo pode alterar a relação lógica.'),
  generalTopic('portugues', 'G1.20', 'iprev-pt-correction', 'Correção, equivalência e transformação de estruturas', 'Reescrita preservando correção e sentido.', 'Ao reescrever, confira sujeito, verbo, regência, concordância, conectivo e relações lógicas.', 'Transformar concessão em causa altera o sentido, mesmo com frase gramatical.', 'Uma reescrita correta não pode mudar a mensagem original.'),
  generalTopic('portugues', 'G1.21', 'iprev-pt-official-writing', 'Redação oficial', 'Princípios e estrutura da correspondência oficial.', 'A redação oficial usa linguagem impessoal, clara, objetiva e formal, com tratamento adequado ao destinatário.', 'Em comunicação oficial, prefira “o servidor deverá…” a “eu vou…”.', 'Evite gírias, emotividade e excesso de palavras.'),
];

export const IPREV_PORTUGUES_TOPICS = [...base, ...extra].map(makeGeneralTopic);
