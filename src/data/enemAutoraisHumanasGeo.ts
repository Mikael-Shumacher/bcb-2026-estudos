import { Difficulty, Question } from '../types';

/**
 * Lote autoral ENEM — Ciências Humanas (História/Filosofia/Sociologia) e
 * Geografia, os dois gargalos do simulado completo (auditoria 2027-01-01:
 * Humanas 5 questões para 25 vagas e Geografia 5 para 20, com empréstimo
 * de 40 vagas de Português/Matemática). Questões inéditas no padrão ENEM:
 * texto-base ou situação contextualizada, comando em parágrafo próprio e
 * 5 alternativas paralelas, com interdisciplinaridade quando o tema pede.
 * A posição do gabarito rotaciona (index % 5). examInfo.contestId isola o
 * lote no ENEM (não vaza para outros concursos).
 */

type Seed = {
  id: string;
  subjectId: 'humanas_filosofia' | 'geografia_geral';
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const HUM1 = 'História Geral: Antiguidade, Idade Média, Moderna e Século XX';
const HUM2 = 'História do Brasil: Colônia, Império, República e Era Contemporânea';
const HUM3 = 'Filosofia e Sociologia: Clássicos, Ética, Política e Brasil';
const GEO1 = 'Cartografia: Escalas, Coordenadas Geográficas e Projeções';
const GEO2 = 'Regionalização do Brasil e Dinâmica Populacional';
const GEO3 = 'Biomas, Domínios Morfoclimáticos, Climas e Hidrografia do Brasil';

const SEEDS: Seed[] = [
  // ---------------- HUM 1 — História Geral ----------------
  {
    id: 'enem-aut-hum-01', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'medio',
    statement: 'Na Atenas do século V antes de Cristo, os cidadãos reuniam-se na assembleia para votar leis, declarar guerra e julgar magistrados, sem representantes eleitos para decidir em seu lugar. No entanto, mulheres, pessoas escravizadas e estrangeiros residentes, que somavam a maior parte da população, não tinham direito a voto nem a ocupar cargos.\n\nA situação descrita revela que a democracia ateniense se caracterizava por:',
    correct: 'participação direta dos cidadãos nas decisões, combinada com a exclusão política de grande parte da população.',
    distractors: [
      'representação parlamentar de todos os habitantes, com voto universal e igualitário.',
      'concentração das decisões em um rei, legitimado pela assembleia apenas em tempos de guerra.',
      'participação indireta por meio de partidos políticos organizados em escala nacional.',
      'igualdade política plena, pois a cidadania era concedida a quem residisse na cidade.',
    ],
    explanation: 'A democracia ateniense era direta: o cidadão votava pessoalmente na assembleia (Eclésia), sem deputados. Mas a cidadania era restrita a homens livres filhos de atenienses; mulheres, escravizados e metecos (estrangeiros residentes) ficavam fora. A pegadinha é projetar no passado o voto universal moderno: participação ampla dos cidadãos convivia com exclusão majoritária da população.',
  },
  {
    id: 'enem-aut-hum-02', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'facil',
    statement: 'Na Europa medieval, um senhor cedia terras a um vassalo em troca de fidelidade e serviço militar, enquanto camponeses servos trabalhavam nos lotes do senhorio, pagavam tributos em produtos e dias de trabalho e não podiam abandonar a terra sem autorização.\n\nEssas relações expressam uma organização social marcada por:',
    correct: 'descentralização do poder político e vínculos pessoais de dependência ligados à posse da terra.',
    distractors: [
      'centralização monárquica e igualdade jurídica entre senhores e camponeses.',
      'trabalho assalariado livre e circulação de mercadorias em mercados nacionais.',
      'propriedade coletiva da terra e ausência de hierarquia entre os grupos sociais.',
      'separação completa entre poder religioso e poder político nos senhorios.',
    ],
    explanation: 'O feudalismo combinava fragmentação política (cada senhor governava seu feudo) com laços pessoais: suserania e vassalagem entre nobres e servidão dos camponeses, presos à terra e a obrigações como corveia e talha. Não havia Estado central forte, salário generalizado nem igualdade jurídica; a terra era a base da riqueza e do poder.',
  },
  {
    id: 'enem-aut-hum-03', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'medio',
    statement: 'A partir do século XV, a difusão da imprensa de tipos móveis barateou os livros e multiplicou a circulação de textos clássicos gregos e romanos. Escritores e artistas passaram a valorizar a razão, a observação da natureza e a capacidade humana de conhecer e criar, sem abandonar necessariamente a fé cristã.\n\nO movimento cultural descrito é o:',
    correct: 'humanismo renascentista, que recolocou o ser humano e a cultura clássica no centro das reflexões.',
    distractors: [
      'escolástica medieval, que subordinava toda investigação às verdades reveladas.',
      'iluminismo setecentista, que defendia a separação entre Igreja e Estado.',
      'romantismo oitocentista, que exaltava a emoção contra a razão e a ciência.',
      'positivismo republicano, que propunha governar a sociedade por leis científicas.',
    ],
    explanation: 'Humanismo e Renascimento (séculos XV-XVI) retomaram a Antiguidade clássica e afirmaram a dignidade e a autonomia intelectual humanas, impulsionados pela imprensa de Gutenberg. A pegadinha cronológica é trocar pelo Iluminismo, que é do século XVIII e critica a Igreja e o absolutismo com outra pauta; a escolástica é justamente o modelo medieval anterior.',
  },
  {
    id: 'enem-aut-hum-04', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'medio',
    statement: 'Em 1517, um monge alemão afixou teses criticando a venda de indulgências, isto é, de documentos que prometiam reduzir penas espirituais em troca de doações. Suas ideias, impressas e traduzidas, espalharam-se rapidamente e foram acolhidas por príncipes interessados em reduzir a influência política e econômica de Roma em seus territórios.\n\nO episódio está na origem de um processo que resultou:',
    correct: 'na Reforma Protestante e na fragmentação da unidade cristã da Europa ocidental.',
    distractors: [
      'na Contrarreforma imediata, com a extinção das ordens religiosas católicas.',
      'na unificação política da Alemanha sob o comando direto do papa.',
      'no fim das guerras religiosas europeias ainda no século XVI.',
      'na adoção do latim como única língua permitida nas celebrações cristãs.',
    ],
    explanation: 'As 95 Teses de Lutero desencadearam a Reforma: novas igrejas (luterana, calvinista, anglicana) romperam com Roma, e a Europa ocidental deixou de ter uma só cristandade. A imprensa acelerou a difusão, e príncipes apoiaram a ruptura também por interesses políticos e fiscais. A Contrarreforma foi a reação católica posterior, não o resultado imediato do episódio.',
  },
  {
    id: 'enem-aut-hum-05', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'medio',
    statement: 'Na Inglaterra do século XVIII, leis de cercamento transformaram terras de uso comum em propriedades privadas cercadas. Muitos camponeses perderam o acesso a pastagens e lenha, migraram para cidades em crescimento e passaram a trabalhar em fábricas com jornadas longas, disciplina rígida e salários baixos, inclusive mulheres e crianças.\n\nA relação entre cercamentos e industrialização evidenciada no texto é a de que:',
    correct: 'a expropriação camponesa forneceu mão de obra abundante e barata para as fábricas urbanas.',
    distractors: [
      'os cercamentos preservaram a agricultura familiar e frearam a migração para as cidades.',
      'as fábricas surgiram no campo para empregar camponeses sem afastá-los de suas terras.',
      'a industrialização eliminou de imediato o trabalho infantil e reduziu as jornadas.',
      'os salários fabris elevados atraíram nobres arruinados para o trabalho manual.',
    ],
    explanation: 'Os enclosures expulsaram camponeses das terras comunais, criando um exército de trabalhadores sem meios próprios de subsistência, obrigados a vender sua força de trabalho nas cidades fabris. É a ligação clássica entre acumulação de terra, urbanização e oferta de mão de obra barata; as melhorias trabalhistas só vieram depois, com lutas e legislação fabril.',
  },
  {
    id: 'enem-aut-hum-06', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'dificil',
    statement: 'Entre 1884 e 1885, representantes de potências europeias reuniram-se em Berlim para definir regras de ocupação da África, sem a presença de governantes africanos. Nas décadas seguintes, fronteiras coloniais foram traçadas com réguas sobre mapas, dividindo povos e reunindo grupos rivais sob a mesma administração.\n\nUma consequência de longo prazo desse processo foi:',
    correct: 'a formação de Estados africanos com fronteiras artificiais, fonte de conflitos internos após as independências.',
    distractors: [
      'a preservação integral das organizações políticas africanas anteriores à colonização.',
      'a integração econômica igualitária entre metrópoles europeias e colônias africanas.',
      'a proibição definitiva da exploração de recursos minerais africanos por europeus.',
      'a unificação política do continente africano em um único Estado soberano.',
    ],
    explanation: 'A Conferência de Berlim legitimou a partilha imperialista da África. As fronteiras desenhadas segundo interesses europeus ignoraram etnias, línguas e rotas tradicionais; herdadas pelos países independentes no século XX, elas alimentaram disputas territoriais e conflitos internos. Não houve preservação das estruturas locais nem relação igualitária: a colonização foi exploração e dominação.',
  },
  {
    id: 'enem-aut-hum-07', subjectId: 'humanas_filosofia', topicId: 'hum-1', topicTitle: HUM1, difficulty: 'medio',
    statement: 'Após a Segunda Guerra Mundial, Estados Unidos e União Soviética evitaram o confronto militar direto, mas disputaram influência por meio de alianças militares, corrida armamentista e espacial, propaganda ideológica e apoio a lados opostos em guerras como as da Coreia e do Vietnã.\n\nEssa forma de disputa, conhecida como Guerra Fria, caracterizava-se por:',
    correct: 'rivalidade global entre dois blocos, com conflitos indiretos e ameaça permanente de guerra nuclear.',
    distractors: [
      'cooperação militar permanente entre as superpotências contra um inimigo comum europeu.',
      'ausência de disputas ideológicas, pois ambos defendiam o mesmo modelo econômico.',
      'confronto direto e contínuo entre exércitos americanos e soviéticos na Europa.',
      'isolamento completo dos dois países, sem alianças nem intervenção em outros territórios.',
    ],
    explanation: 'Na Guerra Fria (1947-1991), o mundo bipolar dividiu-se entre bloco capitalista e bloco socialista. O equilíbrio do terror nuclear inibiu a guerra direta entre as superpotências, deslocando o conflito para guerras por procuração, espionagem, corrida espacial e disputa ideológica. Coreia e Vietnã são exemplos clássicos desse confronto indireto.',
  },
  // ---------------- HUM 2 — História do Brasil ----------------
  {
    id: 'enem-aut-hum-08', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'medio',
    statement: 'Durante o período escravista brasileiro, pessoas escravizadas fugiam para quilombos, negociavam folgas e roças próprias, preservavam línguas e religiões africanas, compravam alforrias e, em alguns momentos, rebelaram-se abertamente contra senhores e autoridades.\n\nEssas práticas permitem concluir que a escravidão no Brasil foi marcada por:',
    correct: 'resistência cotidiana e organizada dos escravizados, e não por passividade diante da violência.',
    distractors: [
      'aceitação pacífica do cativeiro, interrompida apenas pela ação de abolicionistas brancos.',
      'ausência de repressão, pois fugas e quilombos eram tolerados pelas autoridades coloniais.',
      'integração imediata dos africanos à sociedade, com direitos iguais aos dos colonos livres.',
      'proibição legal de qualquer forma de cultura africana, eliminada já na primeira geração.',
    ],
    explanation: 'A historiografia atual destaca a agência dos escravizados: fugas, quilombos como Palmares, revoltas, negociações e preservação cultural foram formas constantes de resistência, enfrentadas com repressão violenta. A imagem do escravizado passivo, libertado apenas pela generosidade de elites ou da princesa, apaga esse protagonismo e é a pegadinha da questão.',
  },
  {
    id: 'enem-aut-hum-09', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'medio',
    statement: 'Com a descoberta de ouro em Minas Gerais no fim do século XVII, a Coroa portuguesa apertou o controle sobre a região: criou casas de fundição, cobrou o quinto sobre o metal e, diante da queda da arrecadação, ameaçou executar a derrama, cobrança forçada dos impostos atrasados. Nesse ambiente, um grupo de letrados e proprietários conspirou contra o domínio português em 1789.\n\nO movimento mencionado, a Inconfidência Mineira, expressava principalmente:',
    correct: 'o descontentamento de elites locais com a exploração fiscal e o monopólio metropolitano.',
    distractors: [
      'um projeto popular de abolição imediata da escravidão e reforma agrária ampla.',
      'a defesa da manutenção do pacto colonial e do aumento dos impostos sobre o ouro.',
      'uma revolta de escravizados pelo fim do trabalho nas minas e nos engenhos.',
      'o apoio dos conjurados à transferência da Corte portuguesa para o Brasil.',
    ],
    explanation: 'A Inconfidência Mineira reuniu membros da elite letrada e proprietária, endividados e revoltados com o quinto, a derrama e as restrições metropolitanas; inspiravam-se no Iluminismo e na independência dos Estados Unidos. Não era movimento popular nem abolicionista: a escravidão não estava no centro do projeto, e a repressão executou Tiradentes como exemplo.',
  },
  {
    id: 'enem-aut-hum-10', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'dificil',
    statement: 'Em 1822, o Brasil separou-se de Portugal mantendo a monarquia, a escravidão, a grande propriedade rural e o poder das elites agrárias. O imperador era o próprio príncipe herdeiro português, e a Constituição de 1824 concentrou poderes em suas mãos por meio do Poder Moderador.\n\nEssas características permitem caracterizar a Independência brasileira como um processo de:',
    correct: 'ruptura política com a metrópole combinada com forte continuidade social e econômica.',
    distractors: [
      'revolução social ampla, com redistribuição de terras e fim do trabalho escravizado.',
      'implantação imediata de uma república democrática com voto universal.',
      'submissão completa a Portugal, sem qualquer autonomia política do novo Estado.',
      'rompimento com as elites agrárias, substituídas por comerciantes e artesãos urbanos.',
    ],
    explanation: 'A Independência foi conduzida por elites que queriam autonomia sem perder privilégios: manteve-se a monarquia de um Bragança, a escravidão até 1888, o latifúndio e o voto censitário. Houve ruptura formal com Portugal, mas continuidade das estruturas sociais — contraste clássico com independências republicanas da América espanhola e com revoluções sociais.',
  },
  {
    id: 'enem-aut-hum-11', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'medio',
    statement: 'Considere a sequência de leis do Império brasileiro:\n\n<b>I -</b> 1850: proibição do tráfico atlântico de africanos escravizados.\n<b>II -</b> 1871: filhos de mulheres escravizadas nascem livres.\n<b>III -</b> 1885: escravizados com mais de 60 anos são libertados.\n<b>IV -</b> 1888: extinção legal da escravidão.\n\nA sequência evidencia que a abolição no Brasil ocorreu de forma:',
    correct: 'gradual e controlada pelas elites, adiando por décadas o fim definitivo da escravidão.',
    distractors: [
      'imediata e completa já em 1850, com a proibição do tráfico negreiro.',
      'imposta por uma revolução de escravizados que tomou o poder do Império.',
      'acompanhada de reforma agrária e indenização ampla aos libertos.',
      'revertida em 1889, com o restabelecimento legal do trabalho escravizado.',
    ],
    explanation: 'As leis Eusébio de Queirós (1850), do Ventre Livre (1871) e dos Sexagenários (1885) libertaram parcelas limitadas e empurraram a abolição total para 1888, estratégia gradualista das elites escravistas sob pressão inglesa, abolicionista e dos próprios escravizados. Não houve indenização aos libertos nem reforma agrária; a Lei Áurea extinguiu a escravidão sem políticas de integração.',
  },
  {
    id: 'enem-aut-hum-12', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'medio',
    statement: 'Na República Velha, chefes políticos locais controlavam eleitores pobres por meio de favores, ameaças e fraudes, garantindo votos aos candidatos indicados pelos governadores estaduais. Em troca, recebiam cargos, verbas e proteção do governo estadual, em uma rede de troca de favores que sustentava o sistema.\n\nO fenômeno descrito é conhecido como:',
    correct: 'coronelismo, baseado no voto de cabresto e na troca de favores entre elites locais e governos.',
    distractors: [
      'populismo, baseado na mobilização direta das massas urbanas por um líder carismático.',
      'tenentismo, baseado na revolta de jovens oficiais contra as oligarquias estaduais.',
      'trabalhismo, baseado na concessão de direitos sociais em troca de apoio sindical.',
      'integralismo, baseado em milícias de inspiração fascista e culto ao chefe nacional.',
    ],
    explanation: 'O coronelismo articulava coronéis (chefes locais), governadores e presidência: votos controlados (voto de cabresto, bico de pena, degola) em troca de favores e impunidade. Populismo e trabalhismo são fenômenos posteriores, ligados às massas urbanas e à Era Vargas; tenentismo foi oposição militar às oligarquias, não o mecanismo que as sustentava.',
  },
  {
    id: 'enem-aut-hum-13', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'medio',
    statement: 'Entre 1930 e 1945, o governo de Getúlio Vargas criou leis trabalhistas reunidas na CLT, reconheceu o voto feminino, investiu em indústria de base e, ao mesmo tempo, fechou o Congresso, censurou a imprensa por meio do DIP e perseguiu opositores durante o Estado Novo.\n\nA combinação de direitos sociais com autoritarismo político caracteriza a Era Vargas como um período de:',
    correct: 'modernização conservadora, com inclusão social controlada e restrição das liberdades políticas.',
    distractors: [
      'democracia plena, com liberdade de imprensa e eleições livres durante todo o período.',
      'liberalismo econômico radical, com ausência do Estado na indústria e no trabalho.',
      'revolução socialista, com estatização de todas as empresas e reforma agrária ampla.',
      'retorno ao coronelismo, sem qualquer mudança nas relações de trabalho urbanas.',
    ],
    explanation: 'Vargas modernizou o Estado e a economia e incorporou trabalhadores urbanos por direitos (CLT, salário mínimo, voto feminino em 1932), mas sob controle: sindicatos atrelados ao Ministério do Trabalho e, no Estado Novo (1937-1945), ditadura com censura e repressão. Direitos sociais sem democracia política é a marca dessa modernização conservadora.',
  },
  {
    id: 'enem-aut-hum-14', subjectId: 'humanas_filosofia', topicId: 'hum-2', topicTitle: HUM2, difficulty: 'dificil',
    statement: 'Em dezembro de 1968, o governo militar brasileiro editou o Ato Institucional nº 5, que permitiu fechar o Congresso, cassar mandatos, suspender o habeas corpus para crimes políticos e ampliar a censura e a repressão. Nos anos seguintes, a economia cresceu rapidamente, mas a renda concentrou-se e os salários reais de muitos trabalhadores caíram.\n\nO período inaugurado pelo AI-5 ficou conhecido como:',
    correct: 'anos de chumbo, de endurecimento do regime, combinados com crescimento econômico excludente.',
    distractors: [
      'abertura política, com anistia ampla e retorno imediato das eleições diretas.',
      'redemocratização, com a promulgação de uma nova Constituição cidadã.',
      'populismo democrático, com ampliação da participação popular nas decisões.',
      'liberalização cultural, com o fim da censura prévia a jornais e obras de arte.',
    ],
    explanation: 'O AI-5 marcou o auge autoritário da ditadura militar (1964-1985): os chamados anos de chumbo, com tortura, desaparecimentos e censura, coincidindo com o milagre econômico, cujo crescimento não se traduziu em distribuição de renda. Abertura, anistia (1979) e Constituição cidadã (1988) pertencem a fases posteriores de distensão e redemocratização.',
  },
  // ---------------- HUM 3 — Filosofia e Sociologia ----------------
  {
    id: 'enem-aut-hum-15', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'medio',
    statement: 'Um filósofo grego descreveu prisioneiros acorrentados em uma caverna, condenados a ver apenas sombras projetadas na parede, que tomavam por realidade. Um deles, libertado, sobe à superfície, ofusca-se com a luz do sol e, ao voltar, é ridicularizado pelos companheiros que preferem as sombras conhecidas.\n\nNa alegoria da caverna de Platão, a subida do prisioneiro representa:',
    correct: 'a passagem do conhecimento sensível e ilusório para o conhecimento verdadeiro das ideias.',
    distractors: [
      'a defesa de que os sentidos são a única fonte confiável de conhecimento.',
      'a aceitação conformista das opiniões dominantes como forma de sabedoria.',
      'a negação de qualquer realidade além das sombras percebidas pelos prisioneiros.',
      'a superioridade da retórica dos sofistas sobre a busca filosófica da verdade.',
    ],
    explanation: 'Para Platão, as sombras são o mundo sensível, cópia imperfeita das Ideias eternas; sair da caverna é o esforço filosófico de conhecer a verdade, simbolizada pelo Sol. O retorno e a zombaria mostram a resistência de quem vive na opinião (doxa). A alegoria critica justamente confiar só nos sentidos e nas aparências.',
  },
  {
    id: 'enem-aut-hum-16', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'medio',
    statement: 'Um filósofo do século XVII decidiu duvidar de tudo o que pudesse ser posto em questão: os sentidos às vezes enganam, os sonhos imitam a vigília e até verdades matemáticas poderiam ser ilusão. Ao duvidar, porém, percebeu algo indubitável: se duvida, pensa; se pensa, existe.\n\nO procedimento descrito, associado a Descartes, fundamenta o conhecimento em:',
    correct: 'uma certeza alcançada pela razão, expressa na fórmula penso, logo existo.',
    distractors: [
      'observações sensíveis acumuladas desde o nascimento, sem ideias inatas.',
      'autoridade das Escrituras e da tradição escolástica medieval.',
      'consenso da maioria, que decide o que deve ser considerado verdadeiro.',
      'utilidade prática das crenças para a vida cotidiana dos indivíduos.',
    ],
    explanation: 'A dúvida metódica cartesiana busca um fundamento inabalável e o encontra no cogito: a própria atividade de pensar prova a existência do sujeito pensante. É o marco do racionalismo moderno, em oposição ao empirismo de Locke, para quem a mente é tábula rasa preenchida pela experiência sensível — a primeira alternativa descreve Locke, não Descartes.',
  },
  {
    id: 'enem-aut-hum-17', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'dificil',
    statement: 'Uma pessoa promete devolver um empréstimo em data certa, mas considera não cumprir a promessa porque ninguém descobriria e ela sairia ganhando. Um filósofo iluminista responderia que a ação só é moral se a regra que a orienta puder valer para todos, sem contradição, e se tratar as outras pessoas sempre como fins, nunca apenas como meios.\n\nO critério moral descrito corresponde:',
    correct: 'ao imperativo categórico de Kant, fundado no dever e na universalização da máxima da ação.',
    distractors: [
      'ao utilitarismo, que julga a ação apenas pela soma de prazer que ela produz.',
      'ao relativismo moral, que aceita qualquer regra válida dentro de uma cultura.',
      'à ética das virtudes de Aristóteles, centrada no hábito e no meio-termo.',
      'ao maquiavelismo político, que subordina a moral ao sucesso do governante.',
    ],
    explanation: 'Kant propõe testar a máxima da ação: se todos quebrassem promessas quando conveniente, a própria instituição da promessa ruiria — logo, a máxima não é universalizável. Agir por dever, e não por interesse ou consequência, é o núcleo de sua ética deontológica. O utilitarismo, ao contrário, avalia resultados; Kant avalia a regra e a intenção.',
  },
  {
    id: 'enem-aut-hum-18', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'medio',
    statement: 'Ao estudar taxas de suicídio em diferentes países e grupos religiosos, um sociólogo observou que elas variavam de forma regular conforme o grau de integração dos indivíduos à comunidade: onde os laços coletivos eram mais fracos, as taxas tendiam a ser maiores, ainda que cada caso parecesse apenas uma decisão íntima.\n\nA abordagem descrita, associada a Durkheim, trata os fenômenos sociais como:',
    correct: 'fatos sociais, exteriores e coercitivos, que devem ser explicados por outros fatos sociais.',
    distractors: [
      'soma de escolhas individuais livres, sem influência da sociedade sobre o indivíduo.',
      'ações dotadas de sentido subjetivo, compreensíveis apenas pela intenção do agente.',
      'expressões da luta de classes, determinadas diretamente pela posição econômica.',
      'produtos do inconsciente coletivo, inacessíveis à observação e à estatística.',
    ],
    explanation: 'Em O Suicídio (1897), Durkheim mostra que até um ato aparentemente íntimo segue regularidades sociais ligadas à integração e à regulação coletivas. Fatos sociais são exteriores ao indivíduo, exercem coerção e são gerais na sociedade. A ação com sentido subjetivo é o objeto de Weber; a luta de classes, de Marx — trocas clássicas de prova.',
  },
  {
    id: 'enem-aut-hum-19', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'medio',
    statement: 'Um operário passa o dia apertando os mesmos parafusos em peças que não reconhece como suas, seguindo ritmo e ordens definidos por outros. Ao fim do mês, recebe salário bem inferior ao valor que seu trabalho acrescentou às mercadorias vendidas pela empresa, cuja diferença é apropriada pelo proprietário.\n\nNa análise de Marx, a situação reúne dois conceitos centrais de sua crítica ao capitalismo:',
    correct: 'alienação do trabalhador em relação ao produto e ao processo de trabalho, e extração de mais-valia.',
    distractors: [
      'anomia e solidariedade orgânica, típicas da divisão social do trabalho moderno.',
      'ação social racional com relação a fins e burocratização das organizações.',
      'fato social coercitivo e consciência coletiva das sociedades tradicionais.',
      'mais-valia eliminada pelo salário justo e reconhecimento do operário como sócio.',
    ],
    explanation: 'Para Marx, o trabalhador aliena-se do produto (que pertence ao capitalista), do processo (ritmo imposto), de si e dos outros; e a mais-valia é o valor excedente produzido além do salário, apropriado pelo dono dos meios de produção. Anomia e solidariedade são de Durkheim; ação racional e burocracia, de Weber.',
  },
  {
    id: 'enem-aut-hum-20', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'dificil',
    statement: 'Em repartições e grandes empresas modernas, cargos têm atribuições escritas, decisões seguem regras impessoais, funcionários são selecionados por qualificação e registros arquivados permitem controlar cada etapa. A obediência não se deve ao carisma de um líder nem à tradição, mas à crença na legalidade das normas.\n\nMax Weber chamaria esse tipo de organização e de dominação de:',
    correct: 'burocracia, forma de dominação racional-legal típica das sociedades modernas.',
    distractors: [
      'dominação tradicional, fundada nos costumes herdados e na autoridade patriarcal.',
      'dominação carismática, fundada nas qualidades excepcionais atribuídas ao líder.',
      'solidariedade mecânica, fundada na semelhança entre os membros do grupo.',
      'comunismo primitivo, fundado na propriedade coletiva dos meios de produção.',
    ],
    explanation: 'Weber distingue três tipos puros de dominação legítima: tradicional (costume), carismática (qualidades do líder) e racional-legal (regras e cargos). A burocracia moderna, com impessoalidade, hierarquia de cargos e saber técnico, é a expressão organizacional da dominação racional-legal — eficiente, mas também fonte da gaiola de ferro da racionalização.',
  },
  {
    id: 'enem-aut-hum-21', subjectId: 'humanas_filosofia', topicId: 'hum-3', topicTitle: HUM3, difficulty: 'dificil',
    statement: 'Um sociólogo brasileiro dos anos 1930 valorizou a mestiçagem e a convivência entre portugueses, africanos e indígenas na formação do país. Décadas depois, pesquisadores mostraram que, apesar dessa narrativa de harmonia, negros e pardos ocupavam sistematicamente piores posições de renda, escolaridade e acesso a cargos de prestígio.\n\nA crítica posterior à obra de Gilberto Freyre sustenta que a ideia de democracia racial:',
    correct: 'funcionou como mito que ocultava desigualdades e o racismo estrutural da sociedade brasileira.',
    distractors: [
      'descrevia com precisão a igualdade de oportunidades entre brancos e negros no Brasil.',
      'foi rejeitada porque a mestiçagem nunca ocorreu na história brasileira.',
      'provou que a escravidão brasileira foi branda e sem violência contra africanos.',
      'eliminou a necessidade de políticas públicas de combate à discriminação racial.',
    ],
    explanation: 'Freyre, em Casa-Grande e Senzala (1933), celebrou a mestiçagem; leituras posteriores cristalizaram o mito da democracia racial. Estudos de Florestan Fernandes e de indicadores sociais mostraram que a miscigenação conviveu com hierarquia racial e desigualdade persistente. Criticar o mito não é negar a mestiçagem, e sim mostrar que ela não produziu igualdade.',
  },
  // ---------------- GEO 1 — Cartografia ----------------
  {
    id: 'enem-aut-geo-01', subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: GEO1, difficulty: 'facil',
    statement: 'Em um mapa turístico de escala 1:50.000, a distância em linha reta entre a praça central e a estação rodoviária mede 4 centímetros com uma régua sobre o papel.\n\nA distância real correspondente entre os dois pontos é de:',
    correct: '2 quilômetros.',
    distractors: [
      '200 metros.',
      '20 quilômetros.',
      '500 metros.',
      '200 quilômetros.',
    ],
    explanation: 'Na escala 1:50.000, cada centímetro no mapa equivale a 50.000 centímetros reais, ou seja, 500 metros. Para 4 centímetros: 4 × 500 m = 2.000 m = 2 km. A pegadinha é errar a conversão de centímetros para metros e quilômetros; basta multiplicar a medida do mapa pelo denominador da escala e converter a unidade.',
  },
  {
    id: 'enem-aut-geo-02', subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: GEO1, difficulty: 'medio',
    statement: 'Em mapas-múndi muito difundidos, a Groenlândia aparece com tamanho semelhante ao da África, embora o continente africano seja cerca de catorze vezes maior. Outras projeções, ao corrigirem as áreas, deformam os contornos dos continentes e deslocam o centro tradicional do mapa.\n\nA comparação evidencia que toda projeção cartográfica:',
    correct: 'envolve escolhas e distorções, pois é impossível representar a esfera terrestre no plano sem deformar algo.',
    distractors: [
      'reproduz a superfície terrestre com exatidão completa quando usa tecnologia digital.',
      'deve ser abandonada, pois mapas não têm utilidade para conhecer o espaço geográfico.',
      'favorece sempre os países do hemisfério sul, ampliando seus territórios.',
      'só distorce os oceanos, mantendo os continentes em proporções perfeitas.',
    ],
    explanation: 'Projetar a esfera no plano exige sacrificar área, forma, distância ou direção. Mercator preserva ângulos e amplia áreas de alta latitude (Groenlândia gigante); Peters preserva áreas e deforma contornos. A escolha da projeção é também política e pedagógica: nenhum mapa-múndi é neutro nem exato em tudo.',
  },
  {
    id: 'enem-aut-geo-03', subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: GEO1, difficulty: 'medio',
    statement: 'O Brasil estende-se por ampla faixa de longitudes, do arquipélago de Fernando de Noronha, a leste, até o Acre, a oeste. Por isso, quando é meio-dia em Brasília, ainda é manhã em Rio Branco, e o país adota fusos horários oficiais distintos entre suas regiões.\n\nA diferença de horários dentro do país decorre principalmente:',
    correct: 'da rotação da Terra e da variação de longitude entre o extremo leste e o extremo oeste.',
    distractors: [
      'da inclinação do eixo terrestre, que altera a duração dos dias entre as regiões.',
      'da translação da Terra, que muda a posição do Sol ao longo das estações do ano.',
      'da altitude das capitais, que atrasa a passagem do Sol sobre as áreas elevadas.',
      'da latitude dos estados, que determina diretamente a hora legal de cada município.',
    ],
    explanation: 'A Terra gira 360 graus em 24 horas, ou seja, 15 graus de longitude por hora. Lugares a oeste veem o Sol nascer e atingir o meio-dia mais tarde; por isso o Acre está atrás de Brasília. Latitude influencia clima e duração do dia ao longo do ano, mas o fuso horário é função da longitude e de convenções legais.',
  },
  {
    id: 'enem-aut-geo-04', subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: GEO1, difficulty: 'medio',
    statement: 'Duas cidades brasileiras estão em latitudes semelhantes, próximas ao Trópico de Capricórnio, mas uma situa-se a 900 metros de altitude e a outra, ao nível do mar. A cidade elevada apresenta temperaturas médias sensivelmente mais baixas e invernos mais rigorosos que a litorânea.\n\nO fator climático que explica a diferença é:',
    correct: 'a altitude, pois a temperatura do ar diminui à medida que se sobe na troposfera.',
    distractors: [
      'a latitude, pois cidades no mesmo paralelo recebem quantidades muito diferentes de radiação.',
      'a longitude, pois o afastamento do meridiano central resfria o ar superficial.',
      'a continentalidade, pois o interior do país é sempre mais frio que o litoral.',
      'a maritimidade, pois o oceano resfria o litoral e aquece as áreas elevadas.',
    ],
    explanation: 'Com latitude semelhante, a radiação solar recebida é parecida; o que muda é a altitude: em média, a temperatura cai cerca de 0,6 grau Celsius a cada 100 metros de subida, porque o ar rarefeito retém menos calor. É o caso de planaltos do Sudeste e do Sul. Continentalidade amplia a amplitude térmica, mas não explica, sozinha, médias mais baixas.',
  },
  {
    id: 'enem-aut-geo-05', subjectId: 'geografia_geral', topicId: 'geo-1', topicTitle: GEO1, difficulty: 'medio',
    statement: 'Órgãos ambientais comparam imagens de satélite de uma mesma área amazônica tiradas em anos diferentes e identificam, com coordenadas precisas, onde a floresta foi substituída por pastagem. Cruzando esses dados com cadastros de imóveis rurais em sistemas de informação geográfica, fiscalizam desmatamentos ilegais.\n\nA tecnologia descrita corresponde ao uso de:',
    correct: 'sensoriamento remoto e geoprocessamento para monitorar mudanças na cobertura da terra.',
    distractors: [
      'cartografia analógica tradicional, baseada apenas em levantamentos de campo a pé.',
      'projeções cartográficas cilíndricas, que fotografam a superfície a partir de satélites.',
      'fusos horários oficiais, que registram a hora exata de cada desmatamento ocorrido.',
      'escalas gráficas ampliadas, que impedem qualquer alteração na paisagem observada.',
    ],
    explanation: 'Sensoriamento remoto obtém informações sem contato direto, por sensores em satélites; o geoprocessamento (SIG) cruza camadas de dados georreferenciados, como desmatamento, estradas e limites de propriedades. É a base de sistemas de monitoramento da Amazônia e do planejamento territorial contemporâneo.',
  },
  // ---------------- GEO 2 — Regionalização e população ----------------
  {
    id: 'enem-aut-geo-06', subjectId: 'geografia_geral', topicId: 'geo-2', topicTitle: GEO2, difficulty: 'medio',
    statement: 'Nas últimas décadas, o Brasil viu cair fortemente o número médio de filhos por mulher, enquanto a expectativa de vida aumentou. Como resultado, a base da pirâmide etária estreitou-se, o topo alargou-se e cresceu a proporção de idosos na população total.\n\nO processo demográfico descrito é conhecido como:',
    correct: 'transição demográfica, com envelhecimento populacional e novos desafios para previdência e saúde.',
    distractors: [
      'explosão demográfica, com crescimento acelerado e rejuvenescimento da população.',
      'transição epidemiológica inversa, com retorno das doenças infecciosas como principal causa de morte.',
      'êxodo rural, com transferência da população idosa do campo para as metrópoles.',
      'crescimento vegetativo negativo imediato, com mais mortes que nascimentos em todo o país.',
    ],
    explanation: 'A transição demográfica combina queda da mortalidade e, depois, da fecundidade. No Brasil, fecundidade abaixo do nível de reposição e maior longevidade envelhecem a pirâmide, pressionando previdência, saúde e mercado de trabalho. Não é explosão demográfica nem, ainda, crescimento vegetativo negativo nacional.',
  },
  {
    id: 'enem-aut-geo-07', subjectId: 'geografia_geral', topicId: 'geo-2', topicTitle: GEO2, difficulty: 'medio',
    statement: 'Em grandes metrópoles brasileiras, famílias de baixa renda moram em periferias distantes, com longos deslocamentos diários, enquanto áreas centrais bem servidas de transporte, escolas e hospitais concentram moradias caras e vazias em parte do estoque imobiliário.\n\nA configuração espacial descrita expressa:',
    correct: 'segregação socioespacial, com acesso desigual à cidade conforme a renda dos grupos.',
    distractors: [
      'distribuição equilibrada de serviços, típica do planejamento urbano inclusivo.',
      'ruralização das metrópoles, com retorno da população às atividades agrícolas.',
      'desconcentração industrial, que elimina as desigualdades entre centro e periferia.',
      'verticalização uniforme, que garante moradia central a todas as classes sociais.',
    ],
    explanation: 'A segregação socioespacial separa grupos por renda no território: quem pode pagar ocupa áreas valorizadas e equipadas; os pobres são empurrados para periferias com infraestrutura precária e transporte demorado. O direito à cidade, a função social da propriedade e políticas habitacionais são respostas debatidas a esse padrão.',
  },
  {
    id: 'enem-aut-geo-08', subjectId: 'geografia_geral', topicId: 'geo-2', topicTitle: GEO2, difficulty: 'dificil',
    statement: 'Um professor apresenta dois mapas do Brasil: no primeiro, o país divide-se em cinco regiões que respeitam os limites dos estados; no segundo, divide-se em três grandes conjuntos que cortam estados ao meio, agrupando áreas por semelhanças econômicas e históricas, como o Nordeste semiárido e a Amazônia.\n\nA diferença entre as duas regionalizações está em que:',
    correct: 'a primeira é a divisão oficial do IBGE, político-administrativa; a segunda é a geoeconômica, por critérios econômicos.',
    distractors: [
      'a primeira baseia-se apenas no clima; a segunda, apenas na rede hidrográfica do país.',
      'ambas são oficiais e obrigatórias para a organização administrativa dos estados.',
      'a segunda foi criada pelo IBGE para substituir definitivamente a divisão em cinco regiões.',
      'a primeira ignora os limites estaduais; a segunda respeita rigorosamente cada fronteira estadual.',
    ],
    explanation: 'A regionalização oficial do IBGE (Norte, Nordeste, Centro-Oeste, Sudeste e Sul) respeita limites estaduais e serve a fins estatísticos e administrativos. A geoeconômica de Pedro Pinchas Geiger (Amazônia, Nordeste e Centro-Sul) privilegia economia e história, cortando estados. Regionalizar é sempre escolher critérios conforme a finalidade.',
  },
  {
    id: 'enem-aut-geo-09', subjectId: 'geografia_geral', topicId: 'geo-2', topicTitle: GEO2, difficulty: 'facil',
    statement: 'Todos os dias, milhares de trabalhadores saem de municípios vizinhos pela manhã para trabalhar na capital de sua região metropolitana e retornam à noite para dormir em suas casas, sem mudar de residência.\n\nEsse deslocamento diário é denominado:',
    correct: 'migração pendular, movimento de ida e volta entre moradia e trabalho.',
    distractors: [
      'êxodo rural, transferência definitiva da população do campo para a cidade.',
      'migração de retorno, volta definitiva de migrantes à terra de origem.',
      'transumância, deslocamento sazonal de rebanhos em busca de pastagens.',
      'nomadismo, ausência permanente de residência fixa dos trabalhadores.',
    ],
    explanation: 'Migração pendular é o vai e vem diário ou semanal entre casa e trabalho ou estudo, típico de regiões metropolitanas onde moradia barata fica longe dos empregos. Difere do êxodo rural e da migração de retorno, que implicam mudança de residência, e da transumância, ligada à pecuária sazonal.',
  },
  {
    id: 'enem-aut-geo-10', subjectId: 'geografia_geral', topicId: 'geo-2', topicTitle: GEO2, difficulty: 'dificil',
    statement: 'Nas últimas décadas, a produção de soja e milho expandiu-se sobre áreas de Cerrado do Maranhão, Tocantins, Piauí e Bahia, atraindo investimentos, elevando preços da terra e pressionando comunidades tradicionais e pequenos agricultores, em meio a debates sobre desmatamento e uso da água.\n\nA expansão descrita ilustra, no espaço agrário brasileiro:',
    correct: 'o avanço da fronteira agrícola do agronegócio sobre o Cerrado, com conflitos fundiários e ambientais.',
    distractors: [
      'a reforma agrária ampla, com distribuição de terras do agronegócio a pequenos produtores.',
      'o abandono definitivo das lavouras comerciais em favor da agricultura de subsistência.',
      'a concentração da produção de soja apenas no litoral, sem interiorização do cultivo.',
      'a eliminação dos conflitos pela terra graças à abundância de áreas sem ocupação humana.',
    ],
    explanation: 'A região conhecida como MATOPIBA tornou-se fronteira do agronegócio de grãos sobre o Cerrado, com mecanização, capital e infraestrutura, mas também grilagem, pressão sobre comunidades e perda de vegetação nativa. É a interiorização da agricultura comercial, não reforma agrária nem retorno à subsistência.',
  },
  // ---------------- GEO 3 — Biomas, clima e hidrografia ----------------
  {
    id: 'enem-aut-geo-11', subjectId: 'geografia_geral', topicId: 'geo-3', topicTitle: GEO3, difficulty: 'dificil',
    statement: 'A floresta amazônica devolve à atmosfera, pela transpiração das árvores, enormes volumes de vapor de água que os ventos transportam para o centro-sul do continente, alimentando chuvas em áreas agrícolas distantes. Pesquisadores alertam que desmatamento extenso pode enfraquecer esse mecanismo.\n\nO fenômeno descrito, conhecido como rios voadores, evidencia que a Amazônia:',
    correct: 'influencia o clima de outras regiões, de modo que seu desmatamento ameaça chuvas e agricultura fora dela.',
    distractors: [
      'depende apenas das chuvas locais, sem relação com o clima do restante do continente.',
      'produz vapor de água em quantidade desprezível diante da evaporação dos oceanos.',
      'torna-se mais úmida à medida que a floresta é substituída por pastagens extensas.',
      'impede a formação de chuvas no Centro-Sul, que aumentariam com o desmatamento total.',
    ],
    explanation: 'Os rios voadores são fluxos atmosféricos de umidade gerados pela evapotranspiração amazônica e levados pelos ventos alísios até os Andes e o centro-sul. Desmatar em larga escala reduz essa reciclagem de água e pode secar o clima regional e o de áreas agrícolas distantes: a floresta presta um serviço climático continental.',
  },
  {
    id: 'enem-aut-geo-12', subjectId: 'geografia_geral', topicId: 'geo-3', topicTitle: GEO3, difficulty: 'medio',
    statement: 'No sertão nordestino, a vegetação perde as folhas na estação seca, apresenta troncos retorcidos, cascas grossas e, em muitas espécies, espinhos e tecidos que armazenam água. As chuvas são irregulares e concentradas em poucos meses, com rios intermitentes que secam parte do ano.\n\nAs características descritas correspondem ao bioma:',
    correct: 'Caatinga, adaptado ao clima semiárido e exclusivo do Brasil.',
    distractors: [
      'Cerrado, de árvores baixas e gramíneas sob clima tropical com estação seca definida.',
      'Pantanal, de planície alagável com cheias sazonais e rica fauna aquática.',
      'Mata Atlântica, de floresta úmida densa ao longo do litoral oriental brasileiro.',
      'Pampa, de campos de gramíneas sob clima subtropical do extremo sul do país.',
    ],
    explanation: 'A Caatinga é o bioma do semiárido nordestino: plantas xerófitas perdem folhas, armazenam água e reduzem a transpiração para suportar secas prolongadas e chuvas irregulares. Cerrado também tem estação seca, mas chuvas mais regulares e outra fisionomia; Pantanal, Mata Atlântica e Pampa têm regimes de água bem distintos.',
  },
  {
    id: 'enem-aut-geo-13', subjectId: 'geografia_geral', topicId: 'geo-3', topicTitle: GEO3, difficulty: 'medio',
    statement: 'O Cerrado brasileiro abriga nascentes de rios que alimentam grandes bacias hidrográficas do país, como as do Tocantins, do São Francisco e do Paraná. Suas veredas e chapadas funcionam como áreas de recarga de aquíferos, mas a expansão agrícola e o desmatamento reduzem a infiltração da água da chuva.\n\nPor essa função, o Cerrado é frequentemente chamado de:',
    correct: 'caixa d’água do Brasil, pela importância de suas nascentes e áreas de recarga hídrica.',
    distractors: [
      'deserto verde, por não contribuir para a formação de rios perenes no país.',
      'planície de inundação, por permanecer alagado durante a maior parte do ano.',
      'barreira climática, por impedir a chegada de umidade ao interior do continente.',
      'reserva exclusiva de água salobra, imprópria para abastecimento e irrigação.',
    ],
    explanation: 'Localizado no Planalto Central, o Cerrado concentra nascentes e zonas de recarga de importantes bacias e aquíferos, como o Guarani e o Urucuia. Proteger sua vegetação mantém infiltração e vazão dos rios na seca; desmatar chapadas e veredas compromete água para cidades, agricultura e hidrelétricas distantes.',
  },
  {
    id: 'enem-aut-geo-14', subjectId: 'geografia_geral', topicId: 'geo-3', topicTitle: GEO3, difficulty: 'medio',
    statement: 'Em anos de seca prolongada, reservatórios de usinas hidrelétricas brasileiras baixam e o operador do sistema aciona termelétricas a gás e carvão, mais caras e poluentes, para garantir o fornecimento. Ao mesmo tempo, parques eólicos do Nordeste geram mais energia justamente nos meses secos e ventosos.\n\nA situação evidencia, na matriz elétrica brasileira:',
    correct: 'a dependência histórica da hidreletricidade e a complementaridade de fontes como a eólica.',
    distractors: [
      'a irrelevância das hidrelétricas, substituídas integralmente por termelétricas a carvão.',
      'a impossibilidade de combinar fontes renováveis diferentes em um mesmo sistema elétrico.',
      'a eliminação dos impactos ambientais pela simples troca de hidrelétricas por termelétricas.',
      'a autossuficiência de cada estado, sem integração nacional da transmissão de energia.',
    ],
    explanation: 'O Brasil tem matriz elétrica majoritariamente renovável, com peso histórico das hidrelétricas, vulneráveis a secas. Termelétricas entram como reserva cara e emissora, enquanto eólica nordestina e solar complementam a hidrologia em estações secas. Diversificar fontes e integrar o sistema nacional são estratégias de segurança energética.',
  },
  {
    id: 'enem-aut-geo-15', subjectId: 'geografia_geral', topicId: 'geo-3', topicTitle: GEO3, difficulty: 'dificil',
    statement: 'Um rio atravessa áreas de agricultura irrigada, cidades sem tratamento de esgoto e uma usina hidrelétrica antes de desaguar no mar. Produtores querem captar mais água, moradores reclamam da poluição e pescadores relatam queda na pesca, gerando disputa entre usuários da mesma bacia.\n\nA gestão adequada desse conflito, conforme a política brasileira de recursos hídricos, deve considerar:',
    correct: 'a bacia hidrográfica como unidade de gestão, com usos múltiplos e participação dos usuários.',
    distractors: [
      'apenas o interesse do maior usuário econômico, com prioridade absoluta sobre os demais.',
      'somente os limites municipais, sem coordenação entre cidades da mesma bacia.',
      'a privatização completa do rio, transferindo todas as decisões ao proprietário das margens.',
      'a proibição de qualquer uso humano da água, inclusive abastecimento público essencial.',
    ],
    explanation: 'A Lei das Águas (Lei nº 9.433/1997) adota a bacia hidrográfica como unidade territorial de gestão, reconhece usos múltiplos, prevê cobrança pelo uso e comitês de bacia com participação de poder público, usuários e sociedade civil. Em escassez, o abastecimento humano e a dessedentação animal têm prioridade.',
  },
];

export const ENEM_AUTORAIS_HUMANAS_GEO: Question[] = SEEDS.map((seed, index) => {
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: seed.id,
    subjectId: seed.subjectId,
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: seed.difficulty,
    source: 'curada',
    banca: 'ENEM (autoral)',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    lawRef: seed.subjectId === 'humanas_filosofia' ? 'Matriz ENEM • Ciências Humanas' : 'Matriz ENEM • Geografia',
    examInfo: {
      banca: 'INEP / ENEM',
      orgao: 'MEC / INEP',
      ano: 2027,
      cargo: 'ENEM 1º Dia — Humanas',
      contestId: 'enem-2026',
    },
  };
});
