// بودكاست «ستّ دقائق من الفرنسية» — 100 حلقة
import { EPISODES_A1 } from './podA1';
import { EPISODES_A2 } from './podA2';
import { EPISODES_B1 } from './podB1';
import { EPISODES_B2 } from './podB2';

export type { Episode } from './podcastTypes';

export const PODCAST = [...EPISODES_A1, ...EPISODES_A2, ...EPISODES_B1, ...EPISODES_B2];
