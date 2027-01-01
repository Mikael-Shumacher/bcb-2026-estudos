import { Question } from '../types';

/**
 * Questões difíceis autorais, estilo Cesgranrio, para Conhecimentos Técnicos
 * do IBGE Recenseador — lote CT8 a CT13 (3 por tópico, 18 no total).
 * Cenários de campo com decisão operacional; conteúdo fiel a
 * ibgeRecenseadorProgram.ts e ibgeDeepTecnicos.ts.
 */

type Seed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

const CT8 = 'Descritivo do setor e cobertura territorial';
const CT9 = 'Divisão político-administrativa e geocódigo';
const CT10 = 'Situação e tipo dos setores censitários';
const CT11 = 'Povos e Comunidades Tradicionais e AIO';
const CT12 = 'Endereço segundo o CNEFE';
const CT13 = 'Coordenadas geográficas e ponto de acesso';

const SEEDS: Seed[] = [
  // ---------------- CT8 — Descritivo do setor e cobertura territorial ----------------
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'O descritivo do setor indica que o perímetro segue por um córrego até uma ponte antiga e, dali, por linha seca até um marco. Ao chegar ao local, a recenseadora constata que a ponte caiu, que os moradores abriram um desvio bem mais adiante e que dois endereços da lista prévia ficam além do córrego. Diante disso, a conduta correta é:',
    correct: 'Manter a descrição oficial do perímetro, registrar a ponte caída e a dúvida sobre os dois endereços e comunicar a supervisão antes de decidir a coleta deles.',
    distractors: [
      'Adotar o desvio aberto pelos moradores como novo elemento de limite, pois ele é o caminho efetivamente usado para atravessar o córrego.',
      'Coletar os dois endereços além do córrego e também os do outro lado, para que nenhuma unidade fique descoberta por causa da ponte.',
      'Excluir os dois endereços da lista prévia, porque a queda da ponte tornou o trecho inacessível e, portanto, fora do setor.',
      'Seguir a linha da cerca mais próxima após o córrego, já que a linha seca precisa de um elemento físico visível para ser percorrida.',
    ],
    explanation: 'Passo a passo: (1) elemento físico mudou (ponte caiu, surgiu desvio) não significa que o limite oficial mudou; (2) linha seca se orienta pelos marcos e referências do descritivo, não por cerca qualquer; (3) a dúvida sobre os endereços é inconsistência a registrar e escalar ao ACS, mantendo a descrição oficial até a orientação. A pegadinha atrai porque o desvio dos moradores parece a solução prática e a coleta dos dois lados parece garantir cobertura, mas ambas redesenham o perímetro por conta própria e geram sobreposição com o setor vizinho.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'No mapa, uma área desenhada dentro do contorno aparente do setor contém três unidades produtivas. O descritivo, porém, indica essa área como setor excluído. A lista prévia do DMC traz um endereço localizado justamente ali, e o trajeto da recenseadora passa em frente às três unidades. Nesse caso, ela deve:',
    correct: 'Respeitar a exclusão indicada no descritivo, não coletar as três unidades e comunicar a inconsistência do endereço da lista prévia à supervisão.',
    distractors: [
      'Coletar apenas a unidade que consta da lista prévia, pois a presença do endereço no DMC prevalece sobre a indicação do descritivo.',
      'Coletar as três unidades, porque estão dentro do contorno desenhado no mapa e o deslocamento até elas já foi feito.',
      'Transferir a área excluída para o próprio setor no DMC e coletar as unidades, registrando a alteração para a supervisão conferir depois.',
      'Coletar as três unidades sem registrá-las no setor, deixando os questionários para serem aproveitados por quem for o responsável pela área.',
    ],
    explanation: 'Passo a passo: (1) o descritivo amarra a interpretação do desenho — exclusão indicada vale mesmo se a área parece pertencer ao setor; (2) endereço da lista prévia dentro de área excluída é inconsistência entre instrumentos, a comunicar antes de coletar; (3) proximidade de rota não transfere atribuição. A pegadinha atrai porque mapa, lista e conveniência apontam para coletar, mas incluir área excluída gera sobreposição: o responsável por ela também coletará, e as unidades serão contadas duas vezes.',
  },
  {
    topicId: 'ibge-rec-ct-08', topicTitle: CT8,
    statement: 'Um recenseador visitou todos os endereços da lista prévia do seu setor. Restou, porém, um trecho interior sem nenhum endereço listado, de acesso difícil segundo as observações do descritivo, e o marco final do perímetro não foi encontrado no local indicado. Para concluir a cobertura do setor, ele deve:',
    correct: 'Percorrer e verificar o trecho interior dentro do perímetro descrito e registrar o marco não encontrado, comunicando a supervisão sem criar um perímetro aproximado.',
    distractors: [
      'Encerrar o setor, pois a cobertura se cumpre com a visita a todos os endereços da lista prévia, ainda que reste trecho sem verificação.',
      'Compensar o trecho não verificado coletando unidades do setor vizinho de acesso mais fácil, de modo a manter a produtividade do dia.',
      'Desconsiderar todo o descritivo, já que a ausência do marco final invalida a descrição do perímetro como um todo.',
      'Adotar como marco final o ponto mais distante alcançado no percurso e redesenhar o fechamento do setor a partir dele.',
    ],
    explanation: 'Passo a passo: (1) cobertura territorial não é só a lista prévia — é percorrer o setor sem deixar trecho sem verificação, respeitando o perímetro; (2) marco não encontrado é problema localizado: registra-se e escala-se, sem anular o restante da descrição; (3) acessibilidade difícil orienta planejamento de rota, não dispensa a verificação. A pegadinha atrai porque a lista concluída dá sensação de trabalho terminado e compensar no vizinho parece manter o rendimento, mas isso deixa omissão no próprio setor e duplicidade no alheio.',
  },

  // ---------------- CT9 — Divisão político-administrativa e geocódigo ----------------
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Antes de iniciar o percurso, a recenseadora confere os instrumentos: mapa e descritivo trazem o mesmo geocódigo para o setor, mas o DMC associa os endereços ao distrito correto do município com o geocódigo de outro setor. A coordenada do primeiro endereço confere com o terreno. Diante dessa divergência, ela deve:',
    correct: 'Conferir geocódigo e referências do setor entre os instrumentos e relatar a divergência à supervisão antes de validar a área, sem editar o código por conta própria.',
    distractors: [
      'Iniciar a coleta normalmente, porque distrito e município estão corretos e a coordenada do endereço foi confirmada no terreno.',
      'Editar o geocódigo no DMC para igualá-lo ao do mapa, já que a correção é evidente e dispensa comunicação à supervisão.',
      'Registrar cada endereço nos dois geocódigos, de modo que a unidade seja localizada qualquer que seja o código consultado depois.',
      'Substituir o geocódigo divergente pelo código do posto censitário, que é a referência administrativa da equipe em campo.',
    ],
    explanation: 'Passo a passo: (1) o geocódigo é a identidade única do setor e reúne os códigos territoriais — é ele que garante atribuição e cobertura corretas; (2) distrito certo com geocódigo errado continua sendo inconsistência, e coordenada correta não substitui a conferência do código, pois uma posiciona o ponto e o outro identifica o recorte; (3) divergência se confere e se relata, sem edição unilateral nem registro dobrado. A pegadinha atrai porque quase tudo confere — município, distrito e coordenada —, mas é justamente a divergência silenciosa que produz coleta no setor errado.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Em uma área onde um setor foi dividido em dois entre uma operação e outra, um recenseador encontra registros antigos ainda associados ao geocódigo anterior à divisão. Um colega já está cobrindo parte daquela área pelo novo recorte. Para não gerar duplicidade nem omissão, o recenseador deve:',
    correct: 'Conferir a correspondência atual entre geocódigo, mapa, setor e atribuição de coleta e relatar a divergência dos registros antigos antes de coletar.',
    distractors: [
      'Seguir os registros antigos, porque eles refletem a divisão conhecida pelos moradores e evitam retrabalho de conferência.',
      'Coletar também a parte já coberta pelo colega, garantindo que nenhuma unidade se perca na transição entre os recortes.',
      'Deixar de coletar toda a área dividida até o fim da operação, pois qualquer coleta ali corre o risco de duplicar o trabalho do colega.',
      'Manter o geocódigo antigo nos novos registros, para preservar a comparabilidade com os dados das operações anteriores.',
    ],
    explanation: 'Passo a passo: (1) divisões territoriais mudam entre operações e registros antigos podem manter o geocódigo anterior; (2) a conduta é conferir a correspondência atual entre código, mapa e atribuição, em vez de confiar no registro antigo; (3) coletar a parte do colega gera duplicidade, e abandonar a área gera omissão — os dois erros de cobertura que a conferência evita. A pegadinha atrai porque o registro antigo parece uma fonte confiável e coletar em dobro parece garantia, mas garantia de cobertura vem de identificação correta, não de registro repetido.',
  },
  {
    topicId: 'ibge-rec-ct-09', topicTitle: CT9,
    statement: 'Durante uma entrevista na faixa de divisa entre dois municípios, o informante afirma com convicção que sua unidade pertence ao município vizinho, embora mapa, descritivo e geocódigo do setor a situem no município onde a equipe está trabalhando. A recenseadora deve:',
    correct: 'Manter a identificação territorial dos instrumentos do setor, registrar a divergência apontada pelo informante e comunicá-la à supervisão, sem transferir a unidade por conta própria.',
    distractors: [
      'Transferir a unidade para o município vizinho, porque quem mora no local conhece melhor a divisão político-administrativa do que o mapa.',
      'Registrar a unidade nos dois municípios, deixando a definição final para a etapa de apuração dos resultados.',
      'Interromper a entrevista e excluir a unidade da coleta, já que a dúvida sobre o município impede saber a qual setor ela pertence.',
      'Trocar o distrito registrado pelo distrito de mesmo nome do município vizinho, mantendo apenas o geocódigo original do setor.',
    ],
    explanation: 'Passo a passo: (1) a atribuição de coleta é pelo setor, identificado pelo geocódigo que reúne os códigos territoriais de UF, município, distrito e subdistrito; (2) a opinião do informante é informação a registrar, não decisão oficial de limite ou de código; (3) divergência se relata à supervisão, sem transferência, duplicação ou exclusão unilateral. A pegadinha atrai porque o morador parece autoridade sobre o próprio endereço e registrar nos dois lados parece cautela, mas ambas as saídas quebram a identidade territorial do registro e produzem duplicidade ou omissão.',
  },

  // ---------------- CT10 — Situação e tipo dos setores censitários ----------------
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Em um setor rural do tipo aglomerado rural, uma recenseadora encontra, na mesma rua: uma escola, uma mercearia, uma casa com cultivo comercial de hortaliças e um sítio usado apenas para lazer de fim de semana. A conduta correta quanto ao enquadramento dessas unidades é:',
    correct: 'Apurar cada unidade pela atividade e pela finalidade investigadas, enquadrando somente aquela que atender aos critérios de recenseabilidade, sem decidir pelo rótulo do setor.',
    distractors: [
      'Enquadrar as quatro unidades como estabelecimentos, porque todas estão em setor rural e o aglomerado concentra a população da área.',
      'Enquadrar o cultivo comercial e o sítio de lazer, porque ambos têm aparência rural e área plantada visível da rua.',
      'Não enquadrar nenhuma unidade, porque em aglomerado rural as moradias estão concentradas como em área urbana.',
      'Enquadrar a escola e a mercearia junto com o cultivo, pois unidades que atendem à comunidade rural fazem parte da estrutura produtiva local.',
    ],
    explanation: 'Passo a passo: (1) situação e tipo descrevem o recorte — rural, aglomerado — e organizam o percurso, mas não decidem enquadramento; (2) quem decide é a atividade e a finalidade apuradas pelos critérios do censo, unidade por unidade; (3) escola e comércio em setor rural não viram estabelecimento agropecuário, e lazer isolado também não. A pegadinha atrai porque o rótulo rural e a aparência de sítio sugerem inclusão automática, mas o mesmo setor pode reunir tratamentos opostos para endereços vizinhos.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Em um setor de situação urbana, um recenseador localiza uma unidade com produção agropecuária regular e, ao lado, uma casa com pequena horta de lazer. Um colega sugere excluir a primeira por estar na cidade e transferir seu registro para o setor rural mais próximo. A conduta correta é:',
    correct: 'Verificar o enquadramento das duas unidades pelos critérios de atividade e finalidade, mantendo os registros no setor onde estão, sem exclusão nem inclusão automáticas.',
    distractors: [
      'Excluir a unidade produtiva e transferir seu registro ao setor rural mais próximo, porque produção agropecuária pertence a recorte rural.',
      'Enquadrar as duas unidades, porque a presença de alguma produção, ainda que de lazer, basta para caracterizar estabelecimento em área urbana.',
      'Excluir as duas unidades sem abordagem, porque em setor urbano não há unidades a investigar pelo Censo Agro.',
      'Enquadrar a unidade produtiva sem aplicar os critérios, porque produção regular em área urbana é sempre recenseável.',
    ],
    explanation: 'Passo a passo: (1) estar em setor urbano não exclui automaticamente unidade com produção investigada, assim como ter alguma produção não inclui automaticamente — o equilíbrio é apurar pelos critérios; (2) setor se define pelo recorte territorial, não pela atividade de quem está dentro dele, logo não se transfere registro por causa da produção; (3) horta de lazer e produção regular recebem tratamentos conforme atividade e finalidade. A pegadinha atrai porque a intuição associa produção a campo e cidade a exclusão, mas situação do setor é contexto operacional, não critério de recenseabilidade.',
  },
  {
    topicId: 'ibge-rec-ct-10', topicTitle: CT10,
    statement: 'Uma equipe recebe dois setores: um de tipo especial, com procedimento de abordagem próprio, e outro de ocupação dispersa, com unidades isoladas ao longo de caminhos. Para ganhar tempo, o recenseador propõe dispensar as entrevistas no setor especial, presumindo as respostas, e enquadrar todas as unidades dispersas por estarem afastadas da sede municipal. Essa proposta está errada porque:',
    correct: 'O tipo do setor orienta percurso e abordagem, mas não dispensa entrevista, não predetermina respostas e não substitui o critério de atividade e finalidade de cada unidade.',
    distractors: [
      'O setor de tipo especial exige entrevista apenas com a liderança local, cujas respostas valem para todas as unidades do recorte.',
      'Unidades em ocupação dispersa só podem ser enquadradas depois de transferidas para um setor de aglomerado rural.',
      'A distância da sede municipal é critério válido de enquadramento, mas precisa ser combinada com o tamanho visual da unidade.',
      'O tipo especial dispensa a entrevista somente quando a unidade já consta da lista prévia do DMC.',
    ],
    explanation: 'Passo a passo: (1) tipo indica característica específica do recorte e possíveis procedimentos — dispersa, aglomerado rural, urbano, especial — e ajuda a preparar percurso e abordagem; (2) tipo especial não determina respostas nem dispensa entrevista: a unidade segue os critérios próprios; (3) isolamento e distância não são critérios de enquadramento, assim como placa, tamanho e aparência. A pegadinha atrai porque o tipo realmente muda o modo de trabalhar, o que sugere que ele também decide o conteúdo, mas ele organiza a operação sem responder se há exploração recenseável.',
  },

  // ---------------- CT11 — Povos e Comunidades Tradicionais e AIO ----------------
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Uma comunidade tradicional está distribuída por três setores censitários reunidos em uma AIO. A liderança local, para facilitar, propõe entregar uma lista única de moradores e responder coletivamente pelos produtores, dispensando as visitas individuais. A equipe deve:',
    correct: 'Articular o acesso com a liderança, planejar a abordagem considerando a AIO e manter identificação, cobertura e entrevistas por setor, com cada informante.',
    distractors: [
      'Aceitar a lista única e a resposta coletiva, registrando toda a AIO como um único setor para simplificar a cobertura.',
      'Recusar qualquer articulação com a liderança e entrar nos três setores sem comunicação prévia, para não depender de terceiros.',
      'Coletar cada unidade duas vezes, uma pelo registro da AIO e outra pelo setor, garantindo que nenhum recorte fique incompleto.',
      'Pedir que a liderança defina os geocódigos dos três setores, já que ela conhece a distribuição das famílias no território.',
    ],
    explanation: 'Passo a passo: (1) a AIO é recorte operacional que pode cruzar setores — planeja-se o acesso por ela, mas registra-se e cobre-se por setor, com limites e geocódigos preservados; (2) articular com lideranças abre e legitima a entrada, sem transferir a coleta: liderança não responde por todos nem define geocódigo; (3) entrevistas seguem o questionário, com cada informante. A pegadinha atrai porque a proposta da liderança parece cooperação eficiente e tratar a AIO como setor único parece simplificação, mas isso apaga a identificação territorial e substitui a apuração individual.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'Durante a coleta em território de comunidade tradicional, um morador declara não pertencer à comunidade, embora resida dentro do território, e sua vizinha declara pertencer, embora o recenseador não reconheça nela os traços que esperava. Quanto ao registro do pertencimento, ele deve:',
    correct: 'Registrar a autodeclaração de cada informante exatamente como declarada, sem corrigir, julgar ou substituir a resposta por impressão pessoal ou localização.',
    distractors: [
      'Registrar ambos como pertencentes, porque a residência dentro do território é o critério objetivo de pertencimento.',
      'Corrigir a declaração da vizinha, porque a autodeclaração só vale quando confirmada pela aparência e pelos costumes observados.',
      'Pedir à liderança que classifique os dois moradores e registrar a classificação indicada por ela.',
      'Deixar o campo em branco nos dois casos, já que as declarações pareceram inesperadas para quem coleta.',
    ],
    explanation: 'Passo a passo: (1) pertencimento a povo ou comunidade tradicional é autodeclaratório — vale a declaração do informante; (2) não se infere identidade por aparência, nome do povoado, localização no território ou resposta do vizinho; (3) a liderança articula o acesso, mas não classifica moradores nem substitui a declaração. A pegadinha atrai porque morar no território e parecer pertencer soam como evidências fortes, mas a autodeclaração é justamente o critério criado para eliminar o julgamento do coletor.',
  },
  {
    topicId: 'ibge-rec-ct-11', topicTitle: CT11,
    statement: 'O acesso a uma comunidade tradicional foi articulado com lideranças e instituições pertinentes, com entrada combinada por determinado caminho e em horário acordado. No dia, a equipe se atrasou em outro setor e um recenseador sugere entrar sem aviso por um atalho, para não perder o dia de coleta. A conduta correta é:',
    correct: 'Respeitar o acesso combinado, reorganizar o trabalho e comunicar a comunidade sobre o atraso, mantendo os registros organizados por setor.',
    distractors: [
      'Entrar pelo atalho sem aviso, porque o objetivo da articulação é apenas informar a comunidade, e a informação já foi prestada antes.',
      'Cancelar a coleta da comunidade e redistribuir suas unidades entre os setores vizinhos, para não atrasar o cronograma da equipe.',
      'Entrar no horário combinado, mas coletar apenas as unidades próximas ao caminho, dispensando a articulação para o restante.',
      'Pedir que a liderança autorize retroativamente a entrada pelo atalho, registrando a autorização depois das entrevistas.',
    ],
    explanation: 'Passo a passo: (1) PCTs têm organização e relação próprias com o território, e respeito, consulta e planejamento de acesso são parte da operação, não gentileza opcional; (2) entrar sem comunicação para acelerar pode inviabilizar o trabalho inteiro e ferir o procedimento; (3) o combinado de caminho e horário se cumpre ou se renegocia com a comunidade, reorganizando a equipe. A pegadinha atrai porque o atraso pressiona pelo atalho e a articulação prévia parece já cumprida, mas o acordo vale para a entrada concreta, não como autorização genérica.',
  },

  // ---------------- CT12 — Endereço segundo o CNEFE ----------------
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Uma unidade fica em ramal sem placa, sem numeração e sem CEP conhecido. Os moradores chamam o caminho por um nome local, e um vizinho sugere registrar como referência a casa de uma pessoa conhecida na região, além de um veículo que costuma ficar estacionado na entrada. O registro correto do endereço deve:',
    correct: 'Usar a forma local do caminho de modo padronizado e um ponto de referência fixo, visível e útil, sem nome de pessoa e sem inventar logradouro oficial, número ou CEP.',
    distractors: [
      'Criar um nome oficial para o ramal e atribuir um número à unidade, completando os campos para o endereço não ficar incompleto.',
      'Registrar a casa da pessoa conhecida como ponto de referência, porque é o elemento que os moradores usam para se orientar.',
      'Copiar o endereço da unidade vizinha mais próxima, acrescentando apenas a observação de que fica no mesmo ramal.',
      'Deixar logradouro, número e referência em branco até que exista placa oficial, registrando somente a coordenada do acesso.',
    ],
    explanation: 'Passo a passo: (1) prioriza-se a forma oficial; sem ela, usa-se a forma local que individualize a unidade, registrada de modo padronizado; (2) nunca se inventa logradouro oficial, número ou CEP — forma local honesta vale mais que oficialidade fabricada; (3) ponto de referência deve ser fixo, visível e útil, e não pode identificar pessoa — veículo estacionado é temporário e nome de morador expõe dado pessoal e muda com o tempo. A pegadinha atrai porque completar campos e usar a referência dos moradores parecem soluções práticas, mas geram dado falso ou inutilizável para revisita.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Em um mesmo ramal sem numeração, três unidades vizinhas seriam registradas com o mesmo logradouro local e a mesma referência: ponte de madeira e casa azul, havendo três casas azuis no trecho. Para que o endereço cumpra sua função no CNEFE, a recenseadora deve:',
    correct: 'Acrescentar a cada endereço um elemento diferenciador fixo e visível, usando complemento ou referência adicional que distinga uma unidade das vizinhas.',
    distractors: [
      'Manter os três endereços idênticos, porque a coordenada de cada acesso já diferencia as unidades no sistema.',
      'Diferenciar os endereços pelo nome de cada produtor, que é a informação mais conhecida de quem mora no ramal.',
      'Atribuir números sequenciais inventados às três unidades, na ordem em que foram visitadas durante o percurso.',
      'Registrar um único endereço para as três unidades, já que compartilham logradouro e ponto de referência.',
    ],
    explanation: 'Passo a passo: (1) o endereço segundo o CNEFE deve localizar e individualizar — o teste é outra pessoa encontrar o mesmo acesso só com o registro; (2) referência compartilhada e vaga, como casa azul havendo três, não distingue vizinhos: falta complemento ou referência adicional diferenciadora; (3) diferenciar por nome de pessoa é vedado, número inventado é dado falso e endereço único funde unidades distintas. A pegadinha atrai porque a coordenada parece resolver a diferenciação, mas endereço e coordenada são registros diferentes e nenhum substitui o outro.',
  },
  {
    topicId: 'ibge-rec-ct-12', topicTitle: CT12,
    statement: 'Uma unidade produtiva tem dois acessos: a entrada principal, com endereço oficial completo, e uma porteira secundária em outro ramal, por onde o recenseador chegou. Para registrar a localização sem criar duplicidade, ele deve:',
    correct: 'Registrar a unidade uma única vez, com o endereço completo e referência adequada ao acesso, mantendo também a coordenada do ponto de acesso conferido.',
    distractors: [
      'Criar dois endereços e dois registros de unidade, um para cada acesso, para que ambos os caminhos constem da base.',
      'Registrar apenas a coordenada da porteira secundária e dispensar o endereço oficial, já que foi por ali que a equipe chegou.',
      'Registrar apenas o endereço oficial e dispensar a coordenada, porque endereço completo torna o ponto de acesso desnecessário.',
      'Usar o endereço oficial para decidir se a unidade é recenseável, dispensando a apuração de atividade e finalidade.',
    ],
    explanation: 'Passo a passo: (1) dois acessos da mesma unidade não geram dois endereços como se fossem duas unidades — endereço duplicado hoje vira unidade duplicada amanhã; (2) endereço descreve e individualiza, coordenada posiciona o ponto de acesso e estabelecimento é a unidade apurada pelos critérios: nenhum dos três substitui os outros; (3) endereço bem registrado ajuda a encontrar a unidade, mas quem decide o enquadramento é o critério aplicado na abordagem. A pegadinha atrai porque registrar os dois acessos parece mais completo e um registro só parece suficiente, mas completude aqui é unidade única com registros complementares.',
  },

  // ---------------- CT13 — Coordenadas geográficas e ponto de acesso ----------------
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Ao capturar a coordenada de uma unidade, o DMC mostra latitude positiva e longitude negativa. Um colega estranha o sinal da latitude, afirmando que no Brasil ela deveria ser negativa, e sugere inverter os dois valores para corrigir o registro. A leitura correta do par de coordenadas é:',
    correct: 'Latitude positiva indica posição ao norte do Equador e longitude negativa, a oeste de Greenwich, devendo cada valor ser lido com seu eixo e seu sinal, sem inversão.',
    distractors: [
      'Latitude positiva indica posição ao sul do Equador e longitude negativa, a leste de Greenwich, bastando trocar os sinais.',
      'Os valores devem ser invertidos entre si, porque a longitude é sempre o primeiro valor exibido pelo aparelho.',
      'Latitude positiva só ocorre sobre o Equador, de modo que o registro deve ser zerado antes de ser aceito.',
      'Longitude negativa indica posição ao norte de Greenwich, e latitude positiva, a leste do Equador.',
    ],
    explanation: 'Passo a passo: (1) latitude mede a posição ao norte ou ao sul do Equador; longitude, a leste ou a oeste de Greenwich — são eixos diferentes e não se invertem; (2) no padrão decimal, latitude negativa é sul e longitude negativa é oeste, logo latitude positiva é norte, situação possível em parte do território brasileiro; (3) antes de interpretar, pergunta-se qual valor é latitude, qual é longitude e o que cada sinal diz. A pegadinha atrai porque a maioria das coletas ocorre ao sul do Equador e o sinal positivo parece erro do aparelho, mas corrigir o sinal deslocaria o ponto de hemisfério.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Com sinal oscilante, o GPS registra automaticamente um ponto junto à estrada principal. A entrada da sede da unidade fica bem afastada dali, ao fim de um caminho interno, e o endereço registrado está correto. Para que a coordenada represente o estabelecimento, a recenseadora deve:',
    correct: 'Conferir no local e capturar manualmente a coordenada no ponto de acesso da unidade, preferencialmente na entrada da sede, confrontando mapa e terreno.',
    distractors: [
      'Aceitar o ponto automático junto à estrada, porque o GPS é exato e a primeira captura é a que vale para o registro.',
      'Registrar a coordenada do centro geométrico do setor, que representa igualmente todas as unidades nele contidas.',
      'Apagar o endereço registrado e encerrar a entrevista, já que a coordenada oscilante inviabiliza a localização da unidade.',
      'Mover o limite do setor até o ponto automático, de modo que coordenada e setor passem a coincidir no mapa.',
    ],
    explanation: 'Passo a passo: (1) a coordenada deve representar o ponto de acesso do estabelecimento, capturada manualmente no acesso, preferencialmente na entrada da sede; (2) ponto automático deslocado se verifica e se corrige — precisão sem representatividade continua sendo erro, ainda que o número tenha muitas casas decimais; (3) coordenada ruim não apaga endereço, não cancela entrevista e não move limite de setor. A pegadinha atrai porque o aparelho parece autoridade técnica e aceitar o ponto economiza o caminho interno, mas quem garante que o ponto representa o acesso é a conferência humana no terreno.',
  },
  {
    topicId: 'ibge-rec-ct-13', topicTitle: CT13,
    statement: 'Após a captura conferida na entrada da sede, a coordenada de uma unidade cai no mapa dentro do setor vizinho, embora endereço e geocódigo registrados a situem no setor em coleta, e o DMC aponte crítica de consistência. A conduta correta é:',
    correct: 'Verificar no terreno onde está o acesso, registrar a divergência entre coordenada, endereço e geocódigo e tratá-la conforme o procedimento e a supervisão, sem ajustar a coordenada para caber no setor.',
    distractors: [
      'Deslocar manualmente a coordenada para dentro do setor em coleta, eliminando a crítica de consistência apontada pelo DMC.',
      'Alterar o endereço registrado para combiná-lo com o ponto capturado, ainda que o novo endereço não corresponda ao acesso real.',
      'Excluir a unidade da coleta dos dois setores, porque a divergência impede saber com certeza onde ela deve ser contada.',
      'Transferir a unidade ao setor vizinho apenas com base na coordenada, dispensando a conferência de endereço e geocódigo.',
    ],
    explanation: 'Passo a passo: (1) coordenada, endereço CNEFE e geocódigo devem contar a mesma história de localização; quando divergem, há inconsistência a verificar no terreno e tratar pelo procedimento e pela supervisão; (2) não se ajusta a coordenada para caber no setor nem se altera o endereço para combinar com o ponto — registra-se a verdade conferida; (3) excluir ou transferir só pela coordenada produz omissão ou duplicidade, que é o que a conferência cruzada evita. A pegadinha atrai porque fazer os registros combinarem apaga a crítica do sistema, mas consistência forjada esconde o erro de captura ou de limite que precisava ser resolvido.',
  },
];

export const IBGE_HARD_TECNICOS_B: Question[] = SEEDS.map((seed, index) => {
  const ct = seed.topicId.slice(-2);
  const seq = (index % 3) + 1;
  const correctPosition = index % 5;
  const options = [...seed.distractors];
  options.splice(correctPosition, 0, seed.correct);
  return {
    id: `ibge-hard-ct${ct}-${String(seq).padStart(2, '0')}`,
    subjectId: 'ibge_tecnicos',
    topicId: seed.topicId,
    topicTitle: seed.topicTitle,
    difficulty: 'dificil',
    source: 'curada',
    banca: 'Estilo Cesgranrio • IBGE Recenseador',
    statement: seed.statement,
    options,
    correctIndex: correctPosition,
    explanation: seed.explanation,
    examInfo: {
      banca: 'Cesgranrio',
      orgao: 'IBGE',
      ano: 2027,
      cargo: 'Recenseador',
      contestId: 'ibge-apm-2026',
    },
  };
});
