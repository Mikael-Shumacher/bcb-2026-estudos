import { IprevGeneralTopic } from './iprevGeneralTypes';
import { IPREV_PORTUGUES_TOPICS } from './iprevPortuguesProgram';
import { IPREV_MATH_TOPICS } from './iprevMathProgram';
import { IPREV_MARANHAO_TOPICS } from './iprevMaranhaoProgram';
import { IPREV_TECH_TOPICS } from './iprevTechProgram';

export const IPREV_GENERAL_TOPICS: IprevGeneralTopic[] = [
  ...IPREV_PORTUGUES_TOPICS,
  ...IPREV_MATH_TOPICS,
  ...IPREV_MARANHAO_TOPICS,
  ...IPREV_TECH_TOPICS,
];

export { IPREV_GENERAL_TOPICS as IPREV_GENERAL_VERTICALIZED_TOPICS };
export type { IprevGeneralTopic } from './iprevGeneralTypes';
