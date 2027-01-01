import type { IbgeDeepContentMap } from './ibgeDeepTypes';

/**
 * Conteúdo aprofundado de Noções de Informática do IPREV-MA
 * (Técnico Previdenciário, Edital Unificado MA 01/2026, banca FCC).
 * 16 tópicos (G4.1–G4.16): hardware, Windows, dispositivos, arquivos,
 * utilitários, Office, Google Workspace, e-mail, reuniões, redes,
 * navegadores, busca, nuvem, IA generativa, governo digital e
 * segurança/LGPD. Foco em uso prático administrativo e nas trocas de
 * conceito, atalho e menu que a FCC costuma cobrar.
 */
export const IPREV_DEEP_TECNOLOGIA: IbgeDeepContentMap = {
  'iprev-tech-hardware': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Hardware × software: a fronteira que a FCC testa primeiro',
        body: `Hardware é a parte física do computador: tudo que se pode tocar — processador, memória, placa-mãe, disco, monitor, teclado. Software é a parte lógica: os programas e dados que instruem o hardware, como o Windows, o Word e o navegador. Sem software, o hardware é um conjunto inerte de circuitos; sem hardware, o software não tem onde executar. A FCC adora embaralhar essa fronteira colocando "sistema operacional" como hardware ou "memória RAM" como software — as duas trocas estão erradas.

Dentro do software há categorias que a prova distingue: software de sistema (sistema operacional e drivers, que gerenciam a máquina), software aplicativo (Word, Excel, navegador — voltados à tarefa do usuário) e software utilitário (antivírus, compactador, backup — voltados à manutenção e proteção). O driver merece atenção: é o programa que faz a ponte entre o sistema operacional e um dispositivo específico, como a impressora; sem o driver correto, o hardware existe, mas não funciona direito.`,
        keyPoints: [
          'Hardware = físico; software = lógico (programas e dados).',
          'Sistema operacional e driver são software, nunca hardware.',
          'Categorias: sistema, aplicativo e utilitário.',
        ],
      },
      {
        heading: 'Processador, memória RAM e armazenamento: quem faz o quê',
        body: `O processador (CPU) executa as instruções dos programas e faz os cálculos; sua velocidade é medida em gigahertz (GHz) e ele pode ter vários núcleos, que permitem executar tarefas em paralelo. A memória RAM é a memória de trabalho: guarda temporariamente os programas e dados em uso, é rápida e volátil — ao desligar o computador, seu conteúdo se perde. Já o armazenamento permanente (HD ou SSD) guarda arquivos e programas mesmo com a máquina desligada, mas é bem mais lento que a RAM.

Essa hierarquia explica sintomas práticos: pouca RAM faz o computador "engasgar" com muitos programas abertos, porque ele passa a usar o disco como memória auxiliar (memória virtual); um SSD acelera a abertura de programas e do próprio Windows, mas não aumenta a capacidade de cálculo da CPU. A memória cache, pequena e rapidíssima, fica dentro ou junto ao processador e guarda os dados acessados com mais frequência, em níveis (L1, L2, L3). A FCC costuma trocar os papéis: dizer que a RAM guarda arquivos permanentemente ou que o HD processa dados são erros clássicos.`,
        keyPoints: [
          'CPU processa; RAM é trabalho temporário e volátil; HD/SSD é permanente.',
          'Cache: memória pequena e muito rápida junto à CPU (L1, L2, L3).',
          'Mais RAM ajuda multitarefa; SSD acelera carga; nenhum dos dois "calcula".',
        ],
      },
      {
        heading: 'Placa-mãe, firmware e os demais componentes internos',
        body: `A placa-mãe é a placa principal que interliga todos os componentes — processador, memória, armazenamento e placas de expansão — e por onde trafegam os dados pelos barramentos. Nela fica o firmware de inicialização (BIOS, hoje substituído pelo UEFI), um programa gravado em memória não volátil que testa o hardware ao ligar (POST) e carrega o sistema operacional. Firmware é software gravado no próprio equipamento, e a banca gosta de perguntar se ele é hardware: não é, embora venha embutido nele.

Completam o conjunto a placa de vídeo (GPU), que processa imagens e pode ser integrada ao processador ou dedicada (placa separada, mais potente); a fonte de alimentação, que converte a energia da tomada para as tensões internas; e o sistema de refrigeração (cooler), que dissipa o calor do processador. Num órgão público, o técnico previdenciário não monta máquinas, mas precisa reconhecer esses nomes para entender um chamado de suporte: "trocar a fonte", "expandir a memória" e "atualizar o driver" são providências bem diferentes.`,
        keyPoints: [
          'Placa-mãe interliga tudo; barramentos transportam os dados.',
          'BIOS/UEFI é firmware: software embutido que inicia a máquina.',
          'GPU integrada × dedicada; fonte alimenta; cooler refrigera.',
        ],
      },
      {
        heading: 'Medidas: bit, byte e a escada KB–MB–GB–TB',
        body: `A menor unidade de informação é o bit, que vale 0 ou 1. Oito bits formam um byte, que representa um caractere simples. A partir daí a escada cresce de mil em mil (no uso comercial) ou de 1.024 em 1.024 (na contagem binária): quilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB). Um documento de texto tem poucos KB; uma foto, alguns MB; um filme, alguns GB; um HD moderno, 1 TB ou mais.

Cuidado com a troca que a FCC faz entre bit e byte em velocidades de rede: a internet é anunciada em megabits por segundo (Mbps), enquanto o navegador mostra o download em megabytes por segundo (MB/s). Como 1 byte = 8 bits, uma conexão de 80 Mbps entrega, no máximo teórico, cerca de 10 MB/s. Quem confunde as unidades acha que a operadora "entregou um oitavo" do contratado. A mesma atenção vale para a memória: 8 GB de RAM e 512 GB de SSD medem coisas diferentes, embora usem a mesma unidade.`,
        keyPoints: [
          '1 byte = 8 bits; KB → MB → GB → TB.',
          'Rede se mede em bits (Mbps); download, em bytes (MB/s): divida por 8.',
          'Mesma unidade, funções diferentes: RAM ≠ armazenamento.',
        ],
        codeBlock: `Unidade   Valor aproximado        Exemplo típico
1 byte    8 bits                  1 caractere
1 KB      ~1.000 bytes            e-mail curto
1 MB      ~1.000 KB               foto de celular
1 GB      ~1.000 MB               filme / pendrive pequeno
1 TB      ~1.000 GB               HD de um computador

Rede: 80 Mbps ÷ 8 = 10 MB/s (teto teórico de download)`,
      },
      {
        heading: 'Como a FCC monta a questão deste tópico',
        body: `O padrão da banca é apresentar uma lista de itens e pedir o que pertence a cada categoria, ou descrever um sintoma e pedir o componente responsável. Exemplos típicos: "assinale o item que é software" com Windows entre monitor e teclado; "o computador ficou lento com muitos programas abertos; a ampliação indicada é de..." (memória RAM); "ao desligar, perde-se o conteúdo de..." (RAM). A leitura segura é classificar cada alternativa antes de escolher: físico ou lógico? volátil ou permanente? processa, guarda ou exibe?

Outra armadilha recorrente é o nome em inglês com função trocada: hardware × software, input × output, download × upload. Traduzir mentalmente o termo antes de julgar a alternativa elimina boa parte dos distratores. E quando a questão falar em "memória" sem especificar, desconfie: pode ser RAM, cache, ROM ou armazenamento — cada uma com comportamento próprio, e a alternativa correta costuma ser a que nomeia a memória certa para o efeito descrito.`,
        keyPoints: [
          'Classifique cada alternativa: físico/lógico, volátil/permanente.',
          'Sintoma → componente: lentidão multitarefa = RAM; carga lenta = disco.',
          '"Memória" genérica é sinal de pegadinha: identifique qual.',
        ],
      },
    ],
    glossary: [
      { term: 'Hardware', definition: 'Parte física do computador: componentes que se pode tocar.', example: 'Processador, memória RAM, SSD, monitor e teclado.' },
      { term: 'Software', definition: 'Parte lógica: programas e dados que instruem o hardware.', example: 'Windows, Word, navegador e o driver da impressora.' },
      { term: 'Memória RAM', definition: 'Memória de trabalho, rápida e volátil; perde o conteúdo ao desligar.', example: 'Guarda o documento aberto enquanto você digita; se cair a energia sem salvar, o trecho não salvo se perde.' },
      { term: 'Firmware', definition: 'Software gravado no próprio equipamento, como o BIOS/UEFI que inicia a máquina.', example: 'Ao ligar o PC, o UEFI testa o hardware e carrega o Windows.' },
      { term: 'Driver', definition: 'Programa que permite ao sistema operacional controlar um dispositivo específico.', example: 'Sem o driver da impressora, o Windows não sabe como imprimir nela.' },
    ],
    concreteExample: {
      title: 'O computador do setor "ficou lento" depois de abrir vários sistemas',
      scenario: 'Uma servidora relata que o PC trava quando abre ao mesmo tempo o sistema de benefícios, o e-mail, várias abas do navegador e uma planilha grande. O suporte pergunta se deve trocar o HD por um maior ou ampliar a memória. Qual providência ataca a causa?',
      resolution: 'Passo 1 — diagnóstico: o sintoma aparece com muitos programas abertos, ou seja, falta memória de trabalho; a RAM lotada força o uso do disco como memória virtual, muito mais lenta. Passo 2 — providência: ampliar a memória RAM (e, se o disco ainda for HD mecânico, migrar para SSD também acelera a carga dos programas). Passo 3 — o que não resolve: um HD de maior capacidade só guarda mais arquivos; não acelera a multitarefa. É exatamente essa troca — capacidade de armazenamento por memória de trabalho — que a FCC coloca como distrator.',
    },
    trap: 'Trocar RAM por armazenamento (e vice-versa): "a memória RAM guarda os arquivos de forma permanente" e "ampliar o HD deixa o computador mais rápido com muitos programas abertos" são falsas. RAM é volátil e de trabalho; HD/SSD é permanente e não processa nada.',
    activities: [
      {
        id: 'fix-iprev-tech-hardware-1', type: 'quiz',
        prompt: 'Assinale a alternativa em que todos os itens são software.',
        options: [
          'Windows, Microsoft Word e driver da impressora.',
          'Windows, monitor e teclado.',
          'Memória RAM, SSD e placa-mãe.',
          'Processador, Windows e mouse.',
        ],
        correctIndex: 0,
        feedback: 'Windows (sistema), Word (aplicativo) e driver são programas, logo software. Monitor, teclado, RAM, SSD, placa-mãe, processador e mouse são componentes físicos, ou seja, hardware — a FCC mistura um item físico entre programas para derrubar quem lê rápido.',
      },
      {
        id: 'fix-iprev-tech-hardware-2', type: 'quiz',
        prompt: 'Ao desligar o computador, o conteúdo de qual componente é perdido?',
        options: [
          'Do SSD.',
          'Da memória RAM.',
          'Do firmware UEFI.',
          'Do HD externo.',
        ],
        correctIndex: 1,
        feedback: 'A RAM é volátil: guarda apenas o trabalho em andamento e apaga ao desligar. SSD, HD e o firmware (BIOS/UEFI) são não voláteis e mantêm o conteúdo sem energia — por isso é preciso salvar o documento no disco antes de desligar.',
      },
      {
        id: 'fix-iprev-tech-hardware-3', type: 'caso_pratico',
        prompt: 'Um setor contrata internet de 160 Mbps, mas o navegador mostra downloads a no máximo 20 MB/s. A conclusão correta é que:',
        options: [
          'A operadora entregou apenas um oitavo do contratado e deve ser autuada.',
          'O computador precisa de mais memória RAM para baixar mais rápido.',
          'Não há necessariamente problema: 160 megabits por segundo equivalem a 20 megabytes por segundo.',
          'O HD está cheio e por isso limita a velocidade da rede.',
        ],
        correctIndex: 2,
        feedback: 'Velocidade de rede é anunciada em bits (Mbps) e o download é exibido em bytes (MB/s). Como 1 byte = 8 bits, 160 ÷ 8 = 20 MB/s: é o teto teórico da conexão, não descumprimento da operadora. RAM e espaço em disco não alteram essa conversão.',
      },
      {
        id: 'fix-iprev-tech-hardware-4', type: 'quiz',
        prompt: 'O programa gravado no equipamento que testa o hardware ao ligar e carrega o sistema operacional é:',
        options: [
          'O driver de vídeo.',
          'O antivírus.',
          'O navegador padrão.',
          'O firmware de inicialização (BIOS/UEFI).',
        ],
        correctIndex: 3,
        feedback: 'BIOS/UEFI é firmware: software embutido na placa-mãe que faz o teste inicial (POST) e entrega o controle ao sistema operacional. Driver, antivírus e navegador só existem depois que o sistema já carregou.',
      },
    ],
  },
  'iprev-tech-windows': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'O que faz um sistema operacional',
        body: `O sistema operacional (SO) é o software que gerencia o hardware e serve de plataforma para os demais programas: controla processador, memória, arquivos, dispositivos e a interface com o usuário. É ele que decide qual programa usa a CPU em cada instante, reserva espaço na RAM, organiza o disco em pastas e traduz o clique do mouse em ação. Windows, Linux, macOS, Android e iOS são sistemas operacionais; Word, Chrome e antivírus são aplicativos que rodam sobre eles.

A FCC cobra essa hierarquia de duas formas: pedindo o item que é sistema operacional numa lista de programas, e atribuindo ao aplicativo uma função do SO (ou o contrário). Guardar um arquivo, por exemplo, envolve o aplicativo pedindo e o SO gravando no disco; quem "enxerga" a impressora é o SO, por meio do driver. Se o enunciado disser que o Word "gerencia a memória do computador", está errado: quem gerencia é o Windows.`,
        keyPoints: [
          'SO gerencia hardware e sustenta os aplicativos.',
          'Windows/Linux/macOS/Android/iOS = SO; Word/Chrome = aplicativos.',
          'Função de gerenciar memória, disco e dispositivos é do SO.',
        ],
      },
      {
        heading: 'Área de trabalho, barra de tarefas e menu Iniciar',
        body: `Ao entrar no Windows, o usuário vê a área de trabalho (desktop), com ícones e papel de parede; a barra de tarefas, que mostra os programas abertos e fixados, o relógio e a área de notificação (rede, som, bateria); e o botão Iniciar, que abre o menu com programas, configurações e as opções de energia (suspender, desligar, reiniciar). Fixar um programa na barra de tarefas cria um atalho de acesso rápido — não instala nem copia o programa.

Dois conceitos que a banca mistura: ícone de atalho (com a setinha no canto) é apenas um apontador para o arquivo ou programa real; excluir o atalho não exclui o original. E minimizar, maximizar/restaurar e fechar são os três botões da janela: minimizar esconde sem fechar (o programa continua rodando), maximizar ocupa a tela inteira e fechar encerra a janela — com vários documentos abertos, fechar uma janela pode não encerrar o programa. Confundir minimizar com fechar é distrator clássico.`,
        keyPoints: [
          'Barra de tarefas: programas abertos/fixados, relógio, notificações.',
          'Atalho (setinha) aponta para o original; excluir o atalho não apaga o arquivo.',
          'Minimizar ≠ fechar: o programa continua em execução.',
        ],
      },
      {
        heading: 'Janelas, multitarefa e a área de transferência',
        body: `O Windows é multitarefa: vários programas rodam ao mesmo tempo, cada um em sua janela, e o usuário alterna entre eles clicando na barra de tarefas ou com Alt+Tab (segurar Alt e tocar Tab para escolher). Win+Tab abre a Visão de Tarefas, que mostra as janelas abertas e as áreas de trabalho virtuais — espaços separados para organizar, por exemplo, o trabalho previdenciário de um lado e o e-mail do outro. Win+D mostra a área de trabalho de uma vez; Win+setas encaixa a janela na metade da tela.

Copiar (Ctrl+C), recortar (Ctrl+X) e colar (Ctrl+V) usam a área de transferência, uma memória temporária do sistema. Recortar só remove o item da origem depois que ele é colado; copiar mantém o original. O histórico da área de transferência (Win+V) guarda itens copiados recentemente para colar um anterior — recurso que precisa estar ativado. Já Ctrl+Z desfaz a última ação e Ctrl+Y refaz. A FCC troca as teclas: Ctrl+X não copia, Ctrl+V não recorta, e Alt+Tab não fecha janela (quem fecha é Alt+F4).`,
        keyPoints: [
          'Alt+Tab alterna janelas; Alt+F4 fecha; Win+D mostra a área de trabalho.',
          'Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola, Ctrl+Z desfaz.',
          'Área de transferência é temporária; Win+V mostra o histórico.',
        ],
        codeBlock: `Atalho          Função no Windows
Win + E         Abrir o Explorador de Arquivos
Win + D         Mostrar/ocultar a área de trabalho
Win + L         Bloquear o computador
Win + I         Abrir Configurações
Alt + Tab       Alternar entre janelas abertas
Alt + F4        Fechar a janela ativa
Ctrl + Shift + Esc   Abrir o Gerenciador de Tarefas
Win + Shift + S Recortar parte da tela (captura)
Print Screen    Capturar a tela inteira`,
      },
      {
        heading: 'Configurações, contas e o Gerenciador de Tarefas',
        body: `As Configurações (Win+I) concentram ajustes de rede, dispositivos, contas, privacidade, atualização e acessibilidade; o antigo Painel de Controle ainda existe para itens específicos. Cada pessoa deve usar sua própria conta de usuário, protegida por senha ou PIN: a conta define permissões (administrador pode instalar programas e alterar o sistema; usuário padrão, não) e separa arquivos e configurações de cada um. Compartilhar a senha da conta quebra a rastreabilidade — tudo passa a ser feito "em nome" de quem emprestou.

Quando um programa trava, o Gerenciador de Tarefas (Ctrl+Shift+Esc) mostra processos, uso de CPU, memória e disco, e permite encerrar a tarefa travada sem desligar a máquina. Ele também revela o que inicia junto com o Windows. A banca costuma trocar os caminhos: encerrar processo é no Gerenciador de Tarefas, não no Explorador de Arquivos; desinstalar programa é nas Configurações (Aplicativos), não apagando a pasta do programa no disco — apagar a pasta deixa registros e pode quebrar o sistema.`,
        keyPoints: [
          'Win+I: Configurações. Conta própria com senha; administrador ≠ usuário padrão.',
          'Ctrl+Shift+Esc: Gerenciador de Tarefas encerra programa travado.',
          'Desinstalar é por Configurações > Aplicativos, não apagando a pasta.',
        ],
      },
      {
        heading: 'Atualizações, bloqueio e boas práticas no posto de trabalho',
        body: `O Windows Update baixa correções de segurança e melhorias; adiar indefinidamente as atualizações deixa a máquina exposta a falhas já corrigidas pelo fabricante. Reiniciar quando solicitado faz parte da instalação — "desligar" nem sempre conclui o processo do mesmo jeito, e a opção "Atualizar e reiniciar" existe justamente para isso. Em ambiente corporativo, as atualizações costumam ser gerenciadas pela TI, mas o servidor deve salvar o trabalho e reiniciar quando o aviso aparecer.

Ao sair da mesa, bloqueie a tela com Win+L: a sessão continua aberta com os programas como estavam, mas exige senha para voltar — diferente de sair da conta (logoff), que encerra os programas, e de desligar. Essa distinção cai em prova e na vida real: num setor que atende segurados, uma tela desbloqueada expõe dados pessoais a quem passar. Suspender economiza energia mantendo a sessão na RAM; hibernar grava a sessão no disco e desliga. São estados diferentes, e a FCC adora trocá-los.`,
        keyPoints: [
          'Atualização de segurança não é opcional: reinicie quando pedido.',
          'Win+L bloqueia mantendo a sessão; logoff encerra programas.',
          'Suspender mantém na RAM; hibernar grava no disco e desliga.',
        ],
      },
    ],
    glossary: [
      { term: 'Sistema operacional', definition: 'Software que gerencia o hardware e serve de plataforma aos aplicativos.', example: 'Windows no PC do setor; Android no celular.' },
      { term: 'Área de transferência', definition: 'Memória temporária do sistema que guarda o que foi copiado ou recortado para colar depois.', example: 'Copiar um trecho do processo (Ctrl+C) e colar no ofício (Ctrl+V).' },
      { term: 'Atalho (ícone)', definition: 'Apontador para um arquivo ou programa, identificado pela setinha; excluir o atalho não apaga o original.', example: 'O ícone do sistema de benefícios na área de trabalho.' },
      { term: 'Gerenciador de Tarefas', definition: 'Ferramenta do Windows que mostra processos e consumo de recursos e permite encerrar programas travados.', example: 'Aberto com Ctrl+Shift+Esc quando o navegador congela.' },
      { term: 'Área de trabalho virtual', definition: 'Espaço de janelas separado dentro do mesmo usuário, para organizar tarefas.', example: 'Uma área para atendimento, outra para e-mail e planilhas.' },
    ],
    concreteExample: {
      title: 'A planilha travou e a servidora quer desligar o computador no botão',
      scenario: 'No meio do lançamento de dados, o Excel para de responder e a tela fica esbranquiçada. Uma colega sugere segurar o botão de energia para desligar e ligar de novo. Qual é o procedimento correto?',
      resolution: 'Passo 1 — aguardar alguns segundos: o programa pode estar processando. Passo 2 — abrir o Gerenciador de Tarefas com Ctrl+Shift+Esc, localizar o Excel na lista e escolher "Finalizar tarefa"; só o programa travado é encerrado, preservando o restante da sessão. Passo 3 — reabrir o arquivo; o Excel costuma oferecer a recuperação do documento não salvo. Desligar no botão é o último recurso: pode corromper arquivos abertos e perder o trabalho de todos os programas, não só do que travou. A FCC cobra exatamente essa ordem de providências.',
    },
    trap: 'Trocar atalhos e estados: Alt+Tab alterna janelas (não fecha — fechar é Alt+F4); minimizar não encerra o programa; bloquear (Win+L) não é sair da conta; e excluir o ícone de atalho da área de trabalho não desinstala o programa.',
    activities: [
      {
        id: 'fix-iprev-tech-windows-1', type: 'quiz',
        prompt: 'Para bloquear rapidamente o computador ao sair da mesa, mantendo os programas abertos, o atalho correto é:',
        options: [
          'Alt + F4.',
          'Win + L.',
          'Ctrl + Shift + Esc.',
          'Win + E.',
        ],
        correctIndex: 1,
        feedback: 'Win+L bloqueia a sessão exigindo senha para voltar, sem fechar programa algum. Alt+F4 fecha a janela ativa, Ctrl+Shift+Esc abre o Gerenciador de Tarefas e Win+E abre o Explorador de Arquivos — cada atalho tem função própria e a FCC os embaralha.',
      },
      {
        id: 'fix-iprev-tech-windows-2', type: 'quiz',
        prompt: 'Sobre o ícone de atalho na área de trabalho, é correto afirmar que:',
        options: [
          'Excluir o atalho desinstala o programa correspondente.',
          'O atalho contém uma cópia completa do arquivo original.',
          'Excluir o atalho não apaga o arquivo ou programa original.',
          'Atalhos só podem apontar para pastas, nunca para programas.',
        ],
        correctIndex: 2,
        feedback: 'O atalho é só um apontador (setinha no canto do ícone): apagá-lo remove o apontador, não o destino. Desinstalar programa é feito em Configurações > Aplicativos, e atalhos podem apontar para arquivos, pastas e programas.',
      },
      {
        id: 'fix-iprev-tech-windows-3', type: 'caso_pratico',
        prompt: 'Um programa travou e não responde a cliques. A providência mais adequada, sem desligar o computador, é:',
        options: [
          'Apagar a pasta do programa no disco para forçar o fechamento.',
          'Minimizar a janela e continuar trabalhando normalmente nela.',
          'Desconectar o cabo de rede para interromper o programa.',
          'Abrir o Gerenciador de Tarefas (Ctrl+Shift+Esc) e finalizar a tarefa travada.',
        ],
        correctIndex: 3,
        feedback: 'O Gerenciador de Tarefas encerra apenas o processo travado e preserva o resto da sessão. Apagar a pasta não fecha o programa e pode quebrar a instalação; minimizar só esconde a janela; e a rede não tem relação com o travamento local.',
      },
      {
        id: 'fix-iprev-tech-windows-4', type: 'quiz',
        prompt: 'Qual item é um sistema operacional?',
        options: [
          'Linux.',
          'Microsoft Excel.',
          'Google Chrome.',
          'Adobe Acrobat Reader.',
        ],
        correctIndex: 0,
        feedback: 'Linux é sistema operacional, como Windows, macOS e Android: gerencia o hardware e sustenta os aplicativos. Excel, Chrome e Acrobat Reader são aplicativos que rodam sobre o sistema operacional — a FCC mistura os dois grupos na mesma lista.',
      },
    ],
  },
  'iprev-tech-devices': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Entrada, saída e entrada-e-saída: a classificação-mãe',
        body: `Dispositivo de entrada envia dados ao computador: teclado, mouse, scanner, microfone, webcam, leitor de código de barras e de biometria. Dispositivo de saída recebe dados do computador e os apresenta: monitor, impressora, caixas de som e fones. E há os de entrada e saída, que fazem os dois sentidos: tela sensível ao toque (exibe e capta o toque), headset (microfone + fone), impressora multifuncional (imprime e digitaliza) e os dispositivos de armazenamento, que gravam e leem dados.

A FCC monta listas e pede o item que destoa: "são dispositivos de entrada, EXCETO..." com uma impressora no meio. O truque é perguntar, para cada item, em que sentido o dado anda. O monitor comum só exibe (saída); se for touchscreen, vira entrada e saída — a banca explora justamente essa condição. Já o mouse não "mostra" nada na tela: ele envia posição e cliques, portanto é entrada, embora o efeito apareça no monitor.`,
        keyPoints: [
          'Entrada: teclado, mouse, scanner, microfone, webcam.',
          'Saída: monitor, impressora, caixas de som.',
          'Ambos: touchscreen, headset, multifuncional, armazenamento.',
        ],
        codeBlock: `Sentido do dado      Exemplos
Entrada              teclado, mouse, scanner, microfone, webcam
Saída                monitor, impressora, caixas de som, fone
Entrada e saída      tela touch, headset, multifuncional,
                     pendrive, HD externo, SSD`,
      },
      {
        heading: 'Teclado e mouse: teclas e cliques que a prova cobra',
        body: `No teclado, a FCC cobra funções: Enter confirma/quebra linha; Esc cancela ou fecha diálogos; Tab avança entre campos de um formulário (Shift+Tab volta); Backspace apaga o caractere à esquerda do cursor e Delete, o da direita — troca clássica de prova. Caps Lock alterna maiúsculas; Num Lock liga/desliga o teclado numérico; Print Screen captura a tela; F1 costuma abrir ajuda e F5 atualizar (no navegador e no Explorador). As teclas de função mudam conforme o programa, por isso a banca cobra as mais padronizadas.

No mouse, clique simples seleciona, clique duplo abre/executa, botão direito abre o menu de contexto (opções do item clicado) e a roda de rolagem desloca a página. Arrastar com o botão pressionado move itens ou seleciona texto. Combinado ao teclado, Ctrl+clique seleciona itens alternados e Shift+clique seleciona um intervalo contínuo — distinção muito cobrada em questões de Explorador de Arquivos e que vale também para listas de e-mails.`,
        keyPoints: [
          'Backspace apaga à esquerda; Delete, à direita do cursor.',
          'Tab avança em formulários; Shift+Tab retrocede.',
          'Ctrl+clique = itens alternados; Shift+clique = intervalo.',
        ],
      },
      {
        heading: 'Monitor e impressora: resolução, tipos e filas',
        body: `A qualidade da imagem no monitor depende da resolução (quantidade de pixels, como 1920×1080 — Full HD) e do tamanho da tela em polegadas; resolução maior na mesma tela deixa tudo menor e mais nítido. A conexão com o computador usa cabos como HDMI (vídeo e áudio) e DisplayPort; o antigo VGA é só vídeo analógico. Projetores e TVs funcionam como monitores externos, e o Windows pode duplicar a tela ou estendê-la como segunda área de trabalho — no atendimento, estender permite mostrar ao segurado só a janela desejada.

Impressoras se dividem principalmente em jato de tinta (cartuchos, boa para cor e foto, custo por página maior) e laser (toner, rápida e econômica em volume de texto, padrão em órgãos públicos). A multifuncional soma scanner e cópia. Ao imprimir, o trabalho entra numa fila de impressão gerenciada pelo sistema: é possível pausar, cancelar ou reordenar trabalhos na fila — e é lá que se resolve o "imprimiu 50 cópias" sem desligar a impressora. Impressora em rede é compartilhada pelo setor; impressora local liga-se direto ao PC, geralmente por USB.`,
        keyPoints: [
          'Resolução = pixels (1920×1080); HDMI leva vídeo + áudio.',
          'Laser: volume e texto; jato de tinta: cor/foto, custo maior por página.',
          'Fila de impressão permite pausar/cancelar sem desligar o equipamento.',
        ],
      },
      {
        heading: 'Armazenamento: HD, SSD, pendrive e cartões',
        body: `O HD (disco rígido) guarda dados em pratos magnéticos girando, lidos por uma cabeça móvel: é barato por gigabyte e comporta muito, mas é lento e sensível a impacto. O SSD guarda em memória flash, sem partes móveis: é muito mais rápido, silencioso e resistente, e hoje é o padrão para o disco do sistema. SSDs se ligam por SATA (formato de HD) ou NVMe (encaixe M.2, bem mais rápido). Pendrives e cartões de memória também são flash, voltados a transporte e expansão — práticos, mas fáceis de perder e de infectar.

A FCC troca as características: "SSD tem partes móveis" (não tem), "HD é mais rápido que SSD" (não é), "pendrive é memória RAM" (não é: é armazenamento permanente). Outro ponto prático: ao retirar um pendrive, usar a ejeção segura ("remover hardware com segurança") evita corromper arquivos que ainda estejam sendo gravados. E capacidade não é velocidade: um HD de 2 TB guarda mais que um SSD de 512 GB, mas carrega programas bem mais devagar.`,
        keyPoints: [
          'HD: magnético, com partes móveis, barato e lento.',
          'SSD: flash, sem partes móveis, rápido; NVMe > SATA em velocidade.',
          'Pendrive é armazenamento permanente, não memória RAM.',
        ],
      },
      {
        heading: 'Portas, conexões e cuidados no uso diário',
        body: `As portas conectam os dispositivos: USB (teclado, mouse, pendrive, impressora — nas versões 2.0, 3.x e no conector USB-C, reversível), HDMI/DisplayPort (vídeo), entrada de rede cabeada (Ethernet/RJ-45) e conexões sem fio como Wi-Fi (rede) e Bluetooth (periféricos próximos, como fone e mouse sem fio). Adaptadores e hubs multiplicam portas, mas não multiplicam velocidade: tudo divide a mesma conexão.

No serviço público, dois cuidados práticos caem em prova disfarçados de cenário: pendrive pessoal com documentos de segurados é risco de vazamento e de vírus — o transporte de dados deve seguir a política do órgão; e scanner/multifuncional compartilhada pode reter cópias dos documentos digitalizados, exigindo atenção ao retirar originais e ao destino do arquivo gerado. Reconhecer o dispositivo certo para cada tarefa — digitalizar no scanner, não "fotografar a tela" — também é conteúdo: a qualidade e a legibilidade do documento digitalizado afetam o processo administrativo.`,
        keyPoints: [
          'USB-C é conector reversível; Bluetooth = periféricos próximos.',
          'Hub multiplica portas, não velocidade.',
          'Pendrive pessoal com dado de segurado = risco de vazamento e vírus.',
        ],
      },
    ],
    glossary: [
      { term: 'Dispositivo de entrada', definition: 'Envia dados do usuário/ambiente para o computador.', example: 'Teclado, mouse, scanner, microfone e leitor biométrico.' },
      { term: 'Dispositivo de saída', definition: 'Recebe dados do computador e os apresenta ao usuário.', example: 'Monitor, impressora e caixas de som.' },
      { term: 'SSD', definition: 'Armazenamento em memória flash, sem partes móveis, muito mais rápido que o HD.', example: 'Disco do sistema que faz o Windows abrir em segundos.' },
      { term: 'Resolução', definition: 'Quantidade de pixels da tela, expressa em largura × altura.', example: '1920×1080 (Full HD) num monitor de 24 polegadas.' },
      { term: 'Fila de impressão', definition: 'Lista de trabalhos aguardando impressão, gerenciada pelo sistema operacional.', example: 'Cancelar na fila o documento enviado com 50 cópias por engano.' },
    ],
    concreteExample: {
      title: 'Digitalizar o documento do segurado para anexar ao processo',
      scenario: 'Um segurado entrega uma certidão em papel que precisa entrar no processo eletrônico. A servidora tem à disposição a multifuncional do setor e o celular pessoal. Qual o caminho adequado e por quê?',
      resolution: 'Passo 1 — usar o scanner da multifuncional (dispositivo de entrada) ligado à rede do órgão, gerando PDF legível direto na pasta do processo. Passo 2 — conferir a qualidade da digitalização (todas as páginas, sem corte, texto legível) e retirar o original do equipamento. Passo 3 — não fotografar com o celular pessoal: a imagem ficaria fora do controle do órgão, com dado pessoal do segurado num aparelho particular, e a foto costuma ter sombra e distorção que prejudicam a leitura. A questão mistura classificação de dispositivo com proteção de dados — combinação típica da FCC.',
    },
    trap: 'Classificar pelo efeito e não pelo sentido do dado: o mouse é entrada (envia cliques), embora o ponteiro se mova na tela; o monitor comum é só saída, mas o touchscreen é entrada e saída. E pendrive não é memória RAM: é armazenamento permanente.',
    activities: [
      {
        id: 'fix-iprev-tech-devices-1', type: 'quiz',
        prompt: 'São dispositivos exclusivamente de entrada:',
        options: [
          'Teclado, mouse e scanner.',
          'Monitor, impressora e caixas de som.',
          'Teclado, monitor e pendrive.',
          'Mouse, headset e tela sensível ao toque.',
        ],
        correctIndex: 0,
        feedback: 'Teclado, mouse e scanner só enviam dados ao computador. Monitor, impressora e caixas de som são saída; pendrive, headset e tela touch são entrada e saída ao mesmo tempo — por isso as demais alternativas misturam categorias.',
      },
      {
        id: 'fix-iprev-tech-devices-2', type: 'quiz',
        prompt: 'Comparando HD e SSD, é correto afirmar que o SSD:',
        options: [
          'Possui pratos magnéticos que giram em alta velocidade.',
          'Não tem partes móveis e é bem mais rápido que o HD.',
          'Perde os dados ao desligar o computador.',
          'É um tipo de memória RAM de grande capacidade.',
        ],
        correctIndex: 1,
        feedback: 'O SSD usa memória flash, sem partes móveis, e carrega programas muito mais rápido que o HD mecânico. Ele é armazenamento permanente (não perde dados ao desligar) e não se confunde com a memória RAM, que é volátil e de trabalho.',
      },
      {
        id: 'fix-iprev-tech-devices-3', type: 'quiz',
        prompt: 'Num formulário, para voltar ao campo anterior usando o teclado, pressiona-se:',
        options: [
          'Tab.',
          'Enter.',
          'Shift + Tab.',
          'Esc.',
        ],
        correctIndex: 2,
        feedback: 'Tab avança para o próximo campo e Shift+Tab faz o caminho inverso, voltando ao campo anterior. Enter costuma confirmar/enviar o formulário e Esc cancela ou fecha o diálogo — a FCC troca Tab e Shift+Tab com frequência.',
      },
      {
        id: 'fix-iprev-tech-devices-4', type: 'caso_pratico',
        prompt: 'Foram enviadas por engano 50 cópias de um ofício para a impressora do setor. A providência correta é:',
        options: [
          'Desligar a impressora da tomada e religar em seguida.',
          'Apagar o arquivo do ofício no computador.',
          'Retirar todo o papel da bandeja até a fila esvaziar.',
          'Abrir a fila de impressão e cancelar o trabalho enviado.',
        ],
        correctIndex: 3,
        feedback: 'Os trabalhos aguardam na fila de impressão gerenciada pelo Windows; cancelar ali interrompe as cópias restantes de forma limpa. Desligar da tomada pode travar a fila e gerar reimpressões, apagar o arquivo não afeta o que já foi enviado e retirar o papel só adia o problema.',
      },
    ],
  },
  'iprev-tech-files': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Arquivos, pastas e o caminho até eles',
        body: `Arquivo é um conjunto de dados gravado com nome e extensão (relatorio.pdf, planilha.xlsx); pasta (diretório) é o contêiner que organiza arquivos e outras pastas, formando uma árvore. O caminho (path) descreve a localização completa, por exemplo Documentos, depois Processos, depois 2026, até o arquivo. No Explorador de Arquivos do Windows (Win+E), a barra de endereços mostra esse caminho e permite navegar clicando nos níveis.

A extensão, depois do ponto, indica o tipo e o programa associado: .docx abre no Word, .xlsx no Excel, .pdf no leitor de PDF, .jpg/.png são imagens, .zip é compactado, .exe é executável. Renomear um arquivo mudando a extensão não converte o formato — só confunde o sistema, que pode deixar de abri-lo. A FCC cobra isso: trocar .docx por .pdf no nome não transforma o documento em PDF; a conversão é feita salvando/exportando no outro formato. Caracteres como barra, dois-pontos, asterisco, interrogação e aspas não são permitidos em nomes de arquivo no Windows.`,
        keyPoints: [
          'Arquivo tem nome + extensão; pasta organiza em árvore; caminho localiza.',
          'Extensão indica tipo/programa; renomear não converte formato.',
          'Win+E abre o Explorador de Arquivos.',
        ],
        codeBlock: `Extensão   Tipo / programa típico
.docx      Documento do Word
.xlsx      Planilha do Excel
.pptx      Apresentação do PowerPoint
.pdf       Documento portátil (leitura)
.jpg/.png  Imagem
.zip/.rar  Arquivo compactado
.exe       Programa executável (cuidado!)
.mp3/.mp4  Áudio / vídeo`,
      },
      {
        heading: 'Criar, copiar, mover, renomear e excluir',
        body: `As operações básicas: criar pasta (Ctrl+Shift+N no Explorador, ou botão direito > Novo > Pasta), copiar (Ctrl+C e Ctrl+V — mantém o original e cria outra cópia), recortar/mover (Ctrl+X e Ctrl+V — o item sai da origem e vai para o destino), renomear (F2 ou botão direito > Renomear) e excluir (Delete envia para a Lixeira; Shift+Delete exclui definitivamente, sem passar pela Lixeira). Arrastar com o mouse também move ou copia conforme o destino: dentro da mesma unidade, arrastar move; para outra unidade (ex.: pendrive), arrastar copia — detalhe que a banca adora.

A Lixeira guarda os itens excluídos do disco local até ser esvaziada, permitindo restaurar o que foi apagado por engano; itens excluídos de pendrive e de pastas de rede, em geral, não vão para a Lixeira. Restaurar devolve o arquivo à pasta de origem. Excluir um atalho não exclui o arquivo; excluir o arquivo deixa o atalho quebrado. E "recortar" só remove da origem quando a colagem acontece: se algo interromper o processo, o original permanece.`,
        keyPoints: [
          'Ctrl+C copia (mantém origem); Ctrl+X move (sai da origem ao colar).',
          'Delete → Lixeira; Shift+Delete → exclusão definitiva.',
          'Arrastar na mesma unidade move; para outra unidade, copia.',
        ],
      },
      {
        heading: 'Selecionar vários itens e buscar arquivos',
        body: `Para trabalhar com vários arquivos de uma vez: Ctrl+clique seleciona itens alternados; Shift+clique seleciona todos entre o primeiro e o último clicado; Ctrl+A seleciona tudo na pasta. Com a seleção feita, copiar, mover, excluir ou compactar vale para o conjunto. Essa é uma das distinções mais cobradas pela FCC em informática básica, geralmente com cenário de "selecionar o 1º, o 3º e o 5º arquivo" — resposta: Ctrl pressionado e clique em cada um.

A busca do Explorador (caixa de pesquisa ou Ctrl+F dentro da pasta) localiza por nome e pode filtrar por tipo, data e tamanho; curingas ajudam em buscas avançadas: o asterisco substitui qualquer trecho (relat*.pdf encontra relatorio.pdf e relatorio-final.pdf) e a interrogação, um único caractere. Ordenar por nome, data de modificação, tipo ou tamanho reorganiza a exibição sem alterar os arquivos. Detalhes como data de modificação e tamanho ajudam a identificar a versão mais recente de um documento — cuidado essencial antes de enviar "a versão final" errada.`,
        keyPoints: [
          'Ctrl+clique: alternados. Shift+clique: intervalo. Ctrl+A: tudo.',
          'Busca filtra por nome, tipo, data, tamanho; * é curinga.',
          'Ordenar muda a exibição, não os arquivos.',
        ],
      },
      {
        heading: 'Organização que funciona no setor público',
        body: `Organizar é criar uma estrutura previsível: pastas por ano, por tipo de processo ou por assunto, com nomes claros e padronizados (por exemplo, 2026-001_nome-do-segurado). Nomes como "documento final FINAL2.docx" geram dúvida sobre qual vale; melhor um nome com data ou versão (oficio-2026-01-15_v2.docx). Evite guardar o trabalho só na área de trabalho ou em "Downloads": são locais de passagem, difíceis de backup e de compartilhar com a equipe.

Em rede e nuvem institucional, a pasta compartilhada do setor é o lugar do documento oficial — não o disco local de um único computador, que some se a máquina quebrar ou a pessoa sair de férias. Propriedades do arquivo mostram tamanho, datas e atributos como "somente leitura" (impede alterações acidentais) e "oculto". Arquivo oculto não é arquivo protegido: qualquer pessoa pode exibir itens ocultos; proteção de verdade é permissão de acesso e senha/criptografia, não esconder o ícone.`,
        keyPoints: [
          'Nome padronizado com data/versão evita "final FINAL2".',
          'Documento oficial vive na pasta do setor, não só no PC local.',
          'Oculto não é protegido; somente leitura evita edição acidental.',
        ],
      },
      {
        heading: 'Compactação, tamanhos e envio de arquivos',
        body: `Compactar reúne vários arquivos num só e reduz o tamanho, facilitando envio e arquivamento: o formato ZIP é o padrão, criado pelo próprio Windows (botão direito > Compactar / Enviar para > Pasta compactada, conforme a versão) e aberto sem programa extra; RAR e 7z exigem utilitários como WinRAR ou 7-Zip. Textos e planilhas compactam bem; fotos JPG, vídeos e PDFs já são comprimidos e quase não encolhem — a banca cobra essa expectativa frustrada.

Antes de anexar a um e-mail, confira o tamanho: serviços de e-mail limitam o anexo (o Gmail, por exemplo, aceita até 25 MB por mensagem) e arquivos grandes devem ir por link de nuvem institucional. Também confira o destinatário e o conteúdo: anexar a planilha com dados de todos os segurados quando bastava um resumo é vazamento. Por fim, desconfie de anexos executáveis (.exe, .scr) e de documentos que pedem para "ativar macros": são vetores clássicos de vírus, e a extensão dupla (foto.jpg.exe) é truque conhecido — exibir as extensões no Explorador ajuda a enxergar o truque.`,
        keyPoints: [
          'ZIP é nativo do Windows; RAR/7z pedem utilitário.',
          'JPG/MP4/PDF quase não compactam mais.',
          'Anexo grande vai por link; .exe e macro pedindo ativação = alerta.',
        ],
      },
    ],
    glossary: [
      { term: 'Extensão', definition: 'Sufixo após o ponto no nome do arquivo, que indica o tipo e o programa associado.', example: '.xlsx abre no Excel; .pdf, no leitor de PDF.' },
      { term: 'Caminho (path)', definition: 'Sequência de pastas que localiza um arquivo no disco ou na rede.', example: 'Documentos > Processos > 2026 > oficio.pdf.' },
      { term: 'Lixeira', definition: 'Local que guarda temporariamente arquivos excluídos do disco local, permitindo restaurá-los.', example: 'Delete manda para a Lixeira; Shift+Delete exclui de vez.' },
      { term: 'Arquivo compactado', definition: 'Arquivo que reúne e comprime outros arquivos, como o ZIP.', example: 'Compactar 20 PDFs num único .zip para enviar por e-mail.' },
      { term: 'Somente leitura', definition: 'Atributo que impede alterar o arquivo, protegendo contra edição acidental.', example: 'Modelo de ofício marcado como somente leitura.' },
    ],
    concreteExample: {
      title: 'Enviar só três dos dez relatórios da pasta',
      scenario: 'Numa pasta com dez relatórios mensais, a chefia pede para enviar por e-mail apenas os de março, junho e novembro, compactados num único arquivo. Como selecionar e preparar o envio?',
      resolution: 'Passo 1 — selecionar os três arquivos com Ctrl pressionado e clique em cada um (itens alternados; Shift+clique pegaria o intervalo inteiro de março a novembro). Passo 2 — com os três selecionados, botão direito e compactar para ZIP, gerando um único anexo menor. Passo 3 — conferir o ZIP abrindo-o (os três arquivos dentro, nomes e datas corretos) e anexar ao e-mail. Se o tamanho passar do limite do e-mail, enviar por link da nuvem institucional. A seleção com Ctrl é o ponto que a FCC isola na questão.',
    },
    trap: 'Trocar copiar por mover e Delete por Shift+Delete: Ctrl+C mantém o original, Ctrl+X o remove da origem ao colar; Delete vai para a Lixeira (restaurável), Shift+Delete apaga definitivamente. E renomear a extensão não converte o formato do arquivo.',
    activities: [
      {
        id: 'fix-iprev-tech-files-1', type: 'quiz',
        prompt: 'Para selecionar arquivos alternados numa pasta (o 1º, o 3º e o 5º), deve-se:',
        options: [
          'Clicar no primeiro e no último com Shift pressionado.',
          'Pressionar Ctrl+A e desmarcar os demais com Delete.',
          'Manter Ctrl pressionado e clicar em cada arquivo desejado.',
          'Arrastar o mouse sobre todos os arquivos da pasta.',
        ],
        correctIndex: 2,
        feedback: 'Ctrl+clique adiciona itens individuais à seleção, ideal para arquivos alternados. Shift+clique selecionaria todo o intervalo entre o primeiro e o último; Ctrl+A seleciona tudo; e arrastar sobre a pasta também pegaria itens indesejados.',
      },
      {
        id: 'fix-iprev-tech-files-2', type: 'quiz',
        prompt: 'A combinação Shift+Delete sobre um arquivo no Windows:',
        options: [
          'Envia o arquivo para a Lixeira.',
          'Exclui o arquivo definitivamente, sem passar pela Lixeira.',
          'Renomeia o arquivo selecionado.',
          'Cria uma cópia do arquivo na mesma pasta.',
        ],
        correctIndex: 1,
        feedback: 'Delete sozinho manda para a Lixeira, de onde é possível restaurar; Shift+Delete exclui de forma definitiva, sem essa rede de segurança. Renomear é F2 e copiar é Ctrl+C/Ctrl+V — atalhos que a FCC embaralha no mesmo enunciado.',
      },
      {
        id: 'fix-iprev-tech-files-3', type: 'caso_pratico',
        prompt: 'Um servidor renomeia "oficio.docx" para "oficio.pdf" e envia ao segurado, que não consegue abrir. O erro foi que:',
        options: [
          'Arquivos PDF não podem ser enviados por e-mail.',
          'O nome do arquivo ficou muito curto.',
          'Faltou compactar o arquivo antes do envio.',
          'Renomear a extensão não converte o formato; era preciso salvar/exportar como PDF.',
        ],
        correctIndex: 3,
        feedback: 'A extensão apenas indica o tipo ao sistema; mudar o nome não transforma o conteúdo. A conversão correta é "Salvar como" ou "Exportar" para PDF no Word. PDF pode ser anexado normalmente, e compactar não corrige formato trocado.',
      },
      {
        id: 'fix-iprev-tech-files-4', type: 'quiz',
        prompt: 'Ao arrastar um arquivo de uma pasta para um pendrive (outra unidade), o comportamento padrão do Windows é:',
        options: [
          'Copiar o arquivo, mantendo o original na pasta.',
          'Mover o arquivo, apagando-o da pasta de origem.',
          'Criar apenas um atalho no pendrive.',
          'Compactar o arquivo automaticamente.',
        ],
        correctIndex: 0,
        feedback: 'Arrastar dentro da mesma unidade move; arrastar para outra unidade, como um pendrive, copia e mantém o original. Para forçar mover ou copiar independentemente do destino, usam-se Ctrl+X/Ctrl+V ou Ctrl+C/Ctrl+V.',
      },
    ],
  },
  'iprev-tech-utilities': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'O que são utilitários e onde eles se encaixam',
        body: `Utilitários são programas de apoio que mantêm, protegem e organizam o computador, sem serem a ferramenta-fim do trabalho: antivírus, firewall, compactadores, programas de backup, limpeza de disco, desinstaladores e leitores de PDF. Na classificação de software, ficam entre o sistema operacional e os aplicativos: o Word produz o ofício; o utilitário garante que a máquina esteja segura e funcionando para produzi-lo.

A FCC cobra o reconhecimento da função de cada um, geralmente trocando os papéis: antivírus não é firewall, compactador não é backup, desfragmentador não é antivírus. Outro cuidado: utilitário "milagroso" baixado de site duvidoso, prometendo acelerar o PC, costuma ser ele próprio o problema (propaganda invasiva ou vírus). No órgão público, instala-se apenas software autorizado pela TI — instalar por conta própria pode violar a política de segurança e a licença de uso.`,
        keyPoints: [
          'Utilitário apoia manutenção/proteção; aplicativo faz a tarefa-fim.',
          'Cada utilitário tem função própria; a banca troca os papéis.',
          'Só instale software autorizado pela TI do órgão.',
        ],
      },
      {
        heading: 'Antivírus, antimalware e firewall: três proteções diferentes',
        body: `O antivírus (hoje, antimalware) examina arquivos, programas e downloads em busca de código malicioso — vírus, trojans, ransomware — comparando assinaturas conhecidas e comportamentos suspeitos, e coloca o que encontra em quarentena ou remove. Para funcionar, precisa estar atualizado: a base de assinaturas e o próprio programa recebem atualizações frequentes. O Windows já traz o Microsoft Defender como proteção integrada, que pode ser substituído por solução corporativa da TI, mas nunca deve ficar desativado "para o computador ficar mais rápido".

O firewall controla o tráfego de rede que entra e sai, permitindo ou bloqueando conexões conforme regras: ele é uma barreira de rede, não um removedor de vírus. Um arquivo malicioso baixado pelo próprio usuário pode passar pelo firewall (a conexão foi solicitada de dentro) e só ser barrado pelo antivírus. Inversamente, uma tentativa de invasão pela rede é barrada pelo firewall, não pelo antivírus. São camadas complementares — a alternativa que diz "o firewall elimina vírus do disco" está errada.`,
        keyPoints: [
          'Antivírus examina arquivos/programas; precisa de atualização constante.',
          'Firewall filtra conexões de rede; não remove vírus do disco.',
          'Defender é o antimalware integrado do Windows.',
        ],
      },
      {
        heading: 'Backup: cópia de segurança que se testa',
        body: `Backup é a cópia de segurança dos dados, feita para recuperar arquivos em caso de falha, exclusão acidental, roubo ou ransomware. A regra prática conhecida como 3-2-1 recomenda três cópias dos dados, em dois tipos de mídia diferentes, com uma fora do local (por exemplo, na nuvem institucional). Backup não é a mesma coisa que sincronização: se um arquivo é apagado ou criptografado por ransomware e a pasta está apenas sincronizada, a exclusão se propaga para a cópia; o backup com histórico de versões permite voltar a um ponto anterior ao problema.

Tipos de backup que a prova pode citar: completo (copia tudo), incremental (só o que mudou desde o último backup) e diferencial (o que mudou desde o último completo). E backup que nunca foi testado é uma esperança, não uma garantia: restaurar um arquivo de teste periodicamente confirma que a cópia presta. Para o técnico, a lição prática é guardar o trabalho nas pastas de rede/nuvem do órgão, que entram na rotina de backup da TI, e não apenas no disco local.`,
        keyPoints: [
          'Regra 3-2-1: 3 cópias, 2 mídias, 1 fora do local.',
          'Sincronização propaga exclusão; backup com versões permite voltar no tempo.',
          'Completo × incremental × diferencial; backup se testa restaurando.',
        ],
      },
      {
        heading: 'Compactadores, PDF e ferramentas de manutenção',
        body: `Compactadores como WinRAR e 7-Zip criam e abrem arquivos ZIP, RAR e 7z, com opção de senha e divisão em partes; o Windows abre e cria ZIP nativamente, mas formatos RAR/7z pedem utilitário. Leitores de PDF exibem e permitem buscar, imprimir e assinar documentos; editores de PDF alteram o conteúdo. Gerar PDF a partir do Word/Excel é exportar/salvar como — não é "imprimir em papel e digitalizar", embora a impressora virtual "Microsoft Print to PDF" também gere o arquivo a partir de qualquer programa.

Na manutenção, a Limpeza de Disco remove arquivos temporários e da Lixeira para liberar espaço; a desfragmentação reorganiza arquivos fragmentados em HD mecânico, mas não se aplica a SSD (que não tem cabeça móvel e ainda se desgasta com escritas desnecessárias — no SSD, o Windows faz otimização própria). Desinstalar programas pelo caminho oficial (Configurações > Aplicativos) remove registros e arquivos associados; apagar a pasta manualmente deixa sujeira e pode quebrar outros programas. Atualizar drivers e o sistema também é manutenção — e a mais importante para a segurança.`,
        keyPoints: [
          'ZIP nativo; RAR/7z com WinRAR/7-Zip. PDF se gera exportando.',
          'Desfragmentar é para HD; em SSD não se aplica.',
          'Desinstalar é pelo caminho oficial, não apagando a pasta.',
        ],
        codeBlock: `Utilitário            Função
Antivírus/antimalware Detecta e remove código malicioso
Firewall              Filtra conexões de rede (entra/sai)
Backup                Cópia de segurança recuperável
Compactador           Cria/abre ZIP, RAR, 7z
Limpeza de Disco      Remove temporários e libera espaço
Desfragmentador       Reorganiza HD mecânico (não SSD)
Leitor de PDF         Exibe, busca e imprime PDF`,
      },
      {
        heading: 'Cenários de prova: escolher a ferramenta certa',
        body: `A questão típica descreve um problema e pede o utilitário adequado: "arquivos criptografados por ransomware; a recuperação depende de..." (backup atualizado e isolado); "programa desconhecido tentando conexão de rede" (firewall); "anexo suspeito recebido por e-mail" (antivírus, sem abrir o anexo); "enviar 30 arquivos num único anexo menor" (compactador). Quem domina a função de cada ferramenta elimina três alternativas de imediato.

Desconfie de alternativas com promessa absoluta: "o antivírus garante proteção total", "o backup dispensa antivírus", "compactar com senha torna o arquivo impossível de abrir por terceiros" (senha fraca se quebra; e quem recebe precisa da senha por canal separado). Segurança é camadas: sistema atualizado + antivírus ativo + firewall + backup + usuário atento. A alternativa correta costuma ser a que combina camadas ou reconhece o limite de cada uma.`,
        keyPoints: [
          'Problema → ferramenta: ransomware/backup, rede/firewall, anexo/antivírus.',
          'Nenhum utilitário sozinho garante proteção total.',
          'Senha de ZIP deve viajar por canal separado do arquivo.',
        ],
      },
    ],
    glossary: [
      { term: 'Utilitário', definition: 'Programa de apoio à manutenção, proteção e organização do computador.', example: 'Antivírus, compactador, backup e limpeza de disco.' },
      { term: 'Firewall', definition: 'Barreira que filtra conexões de rede de entrada e saída conforme regras.', example: 'Bloqueia programa desconhecido tentando se conectar à internet.' },
      { term: 'Backup', definition: 'Cópia de segurança dos dados para recuperação após falha, exclusão ou ataque.', example: 'Cópia diária das pastas do setor, com versões anteriores.' },
      { term: 'Quarentena', definition: 'Isolamento de arquivo suspeito pelo antivírus, impedindo sua execução.', example: 'Anexo malicioso detectado e isolado antes de ser aberto.' },
      { term: 'Desfragmentação', definition: 'Reorganização de arquivos fragmentados em HD mecânico para leitura mais rápida.', example: 'Não se aplica a SSD, que não possui partes móveis.' },
    ],
    concreteExample: {
      title: 'Ransomware criptografou os arquivos do setor',
      scenario: 'Ao abrir a pasta do setor, os documentos estão com extensão estranha e há uma mensagem pedindo pagamento para liberar os arquivos. Um colega sugere pagar e outro, passar o antivírus para "descriptografar". Qual a conduta correta?',
      resolution: 'Passo 1 — isolar a máquina da rede e avisar imediatamente a TI e a chefia: trata-se de incidente de segurança, não de problema individual. Passo 2 — não pagar: pagamento não garante recuperação e financia o crime. Passo 3 — a recuperação vem do backup anterior ao ataque (por isso ele precisa existir, estar atualizado e, idealmente, isolado da rede); o antivírus ajuda a limpar a máquina, mas não descriptografa arquivos. Passo 4 — registrar o ocorrido para as providências formais, inclusive avaliação de comunicação por envolver dados pessoais. A FCC cobra essa sequência: isolar, comunicar, restaurar do backup.',
    },
    trap: 'Trocar as funções: firewall não remove vírus, antivírus não substitui backup, compactar não é fazer cópia de segurança e desfragmentar SSD é inútil e desgastante. Cada utilitário resolve um problema — e nenhum, sozinho, garante proteção total.',
    activities: [
      {
        id: 'fix-iprev-tech-utilities-1', type: 'quiz',
        prompt: 'A função do firewall é:',
        options: [
          'Remover vírus já instalados no disco.',
          'Compactar arquivos para envio por e-mail.',
          'Filtrar as conexões de rede de entrada e saída conforme regras.',
          'Fazer cópia de segurança dos documentos.',
        ],
        correctIndex: 2,
        feedback: 'O firewall é barreira de rede: permite ou bloqueia conexões. Remover vírus é papel do antivírus, compactar é do compactador e cópia de segurança é do backup — a troca de funções entre utilitários é o distrator padrão da FCC neste tópico.',
      },
      {
        id: 'fix-iprev-tech-utilities-2', type: 'caso_pratico',
        prompt: 'Os arquivos de um setor foram criptografados por ransomware. A forma confiável de recuperar os documentos é:',
        options: [
          'Restaurar a partir de um backup anterior ao ataque.',
          'Pagar o resgate exigido pelos criminosos.',
          'Desfragmentar o disco para reorganizar os arquivos.',
          'Executar o antivírus, que descriptografa os arquivos.',
        ],
        correctIndex: 0,
        feedback: 'Backup atualizado e isolado é a recuperação confiável contra ransomware. Pagar não garante a chave e financia o crime; desfragmentação só reorganiza HD; e o antivírus limpa a infecção, mas não reverte a criptografia dos arquivos.',
      },
      {
        id: 'fix-iprev-tech-utilities-3', type: 'quiz',
        prompt: 'Sobre backup e sincronização em nuvem, é correto afirmar que:',
        options: [
          'São a mesma coisa, pois ambos guardam cópia fora do computador.',
          'A sincronização pode propagar uma exclusão acidental, enquanto o backup com versões permite voltar a um ponto anterior.',
          'O backup dispensa qualquer teste de restauração.',
          'Sincronizar a pasta elimina a necessidade de antivírus.',
        ],
        correctIndex: 1,
        feedback: 'Sincronização espelha o estado atual — apagou aqui, apaga lá; o backup com histórico guarda versões e permite recuperar o arquivo como estava antes do problema. Backup precisa ser testado com restaurações periódicas e nenhuma camada dispensa as demais.',
      },
      {
        id: 'fix-iprev-tech-utilities-4', type: 'quiz',
        prompt: 'A desfragmentação de disco é um procedimento indicado para:',
        options: [
          'SSD, para acelerar ainda mais a leitura.',
          'Pendrive, antes de cada uso.',
          'Memória RAM, ao ligar o computador.',
          'HD mecânico, reorganizando arquivos fragmentados.',
        ],
        correctIndex: 3,
        feedback: 'Desfragmentar faz sentido no HD, onde a cabeça de leitura percorre pratos girando e arquivos espalhados demoram mais. SSD e pendrive são flash, sem partes móveis: desfragmentar não acelera e ainda gera escritas desnecessárias. RAM é volátil e não se desfragmenta.',
      },
    ],
  },
  'iprev-tech-office': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Word: produzir o documento oficial sem retrabalho',
        body: `O Microsoft Word é o editor de textos do pacote Office: ofícios, relatórios, minutas e formulários nascem nele. Os recursos que a FCC cobra vão além de digitar: formatação de caracteres e parágrafos (fonte, tamanho, negrito, alinhamento, espaçamento entre linhas, recuo), estilos (Título, Normal — que padronizam o documento e alimentam o sumário automático), cabeçalho e rodapé (número de página, identificação do órgão), tabelas, mala direta (gerar cartas personalizadas a partir de uma lista) e revisão com controle de alterações e comentários.

Atenção aos atalhos, porque eles mudam com o idioma do Word: na versão em português, Ctrl+N aplica negrito, Ctrl+I itálico, Ctrl+S sublinhado, Ctrl+B salva o documento, Ctrl+Q alinha à esquerda, Ctrl+E centraliza, Ctrl+G alinha à direita e Ctrl+J justifica. Na versão em inglês, Ctrl+B é negrito e Ctrl+S salva. A banca costuma considerar a versão em português; a alternativa que mistura os dois padrões é a pegadinha. Ctrl+Z desfaz, Ctrl+Y refaz, Ctrl+C/X/V copiam/recortam/colam e Ctrl+P imprime nos dois idiomas.`,
        keyPoints: [
          'Estilos padronizam e geram sumário; cabeçalho/rodapé numeram páginas.',
          'Word em português: Ctrl+N negrito, Ctrl+B salva, Ctrl+Q/E/G/J alinham.',
          'Mala direta: um modelo + lista = muitas cartas personalizadas.',
        ],
        codeBlock: `Word em português     Função
Ctrl + N              Negrito
Ctrl + I              Itálico
Ctrl + S              Sublinhado
Ctrl + B              Salvar documento
Ctrl + Q / E / G / J  Esquerda / centro / direita / justificado
Ctrl + Z / Ctrl + Y   Desfazer / refazer
Ctrl + P              Imprimir
F7                    Verificação ortográfica (conforme versão)`,
      },
      {
        heading: 'Excel: planilha é cálculo, não tabela desenhada',
        body: `O Excel organiza dados em linhas e colunas; o cruzamento é a célula, identificada por letra da coluna e número da linha (B3). O poder da planilha está nas fórmulas, que começam com sinal de igual: =SOMA(A1:A10) soma o intervalo, =MÉDIA calcula a média, =SE(teste; valor_se_verdadeiro; valor_se_falso) decide conforme condição, =CONT.SE conta células que atendem a um critério, =SOMASE soma com critério e =PROCV procura um valor numa tabela e traz o dado correspondente. No Excel em português, o separador de argumentos é o ponto e vírgula.

Referência relativa muda ao copiar a fórmula para outra célula; referência absoluta, com cifrão ($A$1), fica fixa — é o que permite arrastar uma fórmula de percentual sem perder a célula do total. Filtros (Ctrl+Shift+L) exibem só as linhas que interessam, a classificação ordena os dados, a formatação condicional destaca valores (ex.: benefícios vencidos em vermelho) e a tabela dinâmica resume grandes listas por categoria. Gráficos transformam números em leitura visual. A FCC cobra principalmente fórmulas básicas, referência absoluta e a leitura de uma planilha dada no enunciado.`,
        keyPoints: [
          'Fórmula começa com =; argumentos separados por ; no Excel em português.',
          'SOMA, MÉDIA, SE, CONT.SE, SOMASE, PROCV são as funções clássicas.',
          '$A$1 fixa a referência ao copiar a fórmula.',
        ],
        codeBlock: `Fórmula                         O que faz
=SOMA(B2:B13)                   Soma os valores de B2 até B13
=MÉDIA(B2:B13)                  Média aritmética do intervalo
=SE(C2>=60;"Aprovado";"Revisar") Decide conforme a condição
=CONT.SE(D2:D100;"Deferido")    Conta quantos estão deferidos
=B2/$B$15                       Percentual com total fixo ($)`,
      },
      {
        heading: 'PowerPoint: apresentar sem ler o slide',
        body: `O PowerPoint monta apresentações em slides: título, tópicos curtos, imagens, tabelas e gráficos. Os recursos cobrados: temas e layouts (padronizam aparência), modo de exibição do apresentador (o orador vê notas e próximo slide; o público, só o slide), transições (efeito entre slides) e animações (efeito nos objetos de um slide) — a FCC troca esses dois termos com frequência. F5 inicia a apresentação do primeiro slide; Shift+F5, do slide atual; Esc encerra; Ctrl+M cria um novo slide.

Boa prática que vira questão de cenário: slide não é documento — texto longo e fonte pequena afastam a plateia; o ideal é ideia por slide, contraste legível e apoio visual ao que será falado. Salvar a apresentação também como PDF facilita o envio a quem não tem o PowerPoint e congela a formatação. E conferir a apresentação no projetor da sala, antes da reunião, evita fonte trocada e vídeo que não roda.`,
        keyPoints: [
          'Transição = entre slides; animação = nos objetos do slide.',
          'F5 do início; Shift+F5 do slide atual; Esc encerra; Ctrl+M novo slide.',
          'Modo do apresentador mostra notas só para quem apresenta.',
        ],
      },
      {
        heading: 'O pacote como um todo: formatos, salvamento e compartilhamento',
        body: `Os formatos atuais do Office são .docx (Word), .xlsx (Excel) e .pptx (PowerPoint); os antigos .doc, .xls e .ppt ainda abrem, mas sem todos os recursos novos. Arquivos com macro usam .docm/.xlsm — e macro de origem desconhecida é risco de vírus: o Office bloqueia macros de arquivos vindos da internet, e ativar macro a pedido do próprio documento é o golpe clássico. Salvar com frequência (Ctrl+B no Word em português) e conhecer a recuperação automática de documentos evitam perda em queda de energia.

Com o Microsoft 365, os arquivos podem ficar no OneDrive/SharePoint e ser editados em coautoria, com histórico de versões e comentários — aproxima-se do Google Workspace. Mesmo assim, a lógica de prova permanece: documento oficial tem versão controlada, quem altera fica registrado e o envio externo costuma ser em PDF, para o destinatário não alterar o conteúdo nem depender do programa. Compartilhar o .docx editável quando o ato já foi assinado é erro de procedimento que a banca coloca em cenário.`,
        keyPoints: [
          '.docx/.xlsx/.pptx atuais; .docm/.xlsm contêm macro — cautela.',
          'Documento assinado/final se envia em PDF, não editável.',
          'Coautoria e histórico de versões existem no Microsoft 365.',
        ],
      },
      {
        heading: 'Como a FCC cobra Office',
        body: `Três formatos dominam: atalho trocado ("no Word, Ctrl+S salva" — em português, Ctrl+S sublinha; salvar é Ctrl+B), função trocada (transição × animação; PROCV × SOMASE) e leitura de planilha/documento do enunciado, em que a resposta sai de aplicar a fórmula ou o recurso descrito. Em todos, o antídoto é o mesmo: saber a função exata de cada comando e desconfiar da alternativa "quase certa".

Vale treinar com as mãos: abrir o Word e o Excel e executar os atalhos e fórmulas citados fixa mais que reler a lista. Para a prova, monte um quadro mental por programa — Word: estilos, mala direta, revisão; Excel: fórmulas, referência absoluta, filtro, tabela dinâmica; PowerPoint: transição, animação, F5/Shift+F5. Questão que atribui recurso de um programa a outro (tabela dinâmica no Word, mala direta no PowerPoint) está errada por construção.`,
        keyPoints: [
          'Atalho em português ≠ inglês: Ctrl+S sublinha, Ctrl+B salva (Word).',
          'Recurso de um programa atribuído a outro = alternativa errada.',
          'Praticar os comandos fixa mais que decorar a lista.',
        ],
      },
    ],
    glossary: [
      { term: 'Estilo (Word)', definition: 'Conjunto nomeado de formatações aplicado a títulos e parágrafos, que padroniza o documento e alimenta o sumário.', example: 'Aplicar "Título 1" aos capítulos para gerar o sumário automático.' },
      { term: 'Mala direta', definition: 'Recurso que gera documentos personalizados a partir de um modelo e de uma lista de dados.', example: 'Cartas de convocação com nome e endereço de cada segurado.' },
      { term: 'Referência absoluta', definition: 'Endereço de célula com cifrão ($A$1) que não muda ao copiar a fórmula.', example: 'Dividir cada valor pelo total fixo em $B$15.' },
      { term: 'Tabela dinâmica', definition: 'Resumo interativo que agrupa e totaliza dados de uma lista por categorias.', example: 'Quantidade de benefícios deferidos por mês e por espécie.' },
      { term: 'Transição × animação', definition: 'Transição é o efeito na passagem entre slides; animação, o efeito sobre objetos dentro do slide.', example: 'Esmaecer ao trocar de slide é transição; o título surgindo é animação.' },
    ],
    concreteExample: {
      title: 'Percentual de deferimentos por mês sem errar a fórmula',
      scenario: 'Numa planilha, a coluna B traz os deferimentos de cada mês (B2:B13) e B15 traz o total do ano. Na coluna C, cada linha deve mostrar o percentual do mês sobre o total, arrastando a fórmula para baixo. Qual fórmula escrever em C2?',
      resolution: 'Passo 1 — a conta é valor do mês dividido pelo total: =B2/B15. Passo 2 — ao arrastar para C3, a referência relativa B2 vira B3 (correto, é o mês seguinte), mas B15 viraria B16 (errado: sairia do total). Passo 3 — fixar o total com cifrões: =B2/$B$15. Assim, só o numerador acompanha a linha e o denominador permanece o total anual. Formatar a coluna C como porcentagem exibe 0,12 como 12%. É a referência absoluta, ponto que a FCC isola em questão de planilha.',
    },
    trap: 'Atalhos do Word em português trocados pelos do inglês: Ctrl+N é negrito (não "novo documento" na lógica da banca para formatação), Ctrl+S sublinha e quem salva é Ctrl+B. Some-se a troca transição × animação no PowerPoint e a referência sem cifrão no Excel.',
    activities: [
      {
        id: 'fix-iprev-tech-office-1', type: 'quiz',
        prompt: 'No Microsoft Word em português, a combinação Ctrl+B serve para:',
        options: [
          'Aplicar negrito ao texto selecionado.',
          'Salvar o documento.',
          'Sublinhar o texto selecionado.',
          'Justificar o parágrafo.',
        ],
        correctIndex: 1,
        feedback: 'No Word em português, Ctrl+B salva o documento; negrito é Ctrl+N, sublinhado é Ctrl+S e justificar é Ctrl+J. No Word em inglês os atalhos mudam (Ctrl+B = negrito, Ctrl+S = salvar) — a FCC cobra o padrão em português e mistura os dois.',
      },
      {
        id: 'fix-iprev-tech-office-2', type: 'quiz',
        prompt: 'Numa planilha do Excel, a fórmula =CONT.SE(D2:D100;"Deferido") retorna:',
        options: [
          'A soma dos valores das células com "Deferido".',
          'A média das células do intervalo D2:D100.',
          'A quantidade de células do intervalo que contêm "Deferido".',
          'A posição da primeira célula com "Deferido".',
        ],
        correctIndex: 2,
        feedback: 'CONT.SE conta quantas células atendem ao critério indicado — aqui, quantos processos estão "Deferido" no intervalo. Somar com critério seria SOMASE, média é MÉDIA e localizar valor em tabela é papel do PROCV.',
      },
      {
        id: 'fix-iprev-tech-office-3', type: 'quiz',
        prompt: 'No PowerPoint, para iniciar a apresentação a partir do slide atual, pressiona-se:',
        options: [
          'F5.',
          'Ctrl+M.',
          'Esc.',
          'Shift+F5.',
        ],
        correctIndex: 3,
        feedback: 'F5 inicia do primeiro slide; Shift+F5 começa do slide em que você está, útil ao retomar ou testar um trecho. Ctrl+M cria um novo slide e Esc encerra a apresentação — quatro comandos que a banca embaralha no mesmo enunciado.',
      },
      {
        id: 'fix-iprev-tech-office-4', type: 'caso_pratico',
        prompt: 'Ao copiar a fórmula =B2/$B$15 da célula C2 para C3, o resultado em C3 será calculado como:',
        options: [
          '=B3/$B$15, pois B2 é referência relativa e $B$15 é absoluta.',
          '=B2/$B$15, pois nada muda ao copiar fórmulas.',
          '=B3/$B$16, pois todas as referências acompanham a linha.',
          '=C2/$B$15, pois a coluna também muda.',
        ],
        correctIndex: 0,
        feedback: 'Referência sem cifrão acompanha o deslocamento (B2 vira B3 ao descer uma linha); referência com cifrões ($B$15) fica fixa. É esse comportamento que permite arrastar a fórmula de percentual mantendo o total como denominador.',
      },
    ],
  },
  'iprev-tech-workspace': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'O que é o Google Workspace e o que cada ferramenta faz',
        body: `O Google Workspace é o conjunto de ferramentas de produtividade do Google voltado a organizações: Gmail (e-mail), Drive (arquivos na nuvem), Documentos (texto, equivalente ao Word), Planilhas (equivalente ao Excel), Apresentações (equivalente ao PowerPoint), Formulários (coleta de respostas), Agenda (calendário) e Meet (videoconferência). Tudo funciona pelo navegador, vinculado à conta institucional, sem depender de instalação no computador — embora existam aplicativos para celular.

A equivalência com o Office ajuda a memorizar, mas a FCC cobra as diferenças de lógica: no Workspace, o arquivo nasce na nuvem e é acessado por link, com salvamento automático contínuo — não existe o ritual do "salvar como" a cada alteração, nem uma cópia única no disco local. Compartilhar é conceder acesso ao mesmo arquivo, não enviar cópias por e-mail que depois divergem. Quem entende essa mudança de modelo acerta a maioria das questões do tópico.`,
        keyPoints: [
          'Documentos/Planilhas/Apresentações ≈ Word/Excel/PowerPoint.',
          'Arquivo vive na nuvem, salva sozinho e é acessado por link.',
          'Compartilhar = dar acesso ao mesmo arquivo, não mandar cópias.',
        ],
        codeBlock: `Google Workspace     Equivalente / função
Documentos           Editor de textos (Word)
Planilhas            Planilha eletrônica (Excel)
Apresentações        Slides (PowerPoint)
Drive                Arquivos e pastas na nuvem
Formulários          Coleta de respostas -> vira planilha
Agenda               Calendário e convites
Meet                 Videoconferência`,
      },
      {
        heading: 'Colaboração em tempo real: editar junto sem se atropelar',
        body: `Várias pessoas podem editar o mesmo documento simultaneamente, vendo os cursores umas das outras e as alterações ao vivo. Para revisar sem alterar o original, usa-se o modo de sugestões (as mudanças aparecem como propostas que o autor aceita ou recusa) e os comentários, que podem mencionar uma pessoa com @ para notificá-la. O histórico de versões guarda os estados anteriores do documento, permitindo ver quem alterou o quê e restaurar uma versão antiga — é a rede de segurança contra edição desastrosa.

Nas Planilhas, além das fórmulas semelhantes às do Excel (SOMA, MÉDIA, SE — com separador conforme o idioma da conta), há recursos próprios como a função de importar dados e a ligação com Formulários: cada resposta de um formulário pode cair automaticamente numa planilha, o que serve para inscrições, pesquisas internas e controle de demandas. A banca cobra o cenário: "coletar respostas de 200 servidores e tabular" — resposta: Formulários vinculado a Planilha, não 200 e-mails transcritos à mão.`,
        keyPoints: [
          'Coedição ao vivo; sugestões propõem sem alterar; comentários mencionam com @.',
          'Histórico de versões permite auditar e restaurar.',
          'Formulários despejam respostas direto numa Planilha.',
        ],
      },
      {
        heading: 'Compartilhamento e permissões: quem pode o quê',
        body: `Ao compartilhar um arquivo do Drive, concede-se um nível de acesso: leitor (só visualiza), comentador (visualiza e comenta) ou editor (altera o conteúdo). O compartilhamento pode ser para pessoas específicas (pelo e-mail institucional) ou por link — e link aberto a "qualquer pessoa com o link" é o erro clássico de vazamento: quem receber o link, mesmo fora do órgão, acessa o documento. Para documento com dado pessoal de segurado, o correto é compartilhar nominalmente, com o menor nível necessário, e revogar o acesso quando a tarefa termina.

Também é possível restringir que leitores baixem, imprimam ou copiem o arquivo, e definir prazo de expiração do acesso em contas institucionais. A FCC monta o cenário do servidor que compartilha a planilha de benefícios "para qualquer pessoa com o link, como editor" para "facilitar" — a alternativa correta aponta o risco e a correção: pessoas específicas, nível leitor/comentador conforme a necessidade. Facilidade não justifica exposição de dado pessoal.`,
        keyPoints: [
          'Leitor < comentador < editor: conceda o menor nível necessário.',
          '"Qualquer pessoa com o link" expõe o documento fora do órgão.',
          'Compartilhe nominalmente e revogue ao fim da tarefa.',
        ],
      },
      {
        heading: 'Drive: organizar, buscar e trabalhar offline',
        body: `O Drive organiza arquivos em pastas, inclusive pastas compartilhadas da equipe (drives compartilhados), que pertencem ao setor e não a uma pessoa — se o servidor sai, os arquivos permanecem. A busca encontra por nome e também por conteúdo dentro dos documentos, e filtros por tipo, proprietário e data refinam o resultado. Arquivos do Office (.docx, .xlsx) podem ser abertos e editados nas ferramentas do Google, e documentos do Google podem ser exportados para PDF ou formatos do Office quando o destinatário externo precisa.

Com o acesso offline ativado, é possível editar documentos sem internet e sincronizar ao reconectar — útil em deslocamento, mas exige cuidado com versões conflitantes se outra pessoa editou o mesmo trecho. Atalhos do Drive apontam para arquivos sem duplicá-los; fazer uma cópia cria arquivo novo e independente. A banca troca "atalho" e "cópia": alterar o original reflete no atalho (é o mesmo arquivo), mas não na cópia. E excluir um arquivo compartilhado pode afetar toda a equipe: itens vão para a lixeira do Drive antes da exclusão definitiva.`,
        keyPoints: [
          'Drive compartilhado pertence ao setor, não à pessoa.',
          'Busca alcança nome e conteúdo; exporta para PDF/Office.',
          'Atalho = mesmo arquivo; cópia = arquivo independente.',
        ],
      },
      {
        heading: 'Cuidados de uso institucional',
        body: `Conta institucional é para trabalho institucional: misturar documentos de segurados na conta pessoal do Google tira o dado do controle do órgão e viola a política de segurança e a LGPD. O mesmo vale para compartilhar com e-mails pessoais de colegas "porque é mais fácil". A autenticação em duas etapas deve estar ativa na conta, e sessões abertas em computador compartilhado devem ser encerradas ao sair.

Outro cuidado: o salvamento automático significa que um erro digitado já está salvo e visível para quem compartilha o documento — o histórico de versões corrige, mas o documento oficial finalizado deve ter edição restringida ou ser exportado/assinado no sistema de processo eletrônico. Rascunho colaborativo é no Workspace; ato administrativo formal segue o fluxo oficial do órgão. Essa fronteira entre colaborar e formalizar aparece nos cenários da FCC.`,
        keyPoints: [
          'Nada de dado de segurado em conta pessoal.',
          'Salvamento automático: erro também salva — histórico corrige.',
          'Colaborar no Workspace; formalizar no processo eletrônico oficial.',
        ],
      },
    ],
    glossary: [
      { term: 'Coedição', definition: 'Edição simultânea do mesmo documento por várias pessoas, com alterações visíveis em tempo real.', example: 'Três servidores revisando a minuta do ofício ao mesmo tempo.' },
      { term: 'Modo de sugestões', definition: 'Forma de propor alterações sem modificar o texto original, para o autor aceitar ou recusar.', example: 'Chefia sugere ajustes na minuta sem reescrevê-la.' },
      { term: 'Histórico de versões', definition: 'Registro dos estados anteriores do documento, com autor e data de cada alteração.', example: 'Restaurar a versão de ontem após uma edição equivocada.' },
      { term: 'Drive compartilhado', definition: 'Espaço de arquivos pertencente à equipe/setor, não a um usuário individual.', example: 'Pasta do setor que permanece mesmo com a saída de um servidor.' },
      { term: 'Nível de acesso', definition: 'Permissão concedida ao compartilhar: leitor, comentador ou editor.', example: 'Enviar a planilha como leitor para quem só precisa consultar.' },
    ],
    concreteExample: {
      title: 'Minuta de ofício revisada pela equipe sem virar cinco arquivos',
      scenario: 'Quatro servidores precisam revisar uma minuta. O costume antigo era enviar o .docx por e-mail, receber quatro versões com alterações diferentes e consolidar na mão. Como fazer no Workspace?',
      resolution: 'Passo 1 — criar o documento no Drive do setor e compartilhar nominalmente com os quatro, como comentadores ou editores conforme o papel de cada um. Passo 2 — revisores usam comentários e modo de sugestões; o autor aceita ou recusa cada proposta, tudo no mesmo arquivo. Passo 3 — encerrada a revisão, restringir a edição e exportar o PDF para o processo eletrônico oficial, onde o ato é formalizado e assinado. Ganha-se um único documento com histórico completo, sem versões divergentes circulando por e-mail.',
    },
    trap: 'Compartilhar por link aberto e como editor "para facilitar": qualquer pessoa com o link passa a acessar (e alterar) o documento. O correto é compartilhar com pessoas específicas, no menor nível de acesso necessário — especialmente com dados pessoais de segurados.',
    activities: [
      {
        id: 'fix-iprev-tech-workspace-1', type: 'quiz',
        prompt: 'No Google Documentos, o modo de sugestões serve para:',
        options: [
          'Propor alterações sem modificar diretamente o texto original.',
          'Apagar o histórico de versões do documento.',
          'Transformar o documento em planilha.',
          'Impedir que o autor veja quem editou.',
        ],
        correctIndex: 0,
        feedback: 'No modo de sugestões, as mudanças aparecem como propostas que o autor aceita ou recusa, preservando o original até a decisão. O histórico de versões continua registrando tudo, e o documento segue sendo documento — não vira planilha.',
      },
      {
        id: 'fix-iprev-tech-workspace-2', type: 'caso_pratico',
        prompt: 'Uma planilha com dados pessoais de segurados foi compartilhada como "qualquer pessoa com o link pode editar". A correção adequada é:',
        options: [
          'Manter assim, pois o link é difícil de adivinhar.',
          'Restringir o acesso a pessoas específicas, com o menor nível necessário.',
          'Enviar a planilha por e-mail para todos os colegas.',
          'Renomear a planilha com um nome discreto.',
        ],
        correctIndex: 1,
        feedback: 'Link aberto expõe o arquivo a quem recebê-lo, dentro ou fora do órgão, e o nível editor ainda permite alterar dados pessoais. O correto é compartilhar nominalmente, com leitor/comentador conforme a necessidade, e revogar ao fim da tarefa.',
      },
      {
        id: 'fix-iprev-tech-workspace-3', type: 'quiz',
        prompt: 'Para coletar respostas de muitos servidores e tabulá-las automaticamente, o recurso indicado do Workspace é:',
        options: [
          'Apresentações com um slide por servidor.',
          'Agenda com convite para todos.',
          'Formulários, com respostas vinculadas a uma Planilha.',
          'Drive, com uma pasta para cada resposta.',
        ],
        correctIndex: 2,
        feedback: 'O Formulários coleta as respostas e pode despejá-las automaticamente numa Planilha, pronta para filtrar e totalizar. Slides, convites de agenda e pastas individuais não coletam nem tabulam respostas de forma estruturada.',
      },
      {
        id: 'fix-iprev-tech-workspace-4', type: 'quiz',
        prompt: 'Sobre atalho e cópia no Google Drive, é correto afirmar que:',
        options: [
          'Ambos criam um arquivo novo e independente.',
          'Atalho e cópia são nomes diferentes para a mesma coisa.',
          'Editar o original altera também a cópia.',
          'O atalho aponta para o mesmo arquivo; a cópia é um arquivo independente.',
        ],
        correctIndex: 3,
        feedback: 'O atalho é apenas um apontador: abrir pelo atalho é abrir o original, e alterações aparecem para todos. A cópia, ao contrário, é um arquivo novo que evolui separado — editar o original não toca a cópia, e vice-versa.',
      },
    ],
  },
  'iprev-tech-email': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Anatomia da mensagem: Para, Cc, Cco, assunto e anexo',
        body: `Todo e-mail tem remetente, destinatários, assunto, corpo e, opcionalmente, anexos. O campo Para recebe os destinatários principais; Cc (com cópia) envia cópia visível a outras pessoas, que todos enxergam; Cco (com cópia oculta) envia cópia sem que os demais destinatários saibam. O uso correto do Cco protege endereços em envios para muitas pessoas que não se conhecem — por exemplo, uma lista de segurados: colocar todos no Para expõe o e-mail de cada um aos demais, vazamento clássico que a FCC cobra em cenário.

O assunto deve resumir o conteúdo e permitir localizar a mensagem depois ("Convocação – reunião de 12/03 – pauta benefícios"). Anexos têm limite de tamanho (no Gmail, 25 MB por mensagem; acima disso, o próprio Gmail sugere enviar por link do Drive). Assinatura padronizada identifica nome, cargo e setor. E responder a todos (reply all) só quando todos precisam mesmo da resposta: responder a uma lista inteira com um "obrigado" é ruído que a etiqueta — e a prova — condenam.`,
        keyPoints: [
          'Cc é visível a todos; Cco é oculto — use Cco em listas de terceiros.',
          'Assunto claro ajuda a localizar a mensagem depois.',
          'Gmail: anexo até 25 MB; maior que isso, link do Drive.',
        ],
      },
      {
        heading: 'Gmail e Outlook: webmail, cliente e organização',
        body: `Gmail e Outlook.com são serviços de e-mail acessados pelo navegador (webmail) e por aplicativos; o Microsoft Outlook também é um programa instalado no computador (cliente de e-mail) que baixa/sincroniza as mensagens de uma conta. A diferença prática: no webmail, tudo fica no servidor e acessa-se de qualquer máquina; no cliente instalado, há recursos locais e funcionamento offline com sincronização posterior. Nos dois, a conta institucional deve ter autenticação em duas etapas.

Organizar é o que separa caixa de entrada funcional de depósito: marcadores/etiquetas (Gmail) e pastas (Outlook) classificam mensagens; filtros/regras automatizam ("tudo que vier da chefia ganha marcador e estrela"); a busca com operadores localiza mensagens antigas; arquivar tira da caixa de entrada sem apagar; e a lixeira apaga definitivamente após o prazo. Marcar como não lida serve de lembrete; estrela/sinalizar destaca o importante. A FCC troca os termos entre os serviços: no Gmail são marcadores (uma mensagem pode ter vários), no Outlook, pastas (a mensagem fica numa pasta, salvo cópias e regras).`,
        keyPoints: [
          'Webmail roda no navegador; cliente instalado sincroniza no PC.',
          'Gmail usa marcadores (vários por mensagem); Outlook, pastas.',
          'Filtros/regras automatizam a organização; arquivar ≠ apagar.',
        ],
        codeBlock: `Operador de busca (Gmail)   Encontra
from:chefia@orgao           Mensagens desse remetente
subject:convocação          Assunto contendo a palavra
has:attachment              Com anexo
is:unread                   Não lidas
before:2026/01/01           Anteriores à data
after:2026/01/01            Posteriores à data
label:processos             Com o marcador indicado`,
      },
      {
        heading: 'Protocolos por trás: SMTP, POP3 e IMAP',
        body: `Três siglas aparecem em prova: SMTP é o protocolo de envio de mensagens; POP3 e IMAP são de recebimento. A diferença entre os dois últimos é o comportamento com o servidor: o POP3, no uso clássico, baixa as mensagens para o computador e as remove do servidor — o que foi lido num aparelho some dos outros. O IMAP mantém as mensagens no servidor e sincroniza o estado (lida, arquivada, pastas) entre todos os aparelhos: leu no celular, aparece lida no computador.

Para quem usa e-mail em vários dispositivos, o IMAP (ou o webmail, que enxerga direto o servidor) é o adequado. A FCC troca os papéis: "SMTP recebe mensagens" está errado — SMTP envia; "POP3 sincroniza pastas entre aparelhos" também — quem sincroniza é o IMAP. Não é preciso decorar portas; basta a função de cada protocolo e o contraste baixar-e-apagar × manter-e-sincronizar.`,
        keyPoints: [
          'SMTP envia; POP3 e IMAP recebem.',
          'POP3 baixa e (classicamente) remove do servidor.',
          'IMAP mantém no servidor e sincroniza entre aparelhos.',
        ],
      },
      {
        heading: 'Segurança no e-mail: phishing, spam e anexos',
        body: `O e-mail é a principal porta de entrada de golpes. Phishing é a mensagem que imita um remetente confiável (banco, órgão, chefia) para induzir clique em link falso ou abertura de anexo malicioso, roubando senha ou instalando vírus. Sinais de alerta: remetente com domínio parecido mas diferente, urgência artificial ("sua conta será bloqueada hoje"), erros de português, link cujo endereço real não bate com o texto exibido e anexo inesperado, sobretudo executável ou documento pedindo para ativar macros.

Spam é mensagem indesejada em massa; os filtros de spam/junk desviam a maior parte, mas conferir a pasta de spam de vez em quando evita perder mensagem legítima classificada por engano — e marcar spam ajuda o filtro a aprender. Condutas que a prova aprova: não clicar, não baixar anexo suspeito, verificar o pedido por outro canal (ligar para o setor), denunciar/reportar a mensagem à TI e nunca informar senha por e-mail — nenhum órgão sério pede senha assim. Senha vazada exige troca imediata e revisão da autenticação em duas etapas.`,
        keyPoints: [
          'Phishing imita remetente confiável para roubar dados/instalar vírus.',
          'Confira o domínio do remetente e o destino real do link.',
          'Na dúvida: não clique, confirme por outro canal, reporte à TI.',
        ],
      },
      {
        heading: 'E-mail no serviço público: registro e limites',
        body: `E-mail institucional é documento de trabalho: pode ser requisitado, arquivado e auditado. Comunicação oficial que gera direito ou obrigação segue o fluxo do processo eletrônico; o e-mail serve para tratar, convocar, encaminhar — não substitui o ato formal assinado no sistema próprio. Também não se usa e-mail pessoal para tratar dado de segurado, nem se encaminha para fora o que é sigiloso.

Recursos úteis com limite conhecido: confirmação de leitura pode ser recusada pelo destinatário e nem todo serviço a suporta — não prova que a pessoa leu; agendar envio programa a mensagem para depois; cancelar envio (desfazer) só funciona nos poucos segundos configurados após clicar em enviar, não é recall garantido depois que a mensagem saiu. No Outlook corporativo existe recolhimento de mensagem em condições restritas, sem garantia. A FCC adora a alternativa que promete "apagar o e-mail já lido pelo destinatário": em geral, não é possível.`,
        keyPoints: [
          'E-mail institucional é registrável e auditável.',
          'Confirmação de leitura não prova leitura; pode ser recusada.',
          'Desfazer envio só vale por segundos; recall não é garantido.',
        ],
      },
    ],
    glossary: [
      { term: 'Cc e Cco', definition: 'Cópia visível (Cc) e cópia oculta (Cco) de uma mensagem; no Cco, os demais não veem quem recebeu.', example: 'Enviar comunicado a 50 segurados com todos em Cco.' },
      { term: 'Phishing', definition: 'Golpe por mensagem que imita remetente confiável para roubar dados ou instalar vírus.', example: 'E-mail falso do "banco" pedindo para confirmar a senha num link.' },
      { term: 'IMAP', definition: 'Protocolo de recebimento que mantém as mensagens no servidor e sincroniza entre aparelhos.', example: 'Ler no celular e ver a mensagem como lida no computador.' },
      { term: 'Marcador (Gmail)', definition: 'Etiqueta de classificação; uma mensagem pode ter vários marcadores ao mesmo tempo.', example: 'Mensagem marcada como "processos" e "urgente".' },
      { term: 'Spam', definition: 'Mensagem indesejada enviada em massa, geralmente propaganda ou golpe.', example: 'Oferta milagrosa desviada para a pasta de spam.' },
    ],
    concreteExample: {
      title: 'Comunicado para 80 segurados sem expor os endereços',
      scenario: 'O setor precisa avisar 80 segurados sobre a mudança de horário de atendimento. A servidora cola todos os endereços no campo Para e anexa a lista completa de beneficiários "para conferência". Quais os problemas e a forma correta?',
      resolution: 'Passo 1 — endereços no Para expõem o e-mail de cada segurado a todos os outros: vazamento de dado pessoal. Correção: colocar os destinatários em Cco (ou usar ferramenta de envio em massa do órgão), mantendo no Para apenas o endereço do setor. Passo 2 — a lista completa de beneficiários não deve acompanhar um comunicado de horário: é dado desnecessário para a finalidade, contrariando o princípio da necessidade da LGPD. Passo 3 — assunto claro, texto objetivo, assinatura do setor e registro do envio. O cenário junta Cco e LGPD, combinação frequente da FCC.',
    },
    trap: 'Trocar Cc por Cco e os protocolos entre si: Cc aparece para todos, Cco é oculto; SMTP envia (não recebe) e quem sincroniza mensagens entre aparelhos é o IMAP, não o POP3. E "desfazer envio" não apaga e-mail já entregue e lido.',
    activities: [
      {
        id: 'fix-iprev-tech-email-1', type: 'quiz',
        prompt: 'Para enviar um comunicado a muitos segurados sem que um veja o endereço do outro, os destinatários devem ser colocados em:',
        options: [
          'Para.',
          'Cc.',
          'Assunto.',
          'Cco.',
        ],
        correctIndex: 3,
        feedback: 'No Cco (cópia oculta), cada destinatário recebe a mensagem sem enxergar os demais endereços. Em Para ou Cc, todos veem a lista completa — exposição indevida de dados pessoais de terceiros.',
      },
      {
        id: 'fix-iprev-tech-email-2', type: 'quiz',
        prompt: 'O protocolo responsável pelo envio de mensagens de e-mail é o:',
        options: [
          'SMTP.',
          'POP3.',
          'IMAP.',
          'HTTP.',
        ],
        correctIndex: 0,
        feedback: 'SMTP é o protocolo de envio; POP3 e IMAP tratam do recebimento (POP3 baixa, IMAP sincroniza com o servidor). HTTP é o protocolo da web — a FCC embaralha as siglas esperando a troca de função.',
      },
      {
        id: 'fix-iprev-tech-email-3', type: 'caso_pratico',
        prompt: 'Chega um e-mail urgente, supostamente da chefia, pedindo clicar num link e informar a senha do sistema. A conduta correta é:',
        options: [
          'Clicar rapidamente, pois veio da chefia e é urgente.',
          'Não clicar, verificar o pedido por outro canal e reportar a mensagem à TI.',
          'Responder ao e-mail pedindo confirmação da senha.',
          'Encaminhar a mensagem para todos os colegas clicarem também.',
        ],
        correctIndex: 1,
        feedback: 'Urgência artificial e pedido de senha são marcas de phishing, mesmo com remetente aparentemente conhecido (que pode ser falsificado). Não se clica nem se informa senha por e-mail: confirma-se por outro canal e reporta-se à TI.',
      },
      {
        id: 'fix-iprev-tech-email-4', type: 'quiz',
        prompt: 'No Gmail, a busca subject:convocação has:attachment encontra mensagens que:',
        options: [
          'Foram enviadas para "convocação" e estão na lixeira.',
          'Contêm a palavra convocação no corpo e foram lidas.',
          'Têm "convocação" no assunto e possuem anexo.',
          'Estão arquivadas com o marcador convocação.',
        ],
        correctIndex: 2,
        feedback: 'Os operadores refinam a busca: subject: limita ao assunto e has:attachment exige anexo; combinados, valem as duas condições ao mesmo tempo. Marcador seria label: e mensagens lidas, is:read — cada operador tem função própria.',
      },
    ],
  },
  'iprev-tech-meetings': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Teams, Zoom e Google Meet: o que cada um é',
        body: `Microsoft Teams, Zoom e Google Meet são plataformas de videoconferência e colaboração: reunião com áudio e vídeo, compartilhamento de tela, chat, gravação e agendamento por link. O Teams integra-se ao Microsoft 365 (arquivos, calendário do Outlook, equipes e canais de conversa permanentes); o Meet integra-se ao Google Workspace (Agenda, Drive, Gmail); o Zoom é uma plataforma independente, muito usada para reuniões e webinários com muitos participantes. A FCC cobra reconhecer a plataforma e seus recursos, não decorar menus.

O acesso costuma ser por link de convite enviado por e-mail ou agenda; o organizador define quem entra direto e quem aguarda na sala de espera (lobby) até ser admitido — recurso importante quando a reunião trata de dados de segurados e um estranho com o link não deve entrar. Também é possível exigir autenticação institucional, restringir quem apresenta e bloquear a reunião após o início. Link de reunião interna não se posta em rede social nem se encaminha sem critério: quem tem o link pode tentar entrar.`,
        keyPoints: [
          'Teams ↔ Microsoft 365; Meet ↔ Google Workspace; Zoom é independente.',
          'Sala de espera (lobby) controla quem entra na reunião.',
          'Link de reunião é credencial de acesso: não divulgue sem critério.',
        ],
      },
      {
        heading: 'Áudio, vídeo e presença: o básico bem feito',
        body: `Entrar com o microfone desligado (mudo) e só abrir para falar evita ruído de fundo, eco e conversas paralelas vazando para a reunião. Fone de ouvido melhora muito o áudio e a privacidade — numa sala compartilhada, o áudio da reunião no alto-falante expõe o conteúdo a quem passa. A câmera ligada ajuda a interação, mas fundo desfocado ou virtual protege o ambiente quando se trabalha de casa ou de local com informações visíveis atrás.

Recursos de participação: levantar a mão (sinaliza pedido de palavra sem interromper), chat da reunião (perguntas e links, sem atropelar quem fala), reações e enquetes. O organizador pode silenciar participantes, remover alguém e definir coorganizadores. Testar áudio e vídeo antes da reunião — as plataformas têm tela de prévia — evita os cinco minutos iniciais de "estão me ouvindo?". A banca cobra esse uso prático em cenários de etiqueta e de segurança, não a posição exata dos botões.`,
        keyPoints: [
          'Entre mudo, fale com fone, use fundo desfocado se preciso.',
          'Levantar a mão e chat organizam a palavra sem interromper.',
          'Organizador admite, silencia e remove participantes.',
        ],
      },
      {
        heading: 'Compartilhar tela sem compartilhar o que não deve',
        body: `Ao apresentar, pode-se compartilhar a tela inteira, uma janela específica ou uma guia do navegador. A escolha segura é a janela ou guia do material: compartilhar a tela inteira expõe notificações de e-mail e mensagens, outros documentos abertos e a área de trabalho — vazamento clássico em reunião com público externo. Antes de apresentar, feche ou minimize o que não é da reunião e desligue notificações.

Quem apresenta pode ser limitado pelo organizador (só apresentadores designados compartilham), evitando que um participante mostre conteúdo indevido. Ao terminar, pare o compartilhamento explicitamente. Se o material contém dados pessoais de segurados, avalie se a reunião é o canal certo e quem está presente: gravação e captura de tela pelos participantes não são totalmente controláveis, então a proteção real é não exibir o que não precisa ser exibido.`,
        keyPoints: [
          'Compartilhe a janela/guia do material, não a tela inteira.',
          'Feche documentos e desligue notificações antes de apresentar.',
          'Organizador pode restringir quem apresenta.',
        ],
      },
      {
        heading: 'Gravação, transcrição e registros da reunião',
        body: `As plataformas permitem gravar a reunião (áudio, vídeo, tela e chat) e gerar transcrição automática e legendas, recursos valiosos para acessibilidade e para a ata. Gravar exige ciência dos participantes — a plataforma avisa que a gravação começou — e, em reunião com dado pessoal ou sigiloso, a decisão de gravar e onde guardar o arquivo segue a política do órgão: gravação em conta pessoal ou link aberto é vazamento.

A ata ou o registro de decisões continua sendo o documento formal: a gravação é apoio, não substitui o registro assinado quando ele é exigido. Arquivos compartilhados no chat da reunião ficam acessíveis aos participantes; documento sigiloso não se joga no chat "para facilitar". Salas simultâneas (breakout rooms) dividem os participantes em grupos menores para discussão e depois os reúnem — recurso típico de capacitação e oficina, cobrado pelo conceito.`,
        keyPoints: [
          'Gravar avisa os participantes; arquivo segue a política do órgão.',
          'Transcrição/legenda apoiam acessibilidade e ata.',
          'Salas simultâneas dividem a turma em grupos de discussão.',
        ],
        codeBlock: `Recurso              Para que serve
Sala de espera       Controlar quem entra na reunião
Levantar a mão       Pedir a palavra sem interromper
Compartilhar janela  Mostrar só o material, não a tela toda
Gravação/transcrição Registro e acessibilidade (com ciência)
Salas simultâneas    Discussão em grupos menores
Fundo desfocado      Proteger o ambiente atrás de você`,
      },
      {
        heading: 'Agendar, convidar e conduzir com ordem',
        body: `Reunião boa começa no convite: título claro, data e horário com fuso, pauta ou objetivo, link da videoconferência e material prévio anexado. Agenda (Google) e Calendário (Outlook/Teams) geram o convite e o link automaticamente e permitem verificar disponibilidade dos participantes. Reagendar ou cancelar pelo próprio convite avisa todos — mandar e-mail solto "mudou o horário" gera desencontro.

Durante a reunião, o organizador conduz: abre com objetivo, controla o tempo, garante a palavra e fecha com decisões e responsáveis. Depois, envia o resumo/ata e os arquivos prometidos pelo canal oficial. A FCC cobra esse fluxo em cenário administrativo: a alternativa correta é a que usa o convite com link e pauta, admite participantes pela sala de espera, compartilha só a janela do material e registra as decisões — contra distratores como divulgar o link publicamente ou gravar sem avisar.`,
        keyPoints: [
          'Convite com pauta, horário e link; reagendar pelo convite.',
          'Condução: objetivo, tempo, palavra, decisões com responsáveis.',
          'Resumo/ata posterior pelo canal oficial.',
        ],
      },
    ],
    glossary: [
      { term: 'Sala de espera (lobby)', definition: 'Área onde participantes aguardam até o organizador admiti-los na reunião.', example: 'Estranho com o link fica no lobby e não entra na reunião sigilosa.' },
      { term: 'Compartilhamento de tela', definition: 'Exibição da tela, de uma janela ou de uma guia para os demais participantes.', example: 'Compartilhar só a janela da apresentação, não a tela inteira.' },
      { term: 'Salas simultâneas', definition: 'Divisão temporária dos participantes em grupos menores de discussão dentro da mesma reunião.', example: 'Oficina de capacitação com grupos de cinco servidores.' },
      { term: 'Modo apresentador', definition: 'Configuração em que só pessoas designadas podem compartilhar conteúdo.', example: 'Em audiência pública online, só a mesa apresenta.' },
      { term: 'Transcrição automática', definition: 'Conversão da fala em texto pela plataforma, gerando legendas e registro pesquisável.', example: 'Legenda ao vivo para participante com deficiência auditiva.' },
    ],
    concreteExample: {
      title: 'Reunião com segurados sem vazar a tela do sistema',
      scenario: 'Uma servidora vai apresentar, por videoconferência com representantes externos, um relatório consolidado de benefícios. No computador dela estão abertos o e-mail, o sistema com dados individuais e mensagens pessoais. Como conduzir a apresentação com segurança?',
      resolution: 'Passo 1 — antes de entrar, fechar/minimizar e-mail, sistema e mensagens, e desligar notificações. Passo 2 — ao apresentar, compartilhar apenas a janela do relatório consolidado, nunca a tela inteira. Passo 3 — admitir os participantes pela sala de espera, conferindo quem entrou, e não gravar sem ciência e necessidade. Passo 4 — se pedirem um dado individual, não abrir o sistema na tela compartilhada: anotar a demanda e responder depois pelo canal oficial. O cenário cobra compartilhamento de janela × tela inteira e controle de acesso.',
    },
    trap: 'Compartilhar a tela inteira e expor notificações e documentos abertos; divulgar o link da reunião como se fosse público; e gravar sem avisar os participantes. A alternativa segura compartilha só a janela do material, usa sala de espera e trata gravação com ciência e destino oficial.',
    activities: [
      {
        id: 'fix-iprev-tech-meetings-1', type: 'quiz',
        prompt: 'Ao apresentar um relatório numa reunião online, a forma mais segura de compartilhar é:',
        options: [
          'Compartilhar a tela inteira, para todos verem tudo.',
          'Compartilhar apenas a janela do relatório.',
          'Enviar a senha do computador aos participantes.',
          'Deixar o e-mail aberto ao lado para responder rápido.',
        ],
        correctIndex: 1,
        feedback: 'Compartilhar só a janela do material evita expor notificações, e-mails e outros documentos abertos. Tela inteira mostra tudo o que aparece no computador, e senha nunca se compartilha — segurança da reunião é mostrar apenas o necessário.',
      },
      {
        id: 'fix-iprev-tech-meetings-2', type: 'quiz',
        prompt: 'A sala de espera (lobby) de uma videoconferência serve para:',
        options: [
          'Gravar a reunião automaticamente.',
          'Dividir os participantes em grupos de discussão.',
          'Controlar quem entra, admitindo participantes um a um.',
          'Desfocar o fundo da imagem dos participantes.',
        ],
        correctIndex: 2,
        feedback: 'No lobby, quem clica no link aguarda até o organizador admitir — barreira contra entrada de estranhos com o link. Gravação, salas simultâneas e fundo desfocado são recursos diferentes, que a FCC coloca como distratores.',
      },
      {
        id: 'fix-iprev-tech-meetings-3', type: 'caso_pratico',
        prompt: 'Numa capacitação online, o instrutor quer que os 40 participantes discutam um caso em grupos de cinco e depois voltem à sala principal. O recurso adequado é:',
        options: [
          'Salas simultâneas (breakout rooms).',
          'Chat da reunião com todos falando ao mesmo tempo.',
          'Gravação da reunião para assistir depois.',
          'Compartilhamento de tela do instrutor.',
        ],
        correctIndex: 0,
        feedback: 'As salas simultâneas dividem a turma em grupos menores dentro da mesma reunião e depois reúnem todos. Chat geral não cria grupos, gravação só registra e compartilhar a tela do instrutor mantém todos como espectadores.',
      },
      {
        id: 'fix-iprev-tech-meetings-4', type: 'quiz',
        prompt: 'Sobre gravar uma reunião de trabalho, é correto afirmar que:',
        options: [
          'Pode ser feito sem avisar, pois a plataforma esconde a gravação.',
          'A gravação substitui qualquer ata ou registro formal exigido.',
          'O arquivo deve ficar na conta pessoal de quem gravou.',
          'Os participantes devem ter ciência, e o arquivo segue a política do órgão.',
        ],
        correctIndex: 3,
        feedback: 'As plataformas avisam quando a gravação começa, e gravar exige ciência dos participantes; o arquivo, podendo conter dados pessoais, fica sob as regras do órgão, não em conta pessoal. A gravação apoia a ata, mas não substitui o registro formal quando exigido.',
      },
    ],
  },
  'iprev-tech-network': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Redes por alcance: PAN, LAN, MAN e WAN',
        body: `Rede de computadores é o conjunto de equipamentos interligados para trocar dados e compartilhar recursos (arquivos, impressoras, internet). Pelo alcance: PAN é a rede pessoal, de poucos metros (celular e fone Bluetooth); LAN é a rede local de um prédio ou setor (os computadores do órgão ligados por cabos e Wi-Fi); MAN cobre uma cidade; WAN cobre grandes distâncias — a internet é a maior WAN, interligando redes do mundo inteiro.

Na LAN do órgão, um switch conecta os computadores entre si; o roteador conecta a rede local à internet e distribui endereços aos equipamentos; o modem faz a ligação com o provedor (em muitos equipamentos domésticos, modem e roteador vêm na mesma caixa, o que confunde a banca — e o candidato). Wi-Fi é a rede local sem fio; cabo Ethernet é a rede local cabeada, geralmente mais estável e rápida. A FCC cobra classificar pelo alcance e reconhecer o papel de switch × roteador.`,
        keyPoints: [
          'PAN metros, LAN prédio/setor, MAN cidade, WAN grandes distâncias.',
          'Switch liga os PCs da rede local; roteador liga a LAN à internet.',
          'Wi-Fi é LAN sem fio; Ethernet, LAN cabeada.',
        ],
        codeBlock: `Rede   Alcance típico              Exemplo
PAN    poucos metros               celular + fone Bluetooth
LAN    prédio / setor              computadores do órgão
MAN    cidade                      rede municipal
WAN    país / mundo                a internet

Switch: conecta equipamentos dentro da rede local
Roteador: conecta a rede local a outras redes (internet)`,
      },
      {
        heading: 'Internet, intranet e extranet',
        body: `A internet é a rede pública mundial, acessível a qualquer pessoa com uma conexão. A intranet é a rede interna e privada de uma organização: usa as mesmas tecnologias da internet (navegador, páginas, links), mas só é acessível a quem está dentro — no local ou por acesso remoto autorizado (VPN). Nela ficam sistemas internos, normas, ramais e comunicados que não são públicos. A extranet é a extensão controlada da intranet a parceiros externos autorizados, como uma empresa conveniada que acessa um sistema específico do órgão com login próprio.

A troca clássica da FCC: "intranet é uma internet menor e mais lenta" (não: é questão de acesso, não de tamanho/velocidade) e "tudo que está na intranet também está na internet" (não está — é justamente o contrário). Publicar na internet um documento que deveria ficar na intranet é vazamento; e esperar encontrar na internet pública um sistema interno é erro de conceito que a banca coloca em cenário.`,
        keyPoints: [
          'Internet: pública. Intranet: interna e privada, mesma tecnologia.',
          'Extranet: acesso externo autorizado a parte da rede interna.',
          'Diferença é de acesso/permissão, não de velocidade.',
        ],
      },
      {
        heading: 'Endereços e nomes: IP, DNS e URL',
        body: `Cada equipamento numa rede tem um endereço IP, número que o identifica para envio e recebimento de dados (como 192.168.0.10 na rede local; na internet, endereços públicos, hoje também no formato IPv6, mais longo). Como ninguém decora números, o DNS traduz nomes amigáveis (www.exemplo.gov.br) para o endereço IP correspondente — é a "lista telefônica" da internet. Se o DNS falha, o site pode existir e mesmo assim não abrir pelo nome.

A URL é o endereço completo de um recurso: protocolo (https), domínio (www.exemplo.gov.br) e caminho da página. Ler a URL com atenção é defesa contra golpe: o domínio verdadeiro é o trecho principal antes da primeira barra; em "exemplo.gov.br.seguro-login.com", o domínio real é seguro-login.com, e o resto é enfeite para enganar. A FCC cobra essa leitura tanto em segurança quanto em redes. Download é baixar dados para o seu equipamento; upload é enviar — em geral a velocidade de download contratada é maior que a de upload.`,
        keyPoints: [
          'IP identifica o equipamento; DNS traduz nome em IP.',
          'URL = protocolo + domínio + caminho; confira o domínio real.',
          'Download baixa; upload envia.',
        ],
      },
      {
        heading: 'Protocolos e serviços: TCP/IP, HTTP/HTTPS, VPN',
        body: `Protocolos são as regras de comunicação entre equipamentos. O conjunto TCP/IP é a base da internet: o IP endereça e encaminha os pacotes de dados; o TCP garante a entrega ordenada e completa, pedindo reenvio do que se perdeu. Sobre essa base rodam os serviços: HTTP/HTTPS para páginas web (o S indica conexão criptografada, com certificado que autentica o site), SMTP/IMAP para e-mail, FTP e seus sucessores para transferência de arquivos.

A VPN (rede privada virtual) cria um túnel criptografado entre o computador do servidor e a rede do órgão, permitindo acessar a intranet de casa como se estivesse no prédio, com segurança mesmo numa rede Wi-Fi pública. Sem VPN, acessar sistema interno de fora geralmente nem é possível — e tentar contornar isso com ferramentas não autorizadas viola a política de segurança. Criptografia, aqui, é o que impede que o conteúdo trafegue legível para quem interceptar a conexão.`,
        keyPoints: [
          'TCP/IP: IP endereça/encaminha; TCP garante entrega completa e ordenada.',
          'HTTPS = HTTP com criptografia e certificado do site.',
          'VPN: túnel seguro para acessar a intranet de fora.',
        ],
      },
      {
        heading: 'Conexão no dia a dia: provedor, banda e sintomas',
        body: `O provedor de internet (ISP) é a empresa que fornece o acesso; a velocidade contratada é a largura de banda, medida em megabits por segundo (Mbps), com teto teórico de download em MB/s igual a um oitavo desse valor. Muitos equipamentos dividindo o Wi-Fi, distância do roteador e interferência reduzem a velocidade real. Cabo tende a entregar desempenho mais estável que Wi-Fi para o posto fixo de trabalho.

Sintomas e leituras que a prova explora: "a intranet abre, mas nenhum site externo" sugere problema na saída para a internet, não no computador; "o Wi-Fi conecta, mas sem internet" indica rede local funcionando e falha no provedor/roteador; "só um computador sem rede" aponta para cabo, placa ou configuração daquela máquina. Distinguir falha local × falha geral evita chamado errado e é exatamente o raciocínio que a FCC testa em cenário.`,
        keyPoints: [
          'Banda em Mbps; download em MB/s é um oitavo do valor.',
          'Intranet ok + internet fora = problema na saída/provedor.',
          'Um PC só sem rede = problema local daquela máquina/cabo.',
        ],
      },
    ],
    glossary: [
      { term: 'LAN', definition: 'Rede local que interliga equipamentos num prédio ou setor.', example: 'Computadores e impressoras do órgão ligados por switch e Wi-Fi.' },
      { term: 'Intranet', definition: 'Rede interna e privada da organização, com tecnologia da internet e acesso restrito.', example: 'Portal interno com normas, ramais e sistemas do IPREV-MA.' },
      { term: 'Endereço IP', definition: 'Número que identifica um equipamento numa rede para envio e recebimento de dados.', example: '192.168.0.10 para um computador da rede local.' },
      { term: 'DNS', definition: 'Serviço que traduz nomes de domínio em endereços IP.', example: 'Transforma www.exemplo.gov.br no IP do servidor.' },
      { term: 'VPN', definition: 'Túnel criptografado que liga o computador à rede do órgão com segurança, de qualquer lugar.', example: 'Acessar a intranet de casa durante o teletrabalho.' },
    ],
    concreteExample: {
      title: 'A intranet funciona, mas nenhum site externo abre',
      scenario: 'Numa manhã, os servidores acessam normalmente o sistema interno e a pasta compartilhada, mas nenhum site da internet carrega, em todos os computadores do prédio. Um colega sugere trocar os computadores. Qual a leitura correta do problema?',
      resolution: 'Passo 1 — a rede local está funcionando (sistema interno e pasta compartilhada respondem), logo computadores, switch e cabeamento interno estão ok. Passo 2 — a falha atinge todos e só o acesso externo: o problema está na saída para a internet — roteador de borda, link ou provedor. Passo 3 — acionar a TI informando exatamente esse quadro (intranet sim, internet não, prédio todo), que direciona o diagnóstico. Trocar computadores não resolve falha de link. A FCC cobra essa separação entre rede local e acesso externo.',
    },
    trap: 'Confundir intranet com "internet pequena/lenta" e switch com roteador: intranet é rede privada de acesso restrito; o switch conecta equipamentos dentro da rede local, e o roteador conecta a rede local à internet. E em URL de golpe, o domínio real é o trecho antes da primeira barra.',
    activities: [
      {
        id: 'fix-iprev-tech-network-1', type: 'quiz',
        prompt: 'A intranet de um órgão público caracteriza-se por ser:',
        options: [
          'Uma rede interna e privada, acessível apenas a usuários autorizados.',
          'Uma versão mais lenta e menor da internet pública.',
          'A rede que conecta o órgão diretamente aos segurados.',
          'Um programa de navegação instalado nos computadores.',
        ],
        correctIndex: 0,
        feedback: 'Intranet usa a tecnologia da internet (navegador, páginas) mas com acesso restrito ao público interno ou a quem tem acesso remoto autorizado. Não é questão de tamanho ou velocidade, e sim de permissão de acesso.',
      },
      {
        id: 'fix-iprev-tech-network-2', type: 'quiz',
        prompt: 'O serviço que traduz nomes como www.exemplo.gov.br em endereços IP é o:',
        options: [
          'SMTP.',
          'DNS.',
          'FTP.',
          'VPN.',
        ],
        correctIndex: 1,
        feedback: 'O DNS é a lista telefônica da internet: converte o nome amigável no IP do servidor. SMTP envia e-mail, FTP transfere arquivos e VPN cria túnel seguro de acesso remoto — funções distintas que a FCC embaralha.',
      },
      {
        id: 'fix-iprev-tech-network-3', type: 'caso_pratico',
        prompt: 'Em teletrabalho, uma servidora precisa acessar um sistema que só existe na intranet do órgão. O recurso adequado e seguro é:',
        options: [
          'Buscar o sistema num buscador público da internet.',
          'Pedir a um colega que compartilhe a senha dele.',
          'Conectar-se pela VPN institucional e então acessar a intranet.',
          'Desativar o antivírus para liberar o acesso.',
        ],
        correctIndex: 2,
        feedback: 'A VPN cria um túnel criptografado até a rede do órgão, permitindo usar a intranet de fora com segurança e com as credenciais da própria servidora. Sistema interno não aparece em buscador público, senha não se compartilha e antivírus não bloqueia esse acesso legítimo.',
      },
      {
        id: 'fix-iprev-tech-network-4', type: 'quiz',
        prompt: 'A rede que interliga os computadores de um mesmo prédio ou setor é classificada como:',
        options: [
          'WAN.',
          'PAN.',
          'MAN.',
          'LAN.',
        ],
        correctIndex: 3,
        feedback: 'LAN é a rede local, de alcance de um prédio ou setor. PAN é a rede pessoal de poucos metros (Bluetooth), MAN cobre uma cidade e WAN grandes distâncias, como a própria internet.',
      },
    ],
  },
  'iprev-tech-browsers': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'O que é um navegador e os três do edital',
        body: `Navegador (browser) é o programa que acessa e exibe páginas e sistemas web: ele pede a página ao servidor, interpreta o código recebido (HTML, CSS, JavaScript) e monta o que aparece na tela. Google Chrome, Microsoft Edge e Mozilla Firefox são os três citados no edital. Chrome e Edge compartilham a mesma base tecnológica (Chromium), por isso muitos recursos e atalhos coincidem; o Firefox usa motor próprio (Gecko) e é mantido por uma fundação sem fins lucrativos.

Não confunda navegador com buscador: Chrome/Edge/Firefox são programas; Google/Bing/DuckDuckGo são serviços de busca acessados dentro do navegador, pela barra de endereços ou pela página do buscador. A FCC cobra essa troca: "o Google é um navegador" está errado (é buscador e empresa; o navegador é o Chrome). Também não confunda com o sistema operacional: o navegador roda sobre o Windows, não o substitui.`,
        keyPoints: [
          'Chrome, Edge e Firefox são navegadores; Google/Bing são buscadores.',
          'Chrome e Edge têm base Chromium; Firefox usa motor próprio.',
          'Navegador interpreta e exibe páginas/sistemas web.',
        ],
      },
      {
        heading: 'Abas, janelas e os atalhos que mais caem',
        body: `Cada página aberta ocupa uma aba (guia); várias abas vivem numa janela, e pode haver várias janelas. Os atalhos universais: Ctrl+T abre nova aba, Ctrl+W fecha a aba atual, Ctrl+Shift+T reabre a última aba fechada (salvador quando se fecha a aba do sistema sem querer), Ctrl+Tab avança para a próxima aba e Ctrl+1 a Ctrl+8 saltam para a aba da posição. Ctrl+L leva o cursor à barra de endereços para digitar outro endereço; F5 (ou Ctrl+R) recarrega a página; Esc interrompe o carregamento.

Para localizar texto na página, Ctrl+F abre a busca interna; Ctrl+D adiciona a página aos favoritos; Ctrl+H abre o histórico e Ctrl+J, os downloads (no Chrome/Edge). Ampliar/reduzir a página é Ctrl+mais/Ctrl+menos, e Ctrl+0 volta ao tamanho normal; F11 alterna tela cheia. A FCC troca Ctrl+W (fechar aba) com Alt+F4 (fechar janela/programa) e Ctrl+T (nova aba) com Ctrl+N (nova janela): decorar o trio T/W/Shift+T resolve boa parte das questões de atalho.`,
        keyPoints: [
          'Ctrl+T nova aba; Ctrl+W fecha aba; Ctrl+Shift+T reabre a fechada.',
          'Ctrl+L barra de endereços; Ctrl+F buscar na página; F5 recarregar.',
          'Ctrl+H histórico; Ctrl+J downloads; Ctrl+D favoritos.',
        ],
        codeBlock: `Atalho          Função no navegador
Ctrl + T        Nova aba
Ctrl + W        Fechar a aba atual
Ctrl + Shift + T Reabrir a última aba fechada
Ctrl + L        Ir para a barra de endereços
Ctrl + F        Buscar texto na página
Ctrl + D        Adicionar aos favoritos
Ctrl + H        Histórico
Ctrl + J        Downloads
F5              Recarregar a página`,
      },
      {
        heading: 'Histórico, favoritos, cache e cookies',
        body: `O histórico registra as páginas visitadas, permitindo voltar a um endereço sem decorá-lo; favoritos (marcadores) guardam atalhos permanentes organizados em pastas — histórico é automático e temporário, favorito é escolha do usuário. O cache guarda cópias de elementos das páginas (imagens, scripts) para carregá-las mais rápido na próxima visita; quando uma página mostra conteúdo velho ou quebrado, limpar o cache ou recarregar forçando atualização costuma resolver.

Cookies são pequenos arquivos que os sites gravam no navegador para lembrar login, preferências e carrinho — e também para rastrear navegação entre sites. Aceitar cookies não é obrigatório para todo site, e limpar cookies encerra sessões logadas. Em computador compartilhado do setor, o cuidado é não deixar sessão de sistema aberta nem salvar senha no navegador: o próximo usuário herdaria o acesso. Sincronização com conta pessoal (favoritos, senhas, histórico) também não deve ser ativada na máquina do órgão.`,
        keyPoints: [
          'Histórico é automático; favorito é atalho escolhido e permanente.',
          'Cache acelera revisitas; limpar resolve página desatualizada/quebrada.',
          'Cookies lembram login e rastreiam; limpar encerra sessões.',
        ],
      },
      {
        heading: 'Navegação privada, extensões e configurações',
        body: `O modo de navegação privada — janela anônima no Chrome (Ctrl+Shift+N), InPrivate no Edge (Ctrl+Shift+N) e janela privativa no Firefox (Ctrl+Shift+P) — não grava histórico, cookies e dados de formulário naquele computador ao fechar a janela. O que ele NÃO faz: não torna o usuário anônimo na internet. O provedor, o órgão (na rede corporativa) e os sites visitados continuam podendo registrar o acesso; downloads e favoritos salvos permanecem. A alternativa "navegação anônima impede qualquer rastreamento" é falsa e cai sempre.

Extensões são complementos que adicionam funções ao navegador (bloqueador de anúncios, gerenciador de senhas, leitor de PDF). Extensão demais ou de origem duvidosa pode espionar a navegação e roubar dados: instale só as necessárias e de fontes oficiais, e no computador do órgão, apenas as autorizadas pela TI. Nas configurações ficam página inicial, buscador padrão, permissões de sites (câmera, microfone, localização, notificações) e o gerenciamento de senhas salvas — permitir notificação de site desconhecido é fonte de spam e golpe.`,
        keyPoints: [
          'Privado não grava histórico local, mas não é anonimato na rede.',
          'Chrome/Edge: Ctrl+Shift+N; Firefox: Ctrl+Shift+P.',
          'Extensão só oficial e necessária; cuidado com permissões de sites.',
        ],
      },
      {
        heading: 'Segurança ao navegar: HTTPS, cadeado e downloads',
        body: `Antes de digitar senha ou dado pessoal, confira o endereço: conexão HTTPS com cadeado indica tráfego criptografado e certificado do domínio — mas não garante que o site seja honesto; um golpe pode ter HTTPS no domínio falso dele. O que protege é o domínio certo, digitado ou vindo de favorito confiável, não de link em mensagem urgente. Avisos de certificado inválido não devem ser ignorados "para continuar": eles indicam problema de identidade do site ou interceptação.

Downloads devem vir de fontes oficiais; programa baixado de site de "download grátis" costuma vir com instaladores que empurram adwares. O navegador avisa sobre arquivo perigoso e site enganoso (proteção contra phishing integrada) — levar o aviso a sério faz parte da questão. Manter o navegador atualizado fecha falhas de segurança; ele se atualiza sozinho, mas pode pedir reinício para concluir. E sair da conta (logoff) ao terminar de usar sistema em máquina compartilhada vale mais que fechar a aba.`,
        keyPoints: [
          'HTTPS criptografa, mas não legitima domínio falso: confira o endereço.',
          'Aviso de certificado/site enganoso não se ignora.',
          'Download só de fonte oficial; navegador atualizado e logoff ao sair.',
        ],
      },
    ],
    glossary: [
      { term: 'Navegador (browser)', definition: 'Programa que acessa, interpreta e exibe páginas e sistemas web.', example: 'Google Chrome, Microsoft Edge e Mozilla Firefox.' },
      { term: 'Aba (guia)', definition: 'Página aberta dentro da janela do navegador; várias abas coexistem numa janela.', example: 'Sistema de benefícios numa aba e e-mail em outra.' },
      { term: 'Cache', definition: 'Cópias locais de elementos de páginas, para carregamento mais rápido nas revisitas.', example: 'Logotipo do portal guardado para não baixar de novo.' },
      { term: 'Cookie', definition: 'Pequeno arquivo gravado pelo site para lembrar login, preferências e navegação.', example: 'Manter a sessão aberta ao voltar ao sistema.' },
      { term: 'Navegação privada', definition: 'Modo que não grava histórico e cookies locais ao fechar a janela, sem dar anonimato na rede.', example: 'Janela anônima do Chrome (Ctrl+Shift+N).' },
    ],
    concreteExample: {
      title: 'A aba do sistema fechou no meio do atendimento',
      scenario: 'Durante um atendimento, a servidora fecha sem querer a aba do sistema de benefícios, com a consulta do segurado aberta. Ela teme ter perdido tudo e pensa em reiniciar o computador. Qual a saída rápida?',
      resolution: 'Passo 1 — pressionar Ctrl+Shift+T: o navegador reabre a última aba fechada, na mesma página. Passo 2 — se a sessão do sistema ainda estiver válida, a consulta volta; se tiver expirado, basta logar novamente e refazer a consulta — os dados do sistema estão no servidor, não na aba. Passo 3 — para não repetir, fixar a aba do sistema (botão direito na aba > Fixar) reduz fechamentos acidentais. Reiniciar o computador seria o caminho mais lento e desnecessário. O atalho Ctrl+Shift+T é o ponto cobrado.',
    },
    trap: 'Navegação privada não é anonimato: ela só não grava histórico/cookies no computador; provedor, rede do órgão e sites continuam registrando o acesso. E navegador não é buscador: Chrome é o programa, Google é o serviço de busca.',
    activities: [
      {
        id: 'fix-iprev-tech-browsers-1', type: 'quiz',
        prompt: 'Para reabrir a última aba fechada no navegador, usa-se:',
        options: [
          'Ctrl + T.',
          'Ctrl + W.',
          'Ctrl + Shift + T.',
          'Alt + F4.',
        ],
        correctIndex: 2,
        feedback: 'Ctrl+Shift+T reabre a aba fechada mais recentemente, recuperando a página. Ctrl+T abre uma aba nova em branco, Ctrl+W fecha a aba atual e Alt+F4 fecha a janela inteira — o trio de atalhos de aba é clássico da FCC.',
      },
      {
        id: 'fix-iprev-tech-browsers-2', type: 'quiz',
        prompt: 'Sobre o modo de navegação privada (janela anônima), é correto afirmar que:',
        options: [
          'Impede que o provedor e os sites registrem o acesso.',
          'Não grava histórico e cookies no computador ao fechar a janela.',
          'Apaga automaticamente os arquivos baixados durante o uso.',
          'Dispensa o uso de senha nos sistemas acessados.',
        ],
        correctIndex: 1,
        feedback: 'A navegação privada só evita o registro local (histórico, cookies, formulários). Provedor, rede corporativa e sites continuam podendo registrar o acesso, downloads permanecem no disco e senhas continuam necessárias — anonimato total é o distrator.',
      },
      {
        id: 'fix-iprev-tech-browsers-3', type: 'quiz',
        prompt: 'Assinale a alternativa que contém apenas navegadores.',
        options: [
          'Google, Bing e Yahoo.',
          'Windows, Linux e Android.',
          'Word, Excel e PowerPoint.',
          'Chrome, Edge e Firefox.',
        ],
        correctIndex: 3,
        feedback: 'Chrome, Edge e Firefox são navegadores. Google, Bing e Yahoo são buscadores; Windows, Linux e Android são sistemas operacionais; Word, Excel e PowerPoint são aplicativos de escritório — a banca mistura as categorias na mesma questão.',
      },
      {
        id: 'fix-iprev-tech-browsers-4', type: 'caso_pratico',
        prompt: 'Uma página do portal interno insiste em mostrar informações antigas, mesmo após atualização do conteúdo pela TI. A providência inicial adequada é:',
        options: [
          'Recarregar a página e, persistindo, limpar o cache do navegador.',
          'Trocar o monitor do computador.',
          'Desinstalar o navegador e usar o e-mail.',
          'Apagar os favoritos salvos.',
        ],
        correctIndex: 0,
        feedback: 'O cache guarda cópias antigas de elementos da página para acelerar o carregamento; recarregar (F5) e limpar o cache forçam buscar a versão atual no servidor. Monitor, desinstalação e favoritos não têm relação com conteúdo desatualizado.',
      },
    ],
  },
  'iprev-tech-search': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Como o buscador responde: palavras-chave e relevância',
        body: `Um buscador (Google, Bing) mantém um índice gigantesco de páginas e, diante da consulta, devolve resultados ordenados por relevância estimada — não por verdade nem por ordem oficial. Os primeiros resultados podem incluir anúncios (identificados como patrocinados), que pagaram para aparecer. Entender isso muda a leitura: estar no topo não significa ser a fonte certa, sobretudo em tema de benefício previdenciário, em que sites comerciais disputam cliques com promessas.

A consulta funciona melhor com palavras-chave específicas do que com frases longas e genéricas: em vez de "quero saber como funciona o benefício", buscar os termos técnicos do assunto, com o nome do órgão ou da lei. Acrescentar o ano, o estado (Maranhão) ou o número do edital refina o resultado. E a página de resultados já traz trechos que permitem avaliar antes de clicar — clicar no primeiro link sem ler é o erro que a banca pune em cenário.`,
        keyPoints: [
          'Buscador ordena por relevância estimada; topo pode ser anúncio.',
          'Palavras-chave específicas funcionam melhor que frase genérica.',
          'Leia os trechos antes de clicar; avalie a fonte.',
        ],
      },
      {
        heading: 'Operadores que refinam: aspas, menos, site:, filetype:',
        body: `Operadores de busca são comandos digitados junto à consulta. Aspas buscam a expressão exata: "técnico previdenciário" só traz páginas com essa sequência. O sinal de menos exclui um termo: benefício -comercial remove resultados com a palavra comercial. site: restringe a um domínio: site:gov.br edital limita a sites governamentais, e site:ma.gov.br, ao governo do Maranhão. filetype: filtra o formato: filetype:pdf edital traz documentos PDF. intitle: exige a palavra no título da página e inurl:, no endereço.

Combinar operadores é a habilidade cobrada: site:gov.br "edital" filetype:pdf junta domínio oficial, expressão exata e formato. O OR (em maiúsculas) aceita um termo ou outro: recenseador OR entrevistador. A FCC cobra o significado de cada operador e a montagem da consulta para um objetivo dado — por exemplo, "encontrar o edital em PDF apenas em sites do governo" pede site: + filetype:pdf + termo. Operador errado (trocar site: por filetype:) é o distrator.`,
        keyPoints: [
          'Aspas = expressão exata; menos = exclui termo.',
          'site: restringe domínio; filetype: filtra formato.',
          'intitle:/inurl: miram título/endereço; OR aceita alternativas.',
        ],
        codeBlock: `Consulta de exemplo                 O que ela faz
"técnico previdenciário"            Expressão exata
edital -retificação                 Exclui resultados com "retificação"
site:gov.br edital                  Só em sites governamentais
filetype:pdf edital                 Só documentos PDF
site:ma.gov.br "edital" filetype:pdf  Combina os três refinamentos
concurso OR processo seletivo       Um termo ou o outro`,
      },
      {
        heading: 'Avaliar a fonte: quem publica, quando e com que interesse',
        body: `Encontrar não é confiar. Antes de usar uma informação — sobretudo para orientar um segurado — confira: quem publica (órgão oficial, imprensa reconhecida, site comercial, blog anônimo), quando foi publicado/atualizado (regra previdenciária muda; página antiga pode estar superada), se cita a fonte primária (lei, edital, instrução normativa) e se outros veículos confiáveis dizem o mesmo. Domínio .gov.br indica órgão público brasileiro; .leg.br, Legislativo; .jus.br, Judiciário — pistas úteis, embora o conteúdo ainda precise ser lido com atenção à data.

Para o trabalho no IPREV-MA, a hierarquia prática é: legislação e atos oficiais primeiro; depois, canais oficiais do órgão e do governo; por último, comentários e resumos de terceiros, sempre conferidos na fonte. Repassar ao segurado uma regra lida num blog desatualizado pode gerar expectativa indevida ou perda de prazo. A questão de prova costuma opor o site oficial atualizado ao blog chamativo com a informação errada — e a resposta certa é a fonte oficial.`,
        keyPoints: [
          'Confira autor, data, fonte primária e confirmação cruzada.',
          '.gov.br/.leg.br/.jus.br indicam Poderes/órgãos oficiais.',
          'Regra previdenciária se confirma na lei/ato oficial, não em blog.',
        ],
      },
      {
        heading: 'Busca dentro de sistemas e documentos',
        body: `Pesquisar não é só no buscador da internet: dentro de uma página, Ctrl+F localiza o termo; dentro de um PDF longo, a busca do leitor encontra o artigo citado; no e-mail, operadores como from: e subject: acham a mensagem; no Drive/SharePoint, a busca alcança nome e conteúdo dos arquivos do setor. Saber onde buscar evita o caminho errado — procurar no Google um documento interno que só existe na intranet, por exemplo, não traz resultado e ainda expõe o termo pesquisado.

Também vale conhecer os filtros das páginas de resultados: por data (últimas 24 horas, último ano), por tipo (notícias, imagens, vídeos) e por idioma/região. Em tema que muda rápido — retificação de edital, por exemplo — filtrar por data recente separa o ato novo do antigo. A banca cobra o filtro adequado ao objetivo: "a retificação publicada esta semana" pede busca com restrição de data e, de preferência, site: no domínio oficial.`,
        keyPoints: [
          'Ctrl+F busca na página/PDF; operadores buscam no e-mail e no Drive.',
          'Documento interno se busca na intranet, não no Google.',
          'Filtro de data separa ato novo de conteúdo antigo.',
        ],
      },
      {
        heading: 'Desinformação e o cuidado redobrado com IA',
        body: `Resultados de busca e respostas de IA generativa podem trazer informação falsa com aparência convincente: site que imita órgão oficial, notícia antiga recirculada como nova, texto gerado com citação inventada. O antídoto é o mesmo: voltar à fonte primária. Se a resposta cita uma lei ou um edital, abra a lei ou o edital; se não cita fonte verificável, trate como rascunho, não como fundamento.

Também proteja a própria busca: não digite dados pessoais de segurados (nome completo com CPF, número de benefício) em buscadores públicos — a consulta pode ficar registrada e não é necessária para pesquisar a regra geral. Pesquise o conceito, não a pessoa. Em cenário de prova, a alternativa correta combina operador adequado, fonte oficial e nenhum dado pessoal exposto na consulta.`,
        keyPoints: [
          'Citação sem fonte verificável não fundamenta decisão.',
          'Não pesquise dado pessoal de segurado em buscador público.',
          'Pesquise o conceito/regra, não a pessoa.',
        ],
      },
    ],
    glossary: [
      { term: 'Operador de busca', definition: 'Comando digitado na consulta que refina os resultados, como site: e filetype:.', example: 'site:gov.br filetype:pdf edital.' },
      { term: 'Expressão exata', definition: 'Busca entre aspas que exige a sequência de palavras exatamente como digitada.', example: '"técnico previdenciário" entre aspas.' },
      { term: 'Fonte primária', definition: 'Documento original que estabelece a regra: lei, edital, ato oficial.', example: 'O texto do edital, em vez do resumo de um blog.' },
      { term: 'Resultado patrocinado', definition: 'Anúncio pago exibido no topo da busca, identificado como tal.', example: 'Site comercial pagando para aparecer antes do órgão oficial.' },
      { term: 'Índice do buscador', definition: 'Base de páginas catalogadas pelo buscador, consultada a cada pesquisa.', example: 'Página nova pode levar tempo para entrar no índice.' },
    ],
    concreteExample: {
      title: 'Achar o edital oficial em PDF, sem cair em site comercial',
      scenario: 'Um candidato pergunta onde está o edital do concurso. A servidora quer localizar o documento oficial em PDF, publicado pelo governo, evitando sites de cursos que resumem (e às vezes erram) o conteúdo. Como montar a busca?',
      resolution: 'Passo 1 — montar a consulta com operadores: site:gov.br "edital" filetype:pdf, acrescentando o nome do órgão/concurso para estreitar. Passo 2 — nos resultados, ignorar anúncios patrocinados e conferir o domínio oficial e a data de publicação. Passo 3 — abrir o PDF e confirmar que é o edital (e verificar se há retificações posteriores, buscando também "retificação" no mesmo domínio). A combinação site: + aspas + filetype: é exatamente a habilidade que a FCC isola.',
    },
    trap: 'Tratar o primeiro resultado como o mais confiável: o topo pode ser anúncio pago ou site comercial bem otimizado. E trocar os operadores — site: restringe o domínio, filetype: filtra o formato; aspas exigem a expressão exata, não "destacam" a palavra.',
    activities: [
      {
        id: 'fix-iprev-tech-search-1', type: 'quiz',
        prompt: 'A consulta site:gov.br filetype:pdf "edital" retorna:',
        options: [
          'Editais em qualquer formato, em sites comerciais.',
          'Páginas com a palavra edital no título, em qualquer domínio.',
          'Documentos PDF com "edital", apenas em sites governamentais.',
          'Resultados que excluem a palavra edital.',
        ],
        correctIndex: 2,
        feedback: 'Cada operador faz sua parte: site:gov.br limita ao domínio governamental, filetype:pdf exige o formato PDF e as aspas pedem a expressão exata. Excluir termo seria o sinal de menos, e título seria intitle: — operadores diferentes, resultados diferentes.',
      },
      {
        id: 'fix-iprev-tech-search-2', type: 'quiz',
        prompt: 'Na busca benefício -comercial, o sinal de menos serve para:',
        options: [
          'Buscar a expressão exata "benefício comercial".',
          'Excluir dos resultados as páginas que contêm "comercial".',
          'Ordenar os resultados do mais antigo ao mais novo.',
          'Restringir a busca a sites comerciais.',
        ],
        correctIndex: 1,
        feedback: 'O menos colado ao termo o exclui dos resultados, útil para afastar um sentido indesejado da palavra. Expressão exata é função das aspas, e restringir domínio é função do site: — a FCC troca os operadores entre si.',
      },
      {
        id: 'fix-iprev-tech-search-3', type: 'caso_pratico',
        prompt: 'Ao pesquisar uma regra de benefício para orientar um segurado, a conduta mais adequada é:',
        options: [
          'Usar o primeiro resultado, pois o buscador ordena por verdade.',
          'Confiar no blog com a explicação mais simples e recente.',
          'Digitar nome e CPF do segurado no buscador para personalizar.',
          'Confirmar a regra na fonte oficial (lei, ato ou canal do órgão) e conferir a data.',
        ],
        correctIndex: 3,
        feedback: 'Buscador ordena por relevância, não por verdade, e o topo pode ser anúncio. Regra previdenciária se confirma na fonte primária atualizada; e dado pessoal de segurado nunca vai para buscador público — pesquisa-se o conceito, não a pessoa.',
      },
      {
        id: 'fix-iprev-tech-search-4', type: 'quiz',
        prompt: 'As aspas numa consulta de busca, como em "técnico previdenciário", indicam que o buscador deve:',
        options: [
          'Encontrar a expressão exata, naquela ordem de palavras.',
          'Ignorar as palavras entre aspas.',
          'Buscar apenas em documentos PDF.',
          'Traduzir a expressão para outros idiomas.',
        ],
        correctIndex: 0,
        feedback: 'Aspas exigem a sequência exata de palavras, eliminando páginas em que "técnico" e "previdenciário" aparecem separados ou em outro contexto. Formato é filetype:, e ignorar termo é o sinal de menos.',
      },
    ],
  },
  'iprev-tech-cloud': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'O que é computação em nuvem, sem mistério',
        body: `Computação em nuvem é usar recursos de computação — armazenamento, programas, servidores — pela internet, hospedados em centros de dados de um provedor, em vez de instalados só no computador local. O arquivo "na nuvem" está fisicamente em servidores do provedor (Google Drive, OneDrive, Dropbox são exemplos de armazenamento em nuvem), acessível de qualquer aparelho com login e conexão. A vantagem é acesso de qualquer lugar, colaboração e cópia fora do prédio; o preço é depender de internet e da conta estar segura.

Os modelos de serviço que a prova pode citar: SaaS é o programa pronto usado pela internet (Gmail, Google Documentos, Microsoft 365 web); PaaS é a plataforma para desenvolver e hospedar aplicações; IaaS é a infraestrutura alugada (servidores e armazenamento virtuais). Para o técnico previdenciário, o uso é quase todo SaaS e armazenamento. A FCC cobra a ideia central — recurso remoto acessado pela rede — e a troca com "guardar no pendrive", que é mídia local, não nuvem.`,
        keyPoints: [
          'Nuvem = recursos em servidores do provedor, acessados pela internet.',
          'SaaS programa pronto; PaaS plataforma; IaaS infraestrutura.',
          'Pendrive é mídia local, não nuvem.',
        ],
      },
      {
        heading: 'Armazenamento em rede local × nuvem',
        body: `Antes da nuvem, o compartilhamento era o servidor de arquivos da rede local: pasta do setor acessível pelos computadores do prédio, muitas vezes mapeada como uma unidade de rede (por exemplo, unidade Z:). Funciona sem internet, dentro da LAN, e o controle é todo do órgão. A limitação é o acesso de fora: sem VPN, quem está em casa não alcança a pasta. A nuvem resolve o acesso remoto e a colaboração externa, mas coloca os dados sob o provedor contratado, exigindo contrato e regras de proteção de dados.

Na prática, muitos órgãos combinam os dois: sistemas e pastas sensíveis na rede interna, colaboração e documentos de trabalho na nuvem institucional contratada. O que não cabe em nenhum dos dois é o arquivo oficial guardado só no disco local de um computador ou em nuvem pessoal do servidor: no primeiro caso, some com a máquina; no segundo, sai do controle do órgão. A banca cobra esse juízo em cenário de "onde guardar o documento do setor".`,
        keyPoints: [
          'Servidor de arquivos local: acesso na LAN, controle do órgão, fora só com VPN.',
          'Nuvem institucional: acesso remoto e colaboração, sob contrato.',
          'Documento oficial não mora em disco local nem em nuvem pessoal.',
        ],
        codeBlock: `Onde guardar          Acesso              Controle
Disco local (PC)      só naquela máquina  frágil: some com o PC
Servidor de arquivos  rede local / VPN    do órgão
Nuvem institucional   internet, com login órgão + provedor contratado
Nuvem pessoal         internet, conta sua fora do controle do órgão`,
      },
      {
        heading: 'Sincronização, compartilhamento e permissões',
        body: `Serviços de nuvem sincronizam: o arquivo alterado num aparelho é atualizado nos demais e na cópia do provedor. Sincronizar não é o mesmo que backup — exclusão e criptografia por ransomware podem se propagar pela sincronização, enquanto o backup com histórico de versões permite voltar atrás. O histórico de versões da nuvem ajuda em edições recentes, mas não substitui a política de backup do órgão.

Compartilhar na nuvem é conceder permissão: visualizar, comentar ou editar, para pessoas nomeadas ou por link. Link aberto e nível editor são o vazamento clássico; o correto é pessoa específica, menor nível necessário e revogação ao fim do uso. Também é possível definir expiração do acesso e impedir download/impressão por leitores, conforme o serviço e a conta. Quem recebe um compartilhamento não vira dono do arquivo: o proprietário pode alterar permissões e excluir, afetando todos — por isso arquivo do setor deve pertencer a espaço do setor, não à conta de uma pessoa.`,
        keyPoints: [
          'Sincronização espelha o presente; backup com versões volta no tempo.',
          'Permissão: pessoa nomeada, menor nível, prazo e revogação.',
          'Arquivo do setor pertence ao espaço do setor, não a uma pessoa.',
        ],
      },
      {
        heading: 'Trabalhar offline e cuidar do acesso',
        body: `Muitos serviços permitem marcar arquivos para acesso offline: eles são baixados para o aparelho, podem ser editados sem internet e sincronizam ao reconectar. O risco é o conflito de versões quando duas pessoas editam o mesmo trecho offline, e a exposição do conteúdo num aparelho perdido ou roubado — por isso, arquivo sensível offline só em equipamento institucional, com senha e, idealmente, criptografia de disco.

A conta é a chave da nuvem: senha forte e única, autenticação em duas etapas ativa e atenção a sessões abertas em computadores compartilhados. Aplicativos de terceiros conectados à conta devem ser revisados e os desnecessários, desconectados. Se um servidor muda de setor ou sai do órgão, os acessos dele aos arquivos compartilhados devem ser revogados — permissão esquecida é porta aberta. A FCC cobra essas condutas em cenário, sempre com a alternativa "facilitadora" errada ao lado.`,
        keyPoints: [
          'Offline baixa o arquivo; sincroniza ao reconectar; pode gerar conflito.',
          'Senha forte + dois fatores protegem a conta da nuvem.',
          'Revogue acessos de quem mudou de setor ou saiu do órgão.',
        ],
      },
      {
        heading: 'Nuvem, LGPD e responsabilidade',
        body: `Guardar dado pessoal na nuvem não transfere a responsabilidade: o órgão continua respondendo pelo tratamento, e o provedor atua sob contrato, com obrigações de segurança e confidencialidade. Antes de usar um serviço gratuito qualquer para documento de segurado, a pergunta é se ele é o serviço contratado/autorizado pelo órgão — nuvem pessoal ou serviço sem contrato coloca dado pessoal fora do controle institucional e pode violar a LGPD.

Também importa saber onde os dados ficam e quem pode acessá-los, inclusive o suporte do provedor. Para o técnico, a regra prática é simples: use apenas o armazenamento institucional indicado pela TI, compartilhe com critério e trate link de compartilhamento como chave. A questão de prova opõe a conveniência ("subi na minha nuvem pessoal para adiantar em casa") à conduta correta (usar o ambiente institucional, com acesso remoto autorizado). Conveniência perde.`,
        keyPoints: [
          'Responsabilidade pelo dado continua do órgão, mesmo na nuvem.',
          'Só use serviço contratado/autorizado para dado de segurado.',
          'Link de compartilhamento é chave: trate como senha.',
        ],
      },
    ],
    glossary: [
      { term: 'Computação em nuvem', definition: 'Uso de recursos de computação hospedados em servidores de um provedor e acessados pela internet.', example: 'Arquivos no Google Drive institucional, acessíveis de qualquer aparelho.' },
      { term: 'SaaS', definition: 'Programa pronto oferecido como serviço pela internet, sem instalação local.', example: 'Gmail, Google Documentos e Microsoft 365 na web.' },
      { term: 'Sincronização', definition: 'Atualização automática do arquivo em todos os aparelhos e na nuvem, espelhando o estado atual.', example: 'Editar no computador e ver a alteração no celular.' },
      { term: 'Unidade de rede', definition: 'Pasta de servidor local mapeada no computador como se fosse um disco, ex.: unidade Z:.', example: 'Pasta do setor no servidor de arquivos do prédio.' },
      { term: 'Histórico de versões', definition: 'Registro de estados anteriores do arquivo na nuvem, permitindo restaurar uma versão antiga.', example: 'Voltar o documento ao estado de ontem após edição errada.' },
    ],
    concreteExample: {
      title: 'Adiantar o trabalho em casa sem tirar o dado do órgão',
      scenario: 'Uma servidora quer terminar em casa uma planilha com dados de segurados. Ela pensa em enviá-la para o e-mail pessoal e salvar na nuvem pessoal, "só para adiantar". Qual a conduta correta?',
      resolution: 'Passo 1 — não usar e-mail nem nuvem pessoais: o dado pessoal sairia do controle do órgão, sem as proteções e o registro institucionais. Passo 2 — usar o ambiente oficial: arquivo na nuvem institucional ou na rede do órgão acessada por VPN, com login próprio e autenticação em duas etapas, no equipamento autorizado. Passo 3 — se esse acesso não estiver disponível, o trabalho espera o retorno ao órgão ou a autorização formal da chefia/TI. A FCC opõe conveniência pessoal a controle institucional — e a resposta certa é sempre o canal oficial.',
    },
    trap: 'Confundir sincronização com backup e nuvem pessoal com nuvem institucional: sincronizar propaga exclusão e ransomware; backup com versões recupera. E dado de segurado em conta pessoal, ainda que "só para adiantar", é vazamento de controle e risco à LGPD.',
    activities: [
      {
        id: 'fix-iprev-tech-cloud-1', type: 'quiz',
        prompt: 'Computação em nuvem caracteriza-se por:',
        options: [
          'Guardar arquivos apenas em pendrives e HDs externos.',
          'Usar recursos hospedados em servidores de um provedor, acessados pela internet.',
          'Instalar todos os programas no disco local do computador.',
          'Conectar computadores por cabos dentro do mesmo prédio.',
        ],
        correctIndex: 1,
        feedback: 'Na nuvem, armazenamento e programas ficam em centros de dados do provedor e são acessados pela rede, de qualquer aparelho com login. Pendrive e disco local são armazenamento local, e cabos no prédio descrevem a rede local (LAN).',
      },
      {
        id: 'fix-iprev-tech-cloud-2', type: 'caso_pratico',
        prompt: 'Um arquivo sincronizado na nuvem foi apagado por engano e a exclusão se propagou para todos os aparelhos. Isso mostra que:',
        options: [
          'A nuvem apagou o arquivo por falha do provedor.',
          'Sincronização e backup são exatamente a mesma coisa.',
          'Sincronização espelha o estado atual; recuperar depende de lixeira/histórico ou de backup com versões.',
          'Arquivos na nuvem nunca podem ser recuperados.',
        ],
        correctIndex: 2,
        feedback: 'Sincronizar propaga também exclusões e alterações indevidas, pois espelha o presente. A recuperação vem da lixeira do serviço, do histórico de versões ou do backup propriamente dito — por isso sincronização não substitui backup.',
      },
      {
        id: 'fix-iprev-tech-cloud-3', type: 'quiz',
        prompt: 'Gmail e Google Documentos, usados pelo navegador sem instalação, são exemplos de:',
        options: [
          'IaaS.',
          'PaaS.',
          'Hardware virtual.',
          'SaaS.',
        ],
        correctIndex: 3,
        feedback: 'SaaS é o programa pronto como serviço na internet, que é o caso do Gmail e do Documentos. IaaS aluga infraestrutura (servidores virtuais) e PaaS oferece plataforma para desenvolver aplicações — camadas diferentes da nuvem.',
      },
      {
        id: 'fix-iprev-tech-cloud-4', type: 'caso_pratico',
        prompt: 'Para compartilhar uma planilha de trabalho com dois colegas do setor, a forma mais adequada é:',
        options: [
          'Conceder acesso nominal aos dois, no nível necessário à tarefa.',
          'Gerar link aberto para qualquer pessoa editar.',
          'Enviar a planilha para os e-mails pessoais dos colegas.',
          'Publicar a planilha num site de compartilhamento gratuito.',
        ],
        correctIndex: 0,
        feedback: 'Acesso nominal, com o menor nível necessário, mantém o controle de quem vê e altera o arquivo e permite revogar depois. Link aberto expõe a qualquer um, e-mail pessoal e site gratuito tiram o documento do ambiente institucional.',
      },
    ],
  },
  'iprev-tech-ai': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'O que é IA generativa e o que são Copilot e Gemini',
        body: `Inteligência artificial generativa é a tecnologia que produz conteúdo novo — texto, imagem, código, resumo — a partir de padrões aprendidos em grandes volumes de dados, respondendo a comandos em linguagem natural chamados prompts. Os modelos por trás são os grandes modelos de linguagem (LLM), treinados para prever e gerar texto coerente. Microsoft Copilot é o assistente de IA da Microsoft, integrado ao Windows, ao Microsoft 365 (Word, Excel, PowerPoint, Outlook, Teams) e à web; Google Gemini é o assistente do Google, integrado ao Workspace (Gmail, Documentos, Planilhas) e à busca.

Para o técnico previdenciário, os usos legítimos são de apoio: rascunhar uma minuta, resumir um documento longo, reorganizar uma planilha, sugerir fórmula, revisar a redação de um comunicado, montar pauta de reunião. A palavra-chave do edital é supervisão humana: a IA propõe, o servidor confere, decide e responde pelo resultado. Ato administrativo não se delega ao modelo.`,
        keyPoints: [
          'IA generativa produz conteúdo a partir de prompts; base são os LLM.',
          'Copilot = Microsoft (365/Windows); Gemini = Google (Workspace).',
          'Uso é de apoio, sempre com supervisão humana.',
        ],
      },
      {
        heading: 'Como pedir bem: o prompt e a iteração',
        body: `A qualidade da resposta depende do pedido. Um bom prompt diz o objetivo, o contexto, o formato esperado e as restrições: em vez de "faça um ofício", pedir "rascunhe um ofício curto ao segurado comunicando o agendamento da perícia para 12/03, tom formal e claro, sem prometer resultado, com espaço para nome e número do processo". Pedir em etapas — primeiro a estrutura, depois o texto, depois a revisão — costuma funcionar melhor que um pedido único gigante.

Também ajuda fornecer o material de trabalho (colar o texto a resumir, descrever as colunas da planilha) e pedir alternativas para escolher. O que não se fornece é dado pessoal ou sigiloso de segurado, especialmente em ferramenta pública: o conteúdo colado pode sair do controle do órgão. Para trabalhar com documento real, usa-se a IA institucional/contratada, quando houver, seguindo a orientação da TI — e mesmo assim com minimização dos dados.`,
        keyPoints: [
          'Prompt bom: objetivo + contexto + formato + restrições.',
          'Iterar em etapas melhora o resultado.',
          'Nunca cole dado pessoal/sigiloso em IA pública.',
        ],
        codeBlock: `Prompt fraco:  "faça um ofício sobre perícia"

Prompt útil:   "Rascunhe um ofício formal e curto comunicando
               agendamento de perícia em 12/03, às 9h, no local X.
               Não prometa resultado do benefício. Deixe campos
               [NOME] e [PROCESSO] para preenchimento. Liste ao
               final os documentos que o segurado deve levar."`,
      },
      {
        heading: 'Limites: alucinação, viés e desatualização',
        body: `O limite mais cobrado é a alucinação: o modelo pode gerar informação falsa com total aparência de verdade — citar uma lei que não existe, um artigo com texto inventado, um prazo errado, uma jurisprudência fictícia. Isso acontece porque o modelo gera texto plausível, não porque consultou uma fonte. Portanto, toda afirmação factual da IA — número, prazo, norma, nome — precisa ser conferida na fonte primária antes de ir para um documento ou para a orientação ao segurado.

Outros limites: viés (respostas que reproduzem preconceitos dos dados de treinamento), desatualização (o conhecimento do modelo tem data de corte e pode não incluir a norma mais recente) e falta de compreensão real do caso concreto. A IA não conhece o processo do segurado, não acessa o sistema do órgão por conta própria e não responde juridicamente pelo que sugere. A FCC cobra exatamente esse ceticismo: a alternativa correta sempre inclui conferir na fonte e manter a decisão humana.`,
        keyPoints: [
          'Alucinação: texto falso com aparência de verdade, inclusive citações inventadas.',
          'Confira número, prazo e norma na fonte primária.',
          'Viés e data de corte limitam a resposta; decisão é humana.',
        ],
      },
      {
        heading: 'IA no trabalho administrativo: onde ajuda, onde não entra',
        body: `Ajuda bem em tarefas de linguagem e organização: resumir ata, transformar anotações em minuta, padronizar a redação de respostas repetitivas (com revisão), sugerir estrutura de apresentação, explicar um conceito, gerar fórmula de planilha a partir da descrição e revisar ortografia e clareza. No Excel/Planilhas, o Copilot/Gemini pode sugerir análises e gráficos; no e-mail, rascunhar respostas e resumir conversas longas; em reunião, gerar resumo e itens de ação da transcrição.

Não entra, ou entra só com extremo cuidado: decidir concessão ou indeferimento de benefício, interpretar a lei para o caso concreto sem conferência, atender o segurado em nome do órgão sem supervisão, e qualquer uso com dados pessoais sensíveis fora do ambiente autorizado. Também é preciso atenção a direitos autorais e à originalidade: texto gerado pode reproduzir trechos de obras existentes. E transparência: quando a norma interna exigir, registra-se o uso de IA na produção do documento.`,
        keyPoints: [
          'Bom uso: resumir, rascunhar, organizar, revisar — com conferência.',
          'Não decide benefício nem interpreta a lei sozinha para o caso.',
          'Atenção a dado pessoal, direitos autorais e registro do uso.',
        ],
      },
      {
        heading: 'Segurança e responsabilidade no uso da IA',
        body: `Tudo que se cola numa IA pública deve ser tratado como enviado para fora do órgão: não cole processo, laudo, lista de segurados nem documento interno sigiloso. Mesmo em IA institucional, minimize: troque nomes e números por marcadores quando o conteúdo real não for necessário para a tarefa. Senhas e credenciais nunca entram em prompt.

A responsabilidade pelo documento final é de quem assina, não da ferramenta: "a IA escreveu assim" não é justificativa para erro em ofício ou orientação errada ao segurado. Por isso o fluxo seguro é gerar, conferir fato a fato, ajustar ao caso e só então usar. Em prova, desconfie de alternativas com "a IA garante", "dispensa revisão" ou "pode receber qualquer documento": são falsas por construção. A correta fala em apoio, supervisão, conferência na fonte e proteção de dados.`,
        keyPoints: [
          'Prompt em IA pública = envio para fora do órgão.',
          'Quem assina responde pelo documento, não a ferramenta.',
          'Fluxo seguro: gerar → conferir na fonte → ajustar → usar.',
        ],
      },
    ],
    glossary: [
      { term: 'IA generativa', definition: 'Tecnologia que produz conteúdo novo (texto, imagem, código) a partir de comandos em linguagem natural.', example: 'Pedir ao Copilot um rascunho de ofício e revisar o resultado.' },
      { term: 'Prompt', definition: 'Comando ou pedido feito à IA, com objetivo, contexto e formato desejado.', example: '"Resuma esta ata em tópicos, destacando decisões e responsáveis."' },
      { term: 'Alucinação', definition: 'Geração de informação falsa com aparência de verdade, como citações inventadas.', example: 'A IA cita um artigo de lei que não existe.' },
      { term: 'LLM', definition: 'Grande modelo de linguagem treinado em vastos dados para compreender e gerar texto.', example: 'A tecnologia por trás do Copilot e do Gemini.' },
      { term: 'Supervisão humana', definition: 'Conferência e decisão final por pessoa responsável sobre o que a IA produziu.', example: 'Servidor confere prazos e normas antes de assinar o ofício.' },
    ],
    concreteExample: {
      title: 'Minuta com ajuda da IA, sem entregar dado nem decisão',
      scenario: 'Uma servidora precisa responder a vários segurados sobre o mesmo tema e quer usar IA para acelerar. Ela pensa em colar o processo completo de um segurado numa IA pública e pedir a resposta pronta para assinar. Qual o procedimento correto?',
      resolution: 'Passo 1 — não colar o processo em IA pública: há dados pessoais e possivelmente sensíveis, que sairiam do controle do órgão. Passo 2 — pedir um modelo genérico de resposta, sem dados do caso, usando marcadores para nome e processo, na ferramenta autorizada. Passo 3 — conferir cada afirmação normativa na fonte oficial (a IA pode alucinar prazo e artigo), adaptar ao caso concreto e só então assinar — a decisão e a responsabilidade são da servidora. O cenário junta proteção de dados, alucinação e supervisão humana.',
    },
    trap: 'Acreditar que a IA "consultou a lei" e dispensa conferência: ela gera texto plausível e pode inventar citação, prazo e jurisprudência. Some-se colar dado pessoal de segurado em IA pública — os dois erros que a FCC coloca como alternativa "prática" e errada.',
    activities: [
      {
        id: 'fix-iprev-tech-ai-1', type: 'quiz',
        prompt: 'A "alucinação" em IA generativa consiste em:',
        options: [
          'O modelo gerar informação falsa com aparência de verdade.',
          'O computador travar durante a geração da resposta.',
          'A IA se recusar a responder a qualquer pergunta.',
          'O usuário imaginar que a IA respondeu.',
        ],
        correctIndex: 0,
        feedback: 'Alucinação é a produção de conteúdo falso mas plausível — lei, artigo ou prazo inventados com redação convincente. Por isso toda afirmação factual da IA precisa ser conferida na fonte primária antes de ser usada.',
      },
      {
        id: 'fix-iprev-tech-ai-2', type: 'quiz',
        prompt: 'Microsoft Copilot e Google Gemini são, respectivamente, assistentes de IA integrados a:',
        options: [
          'Linux e Android.',
          'Microsoft 365/Windows e Google Workspace.',
          'Apenas navegadores, sem integração com documentos.',
          'Sistemas de banco de dados relacionais.',
        ],
        correctIndex: 1,
        feedback: 'O Copilot é o assistente da Microsoft, presente no Windows e no Microsoft 365 (Word, Excel, Outlook, Teams); o Gemini é o do Google, integrado ao Workspace (Gmail, Documentos, Planilhas). Conhecer o ecossistema de cada um é o ponto cobrado.',
      },
      {
        id: 'fix-iprev-tech-ai-3', type: 'caso_pratico',
        prompt: 'Para resumir um laudo com dados de saúde de um segurado usando IA, a conduta adequada é:',
        options: [
          'Colar o laudo completo numa IA pública gratuita.',
          'Enviar o laudo para o e-mail pessoal e usar a IA de casa.',
          'Não expor o dado fora do ambiente autorizado; se houver IA institucional, usá-la com minimização e supervisão.',
          'Pedir à IA que decida o benefício com base no laudo.',
        ],
        correctIndex: 2,
        feedback: 'Dado de saúde é dado pessoal sensível: não vai para IA pública nem para conta pessoal. O uso, quando autorizado, é no ambiente institucional, com o mínimo de dados necessário e conferência humana — e a decisão do benefício nunca é delegada ao modelo.',
      },
      {
        id: 'fix-iprev-tech-ai-4', type: 'quiz',
        prompt: 'Um prompt bem construído para a IA generativa deve conter:',
        options: [
          'Apenas uma palavra-chave, para não confundir o modelo.',
          'A senha do sistema, para a IA acessar os dados.',
          'Somente o nome do segurado e o número do benefício.',
          'Objetivo, contexto, formato esperado e restrições da tarefa.',
        ],
        correctIndex: 3,
        feedback: 'Prompt útil descreve o que se quer, em que contexto, em que formato e com quais limites — e pode ser refinado em etapas. Senha e dados pessoais de segurado nunca entram no pedido, e palavra-chave isolada gera resposta genérica.',
      },
    ],
  },
  'iprev-tech-digital-government': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Governo digital: serviço público pela internet, com o cidadão no centro',
        body: `Transformação digital na Administração Pública é redesenhar serviços e processos usando tecnologia, para que o cidadão resolva pela internet o que antes exigia fila e papel — sem excluir quem precisa de atendimento presencial. No Brasil, a Lei nº 14.129/2021 (Lei do Governo Digital) estabelece princípios como simplificação, transparência, uso de dados para melhorar serviços e atendimento digital como regra, com alternativas para quem não tem acesso. A plataforma gov.br concentra serviços federais e a conta única do cidadão.

Para um instituto de previdência estadual, a lógica é a mesma: requerimento, consulta de andamento, emissão de certidão e agendamento por canal digital, com o processo tramitando eletronicamente por dentro. Digitalizar não é só escanear papel: é o fluxo nascer digital, com dados reaproveitados entre órgãos (o cidadão não deveria entregar de novo o documento que o Estado já tem) e acompanhamento transparente do andamento. A FCC cobra o conceito e a finalidade, não o nome de sistemas específicos de cada órgão.`,
        keyPoints: [
          'Governo digital redesenha o serviço, não apenas escaneia papel.',
          'Lei nº 14.129/2021: simplificação, transparência, digital como regra.',
          'gov.br concentra serviços e a conta única do cidadão.',
        ],
      },
      {
        heading: 'Conta gov.br e níveis de confiabilidade',
        body: `A conta gov.br é a identidade digital do cidadão para acessar serviços públicos online com um único login. Ela tem níveis de confiabilidade: bronze (cadastro básico, acesso a serviços simples), prata (validação mais forte, como biometria facial conferida com bases oficiais ou validação por banco credenciado) e ouro (validação máxima, como certificado digital ou biometria conferida com a base da Justiça Eleitoral). Quanto mais sensível o serviço, maior o nível exigido.

A lógica é proporcionalidade: consultar informação pública pede pouco; assinar documento e acessar dados previdenciários pede muito. A FCC pode trocar os níveis (dizer que bronze é o mais confiável) ou afirmar que a conta dispensa qualquer validação. Também vale o cuidado prático: orientar o segurado a criar e guardar a própria conta, nunca pedir a senha dele nem criar a conta "em nome dele" com a senha do servidor — a identidade digital é pessoal e intransferível.`,
        keyPoints: [
          'Bronze < prata < ouro em confiabilidade da conta gov.br.',
          'Serviço mais sensível exige nível maior de validação.',
          'Conta e senha são pessoais: nunca peça a senha do segurado.',
        ],
        codeBlock: `Nível gov.br   Validação (exemplos)              Uso típico
Bronze         cadastro básico                   serviços simples
Prata          biometria/validação bancária      serviços intermediários
Ouro           certificado digital/biometria TSE serviços sensíveis,
                                                 assinatura avançada`,
      },
      {
        heading: 'Processo e documento eletrônicos',
        body: `No processo administrativo eletrônico, os atos tramitam em sistema próprio: o documento é produzido, assinado, juntado e movimentado digitalmente, com registro de quem fez o quê e quando (trilha de auditoria), numeração e controle de prazos automáticos. Sistemas como o SEI (Sistema Eletrônico de Informações), usado por muitos órgãos, são o exemplo clássico. Ganha-se rastreabilidade, acesso simultâneo por várias unidades e fim do extravio físico — perde-se a desculpa do "processo está na outra sala".

Documento nato-digital é o que já nasce eletrônico (a minuta gerada e assinada no sistema); documento digitalizado é a cópia eletrônica de um original em papel, obtida por digitalização. A distinção importa para o valor probatório e para a guarda do original: digitalizar não autoriza jogar fora o papel automaticamente — há regras de digitalização e de eliminação conforme a natureza do documento. A FCC troca os dois termos com frequência.`,
        keyPoints: [
          'Processo eletrônico: trilha de auditoria, acesso simultâneo, prazos controlados.',
          'Nato-digital nasce eletrônico; digitalizado é cópia de papel.',
          'Digitalizar não autoriza descartar o original sem regra.',
        ],
      },
      {
        heading: 'Assinaturas eletrônicas: simples, avançada e qualificada',
        body: `A Lei nº 14.063/2020 classifica as assinaturas eletrônicas em três níveis. A simples é a de menor garantia: login e senha, clique de aceite, código enviado por e-mail — serve para atos de baixo risco. A avançada usa meios que associam a assinatura ao signatário com maior segurança e detectam alterações, como a assinatura com conta gov.br prata/ouro. A qualificada é a de maior garantia: usa certificado digital emitido no âmbito da ICP-Brasil, a infraestrutura oficial de chaves públicas, e equivale à assinatura de próprio punho para todos os fins legais.

O certificado digital é um arquivo/credencial que vincula uma chave criptográfica à identidade do titular, emitido por autoridade certificadora credenciada, com validade e possibilidade de revogação. Assinar digitalmente também garante integridade: se o documento for alterado depois de assinado, a verificação acusa. Não confunda assinatura digital com imagem da assinatura escaneada colada no documento — a imagem não garante autoria nem integridade e é facilmente copiada. Essa troca é pegadinha certa.`,
        keyPoints: [
          'Simples < avançada < qualificada (Lei nº 14.063/2020).',
          'Qualificada usa certificado digital ICP-Brasil; equivale à manuscrita.',
          'Imagem de assinatura escaneada não é assinatura digital.',
        ],
      },
      {
        heading: 'Interoperabilidade, dados abertos e acessibilidade',
        body: `Interoperabilidade é a capacidade de sistemas de órgãos diferentes trocarem dados e trabalharem juntos, com padrões comuns: é o que permite, por exemplo, conferir automaticamente uma informação que outro órgão já detém, em vez de exigir o documento do cidadão outra vez. Sem interoperabilidade, cada sistema é uma ilha e o segurado vira mensageiro do próprio Estado. A integração deve respeitar a LGPD: compartilhar dado entre órgãos tem finalidade pública e base legal, não é acesso livre a tudo.

Dados abertos são dados públicos disponibilizados em formato reutilizável (planilha, base consultável), para transparência e controle social — sem expor dados pessoais. Acessibilidade digital exige que serviços e documentos eletrônicos possam ser usados por pessoas com deficiência: texto alternativo em imagens, contraste, navegação por teclado, documentos com estrutura legível por leitor de tela. PDF que é só imagem escaneada, sem texto pesquisável, falha em acessibilidade e em busca — gerar PDF a partir do documento editável é o caminho correto.`,
        keyPoints: [
          'Interoperabilidade: sistemas de órgãos diferentes trocando dados com padrão.',
          'Dados abertos são públicos e reutilizáveis, sem dado pessoal exposto.',
          'Acessibilidade: leitor de tela, contraste, teclado, PDF com texto.',
        ],
      },
    ],
    glossary: [
      { term: 'Governo digital', definition: 'Uso de tecnologia para redesenhar serviços e processos públicos, com atendimento digital e simplificação.', example: 'Requerimento e acompanhamento de benefício pela internet.' },
      { term: 'Conta gov.br', definition: 'Identidade digital única do cidadão para serviços públicos online, com níveis bronze, prata e ouro.', example: 'Acessar serviços previdenciários com login único validado.' },
      { term: 'Documento nato-digital', definition: 'Documento que já nasce em meio eletrônico, produzido e assinado no sistema.', example: 'Ofício gerado e assinado dentro do processo eletrônico.' },
      { term: 'Assinatura qualificada', definition: 'Assinatura eletrônica com certificado digital ICP-Brasil, de maior garantia jurídica.', example: 'Assinar ato oficial com certificado digital do servidor.' },
      { term: 'Interoperabilidade', definition: 'Capacidade de sistemas diferentes trocarem dados e funcionarem de forma integrada.', example: 'Conferir dado que outro órgão já possui, sem pedir ao cidadão.' },
    ],
    concreteExample: {
      title: 'Segurado quer assinar e protocolar sem sair de casa',
      scenario: 'Um segurado mora no interior e precisa assinar um requerimento e acompanhar o andamento. Ele tem conta gov.br bronze e pergunta se pode resolver tudo pelo celular, e se pode passar a senha para o filho "fazer por ele". Como orientar?',
      resolution: 'Passo 1 — explicar que serviços mais sensíveis, como assinar e acessar dados do benefício, exigem conta prata ou ouro; orientar a elevação de nível pelos meios oficiais (validação facial/bancária ou certificado). Passo 2 — com o nível adequado, ele protocola e assina eletronicamente pelo canal oficial e acompanha o andamento online. Passo 3 — a senha é pessoal e intransferível: o filho não deve usar a conta do pai; se houver necessidade de representação, ela segue a forma legal (procuração/representante), não o empréstimo de senha. O cenário junta níveis gov.br, assinatura e identidade digital.',
    },
    trap: 'Trocar os níveis e os conceitos: bronze é o nível mais simples da conta gov.br (ouro é o mais confiável); assinatura qualificada é a do certificado ICP-Brasil, não a imagem escaneada da assinatura; e documento digitalizado não é nato-digital, nem autoriza descartar o original em papel sem regra.',
    activities: [
      {
        id: 'fix-iprev-tech-digital-government-1', type: 'quiz',
        prompt: 'Na conta gov.br, o nível de maior confiabilidade é o:',
        options: [
          'Bronze.',
          'Prata.',
          'Ouro.',
          'Básico.',
        ],
        correctIndex: 2,
        feedback: 'A escala é bronze, prata e ouro, em ordem crescente de validação da identidade. Serviços sensíveis, como assinar documentos e acessar dados previdenciários, exigem os níveis mais altos — a FCC inverte a ordem para testar a memorização.',
      },
      {
        id: 'fix-iprev-tech-digital-government-2', type: 'quiz',
        prompt: 'A assinatura eletrônica qualificada, nos termos da Lei nº 14.063/2020, é aquela que:',
        options: [
          'Consiste na imagem escaneada da assinatura manuscrita.',
          'Usa certificado digital emitido no âmbito da ICP-Brasil.',
          'É feita apenas com login e senha de e-mail.',
          'Dispensa qualquer identificação do signatário.',
        ],
        correctIndex: 1,
        feedback: 'A qualificada é o nível máximo: certificado digital ICP-Brasil, com equivalência à assinatura de próprio punho. Imagem escaneada não garante autoria nem integridade, e login/senha caracteriza, em regra, a assinatura simples.',
      },
      {
        id: 'fix-iprev-tech-digital-government-3', type: 'quiz',
        prompt: 'Documento nato-digital é aquele que:',
        options: [
          'Nasce em meio eletrônico, produzido e assinado no sistema.',
          'É a cópia escaneada de um original em papel.',
          'Foi impresso a partir de um arquivo digital.',
          'Só existe em papel, guardado em arquivo físico.',
        ],
        correctIndex: 0,
        feedback: 'Nato-digital já nasce eletrônico, dentro do processo digital; a cópia obtida por digitalização de papel é documento digitalizado. A distinção afeta valor probatório e guarda do original — e é troca frequente nas alternativas da FCC.',
      },
      {
        id: 'fix-iprev-tech-digital-government-4', type: 'caso_pratico',
        prompt: 'Um órgão passa a conferir automaticamente, em sistema de outro órgão, um dado que antes exigia do cidadão a entrega de certidão em papel. Esse avanço é exemplo de:',
        options: [
          'Dados abertos.',
          'Assinatura simples.',
          'Digitalização de documentos.',
          'Interoperabilidade entre sistemas.',
        ],
        correctIndex: 3,
        feedback: 'Interoperabilidade é a integração entre sistemas de órgãos diferentes para trocar dados com padrões comuns, poupando o cidadão de entregar o que o Estado já tem. Dados abertos tratam de publicação para reuso, e digitalização é converter papel em arquivo.',
      },
    ],
  },
  'iprev-tech-security': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Os três pilares: confidencialidade, integridade e disponibilidade',
        body: `Segurança da informação se organiza em três pilares. Confidencialidade: só quem tem autorização acessa a informação (o dado do segurado não vaza). Integridade: a informação está correta e não foi alterada indevidamente (o valor do benefício não muda sem registro). Disponibilidade: a informação e o sistema estão acessíveis quando necessários (o sistema de atendimento não cai no horário de pico nem fica refém de ransomware). Toda medida de segurança protege um ou mais desses pilares: senha e permissão protegem confidencialidade; assinatura digital e trilha de auditoria, integridade; backup e redundância, disponibilidade.

A FCC apresenta um cenário e pede o pilar afetado: vazamento de lista de segurados fere confidencialidade; alteração fraudulenta de cadastro fere integridade; sistema fora do ar por ataque fere disponibilidade. Identificar o pilar organiza o raciocínio e elimina alternativas que propõem a medida errada para o problema — backup não resolve vazamento, e senha forte não resolve sistema caído.`,
        keyPoints: [
          'Confidencialidade: acesso só de autorizados.',
          'Integridade: informação correta e inalterada indevidamente.',
          'Disponibilidade: sistema e dado acessíveis quando necessários.',
        ],
        codeBlock: `Pilar              Pergunta-chave              Exemplo de medida
Confidencialidade  Quem pode ver?              senha, permissão, criptografia
Integridade        Está correto/inalterado?    assinatura digital, auditoria
Disponibilidade    Está acessível quando       backup, redundância,
                   preciso?                    atualização`,
      },
      {
        heading: 'Senhas, autenticação em dois fatores e controle de acesso',
        body: `Senha boa é longa, única para cada serviço e difícil de adivinhar — frase-senha com várias palavras funciona melhor que "Senha123". Reutilizar a mesma senha em tudo faz um vazamento abrir todas as contas. Gerenciador de senhas guarda as senhas num cofre protegido por uma senha-mestra, resolvendo o problema de memorizar dezenas delas. Senha não se compartilha, não se anota em papel colado no monitor e não se informa por e-mail ou telefone a quem quer que peça.

A autenticação em dois fatores (2FA/MFA) exige um segundo elemento além da senha: código no aplicativo autenticador, biometria ou chave física. Mesmo que a senha vaze, o invasor não entra sem o segundo fator. No trabalho, cada servidor usa a própria conta, com acesso apenas ao necessário para sua função (princípio do menor privilégio), e bloqueia a tela ao sair (Win+L). Acesso de quem mudou de setor ou saiu do órgão deve ser revogado de imediato.`,
        keyPoints: [
          'Senha longa e única por serviço; gerenciador de senhas ajuda.',
          '2FA/MFA: segundo fator além da senha (app, biometria, chave).',
          'Conta própria, menor privilégio, Win+L ao sair da mesa.',
        ],
      },
      {
        heading: 'Ameaças: malware, phishing, ransomware e engenharia social',
        body: `Malware é o termo geral para programa malicioso: vírus (infecta arquivos e se espalha), trojan/cavalo de Troia (disfarçado de programa legítimo), spyware (espiona e rouba dados), ransomware (criptografa arquivos e pede resgate). Phishing é o golpe de mensagem falsa que imita remetente confiável para roubar senha ou induzir a instalar malware. Engenharia social é a manipulação de pessoas — o golpista se passa por técnico, chefia ou segurado para obter senha, acesso ou informação que o sistema não lhe daria.

O elo mais atacado é a pessoa, não a máquina: por isso as defesas combinam tecnologia (antivírus atualizado, firewall, sistema e programas atualizados, backup isolado) e comportamento (desconfiar de urgência, conferir remetente e link, não abrir anexo inesperado, confirmar pedido estranho por outro canal). Diante de suspeita de incidente — clique em link falso, anexo aberto, comportamento estranho da máquina — a conduta é avisar a TI imediatamente, sem tentar "consertar sozinho" nem esconder o fato: rapidez de resposta reduz o dano.`,
        keyPoints: [
          'Malware: vírus, trojan, spyware, ransomware.',
          'Phishing e engenharia social atacam a pessoa, não a máquina.',
          'Suspeitou de incidente: avise a TI na hora, não esconda.',
        ],
      },
      {
        heading: 'LGPD: dados pessoais, papéis e direitos do titular',
        body: `A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) regula o tratamento de dados pessoais — informação relacionada a pessoa identificada ou identificável, como nome, CPF, endereço e número de benefício. Dados pessoais sensíveis recebem proteção reforçada: saúde, biometria, origem racial ou étnica, convicção religiosa, opinião política, entre outros — laudo médico e biometria do segurado estão nesse grupo. Tratamento é qualquer operação com o dado: coletar, guardar, compartilhar, excluir.

Os papéis: controlador decide sobre o tratamento (o órgão), operador trata em nome do controlador (empresa contratada, por exemplo), encarregado (DPO) é o canal de comunicação com titulares e com a ANPD, a Autoridade Nacional de Proteção de Dados, que fiscaliza e pode sancionar. O titular tem direitos: confirmar o tratamento, acessar seus dados, corrigir, pedir eliminação quando cabível e saber com quem foram compartilhados. Princípios que a prova cobra: finalidade (usar para o fim declarado), necessidade (só o dado necessário), segurança e transparência.`,
        keyPoints: [
          'Dado sensível: saúde, biometria, raça, religião, política etc.',
          'Controlador decide; operador executa; encarregado é o canal; ANPD fiscaliza.',
          'Titular pode acessar, corrigir e pedir eliminação quando cabível.',
        ],
      },
      {
        heading: 'LGPD e IA responsável na rotina do técnico',
        body: `Na rotina, a LGPD vira conduta: acessar dado de segurado só com finalidade de trabalho (curiosidade sobre conhecido famoso é tratamento indevido e pode gerar responsabilização), compartilhar o mínimo necessário, não levar dado para e-mail/nuvem pessoais, não expor lista em Cco esquecido e comunicar incidente — vazamento, envio para destinatário errado, perda de documento — imediatamente ao encarregado/TI, pois há prazos e providências formais, inclusive possível comunicação à ANPD e aos titulares.

Com IA, o uso responsável soma: não inserir dado pessoal/sensível em ferramenta pública, conferir o que o modelo gera (ele pode expor ou inventar informação), não deixar a IA decidir sobre direito do segurado e registrar o uso quando exigido. Decisão automatizada que afete o titular deve poder ser revisada por pessoa — esse é um direito previsto na LGPD. A alternativa correta da FCC, neste tópico, é sempre a que combina finalidade, necessidade, segurança e supervisão humana; a errada é a que facilita a vida expondo o dado.`,
        keyPoints: [
          'Acesso a dado de segurado só com finalidade de trabalho.',
          'Incidente se comunica de imediato ao encarregado/TI.',
          'Decisão automatizada sobre o titular admite revisão humana.',
        ],
      },
    ],
    glossary: [
      { term: 'Confidencialidade', definition: 'Garantia de que só pessoas autorizadas acessam a informação.', example: 'Lista de segurados acessível apenas ao setor responsável.' },
      { term: 'Autenticação em dois fatores (2FA)', definition: 'Exigência de um segundo elemento além da senha para acessar a conta.', example: 'Senha mais código gerado no aplicativo autenticador.' },
      { term: 'Ransomware', definition: 'Malware que criptografa arquivos e exige pagamento para liberá-los.', example: 'Documentos do setor ilegíveis e mensagem pedindo resgate.' },
      { term: 'Dado pessoal sensível', definition: 'Dado pessoal com proteção reforçada na LGPD, como saúde e biometria.', example: 'Laudo médico e impressão digital do segurado.' },
      { term: 'Encarregado (DPO)', definition: 'Pessoa indicada pelo controlador como canal com titulares e com a ANPD.', example: 'Recebe a comunicação de um vazamento de dados no órgão.' },
    ],
    concreteExample: {
      title: 'E-mail com lista de segurados enviado ao destinatário errado',
      scenario: 'Ao enviar uma planilha com nome, CPF e benefício de 200 segurados, uma servidora percebe que o endereço foi completado automaticamente para um destinatário externo errado. Ela pensa em apagar o e-mail da caixa de enviados e não contar a ninguém. Qual a conduta correta?',
      resolution: 'Passo 1 — não esconder: trata-se de incidente de segurança com dados pessoais; apagar a cópia local não desfaz o envio. Passo 2 — comunicar imediatamente a chefia, a TI e o encarregado de proteção de dados, informando o que foi enviado, para quem e quando. Passo 3 — o órgão avalia as medidas de contenção (pedir a exclusão ao destinatário, por exemplo) e a necessidade de comunicação à ANPD e aos titulares, conforme a LGPD. Passo 4 — revisar o processo para não repetir: conferir destinatário antes de enviar, usar compartilhamento nominal em vez de anexo quando possível. A FCC cobra a comunicação imediata, contra o instinto de esconder.',
    },
    trap: 'Esconder incidente e compartilhar senha: vazamento se comunica de imediato ao encarregado/TI, não se apaga e silencia. E dado de saúde/biometria é sensível na LGPD, com proteção reforçada — tratá-lo como dado comum, ou colá-lo em IA pública, é o erro que a banca premia como distrator.',
    activities: [
      {
        id: 'fix-iprev-tech-security-1', type: 'quiz',
        prompt: 'O vazamento de uma lista de segurados para pessoas não autorizadas fere principalmente o pilar da:',
        options: [
          'Disponibilidade.',
          'Confidencialidade.',
          'Integridade.',
          'Interoperabilidade.',
        ],
        correctIndex: 1,
        feedback: 'Confidencialidade é o pilar que garante acesso apenas a autorizados; vazamento é sua violação típica. Integridade trata de alteração indevida, disponibilidade de sistema acessível, e interoperabilidade nem é pilar de segurança — é integração entre sistemas.',
      },
      {
        id: 'fix-iprev-tech-security-2', type: 'quiz',
        prompt: 'São exemplos de dados pessoais sensíveis, segundo a LGPD:',
        options: [
          'Nome completo e endereço residencial.',
          'Número de telefone e e-mail.',
          'Dados de saúde e dados biométricos.',
          'Cargo ocupado e lotação do servidor.',
        ],
        correctIndex: 2,
        feedback: 'A LGPD classifica como sensíveis, entre outros, dados de saúde, biometria, origem racial ou étnica, convicção religiosa e opinião política, com proteção reforçada. Nome, endereço, telefone e cargo são dados pessoais comuns — protegidos, mas sem o regime especial dos sensíveis.',
      },
      {
        id: 'fix-iprev-tech-security-3', type: 'caso_pratico',
        prompt: 'Um suposto técnico liga pedindo a senha do sistema para "resolver um problema urgente" no computador da servidora. A conduta correta é:',
        options: [
          'Informar a senha, pois é urgente e ele é da TI.',
          'Informar apenas metade da senha, por segurança.',
          'Pedir que ele ligue depois e anotar a senha num papel para entregar.',
          'Não informar a senha e confirmar a solicitação pelos canais oficiais da TI.',
        ],
        correctIndex: 3,
        feedback: 'Pedido de senha por telefone é engenharia social clássica: nenhum suporte legítimo precisa da sua senha. Não se informa senha a ninguém, em nenhuma hipótese; confirma-se a demanda pelos canais oficiais e reporta-se a tentativa.',
      },
      {
        id: 'fix-iprev-tech-security-4', type: 'quiz',
        prompt: 'Na LGPD, o encarregado pelo tratamento de dados pessoais tem como função principal:',
        options: [
          'Ser o canal de comunicação entre controlador, titulares e ANPD.',
          'Decidir sozinho todas as finalidades do tratamento.',
          'Aplicar multas aos órgãos que descumprirem a lei.',
          'Substituir a necessidade de medidas de segurança.',
        ],
        correctIndex: 0,
        feedback: 'O encarregado (DPO) é o ponto de contato com titulares e com a ANPD e orienta sobre proteção de dados. Quem decide as finalidades é o controlador, quem sanciona é a ANPD, e nenhuma função dispensa as medidas técnicas e administrativas de segurança.',
      },
    ],
  },
};
