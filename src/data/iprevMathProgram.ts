import { IBGE_RECENSEADOR_TOPICS } from './ibgeRecenseadorProgram';
import { GeneralSeed, generalTopic, makeGeneralTopic } from './iprevGeneralTypes';

// Seleção conferida contra o Anexo V (cargo 38) em 2027-01-01: entram
// naturais/inteiros/racionais, proporção, regra de três simples, porcentagem,
// tabelas e gráficos. Ficam fora, porque o edital não os pede: equações do
// 1º grau (índice 7), medidas/áreas/volumes (8–10) e mapas/escalas (13).
const selected = [0, 1, 2, 3, 4, 5, 6, 11, 12];

// O Anexo V nomeia potenciação e expressões numéricas, que a base IBGE não
// detalha; o título/detalhe do G2.1 passa a nomeá-las.
const baseOverrides: Record<string, { title?: string; details: string }> = {
  'ibge-rec-mat-01': {
    title: 'Números naturais e inteiros: operações, potenciação, expressões, múltiplos e divisores',
    details:
      'Números inteiros e racionais: operações (adição, subtração, multiplicação, divisão, potenciação); expressões numéricas; múltiplos e divisores de números naturais; problemas. Aplicar propriedades e ordem das operações, critérios de divisibilidade, números primos, MDC e MMC.',
  },
};

const base = selected.map((sourceIndex, index) => {
  const item = IBGE_RECENSEADOR_TOPICS.rlm[sourceIndex];
  return generalTopic(
    'rlm',
    `G2.${index + 1}`,
    `iprev-rlm-base-${item.id.split('-').pop()}`,
    baseOverrides[item.id]?.title ?? item.title,
    baseOverrides[item.id]?.details ?? item.details,
    baseOverrides[item.id]?.details ?? item.details,
    `Aplique ${item.title.toLowerCase()} a um problema novo e confira cada etapa do cálculo.`,
    `Revise unidades, sinal, ordem das operações e interpretação do resultado em ${item.title.toLowerCase()}.`
  );
});

const extra: GeneralSeed[] = [
  generalTopic('rlm', 'G2.10', 'iprev-rlm-logic', 'Relações lógicas, dedução, sequências e orientação', 'Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos; dedução de informações a partir de hipóteses; raciocínio verbal, matemático e sequencial; orientação espacial e temporal.', 'Organize as informações em tabelas ou esquemas e use as condições para eliminar possibilidades. A dedução válida parte das premissas e não acrescenta suposições. Em sequências, descubra a regra de formação antes de extrapolar; em orientação, fixe um referencial (norte, ponto de partida, ordem dos dias) e só então se mova.', 'Se Ana está antes de Bruno e Carla depois de Bruno, a ordem Ana, Bruno, Carla atende às condições.', 'Não conclua algo que as condições não permitem determinar.'),
  generalTopic('rlm', 'G2.11', 'iprev-rlm-concepts', 'Formação de conceitos e discriminação de elementos', 'Classificação de elementos, definição de conceitos e reconhecimento de características essenciais.', 'Um conceito é formado pelas características essenciais que o definem. Para discriminar elementos, compare as propriedades de cada caso e separe o que é importante do que é acessório.', 'Dois vínculos diferentes podem ter tarefas semelhantes.', 'Não use uma característica não essencial para classificar o caso.'),
  generalTopic('rlm', 'G2.12', 'iprev-rlm-weighted-average', 'Média aritmética ponderada', 'Cálculo de média quando os valores têm pesos diferentes.', 'Multiplique cada valor pelo seu peso, some os produtos e divida pela soma dos pesos. A média simples usa pesos iguais.', 'Para notas 6 e 9 com pesos 1 e 2: (6×1 + 9×2) ÷ 3 = 8.', 'Não some apenas as notas quando os pesos forem diferentes.'),
  generalTopic('rlm', 'G2.13', 'iprev-rlm-dispersion', 'Desvio médio, variância e desvio padrão', 'Medida de dispersão e diferença entre variância e desvio padrão.', 'O desvio mede a distância dos valores em relação à média. A variância é a média dos quadrados dos desvios; o desvio padrão é a raiz quadrada da variância.', 'Se os valores estão mais próximos da média, a variância tende a ser menor.', 'Não confunda variância com desvio padrão nem com amplitude.'),
  generalTopic('rlm', 'G2.14', 'iprev-rlm-graphs', 'Histogramas, setores e infográficos', 'Leitura de histogramas, gráficos de setores, tabelas e infográficos.', 'Identifique eixos, unidades, frequências, categorias e fonte antes de comparar dados. No gráfico de setores, cada parte representa uma fração do total.', 'Um histograma mostra a distribuição de frequências por intervalo; não use seu formato para inventar valores ausentes.', 'Confira unidades e escala antes de interpretar a altura ou o tamanho das partes.'),
];

export const IPREV_MATH_TOPICS = [...base, ...extra].map(makeGeneralTopic);
