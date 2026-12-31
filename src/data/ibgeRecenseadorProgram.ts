import { StudyArticle, SubjectInfo } from '../types';
import { SUBJECT_MAP } from './syllabus';

type VerticalTopic = { id: string; code: string; title: string; details: string; example: string; alert: string };

export const IBGE_RECENSEADOR_TOPICS: Record<'portugues' | 'rlm' | 'ibge_tecnicos', VerticalTopic[]> = {
  portugues: [
    { id: 'ibge-rec-pt-01', code: 'LP 1', title: 'Compreensão de texto', details: 'Identificar tema, finalidade, informação explícita, inferências autorizadas, relações entre partes e sentido global. Separar o que o texto afirma do que o leitor apenas supõe.', example: 'Ao ler uma orientação de campo, localizar quem deve agir, em que situação e qual procedimento foi indicado.', alert: 'Uma alternativa pode repetir palavras do texto e ainda distorcer a conclusão.' },
    { id: 'ibge-rec-pt-02', code: 'LP 2', title: 'Significação: sinônimos, antônimos e homônimos', details: 'Interpretar o sentido de palavras pelo contexto. Sinônimos aproximam sentidos; antônimos expressam oposição; homônimos têm mesma forma ou som, mas sentidos distintos.', example: 'Em “área de acesso restrito”, “restrito” equivale a limitado; seu oposto contextual é amplo ou livre.', alert: 'Sinônimos dependem do contexto e raramente são intercambiáveis em qualquer frase.' },
    { id: 'ibge-rec-pt-03', code: 'LP 3', title: 'Pontuação', details: 'Empregar ponto, vírgula, dois-pontos, ponto e vírgula, travessão e aspas para organizar períodos e marcar enumeração, explicação, citação, pausa sintática ou contraste.', example: '“No DMC, confira: mapa, lista de endereços e questionário.” Os dois-pontos introduzem uma enumeração.', alert: 'Não separar sujeito e verbo por vírgula, mesmo quando o sujeito é longo.' },
    { id: 'ibge-rec-pt-04', code: 'LP 4', title: 'Estrutura e sequência lógica de frases e parágrafos', details: 'Reconhecer introdução, desenvolvimento e conclusão, progressão temática, referência pronominal, conectivos e ordem lógica de instruções.', example: 'A sequência “localizar o acesso, confirmar o endereço, entrevistar e transmitir” respeita etapas operacionais.', alert: 'Conectivos como “porém”, “portanto” e “porque” expressam relações diferentes.' },
    { id: 'ibge-rec-pt-05', code: 'LP 5', title: 'Ortografia oficial', details: 'Aplicar a grafia oficial vigente, incluindo uso de letras, hífen, maiúsculas, formas de palavras e escrita de termos frequentes.', example: 'Distinguir “descrição” (ato de descrever) de “discrição” (reserva).', alert: 'A pronúncia não basta para decidir a grafia; observe palavras de mesma família.' },
    { id: 'ibge-rec-pt-06', code: 'LP 6', title: 'Acentuação gráfica', details: 'Aplicar regras de oxítonas, paroxítonas e proparoxítonas, hiatos e acentos diferenciais ainda vigentes.', example: '“Geográfica” é proparoxítona, e todas as proparoxítonas são acentuadas.', alert: 'Classifique a sílaba tônica antes de escolher a regra.' },
    { id: 'ibge-rec-pt-07', code: 'LP 7', title: 'Classes de palavras', details: 'Reconhecer substantivo, artigo, adjetivo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição conforme a função no enunciado.', example: 'Em “os novos mapas”, “novos” caracteriza o substantivo e funciona como adjetivo.', alert: 'A classe pode mudar conforme o uso; não classifique uma palavra isoladamente.' },
    { id: 'ibge-rec-pt-08', code: 'LP 8', title: 'Concordância nominal e verbal', details: 'Ajustar determinantes e qualificadores ao substantivo, e verbo ao núcleo do sujeito. Identificar casos de sujeito composto, expressões partitivas e verbos impessoais.', example: '“As coordenadas foram conferidas”; “há endereços pendentes”; “faz dois dias”.', alert: 'Haver com sentido de existir e fazer indicando tempo ficam no singular.' },
    { id: 'ibge-rec-pt-09', code: 'LP 9', title: 'Regência nominal e verbal', details: 'Reconhecer preposições exigidas por nomes e verbos e seu efeito na construção formal, inclusive casos frequentes de assistir, obedecer, informar, preferir e visar.', example: '“O recenseador obedeceu às orientações” e “o procedimento é compatível com o manual”.', alert: 'Regência pode alterar o sentido do verbo e também a ocorrência de crase.' },
    { id: 'ibge-rec-pt-10', code: 'LP 10', title: 'Verbos regulares e irregulares; vozes verbais', details: 'Identificar tempo, modo, pessoa e formas regulares/irregulares. Transformar voz ativa, passiva analítica e passiva sintética preservando agente, paciente e sentido.', example: '“A equipe atualizou a lista” (ativa); “a lista foi atualizada pela equipe” (passiva).', alert: 'Na passiva, o sujeito recebe a ação; não confunda sujeito paciente com objeto.' },
    { id: 'ibge-rec-pt-11', code: 'LP 11', title: 'Emprego dos pronomes', details: 'Usar pronomes pessoais, demonstrativos, possessivos, relativos, indefinidos e oblíquos como elementos de referência e coesão, observando colocação e clareza.', example: 'Em “o endereço que foi confirmado”, “que” retoma “endereço”.', alert: 'Confira o referente do pronome para evitar ambiguidade.' },
  ],
  rlm: [
    { id: 'ibge-rec-mat-01', code: 'MAT 1', title: 'Números naturais: operações, propriedades, múltiplos e divisores', details: 'Resolver adição, subtração, multiplicação e divisão; aplicar propriedades e ordem das operações; identificar múltiplos, divisores, critérios de divisibilidade, números primos, MDC e MMC.', example: 'Para dividir igualmente 24 formulários em grupos sem sobra, testar divisores de 24.', alert: 'Respeite a prioridade de parênteses, multiplicação/divisão e soma/subtração.' },
    { id: 'ibge-rec-mat-02', code: 'MAT 2', title: 'Problemas com números naturais', details: 'Traduzir situações de contagem, diferença, agrupamento, repartição e comparação em operações, estimando o resultado e verificando a unidade.', example: 'Se 6 equipes visitam 8 unidades cada, o total é 6 × 8 = 48 unidades.', alert: 'Leia se o enunciado pede total, diferença, razão ou quantidade por grupo.' },
    { id: 'ibge-rec-mat-03', code: 'MAT 3', title: 'Números inteiros: operações e propriedades', details: 'Comparar e operar números positivos e negativos na reta numérica; aplicar regras de sinais em adição, subtração, multiplicação e divisão.', example: 'Uma variação de −3 seguida de +8 resulta em +5.', alert: 'Na multiplicação e divisão, sinais iguais dão resultado positivo; diferentes, negativo.' },
    { id: 'ibge-rec-mat-04', code: 'MAT 4', title: 'Números racionais: frações, decimais e problemas', details: 'Representar racionais como fração ou decimal; simplificar; comparar; somar, subtrair, multiplicar e dividir; interpretar parte de um todo.', example: '3/4 de 20 registros corresponde a 15 registros.', alert: 'Na soma de frações, iguale denominadores antes de somar numeradores.' },
    { id: 'ibge-rec-mat-05', code: 'MAT 5', title: 'Razão, proporção e divisão proporcional', details: 'Comparar grandezas por razão, reconhecer proporções e repartir uma quantidade em partes proporcionais, mantendo unidades compatíveis.', example: 'A razão 2:3 divide 50 em 20 e 30, pois são cinco partes ao todo.', alert: 'Simplifique a razão e confira se a soma das parcelas devolve o total.' },
    { id: 'ibge-rec-mat-06', code: 'MAT 6', title: 'Regra de três simples e grandezas proporcionais', details: 'Identificar relação direta ou inversa entre duas grandezas e calcular um valor desconhecido por proporcionalidade.', example: 'Se 4 dias correspondem a 32 visitas no mesmo ritmo, 7 dias correspondem a 56.', alert: 'Antes da conta, decida se as grandezas variam no mesmo sentido ou em sentidos opostos.' },
    { id: 'ibge-rec-mat-07', code: 'MAT 7', title: 'Porcentagem', details: 'Interpretar porcentagem como fração de denominador 100 e calcular taxas, acréscimos, descontos e proporções em tabelas.', example: '15% de 80 é 0,15 × 80 = 12.', alert: 'Em aumentos e descontos sucessivos, aplique cada taxa sobre a base atualizada.' },
    { id: 'ibge-rec-mat-08', code: 'MAT 8', title: 'Equações do 1º grau e problemas', details: 'Representar incógnitas, montar equações lineares, isolar a variável com operações equivalentes e validar a resposta no problema.', example: 'Se x + 7 = 19, então x = 12; substituindo, 12 + 7 = 19.', alert: 'Ao mudar um termo de lado, aplique a operação inversa nos dois membros.' },
    { id: 'ibge-rec-mat-09', code: 'MAT 9', title: 'Medidas e conversões no sistema métrico decimal', details: 'Converter comprimento, superfície, volume, massa e tempo. Usar relações entre unidades e manter a mesma unidade antes de operar.', example: '1,5 km = 1.500 m; 2,4 kg = 2.400 g.', alert: 'Em área, cada mudança de unidade quadrada multiplica ou divide por 100.' },
    { id: 'ibge-rec-mat-10', code: 'MAT 10', title: 'Áreas e perímetros', details: 'Calcular perímetros e áreas de figuras planas usuais: quadrado, retângulo e triângulo; interpretar medidas e unidades quadradas.', example: 'Retângulo de 8 m por 5 m: área 40 m² e perímetro 26 m.', alert: 'Área mede superfície; perímetro mede comprimento do contorno.' },
    { id: 'ibge-rec-mat-11', code: 'MAT 11', title: 'Volumes', details: 'Calcular volume de sólidos básicos, especialmente prismas retangulares, e converter unidades cúbicas quando necessário.', example: 'Caixa de 2 m × 3 m × 4 m tem volume de 24 m³.', alert: 'Volume usa unidades cúbicas; não confunda m³ com m².' },
    { id: 'ibge-rec-mat-12', code: 'MAT 12', title: 'Leitura de tabelas e quadros informativos', details: 'Localizar cabeçalhos, linhas, colunas, unidades, período e fonte; comparar valores e combinar informações de uma tabela.', example: 'Para comparar produção anual, use a mesma unidade nas duas linhas.', alert: 'Leia título, legenda e unidade antes de interpretar os números.' },
    { id: 'ibge-rec-mat-13', code: 'MAT 13', title: 'Leitura e interpretação de gráficos', details: 'Interpretar e comparar dados em gráficos de barras, linhas e setores, identificando escala, tendência, proporção e variação.', example: 'Em gráfico de linhas, a inclinação mostra crescimento ou queda ao longo do tempo.', alert: 'Verifique se o eixo começa em zero e qual é o intervalo entre marcas.' },
    { id: 'ibge-rec-mat-14', code: 'MAT 14', title: 'Mapas, croquis, esquemas e representações gráficas', details: 'Ler orientação, legenda, escala, símbolos, rotas, limites e referências espaciais; estimar distâncias e localizar elementos.', example: 'Na escala 1:50.000, 2 cm representam 1 km no terreno.', alert: 'Não estime distância sem consultar escala e legenda.' },
  ],
  ibge_tecnicos: [
    { id: 'ibge-rec-ct-01', code: 'CT 1', title: 'O IBGE e a produção de informações', details: 'O IBGE coordena e produz informações estatísticas e geográficas para retratar a realidade brasileira e apoiar cidadania e planejamento. O Censo Agro é uma investigação censitária da estrutura e produção rural.', example: 'Os resultados municipais ajudam a acompanhar mudanças produtivas e orientar políticas públicas.', alert: 'Censo investiga o universo definido; pesquisa amostral observa uma parcela.' },
    { id: 'ibge-rec-ct-02', code: 'CT 2', title: 'Objetivo, abrangência e referência do 12º Censo Agro', details: 'A coleta ocorrerá em 2027, com período de referência de 01/01 a 31/12/2026 e data de referência 31/12/2026. Investiga estabelecimentos agropecuários, florestais e aquícolas no Brasil.', example: 'A condição existente em 31/12/2026 é distinta de eventos ocorridos ao longo de todo o ano de referência.', alert: 'Não misture data de referência com período de referência.' },
    { id: 'ibge-rec-ct-03', code: 'CT 3', title: 'Estrutura censitária e funções de campo', details: 'A operação integra estruturas permanentes e temporárias. AOR gere o posto; ACA apoia administração; ACI apoia tecnologia; ACR acompanha postos e produtividade; ACS supervisiona; Recenseador coleta; CNQ/CEQ monitoram qualidade.', example: 'Dúvida de campo ou limite deve ser levada ao ACS, seguindo a cadeia de supervisão.', alert: 'No edital do Recenseador, a coleta é presencial e o supervisor direto é o ACS.' },
    { id: 'ibge-rec-ct-04', code: 'CT 4', title: 'Setor, área de trabalho e posto censitário', details: 'Setor censitário é o recorte territorial de coleta atribuído a um recenseador; área de trabalho reúne um ou mais municípios; posto censitário é base operacional temporária de gerenciamento.', example: 'Mapa e descritivo definem a área do recenseador; o posto dá apoio à equipe.', alert: 'O posto não substitui os limites do setor.' },
    { id: 'ibge-rec-ct-05', code: 'CT 5', title: 'Instrumentos: mapa, descritivo, MME, DMC e manual', details: 'Mapa e descritivo orientam limites e percurso; Mapa Municipal Estatístico mostra setores e acessos; DMC registra questionário, mapas e endereços; Manual orienta conceitos e procedimentos.', example: 'Antes de uma rota rural, cruzar o MME, o mapa do setor, o descritivo e os acessos disponíveis.', alert: 'O DMC ajuda, mas não elimina a leitura do mapa e a conferência humana.' },
    { id: 'ibge-rec-ct-06', code: 'CT 6', title: 'Lista prévia e atualização de endereços', details: 'A lista do DMC reúne unidades conhecidas por censos anteriores e registros administrativos. Em campo, confirme os existentes, inclua novos encontrados e exclua os que não foram localizados conforme protocolo.', example: 'Um estabelecimento encontrado por imagem ou durante o percurso deve ser visitado e registrado.', alert: 'A lista prévia não é definitiva; não ignore unidade nova.' },
    { id: 'ibge-rec-ct-07', code: 'CT 7', title: 'Navegação, legenda, escala e imagem de satélite', details: 'Use legenda para interpretar símbolos; escala converte distância no mapa em distância real; imagem orbital ajuda a reconhecer estradas, cursos d’água e construções. Compare mapa e realidade.', example: 'Na escala 1:50.000, 3 cm equivalem a 1,5 km no terreno.', alert: 'Não altere limite com base apenas na imagem ou no GPS.' },
    { id: 'ibge-rec-ct-08', code: 'CT 8', title: 'Descritivo do setor e cobertura territorial', details: 'O descritivo traz ponto inicial/final, perímetro, setores excluídos, áreas não setorizadas e acessibilidade/observações. Elementos de limite podem ser rios, estradas, caminhos ou linhas secas.', example: 'Ao não identificar o limite, relate a inconsistência à supervisão e aguarde orientação.', alert: 'O recenseador não pode redesenhar o perímetro nem coletar no setor excluído.' },
    { id: 'ibge-rec-ct-09', code: 'CT 9', title: 'Divisão político-administrativa e geocódigo', details: 'Reconhecer UF, estado, município, distrito, subdistrito e setor. O geocódigo identifica unicamente o setor e reúne códigos territoriais.', example: 'Usar o geocódigo do mapa e do descritivo para confirmar a área de trabalho.', alert: 'Distrito é subdivisão municipal; setor é unidade estatística de coleta.' },
    { id: 'ibge-rec-ct-10', code: 'CT 10', title: 'Situação e tipo dos setores censitários', details: 'Situação distingue recortes urbanos e rurais; tipo indica características específicas e possíveis procedimentos. Incluem ocupação dispersa, aglomerados rurais, setores urbanos e tipos especiais.', example: 'Unidade em setor urbano só entra se houver produção investigada e critérios de recenseabilidade.', alert: 'Ser rural ou ter aparência de fazenda não basta para ser unidade recenseável.' },
    { id: 'ibge-rec-ct-11', code: 'CT 11', title: 'Povos e Comunidades Tradicionais e AIO', details: 'PCTs têm organização e relação próprias com território. AIO é recorte operacional que pode cruzar setores; acesso deve ser articulado com lideranças e instituições, e pertencimento é autodeclaratório.', example: 'Registrar a declaração do informante sem corrigir ou julgar sua identidade.', alert: 'Respeito, consulta e planejamento de acesso são parte da operação.' },
    { id: 'ibge-rec-ct-12', code: 'CT 12', title: 'Endereço segundo o CNEFE', details: 'Registrar logradouro, localidade, CEP, número, modificador, complemento e ponto de referência. Priorizar forma oficial; sem ela, usar forma local que individualize a unidade.', example: 'Sem número, usar referência fixa e visível; não inserir nomes de pessoas como referência.', alert: 'Ponto de referência não pode identificar pessoa e deve ser útil, não redundante.' },
    { id: 'ibge-rec-ct-13', code: 'CT 13', title: 'Coordenadas geográficas e ponto de acesso', details: 'Latitude mede posição ao norte/sul do Equador; longitude, a leste/oeste de Greenwich. Capturar manualmente no acesso da unidade, preferencialmente na entrada da sede, conferindo mapa e terreno.', example: 'Coordenada negativa de latitude indica posição ao sul do Equador.', alert: 'Não aceitar ponto automático sem verificar se representa o acesso do estabelecimento.' },
    { id: 'ibge-rec-ct-14', code: 'CT 14', title: 'Estabelecimento recenseável e produção de subsistência', details: 'Unidade de produção/exploração, total ou parcial, agropecuária, florestal ou aquícola, para venda ou subsistência. Tamanho, localização, forma jurídica e valor não definem sozinhos o enquadramento.', example: 'Horta que sustenta em maior parte a alimentação familiar pode caracterizar exploração; horta de lazer, não.', alert: 'A classificação passa pela abordagem/questionário; não decida olhando de fora.' },
    { id: 'ibge-rec-ct-15', code: 'CT 15', title: 'Atividades e unidades não recenseáveis', details: 'Abrange lavouras temporárias e permanentes, horticultura, cultivo sem solo, criação, aquicultura e exploração florestal. Lazer isolado, lojas, escolas e certos animais/atividades excluídos não configuram unidade.', example: 'Pesque-pague com engorda/criação pode entrar; compra e revenda de peixe sem criação não.', alert: 'Investigue produção/exploração e finalidade; não classifique só pelo endereço ou aparência.' },
    { id: 'ibge-rec-ct-16', code: 'CT 16', title: 'Produtor sem área', details: 'Produtor sem área desenvolve atividade produtiva sem manter área própria ou ocupada na data de referência. O questionário deve registrar a atividade conforme o caso.', example: 'Extrativista que coletou babaçu no período pode ser investigado mesmo sem área própria.', alert: 'A ausência de propriedade não significa ausência de produção censitária.' },
    { id: 'ibge-rec-ct-17', code: 'CT 17', title: 'Situações especiais e formas de exploração', details: 'Aplicar regras para indústria com atividade agro, confinamento, propriedades e estabelecimentos distintos, sede, áreas em setores/municípios diferentes, não continuidade, partilha, litígio, unidade nova/sem produção e exploração comunitária.', example: 'Área em mais de um setor é recenseada no setor da sede; sem sede, na maior parte das terras.', alert: 'Áreas não contínuas só formam um estabelecimento se cumprirem simultaneamente os critérios do manual.' },
    { id: 'ibge-rec-ct-18', code: 'CT 18', title: 'Sigilo estatístico e proteção de dados', details: 'Manter sigilo das informações individualizadas e proteger a confidencialidade dos dados, observando a legislação e as normas internas. Não identificar pessoas nos componentes dos endereços nem divulgar respostas individualizadas.', example: 'Usar uma referência fixa e útil para localizar o estabelecimento, sem incluir o nome de uma pessoa no endereço.', alert: 'Sigilo não autoriza omitir informações necessárias ao censo; elas devem ser registradas fielmente e protegidas contra divulgación.' },
    { id: 'ibge-rec-ct-19', code: 'CT 19', title: 'Crítica e consistência do questionário', details: 'Observar conceitos, fluxos e regras de consistência, críticas automáticas e pendências do DMC. Confirmar divergências com o informante e seguir a orientação do sistema e da supervisão, sem estimar ou alterar respostas por conta própria.', example: 'Se endereço e coordenada divergem, registrar a pendência, confrontar mapa e descritivo e buscar orientação antes de concluir.', alert: 'Não substituir uma resposta inconsistente por média, estimativa ou informação de terceiros.' },
  ],
};

export function buildIbgeRecenseadorSubjects(): SubjectInfo[] {
  return [
    { ...SUBJECT_MAP.portugues, name: 'Língua Portuguesa — Recenseador IBGE', shortName: 'Português', module: 'gerais', examQuestions: 15, weight: 1, maxPoints: 15, topics: IBGE_RECENSEADOR_TOPICS.portugues },
    { ...SUBJECT_MAP.rlm, name: 'Matemática — Recenseador IBGE', shortName: 'Matemática', module: 'gerais', examQuestions: 15, weight: 1, maxPoints: 15, topics: IBGE_RECENSEADOR_TOPICS.rlm },
    { ...SUBJECT_MAP.ibge_tecnicos, name: 'Conhecimentos Técnicos — Censo Agro 2027', shortName: 'Censo Agro', module: 'especificos', examQuestions: 30, weight: 1, maxPoints: 30, summary: 'Conteúdo técnico do estudo oficial indicado no Edital 03/2026, organizado em 19 tópicos verticais.', topics: IBGE_RECENSEADOR_TOPICS.ibge_tecnicos },
  ];
}

function buildSubjectGuide(subjectId: 'portugues' | 'rlm' | 'ibge_tecnicos', topic: VerticalTopic, index: number): StudyArticle {
  const subjectLabel =
    subjectId === 'portugues'
      ? 'Língua Portuguesa'
      : subjectId === 'rlm'
        ? 'Matemática'
        : 'Conhecimentos Técnicos';

  const firstSteps =
    subjectId === 'portugues'
      ? [
          'Leia o enunciado inteiro antes de examinar as alternativas.',
          'Localize o termo, a relação sintática ou o recurso solicitado pelo edital.',
          'Retorne ao contexto original e confirme a interpretação com as regras da norma-padrão.',
          'Elimine alternativas que falam de um assunto relacionado, mas não respondem ao que foi pedido.',
          'Selecione apenas a opção compatível com o sentido do texto e com a estrutura gramatical.',
        ]
      : subjectId === 'rlm'
        ? [
          'Identifique as grandezas, unidades e dados fornecidos.',
          'Separe o que é conhecido do que precisa ser calculado.',
          'Escolha o método mais direto e mantenha as unidades iguais.',
          'Execute a conta por etapas, anotando o significado de cada resultado.',
          'Confira se o número final responde à pergunta e não a uma etapa intermediária.',
        ]
        : [
          'Leia o cenário e identifique o instrumento, o setor ou a situação envolvida.',
          'Determine qual regra oficial e qual referência temporal se aplicam.',
          'Diferencie fato observado de suposição ou consequência.',
          'Verifique se a solução está dentro da cadeia operacional e respeita os limites censitários.',
          'Descubra se há omissão, duplicidade, alteração indevida ou risco de classificação equivocada.',
        ];

  const proofMethod =
    subjectId === 'portugues'
      ? 'Na prova, leia a palavra ou a construção dentro de seu contexto completo. Em questões de gramática, confirme sujeito, verbo, complemento e relação entre os termos antes de escolher.'
      : subjectId === 'rlm'
        ? 'Na prova, escreva uma mini-equação ou um esquema antes de calcular. Depois de obter o resultado, use estimativa ou substituição para confirmar a coerência.'
        : 'Na prova, transforme o enunciado em três informações: situação do campo, regra aplicável e decisão correta. Desconfie de alternativas que misturem instrumentos ou ignorem a supervisão.';

  const glossary =
    subjectId === 'portugues'
      ? [
          { term: 'Contexto', definition: 'Conjunto das palavras e relações que determina o sentido preciso de uma expressão.', example: 'Uma palavra pode ser sinônima em uma frase e não em outra.' },
          { term: 'Coesão', definition: 'Mecanismo que liga partes do texto por pronomes, conectivos, referência e repetição planejada.', example: 'O pronome “que” pode retomar um termo anterior.' },
          { term: 'Norma-padrão', definition: 'Variante escrita que organiza grafia, acentuação, concordância, regência e construção das frases.', example: 'Ela é usada como referência em questões formais de concurso.' },
        ]
      : subjectId === 'rlm'
        ? [
          { term: 'Grandeza', definition: 'Característica que pode ser medida ou contada e relacionada a uma unidade.', example: 'Distância, tempo, área, quantidade e valor são grandezas.' },
          { term: 'Razão', definition: 'Comparação entre duas grandezas por divisão.', example: 'A razão 2:3 indica duas partes para cada três partes.' },
          { term: 'Unidade', definition: 'Padrão usado para expressar uma medida, como metro, litro, hora ou real.', example: 'Não some valores expressos em unidades diferentes sem converter.' },
        ]
        : [
          { term: 'Setor censitário', definition: 'Recorte territorial atribuído para a coleta e identificado pelo geocódigo.', example: 'O recenseador cobre o setor que lhe foi atribuído.' },
          { term: 'Posto censitário', definition: 'Base operacional de apoio e gerenciamento temporário da coleta.', example: 'O posto não substitui a área territorial do setor.' },
          { term: 'ACS', definition: 'Agente Censitário Supervisor responsável pela supervisão direta dos recenseadores.', example: 'Dúvidas de campo são encaminhadas ao ACS.' },
        ];

  const activityObjects = [
    {
      id: `act-${topic.id}-1`,
      type: 'quiz' as const,
      prompt: `Qual primeiro procedimento ajuda a dominar “${topic.title}”?`,
      options: [
        'Memorizar o nome do tópico sem ler o enunciado.',
        'Separar conceito, regra, exemplo e condição de aplicação.',
        'Pular a explicação e decorar alternativas.',
        'Ignorar unidade e contexto.',
      ] as [string, string, string, string],
      correctIndex: 1,
      feedback: 'O estudo eficiente exige entender o conceito, identificar as condições de aplicação e resolver exemplos.',
    },
    {
      id: `act-${topic.id}-2`,
      type: 'quiz' as const,
      prompt: `Qual alternativa representa melhor a aplicação correta deste tópico?`,
      options: [
        'Usar a regra apenas quando houver palavras-chave literais.',
        'Aplicar o conceito ao cenário e confirmar a informação no conteúdo do edital.',
        'Escolher a opção mais longa.',
        'Considerar apenas a aparência do exemplo.',
      ] as [string, string, string, string],
      correctIndex: 1,
      feedback: 'Palavras-chave ajudam, mas a decisão deve seguir o conceito, o contexto e o procedimento oficial.',
    },
  ];

  return {
    id: `guide-${topic.id}`,
    subjectId,
    topicId: topic.id,
    editalCode: topic.code,
    title: topic.title,
    subtitle: `${subjectLabel} — Trilha verticalizada do Edital IBGE 03/2026`,
    readTimeMin: 10 + (index % 4),
    tags: ['IBGE', 'Recenseador', 'Censo Agro 2027', topic.code, 'Conteúdo explicado'],
    sections: [
      {
        heading: '1. Conceito essencial',
        body: topic.details,
        keyPoints: [
          `Este tópico cobre ${subjectLabel.toLowerCase()} e pertence ao item ${topic.code} do edital.`,
          'O objetivo não é decorar exemplos isolados: é identificar o conceito, a condição de aplicação e a consequência da regra.',
        ],
      },
      {
        heading: '2. Como o assunto funciona',
        body: subjectId === 'portugues'
          ? 'Comece pelo sentido do texto ou pela função da palavra na frase. Depois, aplique apenas a regra que explica a construção observada. Alterar o contexto pode mudar o sentido e também a classificação da palavra.'
          : subjectId === 'rlm'
            ? 'Organize os dados em uma estrutura curta: grandeza, unidade, operação e resultado. Sempre transforme o enunciado em uma relação matemática antes de procurar a alternativa. Se houver porcentagem, fração ou proporção, verifique sobre qual base cada cálculo foi aplicado.'
            : 'Separe o instrumento utilizado da ação realizada em campo. O mapa, o descritivo, o DMC, o MME e o manual têm funções diferentes e não substituem uns aos outros. A decisão deve seguir os limites oficiais e a cadeia operacional.',
        keyPoints: [
          subjectId === 'ibge_tecnicos'
            ? 'Instrumento ajuda a planejar ou localizar; supervisão aprova decisões operacionais; setor define o espaço da coleta.'
            : 'Não confunda informação parecida com informação equivalente.',
        ],
      },
      {
        heading: '3. Método de resolução',
        body: firstSteps.join(' '),
        keyPoints: [
          proofMethod,
          `Ponto de atenção: ${topic.alert}`,
        ],
      },
      {
        heading: '4. Exemplo comentado',
        body: topic.example,
        keyPoints: [
          'Primeiro: identifique a pergunta real e os dados relevantes.',
          'Segundo: aplique o conceito ou a operação correspondente.',
          'Terceiro: verifique se a conclusão respeita o contexto e o limite do edital.',
        ],
        callout: 'Uma alternativa pode conter parte da verdade e ainda assim estar errada por ampliar o conceito além do que o caso permite.',
      },
      {
        heading: '5. Erros a evitar',
        body: 'Evite substituir o conceito pelo exemplo, confundir parte do procedimento com o procedimento completo e excluir uma situação sem verificar as regras. Em Conhecimentos Técnicos, não redesenhe setor, não ignore limite nem tome decisão individual sobre divergência.',
        keyPoints: [
          'Não inferir além do enunciado.',
          'Não misturar unidades ou períodos.',
          'Não confundir aparência ou palavra-chave com a regra.',
          'Não alterar os dados oficiais por estimativa.',
        ],
      },
      {
        heading: '6. Roteiro rápido de revisão',
        body: 'Anote o conceito em uma frase própria, grave um exemplo que ilustre o método e registre uma pegadinha em que você poderia errar. Refaça uma questão do tópico 24 horas depois e novamente em uma revisão espaçada.',
        keyPoints: [
          'Definição: o que é.',
          'Critério: quando aplicar.',
          'Procedimento: como resolver.',
          'Pegadinha: como não ser induzido ao erro.',
        ],
      },
    ],
    glossary,
    concreteExample: {
      title: `Aplicação prática: ${topic.title}`,
      scenario: topic.example,
      resolution: `${topic.details} O raciocínio esperado é: 1) reconhecer o assunto; 2) verificar as condições descritas; 3) aplicar a regra sem extrapolar o enunciado; 4) revisar unidades, contexto e consequência. ${topic.alert}`,
    },
    fgvTrap: topic.alert,
    activities: activityObjects,
  };
}

export const IBGE_RECENSEADOR_GUIDES: StudyArticle[] = (
  Object.entries(IBGE_RECENSEADOR_TOPICS).flatMap(([subjectId, topics]) =>
    topics.map((topic, index) =>
      buildSubjectGuide(subjectId as 'portugues' | 'rlm' | 'ibge_tecnicos', topic, index)
    )
  )
);
