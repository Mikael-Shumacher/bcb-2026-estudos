import { SUBJECT_MAP } from './syllabus';
import { GeneralSeed, generalTopic, makeGeneralTopic } from './iprevGeneralTypes';

// Títulos da base alinhados ao Anexo V (cargo 38), conferidos em 2027-01-01:
// o edital não nomeia Revolta de Beckman nem Vitorinismo (ficam como conteúdo
// complementar dentro de "economia e sociedade colonial" e "século XX").
const baseOverrides: Record<string, { title: string; details: string }> = {
  'ma-1': {
    title: 'História do Maranhão: povos originários, França Equinocial, colonização e Independência',
    details:
      'Formação histórica do Maranhão: povos originários e colonização, França Equinocial e ocupação portuguesa, fundação e formação de São Luís, economia e sociedade colonial, escravidão indígena e africana, Independência e formação da província.',
  },
  'ma-2': {
    title: 'História do Maranhão: Balaiada, algodão, República e contemporaneidade',
    details:
      'Produção algodoeira e transformações econômicas; Balaiada (contexto, causas, personagens, desenvolvimento e consequências); Maranhão na Primeira República; transformações do século XX, industrialização, grandes projetos e redemocratização.',
  },
};

const base = SUBJECT_MAP.historia_geo_ma.topics.map((item, index) =>
  generalTopic(
    'historia_geo_ma',
    `G3.${index + 1}`,
    `iprev-ma-base-${item.id}`,
    baseOverrides[item.id]?.title ?? item.title,
    baseOverrides[item.id]?.details ?? item.details,
    baseOverrides[item.id]?.details ?? item.details,
    `Relacione ${item.title.toLowerCase()} a um fato ou lugar do Maranhão e justifique a resposta.`,
    `Revise datas, lugares e relações de causa e conséquence em ${item.title.toLowerCase()}.`
  )
);

const extra: GeneralSeed[] = [
  generalTopic('historia_geo_ma', 'G3.5', 'iprev-ma-territory', 'Formação territorial, localização, limites e regionalização', 'Formação territorial e ocupação do espaço maranhense; localização, limites, divisão político-administrativa e regionalização do Maranhão.', 'O Maranhão fica no Nordeste e tem limites com outros estados e com o Atlântico. A divisão administrativa organiza o território em municípios; a regionalização agrupa municípios por critérios de planejamento e características comuns.', 'Localize o município e seu estado antes de analisar a economia regional.', 'Não confunda divisão administrativa com regionalização.'),
  generalTopic('historia_geo_ma', 'G3.6', 'iprev-ma-nature', 'Solos, ecossistemas e recursos naturais', 'Relevo, solos, biomas, costa, hidrografia e recursos naturais.', 'O territoire reúne planícies, tabuleiros, chapadas e ecossistemas costeiros. Esses elementos influenciam solo, água e produção.', 'Os Lençóis Maranhenses são um ecossistema costeiro importante.', 'Não trate o território como uniforme.'),
  generalTopic('historia_geo_ma', 'G3.7', 'iprev-ma-population', 'População, migrações e urbanização', 'Dinâmica demográfica, migrações, urbanização e rede urbana.', 'A população muda por natalidade, mortalidade e migrações. A urbanização concentra pessoas e serviços em diferentes cidades.', 'Migrações podem alterar a demanda por serviços urbanos.', 'População total não mostra sozinha a distribuição territorial.'),
  generalTopic('historia_geo_ma', 'G3.8', 'iprev-ma-economy', 'Atividades econômicas do Maranhão', 'Agricultura, pecuária, extrativismo, indústria, mineração, comércio, serviços e turismo.', 'As atividades primárias usam recursos naturais; as secundárias transformam; as terciárias prestam serviços. Cada região tem combinação própria.', 'A indústria transforma matéria-prima; o comércio liga produção e consumo.', 'Não reduza a economia a uma única atividade.'),
  generalTopic('historia_geo_ma', 'G3.9', 'iprev-ma-infrastructure', 'Infraestrutura, portos e ferrovias', 'Transportes, portos, ferrovias, energia e logística.', 'Portos e ferrovias ligam áreas produtoras a mercados e reduzem custos de transporte.', 'A infraestrutura pode ampliar o acesso a mercados.', 'Infraestrutura não garante desenvolvimento automático.'),
  generalTopic('historia_geo_ma', 'G3.10', 'iprev-ma-environment', 'Meio ambiente e desenvolvimento sustentável', 'Conservação, biodiversidade, impactos e uso sustentável.', 'O desenvolvimento sustentável concilia economia, sociedade e conservação. Atividades econômicas devem considerar impactos e biodiversidade.', 'Uma atividade pode exigir medidas de mitigação para proteger ecossistemas.', 'Crescimento econômico não elimina a conservação.'),
  generalTopic('historia_geo_ma', 'G3.11', 'iprev-ma-peoples', 'Povos indígenas, quilombolas e tradicionais', 'Território, organização social e direitos das populações tradicionais.', 'Esses povos têm organização e relação própria com o território. Seus direitos e identidades devem ser respeitados.', 'Analise o território considerando a organização social.', 'Não trate esses grupos como homogêneos.'),
  generalTopic('historia_geo_ma', 'G3.12', 'iprev-ma-colonial', 'Colonização, São Luís e sociedade colonial', 'Povos originários, colonização portuguesa, fundação de São Luís e economia colonial.', 'A formação do território envolveu povos originários e colonização. São Luís foi centro de poder e comércio na sociedade colonial.', 'Estude a cidade dentro do processo de colonização.', 'Não apresente o território como vazio antes da colonização.'),
  generalTopic('historia_geo_ma', 'G3.13', 'iprev-ma-slavery', 'Escravidão e ciclo do algodão', 'Trabalho indígena e africano escravizado e transformações econômicas.', 'A economia colonial usou trabalho escravizado. O ciclo do algodão transformou produção e relações sociais.', 'Relacione o ciclo econômico às relações de trabalho.', 'Não separe a história econômica das relações de domínio.'),
  generalTopic('historia_geo_ma', 'G3.14', 'iprev-ma-independence', 'Independência e formação da província', 'Independência, adesão maranhense e formação da província.', 'O Maranhão participa da Independência e da formação da província no império.', 'A história política da província inclui a adesão à Independência.', 'Não confunda Independência com fundação do estado.'),
  generalTopic('historia_geo_ma', 'G3.15', 'iprev-ma-balaiada', 'Balaiada', 'Contexto, causas, personagens, desenvolvimento e consequências.', 'A Balaiada foi um movimento social e político do século XIX. Estude seu contexto e consequências.', 'Separe contexto, causas, desenvolvimento e resultado.', 'Não resuma o movimento a uma revolta isolada.'),
  generalTopic('historia_geo_ma', 'G3.16', 'iprev-ma-republic', 'República, século XX e contemporaneidade', 'Primeira República, industrialização, grandes projetos, redemocratização e aspectos atuais.', 'O Maranhão passou por industrialização, urbanização e projetos de infraestrutura. A redemocratização transformou instituições e sociedade.', 'Relacione grandes projetos a mudanças econômicas e sociais.', 'Não reduza o presente a um único governo.'),
  generalTopic('historia_geo_ma', 'G3.17', 'iprev-ma-culture', 'Cultura, literatura e patrimônio', 'Bumba meu boi, tambores, reggae, literatura, personalidades e patrimônio.', 'A cultura inclui manifestações populares, literatura e memórias. O patrimônio é material e imaterial.', 'Diferencie bumba meu boi, Tambor de Crioula e Tambor de Mina.', 'Não trate manifestações diferentes como sinônimos.'),
];

export const IPREV_MARANHAO_TOPICS = [...base, ...extra].map(makeGeneralTopic);
