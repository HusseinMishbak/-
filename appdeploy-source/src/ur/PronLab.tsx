import { useState } from 'react';
import { recognitionSupported } from './speech';
import { useTracker } from './tracker';
import { PronounceLine } from './ui';

const SETS: [string, string, string[]][] = [
  ['الأصوات الأنفية', 'Les nasales : an / on / in', ['un bon vin blanc', 'Le pain est dans la main.', 'Mon oncle Jean est content.']],
  ['u و ou', 'Les sons [y] et [u]', ['Tu as vu tout le monde ?', 'La rue est sur la route.', 'Où as-tu bu ton jus ?']],
  ['حرف R الفرنسي', 'Le R français', ['Le rat rentre dans la rue.', 'Trois gros rats gris.', 'Je préfère le rouge.']],
  ['é و è و e', 'Les voyelles é / è / e', ['Le café est près de la fenêtre.', 'Mon père préfère la mer.', 'Je regarde le petit chemin.']],
  ['الوصل', 'Les liaisons', ['Les enfants ont un ami.', 'Vous avez deux heures.', 'C’est un grand homme.']],
  ['الحروف الصامتة', 'Les lettres muettes', ['Ils parlent beaucoup.', 'Le temps est froid.', 'Nous prenons le train vers Paris.']],
  ['جمل الحياة اليومية', 'Vie quotidienne', ['Je voudrais prendre rendez-vous.', 'Où se trouve la préfecture ?', 'Pouvez-vous parler plus lentement ?']],
  ['جمل امتحان DELF الشفهي', 'Phrases utiles pour l’oral', ['À mon avis, c’est une bonne idée.', 'Je ne suis pas tout à fait d’accord.', 'Pour conclure, je dirais que…']],
  ['جمل صعبة النطق', 'Virelangues', ['Un chasseur sachant chasser doit savoir chasser sans son chien.', 'Les chaussettes de l’archiduchesse sont-elles sèches ?']],
];

export default function PronLab() {
  const st = useTracker();
  const [own, setOwn] = useState('');
  const [ownLine, setOwnLine] = useState('');
  const avg = st.pron.n ? Math.round((st.pron.sum || 0) / st.pron.n) : 0;
  return (
    <div className="page ur2" dir="rtl">
      <div className="ur2-hero">
        <span className="ur2-kicker">🎙️ Labo de prononciation</span>
        <h1>مختبر النطق</h1>
        <p>استمع إلى الجملة (🐢 للبطء)، ثم اضغط الميكروفون وانطقها. نحوّل كلامك إلى نص ونقارنه بالجملة الأصلية: الكلمات الخضراء صحيحة، والحمراء تحتاج تدريباً.</p>
      </div>
      {!recognitionSupported() && (
        <p className="ur2-note">التعرّف على الكلام متاح في Chrome أو Edge على الحاسوب وAndroid. في المتصفحات الأخرى يمكنك الاستماع والتكرار بصوت عالٍ.</p>
      )}
      <div className="ur2-grid four" style={{ marginBottom: 14 }}>
        <div className="ur2-card">
          <small className="ur2-muted">محاولات</small>
          <div className="ur2-part">{st.pron.n}</div>
        </div>
        <div className="ur2-card">
          <small className="ur2-muted">أفضل نتيجة</small>
          <div className="ur2-part">{st.pron.best}%</div>
        </div>
        <div className="ur2-card">
          <small className="ur2-muted">المتوسط</small>
          <div className="ur2-part">{avg}%</div>
        </div>
      </div>
      <div className="ur2-card">
        <h3 style={{ marginTop: 0 }}>✍️ جرّب جملتك الخاصة</h3>
        <div className="ur2-row">
          <input className="ur2-input" style={{ flex: 1 }} dir="ltr" lang="fr" placeholder="Bonjour tout le monde !" value={own} onChange={e => setOwn(e.target.value)} />
          <button type="button" className="ur2-btn" disabled={!own.trim()} onClick={() => setOwnLine(own.trim())}>
            تدرّب
          </button>
        </div>
        {ownLine && <PronounceLine key={ownLine} text={ownLine} />}
      </div>
      {SETS.map(([ar, fr, lines]) => (
        <div className="ur2-card" key={fr}>
          <h3 style={{ marginTop: 0 }}>
            {ar} · <span dir="ltr" lang="fr">{fr}</span>
          </h3>
          {lines.map(s => (
            <PronounceLine key={s} text={s} />
          ))}
        </div>
      ))}
    </div>
  );
}
