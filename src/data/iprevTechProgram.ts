import { GeneralSeed, generalTopic, makeGeneralTopic } from './iprevGeneralTypes';

const simple = (code: string, id: string, title: string, details: string): GeneralSeed =>
  generalTopic(
    'tecnologia',
    code,
    id,
    title,
    details,
    details,
    `Aplique ${title.toLowerCase()} a uma situação de trabalho administrativo e justifique a escolha.`,
    `Revise conceitos, ferramentas e cuidados de segurança em ${title.toLowerCase()}.`
  );

const seeds: GeneralSeed[] = [
  simple('G4.1', 'iprev-tech-hardware', 'Hardware e software', 'Componentes de hardware, programas, sistemas e diferença entre eles.'),
  simple('G4.2', 'iprev-tech-windows', 'Sistemas operacionais e Windows', 'Funções do sistema operacional e recursos básicos do Windows.'),
  simple('G4.3', 'iprev-tech-devices', 'Dispositivos de entrada, saída e armazenamento', 'Teclado, mouse, monitor, impressora, HD, SSD e mídia removível.'),
  simple('G4.4', 'iprev-tech-files', 'Gerenciamento de arquivos e pastas', 'Criação, organização, busca, cópia, movimentação e exclusão de arquivos.'),
  simple('G4.5', 'iprev-tech-utilities', 'Softwares utilitários', 'Compactadores, antivírus, backup e ferramentas de manutenção.'),
  simple('G4.6', 'iprev-tech-office', 'Microsoft Office', 'Edição de textos, planilhas e apresentações no Word, Excel e PowerPoint.'),
  simple('G4.7', 'iprev-tech-workspace', 'Google Workspace', 'Documentos, planilhas e apresentações colaborativas no Google Workspace.'),
  simple('G4.8', 'iprev-tech-email', 'Gmail e Outlook', 'Envio, recebimento, organização e segurança de mensagens eletrônicas.'),
  simple('G4.9', 'iprev-tech-meetings', 'Microsoft Teams, Zoom e Google Meet', 'Reuniões online, compartilhamento de tela, áudio e colaboração.'),
  simple('G4.10', 'iprev-tech-network', 'Internet e intranet', 'Conceitos básicos de redes, conexão, endereço e uso interno de rede.'),
  simple('G4.11', 'iprev-tech-browsers', 'Navegadores', 'Microsoft Edge, Mozilla Firefox e Google Chrome: abas, histórico e configurações.'),
  simple('G4.12', 'iprev-tech-search', 'Pesquisa e busca avançada', 'Operadores e estratégias para refinar resultados na internet.'),
  simple('G4.13', 'iprev-tech-cloud', 'Armazenamento em rede e nuvem', 'Compartilhamento, permissão, backup e acesso a arquivos na nuvem.'),
  simple('G4.14', 'iprev-tech-ai', 'IA generativa: Copilot e Gemini', 'Uso de IA generativa para pesquisa, documentos e automação administrativa, com supervisão humana.'),
  simple('G4.15', 'iprev-tech-digital-government', 'Transformação digital na Administração Pública', 'Governo digital, processos e documentos eletrônicos, assinaturas e interoperabilidade.'),
  simple('G4.16', 'iprev-tech-security', 'Segurança da informação, LGPD e uso responsável de IA', 'Ameaças digitais, vírus, malware, phishing e engenharia social; antivírus, firewall, senhas seguras, autenticação multifator e procedimentos de backup; Lei Geral de Proteção de Dados Pessoais (LGPD); uso responsável da inteligência artificial e proteção de informações.'),
];

export const IPREV_TECH_TOPICS = seeds.map(makeGeneralTopic);
