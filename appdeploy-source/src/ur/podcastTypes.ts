export type Episode = {
  n: number;
  lv: string;
  fr: string;
  ar: string;
  q: [string, string[], number, string];
  b: string[];
  v: [string, string][];
  k: [string, string[], number][];
  /** ترجمة عربية لكل سطر من b (حلقات 101 فما بعد) */
  tr?: string[];
  /** ملف صوتي ثابت؛ يُستعمل بدل speechSynthesis إذا وُجد */
  audio?: string;
  /** مدة الملف الصوتي بالثواني */
  dur?: number;
  /** [وقت البداية بالثواني، رقم السطر في b أو ‎-1 للمقدمة والخاتمة] */
  cues?: [number, number][];
};
