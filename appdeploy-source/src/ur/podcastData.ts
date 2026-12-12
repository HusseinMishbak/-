// بودكاست «ثلاث دقائق من الفرنسية»: الحلقات 1–100 + الحلقات 101–116 من حزمة المواد
import { EPISODES_A1 } from './podA1';
import { EPISODES_A2 } from './podA2';
import { EPISODES_B1 } from './podB1';
import { EPISODES_B2 } from './podB2';
import pack from './ur-content-pack.json';
import type { Episode } from './podcastTypes';

export type { Episode } from './podcastTypes';

export const PODCAST: Episode[] = [...EPISODES_A1, ...EPISODES_A2, ...EPISODES_B1, ...EPISODES_B2, ...(pack.podcasts as unknown as Episode[])];
