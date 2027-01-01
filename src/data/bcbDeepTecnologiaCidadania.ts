import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado BCB (Técnico do Banco Central, Edital 02/2026, FGV):
 * Letramento em Tecnologia (tec-1 a tec-5) e Cidadania (cid-1 a cid-4).
 * Cada tópico expande o guia correspondente de detailedGuidesPart1.ts e os
 * livros de studyLibrary.ts, com explicação específica do item do edital,
 * exemplo resolvido no estilo FGV, pegadinha da banca e fixação própria.
 */
export const BCB_DEEP_TECNOLOGIA_CIDADANIA: IbgeDeepContentMap = {
  // ============================ TEC-1 (1.1–1.4) ============================
  'tec-1': {
    readTimeMin: 16,
    sections: [
      {
        heading: '1.1 Banco de dados × SGBD: o que cada um é (e o que a FGV troca)',
        body: 'Banco de dados (BD) é a coleção organizada e persistente de dados inter-relacionados que representa um recorte do mundo real — o chamado minimundo. Num cadastro de servidores do BCB, o minimundo inclui servidores, lotações, cargos e dependentes, e só o que interessa ao sistema entra no BD. Já o Sistema Gerenciador de Banco de Dados (SGBD) é o software que cria, armazena, consulta, protege e controla o acesso a esses dados: PostgreSQL, Oracle, MySQL e SQL Server são SGBDs; o banco é o conteúdo que eles administram.\n\nSem SGBD, cada programa guardaria seus próprios arquivos, gerando redundância descontrolada, inconsistência entre cópias e dependência total entre programa e formato físico. O SGBD resolve isso com catálogo (dicionário de dados com a descrição dos esquemas), controle de concorrência, segurança por permissões, backup e recuperação após falhas. É essa camada intermediária que permite a vários usuários e aplicações acessarem os mesmos dados ao mesmo tempo sem se atropelarem.',
        keyPoints: [
          'BD = dados; SGBD = software que gerencia os dados. Trocar os dois é o erro clássico de alternativa.',
          'Funções do SGBD: definir esquemas, consultar/manipular, controlar concorrência, garantir segurança, fazer backup/recuperação e manter restrições de integridade.',
          'Independência de dados: mudar o armazenamento físico não obriga a reescrever as aplicações (independência física); mudar o esquema lógico impacta o mínimo possível (independência lógica).',
        ],
      },
      {
        heading: '1.1 Transações e ACID: a garantia por trás de uma transferência',
        body: 'Transação é uma unidade lógica de trabalho: um conjunto de operações que só faz sentido inteiro, como debitar uma conta e creditar outra. O SGBD garante as propriedades ACID. Atomicidade: ou todas as operações acontecem, ou nenhuma (tudo ou nada) — se o sistema cai no meio, desfaz-se o que foi feito. Consistência: a transação leva o banco de um estado válido a outro estado válido, respeitando chaves, restrições e regras; ela não conserta dado já inválido, apenas não cria invalidade nova.\n\nIsolamento: transações concorrentes não enxergam os estados intermediários umas das outras, como se executassem uma após a outra. Durabilidade: após o COMMIT (confirmação), o efeito sobrevive a queda de energia ou falha de hardware, graças ao registro em log. Atenção à pegadinha de vocabulário: consistência do ACID não é sinônimo de integridade referencial nem de "dados sempre iguais em todas as cópias" — é a preservação das regras de validade ao fim de cada transação.',
        keyPoints: [
          'Atomicidade = tudo ou nada; Durabilidade = COMMIT sobrevive a falhas (log).',
          'Isolamento trata de concorrência; Consistência trata de regras/restrições válidas.',
          'COMMIT confirma; ROLLBACK desfaz a transação ainda não confirmada.',
        ],
        callout: 'Mnemônico de prova: A = tudo ou nada; C = regras respeitadas; I = uma transação não vê a outra pela metade; D = gravou, ficou.',
      },
      {
        heading: '1.2 Tabela, registro, campo e domínio: a anatomia relacional',
        body: 'No modelo relacional, os dados vivem em tabelas (relações). Cada linha é um registro ou tupla — uma ocorrência concreta, como um servidor específico. Cada coluna é um campo ou atributo — uma característica, como matrícula, nome ou data de admissão. O domínio de uma coluna é o conjunto de valores permitidos para ela: se o campo "situação" só admite ATIVO, APOSENTADO ou EXONERADO, gravar "LICENCIADO" viola o domínio, ainda que seja texto válido.\n\nRelacionamentos ligam tabelas entre si: SERVIDORES se relaciona com DEPARTAMENTOS porque cada servidor está lotado em um departamento. Valores ausentes são representados por NULL, que não é zero nem texto vazio: é "desconhecido ou não aplicável". Essa distinção volta em SQL (tec-2), porque comparar qualquer coisa com NULL não resulta em verdadeiro nem falso. Por fim, a ordem das linhas numa tabela não tem significado — quem ordena é a consulta, com ORDER BY.',
        keyPoints: [
          'Tabela/relação = conjunto de registros do mesmo tipo; tupla = linha; atributo = coluna; domínio = valores permitidos.',
          'NULL ≠ 0 ≠ "" (texto vazio): NULL significa ausência de valor.',
          'Relação (tabela) não se confunde com relacionamento (associação entre tabelas) — a FGV adora essa troca.',
        ],
      },
      {
        heading: '1.3 Modelagem: entidade, atributo, relacionamento e os três níveis',
        body: 'Modelar é desenhar antes de construir. No nível conceitual (Diagrama Entidade-Relacionamento, DER), identificamos entidades (coisas do minimundo sobre as quais guardamos dados: SERVIDOR, DEPARTAMENTO), atributos (suas características) e relacionamentos (associações: SERVIDOR está lotado em DEPARTAMENTO), sem pensar em SGBD algum. No nível lógico, o desenho vira tabelas, colunas, chaves primárias e estrangeiras, já no modelo relacional. No nível físico, decidem-se tipos exatos, índices, particionamento e armazenamento em disco.\n\nAtributos têm tipos que caem em prova: simples/atômico (CPF), composto (endereço = logradouro + número + CEP), multivalorado (telefones de um servidor — vários valores para a mesma ocorrência) e derivado (idade, calculável da data de nascimento). Entidade fraca é a que não tem chave própria completa e depende de outra para existir e ser identificada — o clássico DEPENDENTE, identificado pela matrícula do servidor mais um número sequencial. Se a entidade "some" quando a outra some, desconfie de entidade fraca.',
        keyPoints: [
          'Conceitual (DER, independente de SGBD) → Lógico (tabelas e chaves) → Físico (tipos, índices, disco).',
          'Multivalorado e composto não cabem numa coluna só: viram tabela própria ou colunas separadas no modelo lógico.',
          'Entidade fraca: existência e identificação dependem da entidade forte (ex.: DEPENDENTE de SERVIDOR).',
        ],
      },
      {
        heading: '1.3 Cardinalidade: mínima, máxima e onde a chave estrangeira mora',
        body: 'Cardinalidade diz quantas ocorrências de uma entidade se associam a quantas da outra. A máxima pode ser 1 ou N: em DEPARTAMENTO (1) — (N) SERVIDOR, um departamento tem muitos servidores, mas cada servidor está em um só departamento. A mínima pode ser 0 (participação opcional: departamento recém-criado ainda sem servidores) ou 1 (obrigatória: todo servidor precisa estar lotado). Ler o diagrama nos dois sentidos, separando mínima de máxima, é o que separa o acerto do chute.\n\nA tradução para tabelas segue regra fixa: no 1:N, a chave estrangeira vai para o lado N (SERVIDORES guarda o código do departamento), porque é o lado "muitos" que precisa apontar para o seu "um". No 1:1, a FK pode ficar em qualquer um dos lados (preferindo o de participação obrigatória), com restrição de unicidade. No N:M — servidor participa de muitos projetos, projeto tem muitos servidores — não há onde pendurar a FK: cria-se uma terceira tabela associativa, cuja chave primária costuma ser a combinação das duas FKs.',
        keyPoints: [
          '1:N → FK no lado N. N:M → tabela associativa. 1:1 → FK em um lado, com UNIQUE.',
          'Cardinalidade mínima 0 = opcional; 1 = obrigatória. Não confunda com a máxima (1 ou N).',
          'Atributos do relacionamento N:M (ex.: papel do servidor no projeto) moram na tabela associativa.',
        ],
        codeBlock: `MODELO LÓGICO — CARDINALIDADE NA PRÁTICA:
DEPARTAMENTOS (id_dep [PK], nome_dep)
SERVIDORES    (matricula [PK], nome, id_dep [FK -> DEPARTAMENTOS])
              -- 1:N: a FK mora no lado N (SERVIDORES)

PROJETOS         (id_proj [PK], titulo)
SERVIDOR_PROJETO (matricula [PK, FK], id_proj [PK, FK], papel)
              -- N:M: tabela associativa; PK composta das duas FKs`,
      },
      {
        heading: '1.4 Chaves: superchave, candidata, primária, estrangeira e integridade',
        body: 'Chave é o que identifica sem ambiguidade. Superchave é qualquer conjunto de colunas que identifica unicamente cada linha (matrícula + nome também identifica, mas sobra coluna). Chave candidata é a superchave mínima — retirando qualquer coluna, perde-se a unicidade. Dentre as candidatas, escolhe-se uma como chave primária (PK); as demais viram chaves alternativas, protegidas por UNIQUE. A PK pode ser simples (uma coluna) ou composta (várias), e pode ser natural (CPF) ou substituta/surrogate (um id gerado pelo sistema).\n\nChave estrangeira (FK) é a coluna que referencia a PK (ou uma UNIQUE) de outra tabela — ou da própria, no autorrelacionamento (a matrícula do chefe dentro de SERVIDORES). Duas integridades protegem o conjunto: a de entidade, segundo a qual nenhum componente da PK pode ser NULL nem repetido; e a referencial, segundo a qual toda FK não nula deve apontar para um valor existente na tabela referenciada — nada de servidor lotado num departamento que não existe (registro órfão). Ao excluir o registro referenciado, o SGBD pode bloquear (RESTRICT/NO ACTION), excluir em cascata (CASCADE) ou anular a FK (SET NULL), conforme definido no esquema.',
        keyPoints: [
          'Superchave ⊇ candidata (mínima) → uma vira PK; as outras, UNIQUE.',
          'Integridade de entidade: PK nunca NULL, nunca duplicada. Integridade referencial: FK não nula sempre aponta para algo existente.',
          'FK pode ser NULL (se a participação for opcional) e pode repetir valores; PK, nunca.',
        ],
        callout: 'Frase que derruba alternativa: "a chave estrangeira identifica unicamente cada registro da sua tabela" — falso; quem identifica é a PK. A FK apenas referencia.',
      },
    ],
    glossary: [
      { term: 'SGBD', definition: 'Software que cria, armazena, consulta e protege o banco de dados, controlando concorrência, segurança e recuperação.' },
      { term: 'Tupla', definition: 'Linha de uma tabela: uma ocorrência concreta da entidade, formada pelos valores dos seus atributos.' },
      { term: 'Cardinalidade', definition: 'Quantidade mínima e máxima de ocorrências de uma entidade associadas a uma ocorrência da outra (1:1, 1:N, N:M).' },
      { term: 'Chave primária (PK)', definition: 'Coluna ou conjunto de colunas escolhido para identificar unicamente cada linha; nunca nula nem duplicada.' },
      { term: 'Integridade referencial', definition: 'Regra que impede FK apontando para registro inexistente, evitando registros órfãos.' },
    ],
    concreteExample: {
      title: 'FGV — modelando servidores, departamentos e projetos',
      scenario: 'Um sistema do BCB guarda departamentos, servidores (cada um lotado em exatamente um departamento; um departamento pode estar temporariamente sem servidores) e projetos, dos quais vários servidores participam, podendo um servidor atuar em vários projetos com papéis distintos. Pergunta-se: onde ficam as chaves estrangeiras e qual tabela adicional é necessária?',
      resolution: 'DEPARTAMENTO 1:N SERVIDOR, com mínima 0 do lado do departamento (pode estar vazio) e mínima 1 do lado do servidor (lotação obrigatória): a FK id_dep vai para SERVIDORES, como NOT NULL. SERVIDOR N:M PROJETO não admite FK direta: cria-se a tabela associativa SERVIDOR_PROJETO, com PK composta (matricula, id_proj) e o atributo "papel", que pertence ao relacionamento, não ao servidor nem ao projeto isoladamente. Alternativa que coloque id_proj dentro de SERVIDORES forçaria um projeto por servidor; alternativa com lista de matrículas dentro de PROJETOS criaria atributo multivalorado e quebraria a integridade referencial.',
    },
    trap: 'A FGV troca "relação" (tabela) por "relacionamento" (associação) e afirma que a FK "identifica unicamente" registros ou que PK "pode ser nula se for composta". Não pode: nenhum componente da PK admite NULL, e unicidade é papel da PK/UNIQUE, não da FK.',
    activities: [
      {
        id: 'deep-tec1-1', type: 'quiz',
        prompt: 'Numa tabela SERVIDORES, os conjuntos {matricula}, {cpf} e {matricula, nome} identificam unicamente cada linha. É correto afirmar que:',
        options: [
          '{matricula, nome} é chave candidata, pois identifica unicamente.',
          '{matricula} e {cpf} são chaves candidatas; {matricula, nome} é apenas superchave.',
          'Apenas um dos três conjuntos pode ser superchave.',
          'A chave primária deve ser obrigatoriamente {matricula, nome}, por ser a maior.',
        ],
        correctIndex: 1,
        feedback: 'Chave candidata é a superchave mínima: {matricula} e {cpf} não têm coluna sobrando. {matricula, nome} identifica, mas retirar "nome" mantém a unicidade, logo é só superchave. A PK é escolhida entre as candidatas, não é a maior.',
      },
      {
        id: 'deep-tec1-2', type: 'caso_pratico',
        prompt: 'Ao tentar excluir um departamento que ainda possui servidores lotados, o SGBD bloqueia a operação. Esse comportamento decorre diretamente de qual regra?',
        options: [
          'Atomicidade das transações.',
          'Integridade de entidade da tabela SERVIDORES.',
          'Domínio da coluna nome_dep.',
          'Integridade referencial, pois a exclusão deixaria FKs apontando para registro inexistente.',
        ],
        correctIndex: 3,
        feedback: 'Excluir o departamento criaria servidores órfãos, com id_dep apontando para algo que não existe: é a integridade referencial que bloqueia (RESTRICT/NO ACTION). Integridade de entidade trata da PK não ser nula nem duplicada, não da exclusão referenciada.',
      },
      {
        id: 'deep-tec1-3', type: 'quiz',
        prompt: 'Sobre as propriedades ACID, assinale a associação correta:',
        options: [
          'Durabilidade: transações simultâneas não enxergam estados intermediários umas das outras.',
          'Isolamento: após o COMMIT, o efeito persiste mesmo com queda de energia.',
          'Atomicidade: a transação executa por inteiro ou é totalmente desfeita.',
          'Consistência: todas as cópias do banco ficam idênticas em tempo real.',
        ],
        correctIndex: 2,
        feedback: 'Atomicidade é o "tudo ou nada". Durabilidade e isolamento foram trocados nas duas primeiras alternativas, e consistência significa respeitar as regras/restrições de validade, não sincronizar cópias em tempo real.',
      },
      {
        id: 'deep-tec1-4', type: 'quiz',
        prompt: 'No DER, DEPENDENTE só é identificado pela matrícula do servidor acrescida de um sequencial, e deixa de existir se o servidor for excluído. DEPENDENTE é:',
        options: [
          'Uma entidade fraca, dependente de SERVIDOR para existir e ser identificada.',
          'Um atributo multivalorado de SERVIDOR.',
          'Uma entidade forte com chave substituta.',
          'Um relacionamento N:M disfarçado.',
        ],
        correctIndex: 0,
        feedback: 'Entidade fraca não tem chave própria completa: sua identificação combina a PK da entidade forte com um discriminador (o sequencial), e sua existência depende dela. Atributo multivalorado guardaria apenas valores, não uma entidade com atributos próprios.',
      },
    ],
  },

  // ============================ TEC-2 (1.5–1.8) ============================
  'tec-2': {
    readTimeMin: 17,
    sections: [
      {
        heading: '1.5 CRUD: as quatro operações que sustentam qualquer sistema',
        body: 'Toda manipulação de dados se resume a quatro operações, o CRUD: Create (incluir), Read (consultar), Update (atualizar) e Delete (excluir). Em SQL, elas correspondem a INSERT, SELECT, UPDATE e DELETE. Parece trivial, mas a prova explora as bordas: UPDATE e DELETE sem cláusula WHERE atingem a tabela inteira — atualizar o salário "de um servidor" esquecendo o WHERE reajusta o órgão todo. E SELECT, por mais complexo que seja, não altera dado algum: é só leitura.\n\nTambém é preciso separar manipulação de definição. Criar a tabela é definir estrutura; inserir linhas é manipular conteúdo. Essa fronteira organiza as sublinguagens do SQL na próxima seção. No dia a dia de um técnico do BCB, CRUD aparece em cadastros, consultas a sistemas internos e relatórios: saber o que cada comando faz — e o que ele não faz — evita tanto o erro de prova quanto o acidente real com dados de produção.',
        keyPoints: [
          'Create=INSERT, Read=SELECT, Update=UPDATE, Delete=DELETE.',
          'UPDATE/DELETE sem WHERE afetam todas as linhas da tabela.',
          'SELECT nunca modifica dados; quem modifica é INSERT/UPDATE/DELETE.',
        ],
      },
      {
        heading: '1.6 SQL por sublinguagens: DDL, DML, DQL, DCL e TCL',
        body: 'SQL não é uma linguagem só: é um conjunto de sublinguagens. A DDL (Data Definition Language) define e altera estruturas: CREATE, ALTER, DROP e TRUNCATE. A DML (Data Manipulation Language) manipula linhas: INSERT, UPDATE e DELETE. A consulta SELECT é frequentemente classificada à parte, como DQL (Data Query Language), embora muitas bancas a agrupem na DML — leia o enunciado antes de brigar com a classificação. A DCL (Data Control Language) cuida de permissões: GRANT concede, REVOKE retira. A TCL (Transaction Control Language) controla transações: COMMIT confirma, ROLLBACK desfaz.\n\nAs distinções que a FGV cobra: DROP TABLE apaga a tabela inteira, estrutura e dados; DELETE apaga linhas, mantendo a estrutura, e aceita WHERE; TRUNCATE esvazia a tabela de uma vez, sem WHERE, mantendo a estrutura. ALTER TABLE muda a estrutura existente (adiciona coluna, por exemplo), sem ser comando de manipulação de linhas. Quem classifica TRUNCATE como DML "porque apaga dados" ou DROP como DELETE "mais forte" cai na armadilha de vocabulário.',
        keyPoints: [
          'DDL: CREATE, ALTER, DROP, TRUNCATE. DML: INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.',
          'DELETE apaga linhas (aceita WHERE); TRUNCATE esvazia a tabela; DROP elimina a tabela.',
          'SELECT é consulta (DQL em muitas classificações) e não altera dados.',
        ],
        codeBlock: `-- SUBLINGUAGENS DO SQL:
CREATE TABLE servidores (...);   -- DDL: define estrutura
INSERT INTO servidores VALUES (...); -- DML: inclui linha
SELECT nome FROM servidores;     -- DQL: consulta
GRANT SELECT ON servidores TO ana;   -- DCL: concede permissão
COMMIT;                          -- TCL: confirma a transação`,
      },
      {
        heading: '1.6 SELECT na prática: WHERE, agregações, GROUP BY, JOIN e NULL',
        body: 'A consulta básica tem esqueleto fixo: SELECT colunas FROM tabela WHERE condição. WHERE filtra linhas antes de qualquer agrupamento; ORDER BY ordena o resultado; DISTINCT elimina duplicatas. Funções de agregação resumem conjuntos: COUNT conta linhas, SUM soma, AVG tira média, MIN e MAX acham extremos. Com GROUP BY, a agregação é feita por grupo (quantos servidores por departamento); HAVING filtra os grupos já agregados, enquanto WHERE filtra linhas individuais — trocar os dois é erro clássico.\n\nJOIN combina tabelas pelo relacionamento: o INNER JOIN devolve só as linhas com correspondência dos dois lados; o LEFT JOIN mantém todas as linhas da tabela da esquerda, preenchendo com NULL onde não há par (departamentos ainda sem servidores aparecem). E o NULL exige cuidado próprio: comparações com NULL resultam em UNKNOWN, nem verdadeiro nem falso, de modo que "WHERE id_dep = NULL" não retorna linha alguma — o correto é IS NULL ou IS NOT NULL. COUNT(*) conta todas as linhas, inclusive com NULLs; COUNT(coluna) ignora os NULLs daquela coluna.',
        keyPoints: [
          'WHERE filtra linhas; HAVING filtra grupos do GROUP BY.',
          'INNER JOIN: só pares completos. LEFT JOIN: tudo da esquerda, NULL onde falta par.',
          'Nunca "= NULL": use IS NULL / IS NOT NULL. COUNT(*) ≠ COUNT(coluna) quando há NULLs.',
        ],
        codeBlock: `-- Servidores por departamento, só departamentos com mais de 10:
SELECT d.nome_dep, COUNT(*) AS total
FROM departamentos d
JOIN servidores s ON s.id_dep = d.id_dep
WHERE s.situacao = 'ATIVO'      -- filtra LINHAS
GROUP BY d.nome_dep
HAVING COUNT(*) > 10            -- filtra GRUPOS
ORDER BY total DESC;

-- Departamentos SEM nenhum servidor (LEFT JOIN + IS NULL):
SELECT d.nome_dep
FROM departamentos d
LEFT JOIN servidores s ON s.id_dep = d.id_dep
WHERE s.matricula IS NULL;`,
      },
      {
        heading: '1.7 Redundância, anomalias e por que normalizar',
        body: 'Redundância é guardar o mesmo fato em vários lugares. Um pouco de redundância controlada (uma FK repetida, um índice) é normal e até necessária; o problema é a redundância descontrolada, típica da planilha única com tudo dentro: nome do departamento repetido em cada linha de servidor, endereço do órgão copiado mil vezes. Quando o departamento muda de nome, é preciso atualizar mil linhas — e basta esquecer uma para o banco passar a afirmar duas coisas contraditórias sobre o mesmo fato.\n\nDaí nascem as três anomalias de atualização. Anomalia de inserção: não consigo cadastrar um departamento novo porque ele ainda não tem servidor (a linha exige dados do servidor). Anomalia de exclusão: ao excluir o último servidor de um departamento, perco também os dados do departamento. Anomalia de atualização/modificação: mudar um fato exige tocar muitas linhas, com risco de inconsistência. Normalização é o processo de decompor tabelas para eliminar essas anomalias, separando cada fato na tabela onde ele pertence — sem perda de informação, pois as tabelas se recombinam por JOIN.',
        keyPoints: [
          'Redundância descontrolada → anomalias de inserção, exclusão e atualização.',
          'Normalizar = decompor sem perder informação; JOIN reconstrói a visão completa.',
          'Integridade referencial protege os relacionamentos entre as tabelas resultantes.',
        ],
      },
      {
        heading: '1.7 As formas normais 1FN, 2FN e 3FN sem decorar à toa',
        body: 'A Primeira Forma Normal (1FN) exige valores atômicos: nada de lista de telefones numa célula só, nada de grupo repetido (telefone1, telefone2, telefone3). Cada coluna guarda um valor indivisível para fins do sistema, e cada linha é identificável. A Segunda Forma Normal (2FN) parte da 1FN e ataca a dependência parcial: em tabela com PK composta, nenhum atributo não-chave pode depender de apenas parte da chave. Se a PK é (matricula, id_proj) e a coluna nome_servidor depende só de matricula, ela está na tabela errada — pertence a SERVIDORES.\n\nA Terceira Forma Normal (3FN) parte da 2FN e ataca a dependência transitiva: atributo não-chave não pode depender de outro atributo não-chave. Se SERVIDORES guarda id_dep e também nome_dep, o nome depende do departamento, não do servidor: vai para DEPARTAMENTOS, restando em SERVIDORES só a FK. Resumo mnemônico: 1FN = sem listas; 2FN = sem dependência de parte da chave; 3FN = sem dependência via outro atributo. Normalizar além disso (BCNF, 4FN) existe, mas o edital pede o conceito e a finalidade — e a FGV cobra identificar a violação num exemplo concreto.',
        keyPoints: [
          '1FN: valores atômicos, sem grupos repetidos nem listas numa célula.',
          '2FN: sem dependência parcial de PK composta. 3FN: sem dependência transitiva.',
          'Pergunta-guia: "este atributo depende da chave inteira, só da chave, e de nada além da chave?"',
        ],
        codeBlock: `VIOLANDO E CORRIGINDO:
-- ERRADO (dependência parcial + transitiva):
SERVIDOR_PROJETO (matricula [PK], id_proj [PK], nome_servidor, papel)
-- nome_servidor depende só de matricula -> viola a 2FN

SERVIDORES (matricula [PK], nome, id_dep [FK], nome_dep)
-- nome_dep depende de id_dep (não-chave) -> viola a 3FN

-- CORRETO: cada fato na sua tabela, ligados por FK + JOIN.`,
      },
      {
        heading: '1.8 Relacional × NoSQL: ACID, BASE, escala e quando usar cada um',
        body: 'Bancos relacionais impõem esquema rígido (tabelas e tipos definidos antes), relacionamentos por FK e transações ACID fortes: são a escolha natural quando consistência e integridade mandam, como em cadastros oficiais e sistemas financeiros. Bancos NoSQL ("not only SQL") flexibilizam o esquema e escalam horizontalmente — distribuindo dados por muitos servidores — ao preço de garantias mais fracas de consistência imediata. As famílias principais: documentos (JSON-like, ex.: MongoDB), chave-valor (ex.: Redis), colunares (ex.: Cassandra) e grafos (ex.: Neo4j).\n\nO contraste de prova é ACID × BASE: o NoSQL tende ao BASE — Basically Available (basicamente disponível), Soft state (estado pode mudar sem nova escrita, por replicação) e Eventual consistency (consistência eventual: as réplicas convergem com o tempo, mas uma leitura imediata pode ver dado antigo). Não é verdade que NoSQL "não tenha esquema nenhum" (há esquema implícito nos documentos), nem que relacional "não escale" (escala vertical e também com técnicas de distribuição). A escolha é de adequação: dado estruturado e transacional pede relacional; volume massivo, esquema variável e leitura distribuída podem pedir NoSQL — inclusive convivendo no mesmo órgão.',
        keyPoints: [
          'Relacional: esquema rígido, FK/JOIN, ACID. NoSQL: esquema flexível, escala horizontal, BASE/consistência eventual.',
          'Famílias NoSQL: documento, chave-valor, colunar e grafo.',
          'NoSQL não significa "sem SQL para sempre" nem "sem nenhuma consistência": é outro equilíbrio entre disponibilidade e consistência.',
        ],
      },
    ],
    glossary: [
      { term: 'CRUD', definition: 'As quatro operações básicas sobre dados: incluir (INSERT), consultar (SELECT), atualizar (UPDATE) e excluir (DELETE).' },
      { term: 'JOIN', definition: 'Operação que combina linhas de duas tabelas por uma condição de relacionamento, tipicamente FK = PK.' },
      { term: 'Normalização', definition: 'Decomposição de tabelas para eliminar redundância descontrolada e anomalias, sem perda de informação.' },
      { term: 'Anomalia de exclusão', definition: 'Perda de informação alheia ao excluir uma linha, como apagar os dados do departamento ao excluir seu último servidor.' },
      { term: 'Consistência eventual', definition: 'Modelo em que réplicas podem divergir temporariamente, convergindo depois; leitura imediata pode ver valor antigo.' },
    ],
    concreteExample: {
      title: 'FGV — a tabela única do setor de pessoal',
      scenario: 'Um setor mantém a tabela LOTACAO (matricula, nome_servidor, id_dep, nome_dep, telefones), com PK = matricula e telefones gravados como "61-9999, 61-8888" numa célula. O departamento "Fiscalização" foi renomeado e dezenas de linhas precisaram ser alteradas; uma ficou com o nome antigo. Quais formas normais são violadas e qual a correção?',
      resolution: 'Telefones em lista numa célula violam a 1FN (valor não atômico): cria-se tabela TELEFONES (matricula [FK], telefone). nome_dep depende de id_dep, atributo não-chave, e não da PK: dependência transitiva, violação da 3FN — nome_dep vai para DEPARTAMENTOS (id_dep [PK], nome_dep), restando em LOTACAO apenas a FK id_dep. Com isso, renomear o departamento altera uma única linha, eliminando a anomalia de atualização que gerou o nome antigo residual. Não há violação de 2FN aqui porque a PK é simples: dependência parcial só existe com PK composta.',
    },
    trap: 'Três trocas recorrentes: "= NULL" em vez de IS NULL; HAVING filtrando linhas e WHERE filtrando grupos (é o contrário); e dizer que NoSQL garante ACID completo com consistência imediata em escala — o modelo típico é BASE, com consistência eventual.',
    activities: [
      {
        id: 'deep-tec2-1', type: 'quiz',
        prompt: 'Para listar departamentos que possuem mais de 10 servidores ativos, a condição "mais de 10" deve ficar em qual cláusula?',
        options: [
          'WHERE, pois filtra antes do agrupamento.',
          'HAVING, pois filtra grupos já agregados pelo GROUP BY.',
          'ORDER BY, pois ordena pelo total.',
          'SELECT, pois é onde COUNT(*) aparece.',
        ],
        correctIndex: 1,
        feedback: 'COUNT(*) > 10 só existe depois do agrupamento, logo é filtro de grupo: HAVING. O WHERE filtraria linhas individuais (ex.: situacao = ATIVO) antes de agrupar e não pode conter a agregação dessa forma.',
      },
      {
        id: 'deep-tec2-2', type: 'quiz',
        prompt: 'Assinale o comando classificado corretamente quanto à sublinguagem do SQL:',
        options: [
          'GRANT é comando de DML, pois manipula usuários.',
          'DROP TABLE é comando de DML, pois apaga dados.',
          'ALTER TABLE é comando de DDL, pois modifica a estrutura.',
          'COMMIT é comando de DCL, pois controla permissões.',
        ],
        correctIndex: 2,
        feedback: 'ALTER TABLE altera a estrutura da tabela: DDL, como CREATE e DROP. GRANT/REVOKE são DCL (permissões) e COMMIT/ROLLBACK são TCL (transações); DML é INSERT, UPDATE e DELETE sobre linhas.',
      },
      {
        id: 'deep-tec2-3', type: 'caso_pratico',
        prompt: 'A tabela INSCRICAO (id_curso [PK], matricula [PK], titulo_curso, nota) guarda o título do curso repetido em cada inscrição. Qual é o diagnóstico?',
        options: [
          'Viola a 1FN, pois titulo_curso é multivalorado.',
          'Está normalizada, pois a PK é composta.',
          'Viola a 3FN por dependência transitiva de nota.',
          'Viola a 2FN: titulo_curso depende só de id_curso, parte da PK composta.',
        ],
        correctIndex: 3,
        feedback: 'Dependência parcial é a marca da violação da 2FN: titulo_curso depende apenas de id_curso, metade da chave, e deve migrar para uma tabela CURSOS. A nota, ao contrário, depende da combinação curso+servidor e fica na inscrição.',
      },
      {
        id: 'deep-tec2-4', type: 'quiz',
        prompt: 'Um sistema de mensagens precisa gravar bilhões de registros com esquema variável e leitura distribuída, aceitando que uma réplica mostre dado de segundos atrás. O modelo que descreve esse equilíbrio é:',
        options: [
          'BASE, típico de bancos NoSQL, com consistência eventual.',
          'ACID, com isolamento total entre réplicas.',
          'Integridade referencial estrita entre documentos.',
          'Normalização até a 3FN em todos os nós.',
        ],
        correctIndex: 0,
        feedback: 'Disponibilidade básica, estado flexível e consistência eventual formam o BASE, associado ao NoSQL e à escala horizontal. ACID forte é o equilíbrio oposto, típico do relacional transacional, e não admite leitura de dado desatualizado dessa forma.',
      },
    ],
  },

  // ============================ TEC-3 (2.1–2.6) ============================
  'tec-3': {
    readTimeMin: 17,
    sections: [
      {
        heading: '2.1 e 2.2 Segurança da informação e a tríade CID',
        body: 'Segurança da informação é o conjunto de políticas, processos e tecnologias que protege a informação — em qualquer suporte, digital ou papel — contra acesso, alteração, destruição ou indisponibilidade indevidos. Não é sinônimo de "antivírus" nem só de TI: envolve pessoas, processos e tecnologia, e vale também para o documento impresso esquecido na bandeja da impressora.\n\nOs objetivos se resumem na tríade CID. Confidencialidade: só quem tem autorização acessa (sigilo). Integridade: a informação não é alterada indevidamente, nem por acidente nem por ataque — o que se lê é o que foi gravado. Disponibilidade: quem precisa, acessa quando precisa; sistema fora do ar em dia de pagamento fere a disponibilidade mesmo sem vazamento algum. Conceitos vizinhos que a banca mistura: autenticidade (a informação/identidade é genuína, de quem diz ser), não repúdio ou irretratabilidade (quem fez não consegue negar que fez) e legalidade/conformidade. Cada incidente deve ser classificado pelo pilar atingido: vazamento fere confidencialidade; adulteração de valores fere integridade; queda do serviço fere disponibilidade.',
        keyPoints: [
          'Confidencialidade = sigilo; Integridade = sem alteração indevida; Disponibilidade = acesso quando necessário.',
          'Autenticidade e não repúdio complementam a tríade, mas não fazem parte dela.',
          'Segurança da informação protege também papel, conversa e tela — não só o computador.',
        ],
        callout: 'Teste rápido de classificação: "quem viu o que não devia?" (C), "o dado mudou sem autorização?" (I), "quem precisava ficou sem acesso?" (D).',
      },
      {
        heading: '2.3 Autenticação, autorização e controle de acesso: quem é × o que pode',
        body: 'Autenticação responde "quem é você?" — a verificação da identidade alegada, por senha, biometria ou certificado. Autorização responde "o que você pode fazer?" — as permissões concedidas àquela identidade já autenticada. A ordem importa: primeiro autentica, depois autoriza. Um servidor pode autenticar-se perfeitamente no sistema e, ainda assim, não ter autorização para abrir o módulo de folha de pagamento. Confundir os dois termos é a troca mais cobrada do item 2.3.\n\nO controle de acesso operacionaliza a autorização. No modelo RBAC (baseado em papéis), permissões são atribuídas a papéis (analista, gestor, auditor) e usuários recebem papéis — administrar fica viável em órgãos grandes. Dois princípios regem o desenho: menor privilégio (cada um recebe só o acesso necessário à sua função, nada além) e segregação de funções (quem solicita não aprova o próprio pedido; quem paga não concilia). Contas privilegiadas (administradores) exigem gestão reforçada, pois concentram poder de dano; e acessos devem ser revistos e revogados quando a pessoa muda de lotação ou sai do órgão.',
        keyPoints: [
          'Autenticação = identidade; Autorização = permissão. Nessa ordem.',
          'RBAC: permissões em papéis, papéis atribuídos a pessoas.',
          'Menor privilégio + segregação de funções são os princípios de desenho do acesso.',
        ],
      },
      {
        heading: '2.4 Fatores de autenticação: saber, ter, ser — e o que é MFA de verdade',
        body: 'Os métodos de autenticação se agrupam em fatores: algo que você sabe (senha, PIN, pergunta secreta), algo que você tem (token, cartão, celular com aplicativo autenticador) e algo que você é (biometria: impressão digital, face, íris). Autenticação multifator (MFA) é combinar fatores de categorias diferentes — senha + código do aplicativo, por exemplo. Senha + pergunta secreta não é MFA: são dois itens do mesmo fator "saber", e quem descobre um tende a descobrir o outro.\n\nCada fator tem fraquezas próprias. Senhas são reutilizadas, anotadas e pescadas por phishing; por isso políticas modernas privilegiam senhas longas, únicas e gerenciadores de senhas, além do MFA. Biometria é conveniente, mas não é segredo nem revogável: você não troca sua digital se ela vazar, e o sistema guarda um modelo matemático, não a imagem pura. Tokens e aplicativos geram códigos temporários (de uso único), o que limita o estrago de um código interceptado. Para o técnico do BCB, a regra prática: nunca compartilhar credencial — a conta é pessoal e intransferível, e tudo o que ela faz fica registrado em seu nome.',
        keyPoints: [
          'Fatores: saber, ter, ser. MFA exige categorias diferentes, não dois itens da mesma.',
          'Senha + pergunta secreta ≠ MFA. Senha + token/biometria = MFA.',
          'Biometria não é senha: não se troca nem se mantém em segredo; exige proteção do modelo armazenado.',
        ],
      },
      {
        heading: '2.5 Ameaças e vulnerabilidades: malware, ransomware e afins',
        body: 'Vulnerabilidade é a fraqueza (software desatualizado, senha fraca, configuração errada); ameaça é o agente ou evento que pode explorá-la; risco combina probabilidade e impacto. Malware é o termo guarda-chuva para software malicioso. Vírus se anexa a arquivos e depende de execução/hospedeiro para se propagar; worm (verme) se propaga sozinho pela rede, explorando vulnerabilidades, sem precisar de hospedeiro. Cavalo de troia (trojan) disfarça-se de programa legítimo. Spyware espiona e coleta dados; keylogger registra teclas digitadas.\n\nRansomware merece destaque: ele criptografa os arquivos da vítima e exige resgate pela chave — fere primariamente a disponibilidade (e, nas variantes com vazamento, também a confidencialidade). Pagar não garante recuperação nem impede novo ataque; a defesa é prevenção e backup testado. Ataques de negação de serviço (DoS/DDoS) inundam o serviço para derrubá-lo: alvo é a disponibilidade, sem necessariamente invadir nada. Saber classificar cada ameaça pelo mecanismo e pelo pilar CID atingido resolve a maioria das alternativas.',
        keyPoints: [
          'Vírus precisa de hospedeiro/execução; worm se propaga sozinho pela rede; trojan se disfarça de legítimo.',
          'Ransomware: criptografa e extorque — pilar central é a disponibilidade.',
          'DDoS derruba por inundação: disponibilidade, sem invasão necessária.',
        ],
        codeBlock: `AMEAÇA x MECANISMO x PILAR CID:
Vírus ....... anexa-se a arquivo, depende de execução
Worm ........ propaga-se sozinho pela rede
Trojan ...... disfarce de programa legítimo
Spyware ..... coleta/espiona ............ Confidencialidade
Ransomware .. criptografa e extorque ... Disponibilidade (+C)
DDoS ........ inundação do serviço ..... Disponibilidade`,
      },
      {
        heading: '2.5 Phishing e engenharia social: o ataque mira a pessoa',
        body: 'Engenharia social é manipular pessoas para obter acesso ou informação, explorando confiança, urgência, medo e autoridade — sem precisar quebrar criptografia alguma. O phishing é sua forma mais comum: mensagem fraudulenta que imita banco, órgão público ou chefia para induzir clique em link falso ou abertura de anexo malicioso. Variantes: spear phishing (direcionado a pessoa/setor específico, com dados reais para parecer legítimo), vishing (por voz/telefone) e smishing (por SMS/mensagens).\n\nOs sinais de alerta são ensináveis: remetente parecido mas não idêntico, urgência artificial ("sua conta será bloqueada hoje"), pedido incomum (trocar dados bancários, compartilhar código de autenticação), link cujo destino real difere do texto exibido e anexo inesperado. Nenhum órgão sério pede senha ou código MFA por e-mail ou telefone. A defesa combina tecnologia (filtros, autenticação de remetentes) e comportamento: desconfiar, verificar por canal independente e reportar a mensagem à área de segurança em vez de apenas apagá-la — o reporte protege os colegas que receberam a mesma isca.',
        keyPoints: [
          'Engenharia social explora a pessoa, não a máquina; phishing é o vetor clássico.',
          'Spear phishing é direcionado e personalizado — por isso mais convincente.',
          'Código MFA e senha nunca são pedidos por e-mail/telefone por órgão legítimo.',
        ],
      },
      {
        heading: '2.6 Medidas de proteção: camadas que se complementam',
        body: 'Nenhuma medida sozinha resolve: segurança eficaz é defesa em profundidade, camadas que cobrem as falhas umas das outras. Antivírus/antimalware detecta e bloqueia códigos maliciosos conhecidos e comportamentos suspeitos. Firewall filtra o tráfego de rede segundo regras, separando o que pode entrar e sair — mas não impede o usuário de clicar num phishing nem cifra dado algum. Atualizações (patches) corrigem vulnerabilidades conhecidas: grande parte dos ataques explora falhas já corrigidas pelo fabricante, em máquinas que não atualizaram.\n\nCriptografia protege confidencialidade (e, com assinatura digital, integridade e autenticidade — tema aprofundado em tec-4). Backup é a última linha contra ransomware, exclusão acidental e falha de hardware: a regra prática 3-2-1 recomenda três cópias, em dois tipos de mídia, uma fora do local (ou isolada/offline, para o ransomware não cifrar também o backup). Backup que nunca foi testado em restauração é esperança, não controle. Some-se o básico que cai em prova: bloquear a tela ao sair, não usar pendrive desconhecido, não instalar software não autorizado e manter o sistema atualizado.',
        keyPoints: [
          'Firewall filtra tráfego; antivírus trata malware; patch fecha vulnerabilidade; backup recupera desastre. Nenhum substitui o outro.',
          'Backup 3-2-1: 3 cópias, 2 mídias, 1 fora do local/isolada — e restauração testada.',
          'Defesa em profundidade: camadas complementares, incluindo comportamento do usuário.',
        ],
      },
    ],
    glossary: [
      { term: 'Tríade CID', definition: 'Objetivos centrais da segurança da informação: confidencialidade, integridade e disponibilidade.' },
      { term: 'MFA', definition: 'Autenticação multifator: combinação de fatores de categorias diferentes (saber, ter, ser).' },
      { term: 'Ransomware', definition: 'Malware que criptografa os dados da vítima e exige resgate pela chave de descriptografia.' },
      { term: 'Phishing', definition: 'Mensagem fraudulenta que imita fonte confiável para induzir clique, anexo ou entrega de credenciais.' },
      { term: 'Menor privilégio', definition: 'Princípio de conceder apenas os acessos estritamente necessários ao desempenho da função.' },
    ],
    concreteExample: {
      title: 'FGV — o e-mail da "chefia" pedindo o código',
      scenario: 'Uma técnica recebe e-mail aparentemente do diretor pedindo, com urgência, que informe o código de autenticação gerado no celular para "liberar um pagamento ainda hoje", e que não comente com ninguém por sigilo. No mesmo dia, o sistema de pagamentos fica fora do ar por inundação de requisições. Classifique os dois eventos e a conduta correta.',
      resolution: 'O e-mail é engenharia social/phishing (possivelmente spear phishing, por mirar pessoa e contexto reais): código MFA é pessoal e nenhum gestor legítimo o solicita; urgência e sigilo são os gatilhos clássicos. Conduta: não responder, não informar código, verificar por canal independente e reportar à segurança da informação. A queda do sistema por inundação é DDoS, ataque à disponibilidade, sem que isso signifique vazamento de dados. Se a técnica entregasse o código, o atacante completaria a autenticação multifator dela — por isso MFA protege contra senha roubada, mas não contra o próprio usuário entregando o segundo fator.',
    },
    trap: 'Senha + pergunta secreta não é MFA (mesmo fator "saber"), firewall não é antivírus nem criptografia, e DDoS não é vazamento: é ataque à disponibilidade. A FGV também troca autenticação (quem é) por autorização (o que pode).',
    activities: [
      {
        id: 'deep-tec3-1', type: 'quiz',
        prompt: 'Um servidor faz login com sucesso, mas o sistema nega acesso ao módulo de pagamentos por ele não pertencer ao papel autorizado. Houve falha de:',
        options: [
          'Autorização: a identidade foi confirmada, mas a permissão não existe.',
          'Autenticação, pois a identidade não foi confirmada.',
          'Disponibilidade, pois o módulo está fora do ar.',
          'Integridade, pois os dados foram alterados.',
        ],
        correctIndex: 0,
        feedback: 'Autenticação é provar quem é (login aceito); autorização é o que aquela identidade pode fazer. Negar o módulo a quem não tem o papel é o controle de acesso funcionando, não uma falha de disponibilidade ou integridade.',
      },
      {
        id: 'deep-tec3-2', type: 'quiz',
        prompt: 'Qual combinação configura autenticação multifator (MFA)?',
        options: [
          'Senha e pergunta secreta.',
          'Senha e PIN do cartão.',
          'Senha e código temporário gerado em aplicativo no celular.',
          'Nome de usuário e senha.',
        ],
        correctIndex: 2,
        feedback: 'MFA combina categorias diferentes: senha é "algo que sabe" e o código no celular é "algo que tem". Senha, PIN e pergunta secreta são todos "saber"; nome de usuário nem fator de autenticação é, apenas identifica a conta.',
      },
      {
        id: 'deep-tec3-3', type: 'caso_pratico',
        prompt: 'Arquivos de um setor amanhecem criptografados, com bilhete exigindo pagamento em criptomoeda para liberação. A medida que melhor permite recuperar o serviço sem pagar é:',
        options: [
          'Firewall de borda atualizado.',
          'Backup íntegro e isolado, com restauração previamente testada.',
          'Trocar todas as senhas do setor.',
          'Antivírus executado após a criptografia.',
        ],
        correctIndex: 1,
        feedback: 'Ransomware fere a disponibilidade cifrando os dados; só backup íntegro, isolado do alcance do ataque e com restauração testada devolve os arquivos sem resgate. Firewall e antivírus são preventivos e trocar senhas não descriptografa nada.',
      },
      {
        id: 'deep-tec3-4', type: 'quiz',
        prompt: 'A diferença essencial entre vírus e worm é que o worm:',
        options: [
          'Só ataca arquivos de texto.',
          'É sempre um programa legítimo disfarçado.',
          'Criptografa arquivos e exige resgate.',
          'Propaga-se sozinho pela rede, sem depender de hospedeiro nem de execução pelo usuário.',
        ],
        correctIndex: 3,
        feedback: 'O vírus se anexa a um hospedeiro e depende de execução; o worm se autorreplica pela rede explorando vulnerabilidades. Disfarce de legítimo é o trojan, e criptografar por resgate é o ransomware.',
      },
    ],
  },

  // ============================ TEC-4 (2.7–2.9) ============================
  'tec-4': {
    readTimeMin: 18,
    sections: [
      {
        heading: '2.7 Dado em repouso, em trânsito e em uso: onde proteger',
        body: 'A proteção muda conforme o estado do dado. Em repouso (armazenado em disco, banco de dados, backup), protege-se com criptografia de disco/base, controle de acesso e backup seguro. Em trânsito (trafegando pela rede), protege-se com canais cifrados — HTTPS/TLS na web, VPN para acesso remoto — para que um interceptador veja apenas texto cifrado. Em uso (aberto na memória, exibido na tela), a proteção é mais comportamental e de acesso: bloquear a tela, não expor em ambiente público, restringir quem abre o arquivo.\n\nCompartilhar é o momento de maior risco prático: enviar planilha com dados pessoais para e-mail pessoal, subir arquivo sigiloso em nuvem pública ou colar conteúdo interno em ferramenta externa de IA são vazamentos por canal, mesmo com boa intenção. Ferramentas de DLP (prevenção de perda de dados) monitoram e bloqueiam saídas indevidas, mas a primeira barreira é classificar a informação (pública, interna, sigilosa) e usar apenas os canais oficiais aprovados para cada nível. Criptografia simétrica usa a mesma chave para cifrar e decifrar (rápida, problema é distribuir a chave); a assimétrica usa par de chaves pública/privada e sustenta a assinatura digital, que garante autenticidade, integridade e não repúdio — mas não sigilo, por si só.',
        keyPoints: [
          'Repouso: cifrar armazenamento e controlar acesso. Trânsito: TLS/HTTPS e VPN. Uso: tela, ambiente e permissão.',
          'Simétrica: mesma chave. Assimétrica: par pública/privada; assinatura digital = autenticidade + integridade + não repúdio.',
          'Compartilhar por canal não oficial é vazamento, ainda que o destinatário seja o próprio servidor.',
        ],
      },
      {
        heading: '2.8 LGPD: o que é dado pessoal, sensível, anonimizado e pseudonimizado',
        body: 'A Lei nº 13.709/2018 (LGPD) protege dados pessoais de pessoa natural (física), inclusive em meios digitais, e alcança empresas e órgãos públicos. Dado pessoal é a informação relacionada a pessoa natural identificada ou identificável: nome, CPF, e-mail, placa, endereço IP e até dado que, combinado com outros, identifica alguém. Dado pessoal sensível recebe proteção reforçada: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização religiosa/filosófica/política, dado referente à saúde ou à vida sexual, e dado genético ou biométrico vinculado a pessoa natural.\n\nDuas fronteiras caem sempre. Dado anonimizado é aquele que perde a possibilidade de associação a um indivíduo, por meios técnicos razoáveis: sai do âmbito da LGPD. Dado pseudonimizado apenas substitui identificadores por códigos, mantendo tabela/chave separada que permite reidentificar: continua sendo dado pessoal protegido. Trocar o nome por código interno, portanto, não "tira o dado da LGPD". E dado de pessoa jurídica isolado (CNPJ, razão social) não é dado pessoal — embora o nome e o CPF do sócio, pessoas naturais, sejam.',
        keyPoints: [
          'LGPD protege pessoa natural; CNPJ isolado não é dado pessoal.',
          'Sensível: raça/etnia, religião, opinião política, sindicato, saúde, vida sexual, genético, biométrico.',
          'Anonimizado (irreversível) sai da LGPD; pseudonimizado (reversível com chave) permanece protegido.',
        ],
      },
      {
        heading: '2.8 Princípios e bases legais: tratar dado exige fundamento',
        body: 'O art. 6º da LGPD lista dez princípios que regem todo tratamento: finalidade (propósitos legítimos, específicos e informados), adequação (compatibilidade com a finalidade), necessidade (mínimo necessário — nada de coletar "por via das dúvidas"), livre acesso (titular consulta seus dados), qualidade dos dados (exatidão e atualização), transparência, segurança, prevenção, não discriminação e responsabilização e prestação de contas (accountability: demonstrar que cumpre). Finalidade, adequação e necessidade formam o trio mais cobrado: coletou para uma finalidade, não pode reutilizar para outra incompatível nem coletar além do necessário.\n\nAlém de princípio, cada tratamento precisa de uma base legal do art. 7º: consentimento do titular, cumprimento de obrigação legal/regulatória, execução de políticas públicas pela Administração, estudos por órgão de pesquisa, execução de contrato, exercício regular de direitos, proteção da vida, tutela da saúde, legítimo interesse e proteção do crédito. Para o Poder Público, as bases típicas são obrigação legal e políticas públicas — consentimento é a exceção, não a regra, pois a relação com o cidadão não é de livre escolha. Para dados sensíveis, o art. 11 é mais restritivo: consentimento específico e destacado ou hipóteses legais próprias, sem legítimo interesse genérico.',
        keyPoints: [
          'Dez princípios do art. 6º; trio quente: finalidade, adequação, necessidade (mínimo necessário).',
          'Base legal é obrigatória para cada tratamento (art. 7º); no setor público, obrigação legal e políticas públicas predominam.',
          'Dado sensível tem regime mais estrito (art. 11): consentimento específico/destacado ou hipótese legal própria.',
        ],
        codeBlock: `LGPD — MAPA DE PROVA:
Titular ......... pessoa natural dona do dado
Controlador ..... decide por que/como tratar
Operador ........ trata em nome do controlador
Encarregado ..... canal com titulares e ANPD (DPO)
ANPD ............ autoridade nacional: fiscaliza e sanciona
Bases (art. 7º) .. consentimento, obrigação legal, políticas
                   públicas, contrato, legítimo interesse etc.`,
      },
      {
        heading: '2.8 Agentes, direitos do titular e sanções',
        body: 'Quem decide as finalidades e meios do tratamento é o controlador; quem trata em nome dele, seguindo suas instruções, é o operador; o encarregado (DPO) é o canal de comunicação com titulares e com a Autoridade Nacional de Proteção de Dados (ANPD). Num órgão público, o controlador é o próprio órgão, e a indicação do encarregado é obrigatória. O titular tem direitos exercíveis perante o controlador (art. 18): confirmação da existência de tratamento, acesso, correção de dados incompletos/inexatos, anonimização/bloqueio/eliminação de dados desnecessários ou excessivos, portabilidade, eliminação dos dados tratados com consentimento, informação sobre compartilhamentos e revogação do consentimento.\n\nA LGPD não se aplica a tudo (art. 4º): ficam fora, entre outros, o tratamento por pessoa natural para fins exclusivamente particulares e não econômicos, e os fins exclusivamente jornalísticos, artísticos, acadêmicos e de segurança pública/defesa nacional/segurança do Estado, estes com legislação específica. Descumprir a lei expõe a sanções administrativas da ANPD (art. 52), que vão de advertência e multa — de até 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração — até bloqueio e eliminação dos dados. Para o servidor, somam-se ainda as esferas disciplinar e de improbidade quando houver desvio funcional.',
        keyPoints: [
          'Controlador decide; operador executa por ele; encarregado é o canal; ANPD fiscaliza e sanciona.',
          'Direitos do titular (art. 18): acesso, correção, eliminação, portabilidade, revogação do consentimento etc.',
          'Exclusões do art. 4º: fins particulares não econômicos, jornalístico/artístico/acadêmico, segurança pública/defesa.',
        ],
      },
      {
        heading: '2.9 Gestão de incidentes: detectar, conter, erradicar, recuperar, aprender',
        body: 'Incidente de segurança é evento adverso confirmado ou sob suspeita que compromete confidencialidade, integridade ou disponibilidade: vazamento, ransomware, acesso indevido, perda de mídia. Gestão de incidentes é o processo organizado de resposta, idealmente planejado antes do problema: preparação (plano, equipe, canais), detecção e análise (confirmar, classificar gravidade e alcance), contenção (isolar o afetado para o dano não se espalhar), erradicação (remover a causa: malware, conta comprometida, vulnerabilidade), recuperação (restaurar serviços e dados íntegros) e lições aprendidas (registrar e melhorar controles).\n\nA ordem importa em prova: conter vem antes de erradicar e recuperar — restaurar sistema ainda infectado só reinfecta. Também importa preservar evidências (logs, imagens) para apuração, sem destruir a cena na pressa de "limpar". Medidas preventivas reduzem probabilidade (atualizações, MFA, menor privilégio, treinamento, backup); medidas corretivas tratam o ocorrido e evitam repetição. Incidente não é só ataque externo: e-mail enviado ao destinatário errado com dados pessoais é incidente de confidencialidade e deve ser reportado pelos canais internos, não escondido.',
        keyPoints: [
          'Ciclo: preparar → detectar/analisar → conter → erradicar → recuperar → lições aprendidas.',
          'Conter antes de recuperar; preservar evidências e logs para apuração.',
          'Erro humano com dado pessoal (e-mail errado) também é incidente reportável.',
        ],
      },
      {
        heading: '2.9 Comunicação do incidente: ANPD, titulares e o dever de reportar',
        body: 'Quando o incidente de segurança pode acarretar risco ou dano relevante aos titulares, o controlador deve comunicar a ANPD e os titulares afetados (art. 48 da LGPD), no prazo de três dias úteis contados do conhecimento de que o incidente afetou dados pessoais — prazo fixado pelo Regulamento de Comunicação de Incidente de Segurança (Resolução CD/ANPD nº 15/2024, arts. 6º e 9º), com complementação das informações em até vinte dias úteis —, informando a natureza dos dados afetados, os titulares envolvidos, as medidas técnicas e de segurança utilizadas, os riscos e as medidas adotadas ou a adotar. A ANPD pode ainda determinar ampla divulgação e medidas de reversão ou mitigação. Comunicar não é confessar culpa automaticamente: é dever de transparência que permite ao titular se proteger (trocar senhas, vigiar fraudes).\n\nInternamente, o dever do servidor é reportar de imediato à área de segurança e ao encarregado, sem tentar "resolver sozinho" apagando rastros. A decisão de comunicar à ANPD é institucional, do controlador, mas ela depende de o fato chegar rápido a quem decide — cada hora de silêncio consome o prazo e amplia o dano. Documentar o que aconteceu, quando foi detectado e o que foi feito sustenta tanto a comunicação externa quanto a responsabilização e prestação de contas exigida pela LGPD.',
        keyPoints: [
          'Art. 48 + Resolução CD/ANPD nº 15/2024: risco/dano relevante → comunicar ANPD e titulares em 3 dias úteis do conhecimento; complementação em 20 dias úteis.',
          'Servidor reporta internamente de imediato; a comunicação externa é decisão do controlador.',
          'Registro detalhado do incidente sustenta transparência e accountability.',
        ],
        callout: 'Não confunda: nem todo evento interno exige comunicação à ANPD — o gatilho legal é o risco ou dano relevante aos titulares. Mas todo incidente deve ser reportado internamente.',
      },
    ],
    glossary: [
      { term: 'Dado pessoal sensível', definition: 'Dado sobre raça/etnia, religião, opinião política, sindicato, saúde, vida sexual, genético ou biométrico, com proteção reforçada.' },
      { term: 'Pseudonimização', definition: 'Substituição de identificadores por códigos com chave separada de reidentificação; o dado continua sob a LGPD.' },
      { term: 'Controlador × operador', definition: 'Controlador decide finalidades e meios do tratamento; operador trata os dados em nome e sob instruções do controlador.' },
      { term: 'Encarregado (DPO)', definition: 'Pessoa indicada pelo controlador como canal de comunicação com titulares e com a ANPD.' },
      { term: 'Incidente de segurança', definition: 'Evento adverso que compromete confidencialidade, integridade ou disponibilidade de dados ou sistemas.' },
    ],
    concreteExample: {
      title: 'FGV — a planilha de beneficiários enviada ao e-mail errado',
      scenario: 'Um técnico, para adiantar o trabalho em casa, envia planilha com nome, CPF e dados de saúde de beneficiários para seu e-mail pessoal; ao perceber, apaga a mensagem da caixa de enviados e não conta a ninguém. Dias depois, a área de segurança detecta o envio nos logs. Analise as violações e a conduta devida.',
      resolution: 'Há dado pessoal e dado sensível (saúde) tratados fora de canal oficial: violação dos princípios da segurança, prevenção e necessidade, além de incidente de confidencialidade. Apagar o rastro e silenciar agrava: destrói evidência, impede contenção (ex.: revogar acessos, orientar titulares) e consome o prazo de eventual comunicação à ANPD e aos titulares pelo controlador (art. 48), se houver risco ou dano relevante. A conduta correta era reportar imediatamente à segurança e ao encarregado, preservar registros e seguir o plano de resposta. Trabalhar em casa não autoriza canal pessoal: usa-se acesso remoto oficial (VPN) com os mesmos controles.',
    },
    trap: 'Pseudonimizado não é anonimizado (continua na LGPD), consentimento não é a base legal padrão do Poder Público, e nem todo incidente vai à ANPD — só o que pode gerar risco ou dano relevante ao titular; internamente, porém, reporta-se sempre.',
    activities: [
      {
        id: 'deep-tec4-1', type: 'quiz',
        prompt: 'Substituir nomes de clientes por códigos, mantendo tabela separada que permite reidentificá-los, configura:',
        options: [
          'Anonimização, retirando os dados da LGPD.',
          'Tratamento de dado de pessoa jurídica.',
          'Eliminação definitiva dos dados pessoais.',
          'Pseudonimização, permanecendo os dados sob proteção da LGPD.',
        ],
        correctIndex: 3,
        feedback: 'Se existe chave/tabela que permite reassociar o código à pessoa, o dado é pseudonimizado e continua pessoal para a LGPD. Anonimização exige irreversibilidade por meios técnicos razoáveis, o que não ocorre aqui.',
      },
      {
        id: 'deep-tec4-2', type: 'quiz',
        prompt: 'Um órgão coleta apenas os dados estritamente indispensáveis para conceder um benefício previsto em lei, informando a finalidade ao cidadão. Estão atendidos, principalmente:',
        options: [
          'Os princípios da necessidade e da finalidade, com base legal de obrigação legal/política pública.',
          'O consentimento livre como única base possível no setor público.',
          'A anonimização completa dos dados coletados.',
          'O legítimo interesse comercial do órgão.',
        ],
        correctIndex: 0,
        feedback: 'Coletar o mínimo necessário para finalidade informada realiza necessidade e finalidade (art. 6º). No Poder Público, a base típica é obrigação legal ou execução de política pública (art. 7º), não consentimento nem interesse comercial.',
      },
      {
        id: 'deep-tec4-3', type: 'caso_pratico',
        prompt: 'Detectado ransomware cifrando servidores, a primeira ação técnica da equipe de resposta, após confirmar o incidente, deve ser:',
        options: [
          'Restaurar imediatamente os backups sobre os servidores infectados.',
          'Formatar todos os equipamentos, apagando os logs.',
          'Conter o incidente, isolando os sistemas afetados para impedir a propagação.',
          'Comunicar os titulares antes de qualquer medida técnica.',
        ],
        correctIndex: 2,
        feedback: 'O ciclo de resposta manda conter antes de erradicar e recuperar: isolar o afetado freia a propagação. Restaurar sobre sistema infectado reinfecta, formatar destrói evidências e a comunicação externa não substitui a contenção imediata.',
      },
      {
        id: 'deep-tec4-4', type: 'quiz',
        prompt: 'Sobre a assinatura digital, é correto afirmar que ela garante:',
        options: [
          'Sigilo absoluto do conteúdo assinado.',
          'Autenticidade, integridade e não repúdio, sem garantir, por si só, o sigilo.',
          'Anonimização do signatário.',
          'Disponibilidade permanente do documento.',
        ],
        correctIndex: 1,
        feedback: 'Assinar com a chave privada prova autoria (autenticidade), detecta alteração (integridade) e impede negar a assinatura (não repúdio). Sigilo exige cifrar o conteúdo para o destinatário; assinatura, sozinha, não esconde o texto.',
      },
    ],
  },

  // ============================ TEC-5 (3.1–3.10) ============================
  'tec-5': {
    readTimeMin: 18,
    sections: [
      {
        heading: '3.1 e 3.2 IA, Machine Learning e Deep Learning: a hierarquia',
        body: 'Inteligência Artificial (IA) é o campo amplo de sistemas que executam tarefas associadas à inteligência humana: perceber, classificar, prever, gerar texto, decidir. Dentro dela, o Aprendizado de Máquina (Machine Learning, ML) é a abordagem em que o sistema aprende padrões a partir de dados, em vez de seguir apenas regras escritas manualmente por programadores. Dentro do ML, o Aprendizado Profundo (Deep Learning, DL) usa redes neurais com muitas camadas para extrair, ele mesmo, as características relevantes dos dados brutos — pixels de imagem, áudio, texto — sem que um humano precise desenhá-las antes.\n\nA hierarquia é de contenção: todo DL é ML, todo ML é IA, mas nem toda IA é ML (um sistema especialista baseado em regras é IA sem aprendizado), e nem todo ML é DL (uma regressão ou árvore de decisão aprende sem rede profunda). A IA generativa, que produz conteúdo novo (texto, imagem, código), é uma aplicação recente apoiada em DL — não um sinônimo de IA inteira. Em prova, desenhe os círculos concêntricos IA ⊃ ML ⊃ DL e teste cada alternativa contra eles.',
        keyPoints: [
          'IA ⊃ ML ⊃ DL: DL é ML com redes neurais profundas; ML é IA que aprende de dados.',
          'Sistema de regras manuais pode ser IA sem ser ML.',
          'IA generativa é parte da IA, não o todo; LLM é um tipo de modelo generativo de linguagem.',
        ],
      },
      {
        heading: '3.3 Supervisionado, não supervisionado e por reforço',
        body: 'No aprendizado supervisionado, o modelo treina com exemplos rotulados — entrada e resposta correta conhecida — para prever a resposta de casos novos: classificar e-mails como spam ou não, estimar risco de inadimplência, reconhecer dígitos. Classificação (resposta em categorias) e regressão (resposta numérica contínua) são suas duas tarefas clássicas. No não supervisionado, não há rótulos: o algoritmo encontra estrutura sozinho, agrupando itens semelhantes (clusterização/segmentação de clientes) ou reduzindo dimensões e detectando anomalias.\n\nNo aprendizado por reforço, um agente interage com um ambiente, recebe recompensas ou penalidades pelas ações e aprende a estratégia que maximiza a recompensa acumulada — é o paradigma dos jogos e de otimizações sequenciais, como controle e robótica. A pergunta de prova costuma descrever um cenário e pedir o paradigma: há gabarito nos exemplos? Supervisionado. Só há dados sem rótulo para agrupar? Não supervisionado. Há tentativa, erro e recompensa ao longo do tempo? Reforço.',
        keyPoints: [
          'Supervisionado: exemplos com rótulo → classificação ou regressão.',
          'Não supervisionado: sem rótulos → agrupamento, anomalias, redução de dimensão.',
          'Por reforço: agente, ambiente, recompensa e estratégia ao longo do tempo.',
        ],
        codeBlock: `PARADIGMA x SINAL DE APRENDIZADO x EXEMPLO:
Supervisionado ...... rótulos (gabarito) .. spam x não spam
Não supervisionado .. sem rótulos ......... segmentar clientes
Por reforço ......... recompensa/penalidade  jogar, otimizar rotas`,
      },
      {
        heading: '3.4 Treino, validação e teste: por que separar os dados',
        body: 'Para saber se o modelo aprendeu de verdade — e não apenas decorou —, os dados são divididos. O conjunto de treinamento ensina os padrões. O de validação serve para ajustar escolhas (hiperparâmetros, arquitetura) e comparar alternativas durante o desenvolvimento. O de teste é o exame final: dados nunca vistos em nenhuma etapa anterior, usados uma vez para estimar o desempenho em produção. Avaliar no próprio treino é como corrigir a prova com o gabarito decorado: a nota infla e não prevê o desempenho real.\n\nDois fracassos opostos rondam o processo. Overfitting (sobreajuste): o modelo decora ruídos do treino, vai ótimo nele e mal em dados novos — falta generalização. Underfitting (subajuste): modelo simples demais, vai mal até no treino. Some-se o vazamento de dados (data leakage): informação do teste contamina o treino (ex.: normalizar usando estatísticas de toda a base), gerando avaliação otimista e falsa. A qualidade e a representatividade dos dados limitam tudo: modelo treinado com dados enviesados ou desatualizados reproduz o viés com aparência de objetividade.',
        keyPoints: [
          'Treino ensina; validação ajusta escolhas; teste mede, uma vez, com dados inéditos.',
          'Overfitting: decora o treino, falha no novo. Underfitting: nem o treino aprende.',
          'Vazamento de dados contamina a avaliação e mascara o desempenho real.',
        ],
      },
      {
        heading: '3.5 IA nas organizações: automação, classificação, previsão e decisão',
        body: 'Nas organizações, a IA aparece em quatro frentes do edital. Automação de tarefas repetitivas e bem delimitadas (triagem de documentos, respostas padronizadas). Classificação e reconhecimento de padrões (detectar transações atípicas, ler documentos, reconhecer voz e imagem). Previsão (demanda, arrecadação, risco) a partir de séries e variáveis históricas. E apoio à tomada de decisão, em que o modelo recomenda e o humano decide — desenho especialmente importante no setor público, onde o ato administrativo exige motivação e responsabilidade identificável.\n\nO valor depende de encaixe: tarefa com muitos exemplos, padrão estável e critério de acerto mensurável tende a funcionar; tarefa rara, ambígua ou carregada de juízo de valor pede cautela e supervisão reforçada. Também é preciso medir o erro que importa: num detector de fraude, falsos positivos bloqueiam cidadãos inocentes e falsos negativos deixam a fraude passar — a "acurácia" sozinha pode esconder o problema, sobretudo com classes desbalanceadas (fraude é rara: prever "nunca é fraude" acerta quase tudo e não serve para nada).',
        keyPoints: [
          'Frentes: automação, classificação/padrões, previsão e apoio à decisão.',
          'Apoio à decisão ≠ decisão automática: no setor público, responsabilidade e motivação são humanas.',
          'Acurácia isolada engana com classes desbalanceadas; olhe falsos positivos e negativos.',
        ],
      },
      {
        heading: '3.6 e 3.7 IA generativa, LLMs e prompts: como funciona por dentro',
        body: 'Modelos de linguagem de grande escala (LLMs) são redes profundas treinadas em volumes massivos de texto para prever o próximo token (pedaço de palavra) dado o contexto anterior. Gerar texto é repetir essa previsão, token a token, com alguma aleatoriedade controlada. O modelo não consulta um banco de fatos nem "entende" como uma pessoa: ele reproduz padrões estatísticos da linguagem, o que produz texto fluente — e, às vezes, fluentemente errado. Depois do pré-treino, ajustes com instruções e feedback humano moldam o comportamento de assistente.\n\nPrompt é a instrução/contexto fornecido ao modelo: formular bem (objetivo, contexto, formato desejado, exemplos) melhora a saída, porque condiciona a previsão. Técnicas como fornecer documentos de referência para o modelo responder com base neles (busca aumentada, RAG) reduzem invenção, mas não a eliminam. Limites estruturais: conhecimento congelado na data de corte do treino, janela de contexto finita e nenhuma garantia de veracidade — citação de lei, número ou fonte gerada por LLM é hipótese a conferir na fonte oficial, nunca prova.',
        keyPoints: [
          'LLM prevê o próximo token: fluência não é veracidade.',
          'Prompt bem formulado (objetivo, contexto, formato, exemplos) melhora a saída.',
          'RAG ancora a resposta em documentos, mas a conferência humana continua necessária.',
        ],
      },
      {
        heading: '3.8 a 3.10 Limitações, ética e supervisão humana',
        body: 'As limitações têm nome próprio em prova. Alucinação: o modelo inventa fatos, citações e referências plausíveis, mas falsas. Viés algorítmico: dados históricos enviesados ou escolhas de desenho produzem decisões discriminatórias contra grupos, com verniz técnico. Erros de classificação: todo modelo erra em alguma taxa, e o custo do erro varia conforme o contexto. Dependência da qualidade dos dados: lixo entra, lixo sai — dado errado, incompleto ou desatualizado contamina a saída. Privacidade: colar dados pessoais ou sigilosos em ferramenta pública de IA pode vazar informação e violar a LGPD.\n\nA resposta é governança: transparência sobre o uso de IA, explicabilidade proporcional ao impacto, avaliação crítica dos resultados, registro e responsabilização de quem decide. Supervisão humana (human-in-the-loop) significa que uma pessoa competente revisa, pode discordar e responde pelo ato — não um carimbo automático sobre a saída da máquina. No serviço público, somam-se os princípios administrativos: decisão que afeta direitos precisa ser motivada, impessoal e não discriminatória, e o cidadão deve poder contestá-la. IA boa, nesse contexto, é a que amplia a capacidade do servidor sem transferir a responsabilidade para o modelo.',
        keyPoints: [
          'Alucinação, viés, erro de classificação e dependência de dados são as limitações nomeadas do edital.',
          'Nunca inserir dado sigiloso/pessoal em IA pública: risco de vazamento e violação da LGPD.',
          'Supervisão humana real: revisar, poder discordar e responder pelo ato.',
        ],
        callout: 'Regra de bolso do técnico: saída de IA é rascunho qualificado, não fonte. Confira fato, número e citação na fonte oficial antes de usar.',
      },
    ],
    glossary: [
      { term: 'Machine Learning', definition: 'Abordagem de IA em que o sistema aprende padrões a partir de dados, sem regras manuais para cada caso.' },
      { term: 'Overfitting', definition: 'Sobreajuste: o modelo decora o treino (inclusive ruídos) e generaliza mal para dados novos.' },
      { term: 'LLM', definition: 'Modelo de linguagem de grande escala, treinado para prever o próximo token e gerar texto fluente.' },
      { term: 'Alucinação', definition: 'Geração de conteúdo plausível, porém falso, como citações e fatos inventados por um modelo.' },
      { term: 'Viés algorítmico', definition: 'Distorção sistemática nas saídas do modelo, oriunda de dados ou desenho, que pode discriminar grupos.' },
    ],
    concreteExample: {
      title: 'FGV — o parecer com jurisprudência inventada',
      scenario: 'Um técnico pede a um LLM público um parecer sobre acumulação de cargos, colando dados identificados de um servidor, e recebe texto elegante citando um acórdão do STF com número e ementa. Ele anexa o parecer ao processo sem conferir. Identifique todos os problemas.',
      resolution: 'Três falhas distintas. Primeira, privacidade: dados pessoais identificados foram inseridos em ferramenta externa, com risco de vazamento e violação da LGPD e do sigilo funcional. Segunda, alucinação: LLMs geram citações plausíveis e falsas; número e ementa de acórdão precisam ser conferidos na fonte oficial do tribunal antes de qualquer uso. Terceira, ausência de supervisão humana e avaliação crítica: o ato administrativo é do servidor, que responde pelo conteúdo que assina — "foi a IA que escreveu" não é defesa. O uso correto seria anonimizar o caso, tratar a saída como rascunho e verificar cada afirmação jurídica na legislação e na jurisprudência reais.',
    },
    trap: 'Avaliar o modelo nos dados de treino mascara o overfitting; LLM não "sabe" a lei — prevê tokens e pode alucinar citações; e IA não é sinônimo de ML/DL: sistema de regras é IA sem aprendizado. A FGV também chama de "supervisão humana" o simples clique de aprovar sem revisar.',
    activities: [
      {
        id: 'deep-tec5-1', type: 'quiz',
        prompt: 'Agrupar clientes em segmentos semelhantes, sem que existam categorias prévias rotuladas, é tarefa típica de:',
        options: [
          'Aprendizado supervisionado de classificação.',
          'Aprendizado por reforço.',
          'Sistema especialista de regras.',
          'Aprendizado não supervisionado (clusterização).',
        ],
        correctIndex: 3,
        feedback: 'Sem rótulos nem gabarito, descobrir grupos por semelhança é clusterização, tarefa do aprendizado não supervisionado. Supervisionado exigiria exemplos rotulados e reforço exigiria recompensas ao longo de interações.',
      },
      {
        id: 'deep-tec5-2', type: 'quiz',
        prompt: 'Um modelo acerta 99% no conjunto de treinamento e 62% em dados novos. O diagnóstico mais provável é:',
        options: [
          'Overfitting: decorou o treino e generaliza mal.',
          'Underfitting, por modelo simples demais.',
          'Vazamento de dados do teste para o treino.',
          'Viés algorítmico contra um grupo.',
        ],
        correctIndex: 0,
        feedback: 'Desempenho excelente no treino e fraco em dados inéditos é a assinatura do overfitting (sobreajuste). Underfitting iria mal também no treino, e vazamento inflaria a avaliação, não derrubaria o desempenho em dados novos.',
      },
      {
        id: 'deep-tec5-3', type: 'caso_pratico',
        prompt: 'Um LLM cita, com número e data, uma lei que não existe, em texto perfeitamente redigido. Esse fenômeno e a conduta correta são, respectivamente:',
        options: [
          'Viés algorítmico; aceitar, pois a forma está correta.',
          'Erro de classificação; retreinar o modelo com mais dados.',
          'Alucinação; conferir toda citação na fonte oficial antes de usar.',
          'Overfitting; reduzir o tamanho do prompt.',
        ],
        correctIndex: 2,
        feedback: 'Inventar referência plausível e falsa é alucinação, limitação estrutural de quem prevê tokens sem consultar fatos. A defesa é avaliação crítica com conferência na fonte oficial; fluência do texto não atesta veracidade.',
      },
      {
        id: 'deep-tec5-4', type: 'quiz',
        prompt: 'Assinale a afirmação correta sobre a hierarquia dos conceitos:',
        options: [
          'Todo sistema de IA usa Machine Learning.',
          'Deep Learning é um subconjunto de Machine Learning, que é subconjunto de IA.',
          'LLM é sinônimo de Inteligência Artificial.',
          'Machine Learning dispensa dados, pois aprende por regras.',
        ],
        correctIndex: 1,
        feedback: 'A contenção é IA ⊃ ML ⊃ DL: redes profundas são uma forma de aprender de dados, e aprender de dados é uma forma de IA. Há IA sem aprendizado (regras) e LLM é apenas um tipo de modelo generativo, não a IA inteira.',
      },
    ],
  },

  // ============================ CID-1 (1.1–1.4) ============================
  'cid-1': {
    readTimeMin: 15,
    sections: [
      {
        heading: '1.1 Ética e moral: reflexão sobre os costumes, não sinônimo deles',
        body: 'Moral é o conjunto de normas, costumes e valores que uma sociedade ou grupo considera corretos numa época — é vivida antes de ser pensada, e varia no tempo e no espaço. Ética é a reflexão crítica e fundamentada sobre a moral: pergunta por que uma conduta é certa, se a norma vigente se sustenta, que princípios devem orientá-la. Em fórmula de prova: a moral diz "faz-se assim"; a ética pergunta "deve-se fazer assim, e por quê?". Confundir os dois, tratando-os como sinônimos perfeitos, é o primeiro erro que o item 1.1 quer evitar.\n\nO direito é o terceiro termo da comparação. Normas morais e éticas obrigam pela consciência e pela reprovação social; normas jurídicas obrigam pela coerção estatal organizada, com sanção prevista em lei. Nem tudo que é legal é ético (uma brecha legal explorada para benefício próprio pode ser lícita e eticamente reprovável), e nem tudo que é ético está positivado em lei. No serviço público, essa camada importa: o servidor não se esconde atrás do "a lei não proíbe expressamente" quando a conduta fere a moralidade administrativa e o interesse público.',
        keyPoints: [
          'Moral = costumes e normas vividas; Ética = reflexão crítica sobre elas.',
          'Direito se distingue pela coerção estatal e sanção legal organizada.',
          'Legalidade é piso, não teto: conduta pode ser legal e eticamente inaceitável.',
        ],
      },
      {
        heading: '1.2 Princípios e valores: o que orienta a conduta quando a regra silencia',
        body: 'Valores são bens que orientam escolhas (honestidade, justiça, respeito); princípios são normas gerais que concretizam valores e guiam decisões, inclusive quando não há regra detalhada para o caso. Na Administração Pública brasileira, o art. 37 da Constituição impõe legalidade, impessoalidade, moralidade, publicidade e eficiência — o LIMPE. A moralidade administrativa não é a moral comum do agente: é a exigência de conduta honesta, leal e de boa-fé no trato da coisa pública, e sua violação pode invalidar o ato e configurar improbidade.\n\nAs correntes éticas clássicas aparecem como pano de fundo: a ética das virtudes (Aristóteles) foca o caráter de quem age; o utilitarismo julga pela consequência — o maior bem para o maior número; a ética deontológica (Kant) julga pelo dever e pela regra universalizável, tratando pessoas como fins, nunca só como meios. Para o servidor, as três lentes convergem num ponto prático: caráter íntegro, atenção às consequências para a coletividade e respeito a deveres que não se negociam por conveniência. Integridade, nesse vocabulário, é coerência estável entre valores declarados e conduta real, inclusive sem plateia.',
        keyPoints: [
          'LIMPE (art. 37, CF): legalidade, impessoalidade, moralidade, publicidade, eficiência.',
          'Moralidade administrativa é exigência jurídica de honestidade e boa-fé, não gosto pessoal.',
          'Virtudes = caráter; utilitarismo = consequências; deontologia = dever universalizável.',
        ],
      },
      {
        heading: '1.3 Ética, democracia e cidadania: o cidadão não é súdito',
        body: 'Democracia não é só votar de tempos em tempos: é um regime de direitos, participação, controle do poder e igualdade perante a lei. Cidadania é o exercício concreto dessa posição — direitos civis, políticos e sociais acompanhados de deveres e de participação na vida pública. A ética democrática pede do cidadão e do agente público o mesmo núcleo: respeito às regras do jogo, tolerância ao dissenso, recusa de privilégios e disposição para prestar contas.\n\nPara quem serve ao Estado, a consequência é direta: o cidadão atendido é titular de direitos, não favorário da repartição. Tratar com cortesia, informar com clareza, não criar obstáculos inúteis e decidir com impessoalidade são expressões cotidianas dessa ética. Instrumentos de controle social — transparência ativa, ouvidorias, conselhos, acesso à informação — existem porque, numa democracia, o poder é exercido em nome do povo e deve poder ser fiscalizado por ele. Sigilo é exceção justificada; publicidade é a regra do art. 37.',
        keyPoints: [
          'Cidadania = direitos + deveres + participação; democracia exige controle do poder.',
          'Usuário do serviço público é titular de direitos, não pedinte de favores.',
          'Publicidade é regra; sigilo, exceção fundamentada.',
        ],
      },
      {
        heading: '1.4 Ética e função pública: poder como encargo, não como patrimônio',
        body: 'Função pública é encargo exercido em nome da coletividade: o cargo não pertence ao ocupante, os recursos não são dele, a informação a que ele acessa não é dele. Daí decorrem deveres estruturantes: agir pelo interesse público (e não pelo próprio ou de terceiros), com impessoalidade (sem favorecer nem perseguir), lealdade às instituições, sigilo sobre o que deve ser sigiloso e transparência sobre o que deve ser público. Quem confunde o público com o privado — o patrimonialismo — comete a falta ética originária do serviço público brasileiro.\n\nO conflito de interesses é a situação em que o interesse privado do agente pode influenciar, ou parecer influenciar, o exercício da função: julgar processo de empresa da qual é sócio, fiscalizar parente, usar informação privilegiada em benefício próprio. A conduta ética não é "decidir bem apesar do conflito": é declarar-se impedido, comunicar à chefia e afastar-se da decisão, porque também a aparência de parcialidade corrói a confiança pública. Presentes, vantagens e promessas de emprego futuro oferecidos por interessados são a porta clássica desse conflito.',
        keyPoints: [
          'Cargo é encargo temporário; patrimônio, informação e poder são públicos.',
          'Interesse público prevalece sobre o privado; impessoalidade veda favor e perseguição.',
          'Conflito de interesses se resolve com declaração e afastamento, não com "boa intenção".',
        ],
        callout: 'Teste do jornal: se a conduta saísse publicada com seu nome e cargo, ela se sustentaria? Se precisa de esconderijo, provavelmente não é ética.',
      },
      {
        heading: '1.4 Nepotismo e Súmula Vinculante 13: a impessoalidade com nome e grau',
        body: 'Nepotismo é nomear ou favorecer parentes para cargos e funções, trocando mérito e impessoalidade por laço familiar. A Súmula Vinculante nº 13 do STF declara que viola a Constituição a nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau inclusive, da autoridade nomeante ou de servidor da mesma pessoa jurídica investido em cargo de direção, chefia ou assessoramento, para cargo em comissão, de confiança ou função gratificada — incluído o ajuste mediante designações recíprocas, o nepotismo cruzado ("nomeia meu parente que nomeio o seu").\n\nDois cuidados de leitura: a súmula mira cargos de livre nomeação (comissão/confiança), não a aprovação de parente em concurso público, que é legítima; e a jurisprudência do STF, em regra, não aplica a vedação a cargos de natureza política (como ministro ou secretário), salvo fraude, nepotismo cruzado ou manifesta ausência de qualificação. Fora dessas bordas, a regra é dura porque protege exatamente a impessoalidade e a moralidade do art. 37: o cargo público não é herança de família.',
        keyPoints: [
          'SV 13: cônjuge/companheiro/parente até 3º grau em cargo em comissão/confiança = inconstitucional, inclusive nepotismo cruzado.',
          'Parente aprovado em concurso não é nepotismo.',
          'Cargo político é, em regra, exceção na jurisprudência do STF — salvo fraude ou desqualificação manifesta.',
        ],
        codeBlock: `SV 13/STF — MAPA RÁPIDO:
Quem: cônjuge, companheiro, parente até 3º grau
      (linha reta, colateral ou afinidade)
Onde: cargo em comissão, confiança ou função gratificada
Inclui: nepotismo cruzado (designações recíprocas)
Fora: aprovação em concurso; em regra, cargo político`,
      },
    ],
    glossary: [
      { term: 'Moral', definition: 'Conjunto de costumes, normas e valores considerados corretos por um grupo numa época.' },
      { term: 'Ética', definition: 'Reflexão crítica e fundamentada sobre a moral, seus princípios e sua justificação.' },
      { term: 'Moralidade administrativa', definition: 'Princípio constitucional que exige honestidade, lealdade e boa-fé no trato da coisa pública.' },
      { term: 'Conflito de interesses', definition: 'Situação em que interesse privado do agente pode influenciar ou parecer influenciar o exercício da função.' },
      { term: 'Nepotismo', definition: 'Favorecimento de parentes em nomeações e funções públicas, em violação à impessoalidade e à moralidade.' },
    ],
    concreteExample: {
      title: 'FGV — o sobrinho "muito competente" para o cargo em comissão',
      scenario: 'Um diretor nomeia o sobrinho (parente colateral de terceiro grau) para cargo em comissão de assessoramento em sua própria diretoria, alegando que o jovem é o mais competente da cidade e que a lei não proíbe expressamente a nomeação. A nomeação se sustenta?',
      resolution: 'Não. A Súmula Vinculante 13 do STF veda a nomeação de parente até o terceiro grau, inclusive colateral, da autoridade nomeante para cargo em comissão ou função de confiança, por violação à impessoalidade e à moralidade (art. 37 da CF). A alegada competência não afasta a vedação — o vício está no vínculo e na livre nomeação, não no currículo. Seria diferente se o sobrinho ingressasse por concurso público, hipótese legítima, ou se fosse cargo de natureza política, exceção jurisprudencial que não é o caso de assessoramento em diretoria. E o argumento "a lei não proíbe" ignora que a súmula vinculante tem força obrigatória e que ética pública não se reduz à ausência de proibição expressa.',
    },
    trap: 'Tratar ética e moral como sinônimos, reduzir ética pública ao "não é proibido por lei" e aplicar a SV 13 a aprovado em concurso (não se aplica) são as três trocas clássicas deste tópico.',
    activities: [
      {
        id: 'deep-cid1-1', type: 'quiz',
        prompt: 'A distinção mais adequada entre ética e moral é:',
        options: [
          'Ética é o conjunto de costumes de um grupo; moral é a reflexão sobre eles.',
          'São sinônimos perfeitos em qualquer contexto.',
          'Ética vale só para o serviço público; moral, só para a vida privada.',
          'Moral é o conjunto de normas e costumes vividos; ética é a reflexão crítica sobre eles.',
        ],
        correctIndex: 3,
        feedback: 'Moral é o repertório de costumes e normas considerados corretos por um grupo; ética é o exame fundamentado dessas normas, perguntando se e por que devem ser seguidas. A primeira alternativa inverte os termos.',
      },
      {
        id: 'deep-cid1-2', type: 'caso_pratico',
        prompt: 'Um servidor é designado para analisar o pedido de uma empresa da qual sua esposa é sócia. A conduta eticamente correta é:',
        options: [
          'Analisar normalmente, esforçando-se para ser imparcial.',
          'Analisar com rigor redobrado, para provar isenção.',
          'Declarar o conflito de interesses e afastar-se da análise.',
          'Pedir que a esposa se retire da sociedade para poder analisar.',
        ],
        correctIndex: 2,
        feedback: 'Conflito de interesses se resolve com declaração e afastamento: não basta ser imparcial, é preciso também não parecer parcial, pois a confiança pública é o bem protegido. Rigor redobrado também distorce, agora contra o interessado.',
      },
      {
        id: 'deep-cid1-3', type: 'quiz',
        prompt: 'Segundo a Súmula Vinculante 13 do STF, é inconstitucional a nomeação para cargo em comissão de:',
        options: [
          'Parente de até terceiro grau da autoridade nomeante, incluído o nepotismo cruzado.',
          'Qualquer parente, mesmo aprovado em concurso público para cargo efetivo.',
          'Apenas cônjuge e filhos, nunca parentes colaterais.',
          'Parente de quarto grau em qualquer hipótese.',
        ],
        correctIndex: 0,
        feedback: 'A SV 13 alcança cônjuge, companheiro e parentes em linha reta, colateral ou por afinidade até o terceiro grau, para cargos em comissão/confiança, incluindo designações recíprocas. Concurso público fica fora, e o limite é o terceiro grau.',
      },
      {
        id: 'deep-cid1-4', type: 'quiz',
        prompt: 'Uma conduta permitida por brecha legal, mas que usa o cargo para benefício próprio em prejuízo do interesse público, é:',
        options: [
          'Ética, pois tudo que é legal é ético.',
          'Neutras: ética não se aplica ao exercício de cargo.',
          'Ilegal automaticamente, pois ética e direito coincidem sempre.',
          'Legal em tese, mas contrária à moralidade administrativa e à ética da função pública.',
        ],
        correctIndex: 3,
        feedback: 'Legalidade é piso, não teto: a moralidade administrativa (art. 37 da CF) exige honestidade e boa-fé além da letra da lei. Ética e direito se relacionam, mas não coincidem sempre — daí existirem condutas lícitas e eticamente reprováveis.',
      },
    ],
  },

  // ============================ CID-2 (Decreto 1.171/1994) ============================
  'cid-2': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Âmbito e conceito de servidor: quem o Código alcança',
        body: 'O Decreto nº 1.171/1994 aprova o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal — alcança, portanto, a Administração direta, autárquica e fundacional federal, incluído o Banco Central. O conceito de servidor público para fins do Código é amplo: toda pessoa que, por força de lei, contrato ou qualquer ato jurídico, preste serviços de natureza permanente, temporária ou excepcional, ainda que sem retribuição financeira, desde que ligada direta ou indiretamente a qualquer órgão do Poder Executivo. Estagiário, terceirizado em função pública e agente honorífico não escapam pelo rótulo do vínculo.\n\nO Código se organiza no Anexo do decreto: Seção I, regras deontológicas (incisos I a XIII); Seção II, dos principais deveres do servidor (XIV) e das vedações (XV); Seção III, das Comissões de Ética (XVI a XXV). A leitura de prova é quase literal: a FGV transcreve um inciso, troca um verbo ou um sujeito, e pergunta se está de acordo com o decreto. Quem estudou o texto reconhece a troca; quem estudou só o "espírito" cai nela.',
        keyPoints: [
          'Âmbito: Poder Executivo Federal (direta, autarquias e fundações) — BCB incluído.',
          'Servidor, para o Código, inclui quem presta serviço ainda que temporário ou sem retribuição.',
          'Estrutura: I–XIII deontologia; XIV deveres; XV vedações; XVI–XXV Comissões de Ética.',
        ],
      },
      {
        heading: 'Seção I — Regras deontológicas: dignidade, decoro e o bem comum',
        body: 'As regras deontológicas são os fundamentos. O inciso I amarra dignidade, decoro, zelo, eficácia e consciência dos princípios morais como norte do servidor, que deve decidir entre o honesto e o desonesto mirando o bem comum — e não apenas entre o legal e o ilegal (inciso III), eco direto do que vimos em cid-1. O servidor não pode desprezar o elemento ético de sua conduta (II), nem deixar de tratar com respeito a hierarquia sem que isso signifique temor de representar contra comprometimento indevido da estrutura (VIII).\n\nDois incisos têm sabor inconfundível e caem com frequência. O X: deixar qualquer pessoa à espera de solução que compete ao setor em que exerça suas funções, permitindo a formação de longas filas ou qualquer outra espécie de atraso na prestação do serviço, caracteriza grave dano moral aos usuários. O XI: o trabalho desenvolvido pelo servidor perante a comunidade deve ser entendido como acréscimo ao seu próprio bem-estar, já que, como cidadão, o êxito desse trabalho pode ser considerado seu maior patrimônio. E o XIII fecha com a vedação de usar o cargo para fins estranhos ao interesse público, ainda que observadas as formalidades legais e sem violação expressa de lei.',
        keyPoints: [
          'Decidir entre honesto e desonesto, não só entre legal e ilegal (III).',
          'Fila e espera indevida = grave dano moral aos usuários (X).',
          'Formalidade legal não salva desvio de finalidade (XIII).',
        ],
      },
      {
        heading: 'Seção II — Deveres do servidor (XIV): a lista que a FGV cobra por letra',
        body: 'O inciso XIV enumera deveres fundamentais, de a a v. Entre os mais cobrados: desempenhar a tempo as atribuições do cargo (a); ser probo, reto, leal e justo, demonstrando integridade (c); tratar cuidadosamente os usuários, aperfeiçoando o processo de comunicação e contato com o público (e); ter respeito à hierarquia, sem temor de representar contra comprometimento indevido (h, em diálogo com o inciso VIII); manter limpo e em perfeita ordem o local de trabalho (i); resistir a pressões de superiores hierárquicos, de contratantes ou de quem quer que seja que vise obter favores, benesses ou vantagens indevidas (j); comunicar imediatamente aos superiores todo e qualquer ato ou fato contrário ao interesse público (m).\n\nCompletam o quadro deveres como zelar pela economia do material e conservação do patrimônio público (l), apresentar-se ao trabalho com vestimentas adequadas (p), manter-se atualizado com as instruções e normas de serviço (q), facilitar a fiscalização de todos os atos ou serviços por quem de direito (s) e exercer com estrita moderação as prerrogativas funcionais, abstendo-se de fazê-lo contrariamente aos legítimos interesses dos usuários e da Administração (t). Note o desenho: deveres misturam técnica, trato com o público e resistência a pressões — ética aqui é conduta diária, não discurso.',
        keyPoints: [
          'Resistir a pressões por favores e vantagens indevidas, venham de onde vierem (XIV, j).',
          'Comunicar aos superiores ato ou fato contrário ao interesse público (XIV, m).',
          'Facilitar a fiscalização e tratar bem o usuário também são deveres expressos.',
        ],
      },
      {
        heading: 'Seção II — Vedações (XV): o que é proibido, sem rodeio',
        body: 'O inciso XV lista o que é vedado ao servidor público. Destaques de prova: usar o cargo ou função, facilidades, amizades, tempo, posição e influências para obter qualquer favorecimento para si ou para outrem (a); prejudicar deliberadamente a reputação de outros servidores ou de cidadãos (b); ser, em função do seu espírito de solidariedade, conivente com erro ou infração a este Código (c); usar artifícios para procrastinar ou dificultar o exercício regular de direito por qualquer pessoa (d); deixar de utilizar os avanços técnicos e científicos ao seu alcance para atendimento do seu mister (e); permitir que perseguições, simpatias, antipatias, caprichos, paixões ou interesses de ordem pessoal interfiram no trato com o público ou com colegas (f).\n\nSeguem-se vedações de enorme repercussão prática: retirar da repartição pública, sem estar legalmente autorizado, qualquer documento, livro ou bem pertencente ao patrimônio público (g); apresentar-se embriagado no serviço ou fora dele habitualmente (n) — note que a embriaguez habitual fora do serviço também é vedada; exercer atividade profissional aética ou ligar o nome a empreendimentos de cunho duvidoso (o); e iludir ou tentar iludir qualquer pessoa que necessite do atendimento em serviços públicos (p). Solidariedade com o erro alheio, portanto, não é virtude: é vedação expressa.',
        keyPoints: [
          'Conivência com erro ou infração ao Código é vedada (XV, c) — "espírito de corpo" não protege.',
          'Embriaguez habitual fora do serviço também é vedada (XV, n).',
          'Perseguição e simpatia pessoal no trato com o público: vedadas (XV, f).',
        ],
        codeBlock: `DECRETO 1.171/1994 — ESQUELETO DE PROVA:
I–XIII ... regras deontológicas (fundamentos)
XIV ...... deveres (a–v): probidade, zelo, resistir a pressões
XV ....... vedações (a–p): favorecimento, conivência, embriaguez
XVI–XXV .. Comissões de Ética; pena única: CENSURA`,
      },
      {
        heading: 'Seção III — Comissões de Ética e a pena exclusiva de censura',
        body: 'Cada órgão e entidade do Executivo federal deve constituir Comissão de Ética, encarregada de orientar e aconselhar sobre a ética profissional do servidor, no tratamento com as pessoas e com o patrimônio público, e de conhecer concretamente de imputação ou de procedimento suscetível de censura. A comissão apura conduta em tese contrária ao Código, assegurada a ampla defesa, e pode aplicar uma única penalidade: a censura, registrada nos assentamentos funcionais do servidor. Não aplica advertência, suspensão, multa nem demissão — essas são penas do regime disciplinar da Lei nº 8.112/1990 (cid-3), aplicadas por outra via.\n\nDetalhes que a FGV adora: o parecer de censura deve ser assinado por todos os integrantes da Comissão e fundamentado, com ciência do faltoso; qualquer cidadão, agente público, pessoa jurídica ou associação pode provocar a atuação da Comissão, representando sobre fato que repute contrário ao Código; e a Comissão também atua preventivamente, orientando e promovendo a ética no órgão. O Sistema de Gestão da Ética do Poder Executivo Federal, instituído pelo Decreto nº 6.029/2007, organiza essa rede de comissões sob coordenação da Comissão de Ética Pública. Ética e disciplina são trilhas distintas que podem correr em paralelo sobre o mesmo fato.',
        keyPoints: [
          'Pena exclusiva da Comissão de Ética: censura, nos assentamentos funcionais.',
          'Parecer de censura assinado por todos os integrantes, com ampla defesa.',
          'Qualquer cidadão pode representar à Comissão; ela também orienta e previne.',
        ],
        callout: 'Se a alternativa diz que a Comissão de Ética "suspendeu" ou "advertiu" o servidor, está errada: ela só censura. Advertência e suspensão são da Lei 8.112.',
      },
    ],
    glossary: [
      { term: 'Regra deontológica', definition: 'Norma de dever profissional que fundamenta a conduta; no Código, os incisos I a XIII da Seção I.' },
      { term: 'Censura', definition: 'Única penalidade aplicável pela Comissão de Ética, registrada nos assentamentos funcionais do servidor.' },
      { term: 'Comissão de Ética', definition: 'Colegiado do órgão que orienta sobre ética profissional e apura condutas contrárias ao Código, podendo censurar.' },
      { term: 'Conivência', definition: 'Omissão solidária diante de erro ou infração alheia; vedada expressamente pelo inciso XV, c.' },
      { term: 'Decoro', definition: 'Conduta digna e respeitável no exercício da função, exigida desde o inciso I do Código.' },
    ],
    concreteExample: {
      title: 'FGV — o colega que "só ajudava" segurando processos',
      scenario: 'Um servidor retém deliberadamente processos de um cidadão com quem antipatiza, enquanto acelera os de amigos. Colegas percebem, mas nada dizem por espírito de equipe. Um cidadão representa à Comissão de Ética, que, após apuração com ampla defesa, decide aplicar suspensão de 10 dias. Aponte os acertos e o erro.',
      resolution: 'A conduta viola vedações expressas: permitir que antipatias e interesses pessoais interfiram no trato com o público (XV, f), usar artifícios para dificultar o exercício regular de direito (XV, d) e favorecer outrem com o cargo (XV, a); deixar o cidadão à espera ainda configura o grave dano moral do inciso X. Os colegas que silenciaram foram coniventes, o que o XV, c veda — solidariedade não ampara infração. O cidadão podia, sim, representar à Comissão. O erro está na pena: a Comissão de Ética só pode aplicar censura, registrada nos assentamentos; suspensão é penalidade disciplinar da Lei nº 8.112/1990, dependente de processo disciplinar próprio.',
    },
    trap: 'A Comissão de Ética só aplica censura — nunca advertência, suspensão ou demissão — e o parecer precisa da assinatura de todos os integrantes. Outra troca comum: dizer que embriaguez só é vedada no serviço; o Código veda também a habitual fora dele.',
    activities: [
      {
        id: 'deep-cid2-1', type: 'quiz',
        prompt: 'De acordo com o Decreto nº 1.171/1994, a penalidade aplicável pela Comissão de Ética é:',
        options: [
          'Censura, registrada nos assentamentos funcionais.',
          'Suspensão de até 30 dias.',
          'Advertência por escrito.',
          'Multa proporcional à remuneração.',
        ],
        correctIndex: 0,
        feedback: 'A Comissão de Ética tem uma única pena ao seu alcance: a censura, com registro nos assentamentos funcionais. Advertência, suspensão e multa pertencem ao regime disciplinar da Lei nº 8.112/1990 e exigem processo próprio.',
      },
      {
        id: 'deep-cid2-2', type: 'quiz',
        prompt: 'Segundo a Seção I do Código de Ética, deixar pessoas à espera de solução, permitindo longas filas e atraso na prestação do serviço, caracteriza:',
        options: [
          'Grave dano moral aos usuários dos serviços públicos.',
          'Mera ineficiência administrativa, sem conteúdo ético.',
          'Exercício regular do poder hierárquico.',
          'Infração apenas se houver cobrança de vantagem.',
        ],
        correctIndex: 0,
        feedback: 'É a redação do inciso X das regras deontológicas: a espera indevida e a fila evitável são grave dano moral aos usuários. O Código trata o tempo do cidadão como bem ético, independentemente de vantagem cobrada.',
      },
      {
        id: 'deep-cid2-3', type: 'caso_pratico',
        prompt: 'Um servidor percebe que o colega retira documentos da repartição sem autorização, mas nada comunica, por solidariedade à equipe. Sua conduta:',
        options: [
          'É elogiável, pois lealdade ao colega é dever do Código.',
          'É neutra, pois ele não participou da retirada.',
          'Viola o Código: é vedado ser conivente com erro ou infração, e é dever comunicar fato contrário ao interesse público.',
          'Só seria infração se ele recebesse parte do benefício.',
        ],
        correctIndex: 2,
        feedback: 'O inciso XV, c veda a conivência com erro ou infração a pretexto de solidariedade, e o dever do XIV, m manda comunicar aos superiores fato contrário ao interesse público. Omitir-se, aqui, é a própria infração ética.',
      },
      {
        id: 'deep-cid2-4', type: 'quiz',
        prompt: 'Para os fins do Código de Ética do Decreto nº 1.171/1994, considera-se servidor público:',
        options: [
          'Apenas o ocupante de cargo efetivo aprovado em concurso.',
          'Quem presta serviços de natureza permanente, temporária ou excepcional ao Executivo federal, ainda que sem retribuição.',
          'Somente ocupantes de cargo em comissão.',
          'Apenas servidores do Poder Judiciário federal.',
        ],
        correctIndex: 1,
        feedback: 'O conceito do Código é amplo e funcional: alcança quem presta serviços ao Poder Executivo, mesmo temporariamente ou sem remuneração. Não se limita a efetivos nem a comissionados, e o âmbito é o Executivo federal.',
      },
    ],
  },

  // ============================ CID-3 (Lei 8.112/1990) ============================
  'cid-3': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Deveres (art. 116) e proibições (art. 117): o mapa das condutas',
        body: 'O regime disciplinar da Lei nº 8.112/1990 começa nos deveres do art. 116: exercer com zelo e dedicação as atribuições do cargo, ser leal às instituições, observar normas legais e regulamentares, cumprir ordens superiores exceto quando manifestamente ilegais, atender com presteza o público, levar ao conhecimento da autoridade superior irregularidades de que tiver ciência, zelar pela economia do material e conservação do patrimônio, guardar sigilo sobre assunto da repartição e manter conduta compatível com a moralidade administrativa. Ordem manifestamente ilegal, portanto, não se cumpre — e o subordinado que a cumpre não se exime alegando obediência.\n\nAs proibições do art. 117 são o espelho sancionável: ausentar-se do serviço sem prévia autorização (I), retirar documento ou objeto da repartição sem anuência (II), recusar fé a documentos públicos (III), opor resistência injustificada ao andamento de documento ou processo (IV), valer-se do cargo para lograr proveito pessoal ou de outrem (IX), participar de gerência ou administração de sociedade privada (X — permitido ser cotista ou acionista, sem gerir), atuar como procurador junto a repartições públicas salvo em benefício de parentes até segundo grau e cônjuge/companheiro (XI), receber propina, comissão, presente ou vantagem em razão das atribuições (XII), revelar segredo conhecido em razão do cargo (XIII) e exercer quaisquer atividades incompatíveis com o cargo ou com o horário de trabalho (XVIII), entre outras.',
        keyPoints: [
          'Ordem manifestamente ilegal não deve ser cumprida (art. 116, IV).',
          'Gerir empresa privada é proibido; ser cotista/acionista, permitido (art. 117, X).',
          'Receber presente/vantagem em razão do cargo é proibição expressa (art. 117, XII).',
        ],
      },
      {
        heading: 'Acumulação de cargos (arts. 118 a 120): exceção constitucional, rito sumário',
        body: 'A regra é a vedação de acumular cargos, empregos e funções públicas remunerados. As exceções constitucionais, sempre com compatibilidade de horários, são: dois cargos de professor; um cargo de professor com outro técnico ou científico; e dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas. Fora dessas hipóteses, a acumulação é ilegal ainda que os horários "caibam" — compatibilidade é condição necessária, não suficiente. A vedação alcança também proventos de aposentadoria com remuneração de cargo, ressalvadas as hipóteses constitucionais e os cargos em comissão.\n\nDetectada acumulação ilegal, o art. 133 prevê rito sumário: notifica-se o servidor para optar por um dos cargos no prazo de 10 dias. Se optar no prazo, presume-se a boa-fé e ele é exonerado do outro cargo, sem penalidade. Se ficar omisso ou comprovada a má-fé, instaura-se processo disciplinar sumário que pode culminar em demissão, destituição ou cassação, conforme o vínculo. A boa-fé, aqui, tem efeito prático mensurável: optar a tempo salva o servidor da punição.',
        keyPoints: [
          'Exceções: 2 de professor; professor + técnico/científico; 2 de saúde regulamentada — sempre com horários compatíveis.',
          'Compatibilidade de horários sozinha não autoriza acumular fora das exceções.',
          'Rito sumário (art. 133): optar em 10 dias = boa-fé presumida e exoneração do outro; má-fé = demissão.',
        ],
      },
      {
        heading: 'Responsabilidades (arts. 121 a 126): três esferas, uma comunicação excepcional',
        body: 'O servidor responde civil, penal e administrativamente pelo exercício irregular de suas atribuições (art. 121). As sanções das três esferas podem cumular-se, pois são independentes (art. 125): o mesmo fato pode gerar demissão, condenação criminal e obrigação de indenizar. A responsabilidade civil decorre de ato omissivo ou comissivo, doloso ou culposo, que resulte em prejuízo ao erário ou a terceiros (art. 122); a penal abrange crimes e contravenções imputados ao servidor nessa qualidade (art. 123); a administrativa resulta de ato omissivo ou comissivo praticado no desempenho do cargo ou função (art. 124).\n\nA comunicação entre esferas é a exceção famosa do art. 126: a absolvição criminal só afasta a responsabilidade administrativa quando negar a existência do fato ou a autoria. Absolvido por falta de provas, por atipicidade penal ou por prescrição criminal, o servidor continua respondendo administrativamente pelo mesmo fato, pois a falta administrativa pode existir sem crime. É a pergunta mais repetida do tema: troque o fundamento da absolvição e muda a resposta.',
        keyPoints: [
          'Esferas civil, penal e administrativa são independentes e cumuláveis (art. 125).',
          'Art. 126: só a absolvição que nega fato ou autoria afasta a punição administrativa.',
          'Falta de provas no crime não impede demissão administrativa pelo mesmo fato.',
        ],
      },
      {
        heading: 'Penalidades (arts. 127 a 137): advertência, suspensão, demissão e cia.',
        body: 'O art. 127 lista as penalidades disciplinares: advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e destituição de função comissionada. A aplicação considera natureza e gravidade da infração, danos ao serviço, circunstâncias agravantes/atenuantes e antecedentes (art. 128) — dosimetria, não automatismo, embora nas hipóteses de demissão do art. 132 a jurisprudência do STJ (Súmula 650) negue discricionariedade para aplicar pena menor quando a falta grave está caracterizada.\n\nAdvertência, sempre por escrito (art. 129), pune inobservância de dever funcional e violação das proibições dos incisos I a VIII e XIX do art. 117, quando não couber pena maior. Suspensão, de até 90 dias (art. 130), pune reincidência em falta de advertência e demais violações que não tipifiquem demissão; pode ser convertida em multa de 50% da remuneração por dia de trabalho, permanecendo o servidor em serviço. Demissão (art. 132) pune, entre outros: crime contra a Administração Pública, abandono de cargo (ausência intencional por mais de 30 dias consecutivos), inassiduidade habitual (60 dias de falta injustificada, interpolados, em 12 meses), improbidade administrativa, corrupção, revelação de segredo e acumulação ilegal. Os registros de advertência e suspensão são cancelados após 3 e 5 anos de efetivo exercício sem nova infração, respectivamente (art. 131), sem efeitos retroativos.',
        keyPoints: [
          'Advertência escrita; suspensão até 90 dias (conversível em multa de 50%/dia); demissão nas hipóteses do art. 132.',
          'Abandono: mais de 30 dias consecutivos. Inassiduidade habitual: 60 dias interpolados em 12 meses.',
          'Cancelamento de registro: advertência em 3 anos; suspensão em 5 anos (art. 131).',
        ],
        codeBlock: `PENALIDADES — LEI 8.112/1990:
Advertência (129) .. escrita; deveres e art. 117, I–VIII e XIX
Suspensão (130) .... até 90 dias; ou multa de 50%/dia trabalhando
Demissão (132) ..... crime contra a Adm., abandono, improbidade,
                     corrupção, segredo, acumulação ilegal...
Cancelamento (131) . advertência 3 anos | suspensão 5 anos
Prescrição (142) ... advertência 180d | suspensão 2a | demissão 5a`,
      },
      {
        heading: 'Prescrição e processo (arts. 142 a 182): prazos que decidem a questão',
        body: 'A ação disciplinar prescreve em 5 anos para infrações puníveis com demissão, cassação ou destituição; em 2 anos para suspensão; e em 180 dias para advertência (art. 142). O prazo começa a correr da data em que o fato se tornou conhecido pela autoridade competente para instaurar o processo — não da data do fato. Se a infração também constituir crime, a prescrição disciplinar segue o prazo da lei penal. A abertura de sindicância ou a instauração de processo disciplinar interrompe a prescrição até a decisão final da autoridade julgadora, respeitado o limite construído pela jurisprudência: a interrupção dura até 140 dias (prazo legal do PAD de 60, prorrogável por igual período, mais 20 para julgamento), após o que o prazo volta a correr por inteiro (Súmula 635/STJ).\n\nNo processo, garantem-se contraditório e ampla defesa; a Súmula Vinculante nº 5 do STF esclarece que a falta de defesa técnica por advogado no PAD não ofende a Constituição. Sindicância pode resultar em arquivamento, advertência ou suspensão de até 30 dias; penas maiores exigem PAD. Denúncia anônima pode embasar instauração, desde que motivada e precedida de investigação preliminar (Súmula 611/STJ), e prova emprestada do juízo criminal é admitida com autorização judicial e respeito ao contraditório (Súmula 591/STJ).',
        keyPoints: [
          'Prescrição: 5 anos (demissão), 2 anos (suspensão), 180 dias (advertência), do conhecimento do fato.',
          'Fato que também é crime: prescrição disciplinar segue o prazo penal.',
          'SV 5/STF: advogado no PAD é facultativo; sua ausência não anula o processo.',
        ],
      },
    ],
    glossary: [
      { term: 'Abandono de cargo', definition: 'Ausência intencional ao serviço por mais de 30 dias consecutivos, hipótese de demissão (arts. 132, II, e 138).' },
      { term: 'Inassiduidade habitual', definition: 'Falta injustificada por 60 dias, interpolados, num período de 12 meses (art. 139).' },
      { term: 'Cassação de aposentadoria', definition: 'Penalidade que atinge o inativo que praticou, em atividade, falta punível com demissão (art. 134).' },
      { term: 'Prescrição disciplinar', definition: 'Perda do direito de punir pelo decurso do prazo do art. 142, contado do conhecimento do fato.' },
      { term: 'PAD', definition: 'Processo administrativo disciplinar, com contraditório e ampla defesa, exigido para penas mais graves.' },
    ],
    concreteExample: {
      title: 'FGV — absolvido no crime, demitido no administrativo',
      scenario: 'Servidor acusado de revelar segredo da repartição é absolvido no processo criminal por insuficiência de provas. No PAD, sem advogado constituído, a comissão comprova a revelação e a autoridade aplica demissão. O servidor alega nulidade pela ausência de advogado e impossibilidade de punição após a absolvição. Quem tem razão?',
      resolution: 'A Administração. Revelação de segredo conhecido em razão do cargo é proibição do art. 117, XIII, e hipótese de demissão do art. 132. A absolvição criminal por falta de provas não afasta a responsabilidade administrativa: pelo art. 126, só a absolvição que nega a existência do fato ou a autoria comunica esse efeito. E a ausência de advogado não anula o PAD, conforme a Súmula Vinculante nº 5 do STF — defesa técnica é facultativa no processo disciplinar, desde que assegurados contraditório e ampla defesa ao próprio servidor. Se a absolvição tivesse declarado que o fato não existiu, aí sim a demissão cairia.',
    },
    trap: 'Três números trocados derrubam o candidato: abandono é mais de 30 dias consecutivos (não 60); inassiduidade é 60 interpolados em 12 meses; prescrição conta do conhecimento do fato (não da ocorrência). E absolvição por falta de provas não barra a punição administrativa.',
    activities: [
      {
        id: 'deep-cid3-1', type: 'quiz',
        prompt: 'A ação disciplinar para infração punível com suspensão, que não constitui crime, prescreve em:',
        options: [
          '180 dias da ocorrência do fato.',
          '2 anos da ocorrência do fato, ainda que desconhecido.',
          '5 anos da posse do servidor.',
          '2 anos da data em que o fato se tornou conhecido da autoridade.',
        ],
        correctIndex: 3,
        feedback: 'Art. 142, II e § 1º: suspensão prescreve em 2 anos, contados do conhecimento do fato pela autoridade competente — não da ocorrência. Advertência prescreve em 180 dias e demissão em 5 anos, pelo mesmo marco inicial.',
      },
      {
        id: 'deep-cid3-2', type: 'caso_pratico',
        prompt: 'Servidora acumula dois cargos efetivos fora das exceções constitucionais. Notificada no rito sumário, opta por um deles no quinto dia. A consequência é:',
        options: [
          'Demissão de ambos os cargos por acumulação ilegal.',
          'Suspensão de 90 dias e manutenção dos dois cargos.',
          'Presunção de boa-fé, com exoneração do cargo não escolhido, sem penalidade.',
          'Advertência escrita e opção renovada a cada ano.',
        ],
        correctIndex: 2,
        feedback: 'No rito sumário do art. 133, optar em até 10 dias presume boa-fé: exonera-se do outro cargo sem punição. Demissão aparece quando há omissão ou má-fé comprovada, hipótese diversa da narrada.',
      },
      {
        id: 'deep-cid3-3', type: 'quiz',
        prompt: 'Configura abandono de cargo, punível com demissão:',
        options: [
          '60 dias de falta interpolados em 12 meses.',
          'Ausência intencional ao serviço por mais de 30 dias consecutivos.',
          'Três atrasos injustificados no mesmo mês.',
          'Ausência de 15 dias com atestado médico.',
        ],
        correctIndex: 1,
        feedback: 'Abandono exige ausência intencional por mais de 30 dias consecutivos (art. 138). Sessenta dias interpolados em 12 meses configuram inassiduidade habitual (art. 139) — também demissão, mas por outra hipótese.',
      },
      {
        id: 'deep-cid3-4', type: 'quiz',
        prompt: 'Sobre a relação entre as esferas de responsabilidade do servidor, é correto afirmar:',
        options: [
          'A absolvição criminal sempre impede a punição administrativa.',
          'As sanções civil, penal e administrativa são independentes e podem cumular-se, salvo absolvição criminal que negue fato ou autoria.',
          'Punido administrativamente, o servidor não pode responder civilmente.',
          'A esfera administrativa depende de condenação criminal prévia.',
        ],
        correctIndex: 1,
        feedback: 'Arts. 125 e 126: independência e cumulação são a regra; a única comunicação é a absolvição criminal que nega a existência do fato ou a autoria, que então afasta a responsabilidade administrativa pelo mesmo fato.',
      },
    ],
  },

  // ============================ CID-4 (Lei 8.429/1992) ============================
  'cid-4': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Disposições gerais pós-Lei 14.230/2021: dolo específico e fim da culpa',
        body: 'A Lei nº 8.429/1992 (Lei de Improbidade Administrativa, LIA), profundamente alterada pela Lei nº 14.230/2021, sanciona atos que atentam contra a probidade na organização do Estado e no exercício de suas funções. A mudança estrutural da reforma: só há improbidade dolosa. O art. 1º, §§ 1º e 2º, exige dolo específico — vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11. Mera voluntariedade do ato, erro de gestão ou divergência interpretativa razoável sobre a lei não configuram improbidade (§ 8º). A antiga improbidade culposa do art. 10 foi extinta.\n\nA ação de improbidade tem natureza cível sancionatória especial: não é ação penal nem processo administrativo, embora o mesmo fato possa gerar, em paralelo, crime e demissão. Sujeito ativo típico é o agente público — conceito amplo, que abrange quem exerce, ainda que transitoriamente ou sem remuneração, mandato, cargo, emprego ou função pública. O particular só responde se induzir ou concorrer dolosamente com o agente público (art. 3º): particular sozinho, sem agente público, não pratica improbidade. Sócios e diretores de pessoa jurídica não respondem apenas por integrarem a empresa; exige-se participação e benefício direto comprovados.',
        keyPoints: [
          'Improbidade exige dolo específico; a modalidade culposa foi extinta em 2021.',
          'Divergência interpretativa razoável não é improbidade (art. 1º, § 8º).',
          'Particular só responde concorrendo dolosamente com agente público (art. 3º).',
        ],
      },
      {
        heading: 'Art. 9º — Enriquecimento ilícito: auferir vantagem indevida',
        body: 'O art. 9º tipifica atos que importam enriquecimento ilícito: auferir qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, mandato, função, emprego ou atividade pública. O rol de incisos é exemplificativo — a lista ilustra, não esgota: receber dinheiro, bem ou vantagem para facilitar negócio, usar bens públicos em obra particular, adquirir bem por preço muito inferior ao de mercado de quem tem interesse na Administração, entre outros. O núcleo é o acréscimo patrimonial indevido ligado à função.\n\nNas sanções do art. 12, I: perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos por até 14 anos, multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o Poder Público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos. É a espécie mais grave da lei, e os tetos de 14 anos são a assinatura numérica do art. 9º — número que a FGV troca pelos 12 do art. 10 e pelos 4 do art. 11.',
        keyPoints: [
          'Art. 9º: vantagem patrimonial indevida em razão da função; rol exemplificativo.',
          'Sanções: perda dos bens acrescidos, perda da função, suspensão política e proibição de contratar por até 14 anos.',
          'Multa civil = valor do acréscimo patrimonial.',
        ],
      },
      {
        heading: 'Art. 10 — Prejuízo ao erário: dano efetivo e comprovado',
        body: 'O art. 10 tipifica atos que causam lesão ao erário: ação ou omissão dolosa que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres públicos. O rol também é exemplificativo: facilitar aquisição superfaturada, doar bem público sem formalidades, conceder benefício fiscal indevido, ordenar despesa não autorizada. Dois adjetivos decidem questões: o dano precisa ser efetivo e comprovado — prejuízo presumido ou hipotético não sustenta o art. 10 após a reforma — e a conduta precisa ser dolosa, pois a culpa saiu da lei.\n\nSanções do art. 12, II: perda dos bens ou valores acrescidos, ressarcimento integral do dano, perda da função pública, suspensão dos direitos políticos por até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar/receber benefícios por até 12 anos. Compare com o art. 9º: aqui o centro é o prejuízo público (ressarcimento integral), lá é o ganho do agente (perda do acréscimo); os tetos caem de 14 para 12 anos.',
        keyPoints: [
          'Art. 10 exige dano efetivo e comprovado ao erário, com dolo; rol exemplificativo.',
          'Sanções: ressarcimento integral, perda da função, suspensão política e proibição por até 12 anos.',
          'Multa civil = valor do dano. Prejuízo presumido não basta.',
        ],
      },
      {
        heading: 'Art. 11 — Atentado aos princípios: rol taxativo e sanções sem suspensão política',
        body: 'O art. 11 tipifica atos que atentam contra os princípios da Administração Pública, mas — atenção — seu rol é taxativo desde a reforma: só configura a espécie a conduta expressamente descrita nos incisos, como revelar fato ou circunstância sigilosa de que tem ciência em razão das atribuições, negar publicidade aos atos oficiais, frustrar o caráter concorrencial de licitação ou de processo seletivo, deixar de prestar contas quando obrigado, nomear parente em hipóteses de nepotismo previstas e praticar ato visando fim proibido em lei ou diverso do previsto na regra de competência, com desvio de finalidade. Violação genérica a princípio, sem encaixe num inciso, não é improbidade do art. 11.\n\nAs sanções são visivelmente mais leves (art. 12, III): multa civil de até 24 vezes o valor da remuneração percebida pelo agente e proibição de contratar com o Poder Público ou receber benefícios por até 4 anos. Não há suspensão de direitos políticos nem perda da função pública no art. 11 — afirmar o contrário é o erro mais cobrado do tema. Em todas as espécies, a multa pode ser aumentada até o dobro se o juiz a considerar ineficaz diante da situação econômica do réu, e as sanções são aplicadas conforme a gravidade, podendo ser cumuladas ou não.',
        keyPoints: [
          'Art. 11: rol TAXATIVO — sem inciso, sem improbidade por princípios.',
          'Sanções do art. 11: multa até 24× a remuneração e proibição de contratar até 4 anos.',
          'Art. 11 NÃO tem suspensão de direitos políticos nem perda da função pública.',
        ],
        codeBlock: `LIA — QUADRO COMPARATIVO (ART. 12, PÓS-LEI 14.230/2021):
Espécie          Rol            Susp. política  Perda função  Proibição
Art. 9º Enriq.   exemplificativo   até 14 anos      sim        até 14 anos
Art. 10 Erário   exemplificativo   até 12 anos      sim        até 12 anos
Art. 11 Princíp. TAXATIVO          NÃO TEM          NÃO TEM    até 4 anos
Multas: 9º = acréscimo | 10 = dano | 11 = até 24x remuneração`,
      },
      {
        heading: 'Prescrição, ANPC e legitimidade: o processo da improbidade',
        body: 'A pretensão de aplicar as sanções da LIA prescreve em 8 anos, contados da ocorrência do fato ou, nas infrações permanentes, do dia em que cessou a permanência (art. 23). Interrompida a prescrição — por exemplo, pelo ajuizamento da ação —, o prazo recomeça a correr pela metade, ou seja, 4 anos: é a chamada prescrição intercorrente, que pune a paralisia do processo. Não confunda com o regime da Lei 8.112 (cid-3), em que a prescrição conta do conhecimento do fato: na LIA, conta da ocorrência.\n\nA lei admite solução consensual: o Acordo de Não Persecução Civil (ANPC, art. 17-B) pode ser celebrado pelo Ministério Público ou pela pessoa jurídica interessada, antes ou durante a ação, exigindo, no mínimo, o integral ressarcimento do dano e a reversão da vantagem indevida obtida. Quanto à legitimidade ativa, o STF, nas ADIs 7.042 e 7.043, reconheceu legitimidade concorrente do Ministério Público e da pessoa jurídica lesada (União, Estado, Município, autarquia) para propor a ação e celebrar o ANPC — não é exclusividade do MP. Cidadão, isoladamente, não propõe ação de improbidade; seu instrumento é a ação popular, de outra natureza.',
        keyPoints: [
          'Prescrição das sanções: 8 anos da ocorrência do fato; intercorrente de 4 anos após interrupção.',
          'ANPC exige ressarcimento integral e reversão da vantagem indevida.',
          'Legitimidade ativa concorrente: MP e pessoa jurídica lesada (ADI 7.042/7.043).',
        ],
      },
      {
        heading: 'STF: Tema 897, Tema 1.199 e a fronteira do ressarcimento',
        body: 'Duas teses de repercussão geral organizam a jurisprudência cobrada no edital. Tema 897: são imprescritíveis as ações de ressarcimento ao erário fundadas na prática de ato doloso tipificado na Lei de Improbidade Administrativa. Ou seja, mesmo prescritas as sanções punitivas (multa, suspensão política, perda da função), o dever de devolver o dinheiro público desviado dolosamente não prescreve. A imprescritibilidade não alcança dano meramente culposo nem qualquer dívida com o Estado: é específica do ressarcimento por improbidade dolosa.\n\nTema 1.199, sobre a reforma de 2021: a revogação da improbidade culposa não retroage para desconstituir a coisa julgada nem para atingir processos em execução de condenação definitiva, mas se aplica aos processos em curso sem sentença definitiva; e o novo regime prescricional de 8 anos não retroage para fatos anteriores à Lei nº 14.230/2021, valendo para eles o regime anterior. Em prova, a sequência é: fato antigo + condenação definitiva = não se desfaz; fato antigo + processo em curso por culpa = beneficia-se do fim da culpa; sanção prescrita + desvio doloso = ressarcimento continua exigível.',
        keyPoints: [
          'Tema 897: ressarcimento ao erário por improbidade dolosa é imprescritível.',
          'Tema 1.199: fim da culpa alcança processo em curso sem coisa julgada; novo prazo de 8 anos não retroage.',
          'Sanção punitiva prescreve; devolver o que foi desviado dolosamente, não.',
        ],
        callout: 'Separe sempre os dois pedidos: punir (prescreve em 8 anos) e ressarcir o desvio doloso (imprescritível). A FGV mistura os dois na mesma alternativa.',
      },
    ],
    glossary: [
      { term: 'Dolo específico', definition: 'Vontade livre e consciente de alcançar o resultado ilícito tipificado na LIA; requisito de toda improbidade atual.' },
      { term: 'Rol taxativo', definition: 'Lista fechada de condutas: no art. 11, só é improbidade o que está expressamente nos incisos.' },
      { term: 'ANPC', definition: 'Acordo de Não Persecução Civil: solução consensual com ressarcimento integral e reversão da vantagem indevida.' },
      { term: 'Prescrição intercorrente', definition: 'Na LIA, após a interrupção, o prazo prescricional recomeça pela metade: 4 anos.' },
      { term: 'Tema 897/STF', definition: 'Tese que declara imprescritível o ressarcimento ao erário por ato doloso de improbidade.' },
    ],
    concreteExample: {
      title: 'FGV — o desvio descoberto dez anos depois',
      scenario: 'Em 2016, um gestor desviou dolosamente recursos de um convênio, enriquecendo-se. O fato só foi descoberto e a ação proposta muitos anos depois, já ultrapassado o prazo prescricional das sanções. O Ministério Público pede suspensão dos direitos políticos, multa e ressarcimento integral. O que prospera?',
      resolution: 'As sanções punitivas — suspensão dos direitos políticos, multa civil, perda da função — submetem-se à prescrição do art. 23 da LIA (8 anos da ocorrência, sem retroação do novo regime a fatos anteriores à Lei 14.230/2021, conforme o Tema 1.199/STF): prescritas, não podem ser aplicadas. Já o ressarcimento ao erário fundado em ato doloso de improbidade é imprescritível, pelo Tema 897/STF: o pedido de devolução integral prospera ainda que descoberto tardiamente. A conduta, por envolver vantagem patrimonial indevida, enquadra-se no art. 9º (enriquecimento ilícito) e, pelo prejuízo, também dialoga com o art. 10 — mas é o dolo comprovado que sustenta tanto a tipificação quanto a imprescritibilidade do ressarcimento.',
    },
    trap: 'Art. 11 tem rol taxativo e não prevê suspensão de direitos políticos nem perda da função; improbidade culposa não existe mais; e a prescrição da LIA conta da ocorrência do fato — diferente da Lei 8.112, que conta do conhecimento. Ressarcimento por desvio doloso, porém, é imprescritível.',
    activities: [
      {
        id: 'deep-cid4-1', type: 'quiz',
        prompt: 'Após a Lei nº 14.230/2021, para configurar ato de improbidade administrativa é indispensável:',
        options: [
          'Dolo específico: vontade livre e consciente de alcançar o resultado ilícito.',
          'Culpa grave do agente, ao menos.',
          'Prejuízo ao erário em qualquer espécie.',
          'Enriquecimento do agente em qualquer espécie.',
        ],
        correctIndex: 0,
        feedback: 'A reforma extinguiu a improbidade culposa e exigiu dolo específico em todas as espécies (art. 1º, §§ 1º e 2º). Prejuízo é elemento do art. 10 e enriquecimento do art. 9º, mas nenhum dos dois é exigido no art. 11.',
      },
      {
        id: 'deep-cid4-2', type: 'quiz',
        prompt: 'Sobre as sanções do art. 11 da LIA (atentado aos princípios), é correto afirmar:',
        options: [
          'Incluem suspensão dos direitos políticos por até 14 anos.',
          'Incluem perda da função pública e multa igual ao dano.',
          'Limitam-se a multa de até 24 vezes a remuneração e proibição de contratar por até 4 anos.',
          'São idênticas às do art. 10, pois o rol é exemplificativo.',
        ],
        correctIndex: 2,
        feedback: 'O art. 11 tem rol taxativo e as sanções mais leves da lei: multa até 24× a remuneração e proibição de contratar/receber benefícios por até 4 anos, sem suspensão política nem perda da função — que são marcas dos arts. 9º e 10.',
      },
      {
        id: 'deep-cid4-3', type: 'caso_pratico',
        prompt: 'Prescritas as sanções punitivas, o MP ainda cobra o ressarcimento de valores desviados dolosamente por ex-gestor. Segundo o STF:',
        options: [
          'O pedido também prescreveu, pois tudo na LIA prescreve em 8 anos.',
          'O ressarcimento por ato doloso de improbidade é imprescritível (Tema 897).',
          'O ressarcimento só é possível via ANPC.',
          'A cobrança depende de condenação criminal prévia.',
        ],
        correctIndex: 1,
        feedback: 'Tema 897/STF: ações de ressarcimento ao erário fundadas em ato doloso tipificado na LIA são imprescritíveis, ainda que as sanções punitivas tenham prescrito. ANPC é via consensual possível, não condição da cobrança.',
      },
      {
        id: 'deep-cid4-4', type: 'quiz',
        prompt: 'Quem tem legitimidade ativa para propor ação de improbidade administrativa?',
        options: [
          'Exclusivamente o Ministério Público.',
          'Qualquer cidadão, por ação popular.',
          'Apenas o Tribunal de Contas competente.',
          'O Ministério Público e a pessoa jurídica lesada, concorrentemente.',
        ],
        correctIndex: 3,
        feedback: 'Nas ADIs 7.042 e 7.043, o STF reconheceu a legitimidade concorrente e disjuntiva do MP e da pessoa jurídica interessada para a ação e para o ANPC. Cidadão usa ação popular, instrumento distinto, e TCU não é autor da ação de improbidade.',
      },
    ],
  },
};
