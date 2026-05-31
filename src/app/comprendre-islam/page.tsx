'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, BookOpen, CheckCircle2, Clock, Droplets, GraduationCap,
  Heart, Landmark, Library, MapPin, Moon, Scale, ScrollText,
  ShieldCheck, Sparkles, Star, Users, Wallet,
} from 'lucide-react';
import { TopNav } from '@/components/layout/TopNav';

// ─── Types ──────────────────────────────────────────────────────────────────

type TabId = 'fondements' | 'histoire' | 'prophete' | 'generations' | 'imams' | 'senegal' | 'fiqh' | 'references';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'fondements', label: 'Fondements' },
  { id: 'histoire', label: 'Histoire' },
  { id: 'prophete', label: 'Le Prophète ﷺ' },
  { id: 'generations', label: 'Sahaba & Salaf' },
  { id: 'imams', label: 'Grands imams' },
  { id: 'senegal', label: 'Islam au Sénégal' },
  { id: 'fiqh', label: 'Fiqh pratique' },
  { id: 'references', label: 'Références' },
];

// ─── Composant références ────────────────────────────────────────────────────

function Refs({ list }: { list: string[] }) {
  return (
    <div className="mt-4 rounded-xl p-4" style={{ background: 'var(--paper-2)' }}>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Références</p>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {list.map((r) => (
          <li key={r} className="flex items-start gap-2 text-xs font-semibold" style={{ color: 'var(--ink)' }}>
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--gold)' }} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Composant section générique ─────────────────────────────────────────────

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <article className={`hcard p-5 sm:p-7 ${className}`}>
      {children}
    </article>
  );
}

function SectionTitle({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="mb-4 flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: 'var(--green)' }}>
        <Icon size={21} />
      </span>
      <h2 className="pt-1 text-xl font-extrabold leading-tight" style={{ color: 'var(--ink)' }}>{title}</h2>
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-xl p-3 text-sm font-semibold" style={{ background: 'var(--paper-2)', color: 'var(--ink)' }}>
          <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: 'var(--green)' }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ events }: { events: Array<{ date: string; title: string; text: string }> }) {
  return (
    <div className="mt-5 flex flex-col gap-0">
      {events.map((ev, i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: i === 0 ? 'var(--gold)' : 'var(--green)' }} />
            {i < events.length - 1 && <div className="mt-1 w-0.5 flex-1" style={{ background: 'var(--hair)', minHeight: 24 }} />}
          </div>
          <div className="pb-5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: 'var(--green-tint)', color: 'var(--green)' }}>
                {ev.date}
              </span>
              <span className="text-sm font-bold" style={{ color: 'var(--ink)' }}>{ev.title}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{ev.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  CONTENU
// ════════════════════════════════════════════════════════════

// ── Onglet : Fondements ──────────────────────────────────────────────────────

function TabFondements() {
  return (
    <div className="grid gap-5">

      <Card>
        <SectionTitle icon={BookOpen} title="L'Islam — définition et piliers" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          L'Islam signifie la soumission totale à Allah par le tawhid (l'unicité), l'obéissance et l'abandon de l'association (shirk). Le Prophète ﷺ a défini l'Islam ainsi : « C'est de témoigner qu'il n'y a de divinité digne d'adoration qu'Allah et que Muhammad est le Messager d'Allah, d'accomplir la prière, d'acquitter la zakat, de jeûner le mois de Ramadan, et d'effectuer le pèlerinage à la Maison si on en a la capacité. » (Sahih Muslim, n°8).
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-5">
          {['Chahada (témoignage)', 'Salat (prière)', 'Zakat (aumône)', 'Sawm (jeûne)', 'Hajj (pèlerinage)'].map((p, i) => (
            <div key={p} className="rounded-xl p-3 text-center text-xs font-bold" style={{ background: 'var(--green)', color: '#fff' }}>
              <div className="mb-1 text-xl font-extrabold opacity-50">{i + 1}</div>
              {p}
            </div>
          ))}
        </div>
        <Refs list={['Coran 3:19', 'Coran 5:3', 'Sahih Muslim n°8 (Hadith de Jibril)', 'Britannica, Islam']} />
      </Card>

      <Card>
        <SectionTitle icon={ShieldCheck} title="La foi — les 6 piliers de l'iman" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Le Prophète ﷺ a précisé les piliers de la foi : « C'est de croire en Allah, en Ses anges, en Ses livres, en Ses messagers, au Jour dernier, et au destin, le bon et le mauvais. » (Sahih Muslim, n°8). La foi implique la croyance du cœur, la confession de la langue et l'action des membres.
        </p>
        <Points items={[
          'Croire en Allah — Son existence, Son unicité, Ses noms et attributs.',
          'Croire en Ses anges — créés de lumière, ils exécutent Ses ordres sans désobéissance.',
          'Croire en Ses livres révélés — la Tawrat, le Zabur, l\'Injil, et le Coran (dernier et préservé).',
          'Croire en Ses messagers — de Adam à Muhammad ﷺ, le sceau des prophètes.',
          'Croire au Jour dernier — la mort, la résurrection, le Jugement, le Paradis et l\'Enfer.',
          'Croire au destin (qadar) — ce qu\'Allah a prédestiné, mais sans nier la responsabilité humaine.',
        ]} />
        <Refs list={['Sahih Muslim n°8', 'Coran 2:285', 'Coran 4:136', 'Ibn Kathir, Tafsir Sourate Al-Ikhlas']} />
      </Card>

      <Card>
        <SectionTitle icon={ShieldCheck} title="Le tawhid — fondement de la religion" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Le tawhid est la raison pour laquelle Allah a créé l'humanité et envoyé les prophètes. Allah dit : « Je n'ai créé les djinns et les humains que pour qu'ils M'adorent. » (Coran 51:56). Les savants le divisent en trois catégories complémentaires :
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { t: 'Tawhid ar-Rububiyyah', d: 'Croire qu'Allah seul est le Seigneur, le Créateur, le Nourricier et le Maître de tout.' },
            { t: 'Tawhid al-Uluhiyyah', d: 'Vouer toute adoration à Allah seul : prière, jeûne, invocation, crainte, amour, espoir.' },
            { t: 'Tawhid al-Asma\' wa as-Sifat', d: 'Affirmer les noms et attributs d'Allah tels qu'ils sont venus dans le Coran et la Sunnah, sans déformation ni négation.' },
          ].map((c) => (
            <div key={c.t} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="mb-2 text-sm font-extrabold" style={{ color: 'var(--green)' }}>{c.t}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.d}</p>
            </div>
          ))}
        </div>
        <Refs list={['Coran 51:56', 'Coran 16:36', 'Coran 112', 'Muhammad ibn Abd al-Wahhab, Kitab at-Tawhid', 'Ibn al-Qayyim, Madarij as-Salikin']} />
      </Card>

      <Card>
        <SectionTitle icon={ScrollText} title="Le Coran — parole d'Allah préservée" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Le Coran est la parole d'Allah révélée en arabe au Prophète Muhammad ﷺ par l'ange Jibril sur 23 ans. Il comporte 114 sourates et environ 6 236 versets. Allah en a garanti la préservation : « C'est Nous qui avons révélé ce Rappel et c'est Nous qui en sommes les gardiens. » (Coran 15:9). Il fut d'abord mémorisé, puis compilé sous Abu Bakr, puis standardisé sous Uthman ibn Affan en un unique recueil (mushaf).
        </p>
        <Points items={[
          'Révélé en 23 ans : 13 ans à La Mecque (versets sur la croyance) et 10 ans à Médine (lois et société).',
          'Mémorisé intégralement par des dizaines de compagnons du vivant du Prophète ﷺ.',
          'Compilé par Abu Bakr (632 CE) à l\'initiative de Omar après la bataille de Yamama.',
          'Standardisé par Uthman (644 CE) en un seul mushaf envoyé dans les provinces.',
          'L\'unique livre jamais mémorisé intégralement par des millions de personnes dans le monde.',
        ]} />
        <Refs list={['Coran 15:9', 'Coran 41:42', 'Sahih al-Bukhari n°4986 (compilation du Coran)', 'Ibn Kathir, Fada\'il al-Qur\'an', 'Britannica, Quran']} />
      </Card>

      <Card>
        <SectionTitle icon={BookOpen} title="La Sunnah — la voie du Prophète ﷺ" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          La Sunnah désigne l'ensemble des paroles (hadith qawli), actes (hadith fi'li) et approbations tacites (hadith taqriri) du Prophète ﷺ. Elle est la deuxième source de l'Islam après le Coran. Allah dit : « Ce que le Messager vous donne, prenez-le ; et ce qu'il vous interdit, abstenez-vous-en. » (Coran 59:7). Les savants ont développé des sciences extraordinaires pour authentifier les hadiths : science des transmetteurs ('ilm ar-rijal), analyse des chaînes (isnad) et des textes (matn).
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { t: 'Sahih (authentique)', d: 'Chaîne continue de transmetteurs fiables, sans anomalie dans le texte.' },
            { t: 'Hasan (bon)', d: 'Chaîne légèrement moins forte mais acceptable comme preuve.' },
            { t: "Da'if (faible)", d: 'Chaîne avec une lacune ou un transmetteur peu fiable — ne constitue pas une preuve.' },
          ].map((c) => (
            <div key={c.t} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="mb-1 text-sm font-extrabold" style={{ color: 'var(--green)' }}>{c.t}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.d}</p>
            </div>
          ))}
        </div>
        <Refs list={['Coran 59:7', 'Coran 4:59', 'Muqaddimah Sahih Muslim', 'Ibn al-Salah, Muqaddimah fi Ulum al-Hadith', 'An-Nawawi, Riyadh as-Salihin (introduction)']} />
      </Card>

    </div>
  );
}

// ── Onglet : Histoire ────────────────────────────────────────────────────────

function TabHistoire() {
  return (
    <div className="grid gap-5">

      <Card>
        <SectionTitle icon={Clock} title="La révélation — La Mecque (610–622 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          La révélation débute en 610 CE dans la grotte de Hira, quand l'ange Jibril apparaît à Muhammad ﷺ âgé de 40 ans. Les 13 premières années d'Islam se déroulent à La Mecque. Les sourates mecquoises portent principalement sur le tawhid, la croyance en la résurrection et la lutte contre le polythéisme. Les premiers musulmans subissent persécutions, torture et boycott de la part des Quraysh.
        </p>
        <Timeline events={[
          { date: '610', title: 'Première révélation', text: "L'ange Jibril révèle à Muhammad ﷺ les premiers versets de la Sourate Al-Alaq (96:1-5)." },
          { date: '613', title: 'Début de la prédication publique', text: "Le Prophète ﷺ annonce l'Islam publiquement. Début des persécutions des Quraysh." },
          { date: '615', title: 'Première Hijra en Abyssinie', text: "Un groupe de musulmans émigre en Abyssinie auprès du roi juste An-Najashi (Négus)." },
          { date: '619', title: 'Année du chagrin', text: "Décès de Khadijah RA et d'Abu Talib. Le Prophète ﷺ perd son soutien moral et tribal." },
          { date: '621', title: 'Al-Isra wal-Mi\'raj', text: "Voyage nocturne de La Mecque à Jérusalem, puis ascension aux cieux. Institution des 5 prières." },
          { date: '622', title: 'Baïah d\'al-Aqaba', text: "Des hommes de Médine (Yathrib) prêtent serment au Prophète ﷺ et l'invitent à venir." },
        ]} />
        <Refs list={['Coran 96:1-5', 'Ibn Hisham, As-Sirah An-Nabawiyyah', 'Ibn Kathir, Al-Bidayah wa An-Nihayah', 'Britannica, Muhammad']} />
      </Card>

      <Card>
        <SectionTitle icon={Landmark} title="La période médinoise (622–632 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          L'Hijra (émigration vers Médine) en 622 CE marque le début du calendrier islamique. À Médine, l'Islam s'organise en communauté : mosquée, fraternité entre Muhajirun et Ansar, chartes de coexistence, et formation d'un État. Les sourates médinoises portent sur les lois, la justice sociale, les relations entre les peuples et la défense de la communauté.
        </p>
        <Timeline events={[
          { date: '622', title: 'Hijra à Médine', text: "Le Prophète ﷺ et ses compagnons emigrent. Construction de la première mosquée. Fraternisation entre Muhajirun et Ansar." },
          { date: '624', title: 'Bataille de Badr', text: "320 musulmans vainquent 1000 Qurayshites. Première grande victoire de l'Islam." },
          { date: '625', title: 'Bataille d\'Uhud', text: "Les musulmans subissent un revers. Enseignement du Prophète ﷺ sur l'obéissance et la patience." },
          { date: '627', title: 'Bataille du Fossé (Khandaq)', text: "Médine assiégée par 10 000 hommes. Stratégie du fossé suggérée par Salman al-Farisi. Victoire morale." },
          { date: '628', title: 'Traité de Hudaybiyyah', text: "Traité de paix avec les Quraysh. Le Prophète ﷺ envoie des lettres aux rois d'Arabie, de Perse et de Byzance." },
          { date: '630', title: 'Conquête de La Mecque', text: "Entrée triomphale et pacifique. Destruction des idoles. Amnistie générale accordée par le Prophète ﷺ." },
          { date: '632', title: 'Pèlerinage de l\'adieu', text: "Le Prophète ﷺ énonce les droits fondamentaux de l'humanité. Il annonce la complétude de la religion (Coran 5:3)." },
        ]} />
        <Refs list={['Coran 5:3', 'Sahih al-Bukhari, Livre des batailles', 'Ibn Hisham, As-Sirah An-Nabawiyyah t.2', 'Britannica, History of Islam']} />
      </Card>

      <Card>
        <SectionTitle icon={Users} title="Les Califes bien guidés — Khulafa ar-Rashidun (632–661 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Le Prophète ﷺ a dit : « Suivez ma Sunnah et la Sunnah des califes bien guidés après moi. » (Abu Dawud, authentifié). Les quatre califes ont maintenu la religion, consolidé l'État et étendu l'Islam vers la Perse, la Syrie, l'Égypte et la Mésopotamie.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Abu Bakr as-Siddiq', dates: '632–634', text: 'Premier calife, plus proche compagnon du Prophète ﷺ. Réprima les apostasies (Ridda), fit compiler le Coran. Sobriété, générosité et piété exemplaires.' },
            { name: 'Omar ibn al-Khattab', dates: '634–644', text: 'Deuxième calife. Conquête de l'Irak, de la Syrie, de la Perse et de l\'Égypte. Instaura des institutions d'État, fixa le calendrier islamique. Exemple d'équité et de rigueur.' },
            { name: 'Uthman ibn Affan', dates: '644–656', text: 'Troisième calife. Standardisa le mushaf du Coran. Étendit l\'empire. Martyr de la fitna. Connu pour sa pudeur et sa générosité extrêmes.' },
            { name: 'Ali ibn Abi Talib', dates: '656–661', text: 'Quatrième calife, cousin et gendre du Prophète ﷺ. Période marquée par la première fitna. Connu pour sa science, sa bravoure et sa piété.' },
          ].map((c) => (
            <div key={c.name} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <div className="mb-2 flex items-center justify-between gap-2 flex-wrap">
                <p className="font-extrabold" style={{ color: 'var(--green)' }}>{c.name}</p>
                <span className="rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: 'var(--green-tint)', color: 'var(--green)' }}>{c.dates}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.text}</p>
            </div>
          ))}
        </div>
        <Refs list={['Abu Dawud n°4607 (les califes bien guidés)', 'At-Tabari, Tarikh ar-Rusul wa al-Muluk', 'Adh-Dhahabi, Siyar A\'lam an-Nubala\'', 'Britannica, Caliphate']} />
      </Card>

      <Card>
        <SectionTitle icon={Landmark} title="L'expansion islamique — Omeyyades et Abbassides (661–1258)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Sous les Omeyyades (661–750 CE), l'Islam s'étend de l'Espagne (711 CE) à l'Inde (712 CE). Les Abbassides (750–1258 CE) inaugurent l'âge d'or islamique : traduction des sciences grecques, mathématiques, astronomie, médecine, philosophie et jurisprudence. Baghdad devient le centre intellectuel du monde. Cette période produit les grands imams du fiqh et du hadith.
        </p>
        <Timeline events={[
          { date: '661–750', title: 'Califat omeyyade', text: "Expansion vers l'Espagne (Al-Andalus), l'Asie centrale, l'Inde et l'Afrique du Nord. Capitale : Damas." },
          { date: '711', title: 'Conquête de l\'Espagne', text: "Tariq ibn Ziyad traverse le détroit de Gibraltar. Début de 8 siècles de présence islamique en Al-Andalus." },
          { date: '750–1258', title: 'Califat abbasside', text: "L'âge d'or islamique. Baghdad fondée en 762. Maison de la Sagesse (Bayt al-Hikmah). Développement des sciences islamiques." },
          { date: 'IXe–XIe s.', title: 'Âge d\'or de la science', text: "Al-Khawarizmi (algèbre), Ibn Sina (médecine), Al-Biruni (géographie), Al-Farabi (philosophie) : contributions majeures à la civilisation mondiale." },
          { date: '1258', title: 'Chute de Baghdad', text: "Les Mongols détruisent Baghdad et assassinent le calife Al-Musta\'sim. Fin du califat abbasside de Baghdad." },
        ]} />
        <Refs list={['At-Tabari, Tarikh ar-Rusul wa al-Muluk', 'Ibn Khaldun, Al-Muqaddimah', 'Britannica, Umayyad dynasty', 'Britannica, Abbasid dynasty', 'Britannica, Islamic Golden Age']} />
      </Card>

      <Card>
        <SectionTitle icon={Clock} title="Du déclin à l'époque contemporaine" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Après la chute de Baghdad, l'empire ottoman (1299–1923) prend le relais et maintient un califat symbolique jusqu'en 1924. Le XIXe siècle voit les invasions coloniales européennes diviser le monde musulman. Le XXe siècle est marqué par des mouvements de renouveau (tajdid) et de réforme (islah) qui appellent au retour au Coran et à la Sunnah.
        </p>
        <Timeline events={[
          { date: '1299–1923', title: 'Empire ottoman', text: "Le plus long empire islamique après les Rashidun. Contrôle des lieux saints de La Mecque et Médine à partir de 1517." },
          { date: 'XVIIIe s.', title: 'Mouvement de réforme arabique', text: "Muhammad ibn Abd al-Wahhab (1703-1792) en Arabie appelle au retour strict au Coran et à la Sunnah, en s'appuyant sur l'école hanbalite." },
          { date: 'XIXe s.', title: 'Colonisation', text: "La France, le Royaume-Uni, les Pays-Bas colonisent les terres musulmanes. Résistances islamiques à travers l'Afrique, l'Asie et le Moyen-Orient." },
          { date: '1924', title: 'Abolition du califat ottoman', text: "Mustafa Kemal Atatürk abolit le califat. L'unité politique du monde musulman se fragmente en États-nations." },
          { date: 'XXe–XXIe s.', title: 'Renouveau contemporain', text: "Retour aux sciences islamiques, traductions modernes du Coran, diffusion mondiale de l'enseignement islamique via internet et institutions." },
        ]} />
        <Refs list={['Britannica, Ottoman Empire', 'John Esposito, Islam: The Straight Path (Oxford University Press)', 'Britannica, Wahhabism', 'Karen Armstrong, Islam: A Short History']} />
      </Card>

    </div>
  );
}

// ── Onglet : Le Prophète ﷺ ───────────────────────────────────────────────────

function TabProphete() {
  return (
    <div className="grid gap-5">

      <Card>
        <SectionTitle icon={Sparkles} title="Naissance et jeunesse (570–610 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Muhammad ibn Abdullah ﷺ naît vers 570 CE à La Mecque, dans la tribu des Quraysh, clan des Hashim — une lignée noble. Son père Abdullah meurt avant sa naissance. Il est allaité par Halima as-Sa'diyyah dans la tribu des Banu Sa'd. Sa mère Aminah décède quand il a 6 ans. Il est alors élevé par son grand-père Abd al-Muttalib, puis par son oncle Abu Talib. Allah dit de lui : « Tu es certes, d'une moralité éminente. » (Coran 68:4).
        </p>
        <Points items={[
          'Orphelin de père à la naissance, de mère à 6 ans — éprouvé très tôt par la perte.',
          'Élevé dans la tribu des Banu Sa\'d, puis à La Mecque sous la tutelle d\'Abu Talib.',
          'Connu par ses contemporains sous le nom d\'Al-Amin (le fidèle) et As-Sadiq (le véridique).',
          'Épouse Khadijah bint Khuwaylid vers 595 CE. Elle avait 40 ans, lui 25. Premier soutien de l\'Islam.',
          'Vivait dans la modestie, aidait les pauvres et les orphelins bien avant la révélation.',
        ]} />
        <Refs list={['Coran 68:4', 'Ibn Hisham, As-Sirah An-Nabawiyyah t.1', 'Ibn Saad, At-Tabaqat al-Kubra', 'Britannica, Muhammad']} />
      </Card>

      <Card>
        <SectionTitle icon={ScrollText} title="La révélation et la prédication (610–622 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          En l'an 610 CE, à l'âge de 40 ans, Muhammad ﷺ reçoit la première révélation dans la grotte de Hira : « Lis, au nom de ton Seigneur qui a tout créé. » (Coran 96:1). Pendant 13 ans à La Mecque, il appelle les gens à l'abandon de l'idolâtrie, à l'unicité d'Allah, à la justice sociale et à la préparation pour l'au-delà. Sa prédication provoque une résistance violente de l'aristocratie qurayshite.
        </p>
        <Points items={[
          'La première croyante est Khadijah RA, la première à le croire et le soutenir.',
          'Ali ibn Abi Talib (son cousin, alors enfant) est le premier homme à embrasser l\'Islam.',
          'Abu Bakr est le premier homme libre adulte à embrasser l\'Islam.',
          'Les premiers musulmans subissent torture, confiscation et boycott pendant 3 ans.',
          'En 619, l\'année du chagrin : perte de Khadijah et d\'Abu Talib. Épreuve majeure.',
          'En 621, Al-Isra\' wal-Mi\'raj : voyage nocturne à Jérusalem et ascension. Institution des 5 prières quotidiennes.',
        ]} />
        <Refs list={['Coran 96:1-5', 'Sahih al-Bukhari n°4953 (début de la révélation)', 'Ibn Hisham, As-Sirah t.1', 'Ibn Kathir, Al-Bidayah wa An-Nihayah t.3']} />
      </Card>

      <Card>
        <SectionTitle icon={Landmark} title="L'État de Médine (622–632 CE)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          L'Hijra en 622 CE est le tournant décisif. À Médine, le Prophète ﷺ construit une mosquée, fraternise Muhajirun et Ansar, et pose les fondements d'une communauté juste et organisée. Il dirige la communauté avec équité, conduit des batailles défensives, conclut des traités, et envoie des ambassadeurs aux grands rois de son époque. En 630 CE, La Mecque est conquise sans effusion de sang majeure et le Prophète ﷺ proclame une amnistie générale.
        </p>
        <Points items={[
          'Construction de la mosquée du Prophète ﷺ, lieu de culte, d\'enseignement et de justice.',
          'Fraternisation (mu\'akhat) : chaque Muhajir était apparié à un Ansar — solidarité exemplaire.',
          'Victoire de Badr (624) : signe divin de soutien. Défaite relative à Uhud (625) : leçon d\'obéissance.',
          'Traité de Hudaybiyyah (628) : sagesse diplomatique, portant ses fruits deux ans plus tard.',
          'Conquête pacifique de La Mecque (630) : « Allez, vous êtes libres. »',
          'Pèlerinage de l\'adieu (632) : sermon universel sur les droits des personnes et l\'égalité des hommes.',
        ]} />
        <Refs list={['Coran 5:3 (complétude de la religion)', 'Sahih al-Bukhari, Livre des batailles', 'Ibn Hisham, As-Sirah t.2', 'Britannica, Medina Charter']} />
      </Card>

      <Card>
        <SectionTitle icon={Heart} title="Le caractère et la moralité du Prophète ﷺ" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Aisha RA a décrit le caractère du Prophète ﷺ ainsi : « Son caractère était le Coran. » (Sahih Muslim). Il est le modèle absolu (uswa hasana) : dans l'adoration, la famille, le commerce, la guerre, la paix et les relations sociales. Sa vie, préservée dans des milliers de hadiths authentiques, continue de guider des milliards de musulmans.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { q: '« J\'ai été envoyé pour parfaire les belles mœurs. »', s: 'Musnad Ahmad, authentifié par Al-Albani' },
            { q: '« Parmi les croyants les plus accomplis en foi sont ceux qui ont le meilleur caractère. »', s: 'Abu Dawud, authentifié' },
            { q: '« Facilite et ne complique pas ; annonce la bonne nouvelle et ne fais pas fuir. »', s: 'Sahih al-Bukhari n°69' },
            { q: '« Le musulman est celui dont les musulmans sont préservés de sa langue et de sa main. »', s: 'Sahih al-Bukhari n°10' },
            { q: '« Aucun de vous ne croit vraiment tant qu\'il n\'aime pour son frère ce qu\'il aime pour lui-même. »', s: 'Sahih al-Bukhari n°13' },
            { q: '« Allah est doux et Il aime la douceur dans toutes choses. »', s: 'Sahih al-Bukhari n°6927' },
          ].map((h) => (
            <div key={h.q} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="text-sm font-semibold italic leading-relaxed" style={{ color: 'var(--ink)' }}>« {h.q} »</p>
              <p className="mt-2 text-xs font-bold" style={{ color: 'var(--gold-deep)' }}>{h.s}</p>
            </div>
          ))}
        </div>
        <Refs list={['Sahih Muslim (Aisha sur le caractère)', 'Musnad Ahmad n°8952', 'Coran 33:21', 'Coran 21:107', 'An-Nawawi, Riyad as-Salihin']} />
      </Card>

    </div>
  );
}

// ── Onglet : Générations / Sahaba & Salaf ────────────────────────────────────

function TabGenerations() {
  const ashara = [
    'Abu Bakr as-Siddiq', 'Omar ibn al-Khattab', 'Uthman ibn Affan', 'Ali ibn Abi Talib',
    'Talha ibn Ubaydullah', 'Al-Zubayr ibn al-Awwam', 'Abd ar-Rahman ibn Awf',
    "Sa'd ibn Abi Waqqas", 'Sa\'id ibn Zayd', 'Abu Ubayda ibn al-Jarrah',
  ];

  return (
    <div className="grid gap-5">

      <Card>
        <SectionTitle icon={Sparkles} title="Les Sahaba — les compagnons du Prophète ﷺ" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Un Sahabi (compagnon) est toute personne qui a rencontré le Prophète ﷺ en état de foi et est décédé en tant que musulman. Allah leur a rendu témoignage : « Allah a agréé les premiers des Emigrés et des Auxiliaires et ceux qui les ont suivis dans le bien. » (Coran 9:100). Le Prophète ﷺ a dit : « Ne touchez pas à mes compagnons, car si vous donniez en or l'équivalent du Mont Uhud, vous n'atteindriez pas le mérite d'un mudd ni même sa moitié. » (Sahih al-Bukhari n°3673). On compte parmi les Sahaba des milliers de personnes — les grandes figures étant au nombre de 130 000 présents lors du pèlerinage de l'adieu.
        </p>
        <div className="mt-5">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Les 10 promis au Paradis (Al-Ashrara al-Mubashsharun)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {ashara.map((name, i) => (
              <div key={name} className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-extrabold text-white" style={{ background: 'var(--green)' }}>{i + 1}</span>
                <span className="text-sm font-bold" style={{ color: 'var(--ink)' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
        <Refs list={['Coran 9:100', 'Coran 48:18', 'Sahih al-Bukhari n°3673', 'Abu Dawud n°4649 (les 10 promis au Paradis)', 'Adh-Dhahabi, Siyar A\'lam an-Nubala\'']} />
      </Card>

      <Card>
        <SectionTitle icon={Users} title="Grands compagnons et transmetteurs" />
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--ink-2)' }}>
          Parmi les milliers de compagnons, certains se distinguent par le nombre de hadiths transmis, leur science ou leur rôle dans la première communauté :
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Abu Hurayra', detail: '~5374 hadiths transmis. Le plus grand transmetteur. A servi le Prophète ﷺ pendant 3 ans sans interruption.' },
            { name: 'Aisha bint Abi Bakr', detail: 'Épouse du Prophète ﷺ. 2210+ hadiths. Grande juriste. Les savants allaient la consulter.' },
            { name: 'Abdullah ibn Abbas', detail: 'Cousin du Prophète ﷺ. Grand interprète du Coran (mufassir). Prié pour lui : « enseigne-lui la religion. »' },
            { name: 'Abdullah ibn Mas\'ud', detail: 'L\'un des premiers à islamiser. Connu par le Prophète ﷺ comme grand maître du Coran et du fiqh.' },
            { name: 'Muadh ibn Jabal', detail: 'Envoyé au Yémen comme enseignant. Le Prophète ﷺ a dit : « Le plus savant de la communauté sur le halal et le haram. »' },
            { name: 'Salman al-Farisi', detail: 'Persan d\'origine. Chercheur de la vérité depuis la Perse. Son histoire illustre la quête spirituelle universelle.' },
            { name: 'Bilal ibn Rabah', detail: 'Premier muezzin de l\'Islam. Esclave abyssinien affranchi par Abu Bakr. Symbole de la dignité accordée par l\'Islam.' },
            { name: 'Omar ibn al-Khattab', detail: 'Avant l\'Islam, redoutable adversaire. Après, un roc de la justice. Le Prophète ﷺ : « Al-Faruq » (celui qui distingue le vrai du faux).' },
          ].map((c) => (
            <div key={c.name} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="mb-1 font-extrabold" style={{ color: 'var(--green)' }}>{c.name}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.detail}</p>
            </div>
          ))}
        </div>
        <Refs list={['Sahih al-Bukhari n°3756 (Abu Hurayra)', 'Ibn Saad, At-Tabaqat al-Kubra', 'Ibn Abd al-Barr, Al-Isti\'ab fi Ma\'rifa al-Ashab', 'Adh-Dhahabi, Siyar A\'lam an-Nubala\'']} />
      </Card>

      <Card>
        <SectionTitle icon={Library} title="Les Tabi'in — élèves des compagnons" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Les Tabi'in (successeurs) sont ceux qui ont rencontré les compagnons en état de foi et ont appris directement auprès d'eux. Ils forment la deuxième génération de référence. Le Prophète ﷺ a dit : « Les meilleures personnes sont celles de ma génération, puis celles qui les suivent, puis celles qui les suivent. » (Sahih al-Bukhari n°2652). Ils ont développé les sciences du fiqh, du hadith, du tafsir et de la langue arabe.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Sa\'id ibn al-Musayyib', detail: 'Considéré comme le plus grand des Tabi\'in par Adh-Dhahabi. Élève de Abu Hurayra et de Sa\'d ibn Abi Waqqas. Grand juriste de Médine.' },
            { name: 'Al-Hasan al-Basri', detail: 'Né à Médine, élevé en présence de plusieurs compagnons. Prédicateur, ascète et théologien de Basra. Figure morale majeure.' },
            { name: 'Urwa ibn az-Zubayr', detail: 'Neveu de Aisha RA. Transmetteur principal du fiqh de Médine et des narrations sur la vie du Prophète ﷺ.' },
            { name: 'Ibrahim an-Nakha\'i', detail: 'Grand juriste de Koufa. Maître d\'Abu Hanifa. Pionnier dans la rationalisation du fiqh à partir de la Sunnah.' },
            { name: 'Ali ibn al-Husayn (Zayn al-Abidin)', detail: 'Petit-fils du Prophète ﷺ. Connu pour son ascétisme, ses invocations et ses connaissances islamiques profondes.' },
            { name: 'Mujahid ibn Jabr', detail: 'Élève de Ibn Abbas. Grand spécialiste du tafsir. A présenté le Coran à Ibn Abbas 30 fois en demandant l\'explication de chaque verset.' },
          ].map((c) => (
            <div key={c.name} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="mb-1 font-extrabold" style={{ color: 'var(--green)' }}>{c.name}</p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.detail}</p>
            </div>
          ))}
        </div>
        <Refs list={['Sahih al-Bukhari n°2652', 'Adh-Dhahabi, Siyar A\'lam an-Nubala\'', 'Ibn Saad, At-Tabaqat al-Kubra', 'Ibn al-Jawzi, Sifat as-Safwa']} />
      </Card>

      <Card>
        <SectionTitle icon={Landmark} title="La voie des Salaf as-Salih" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Le terme « Salaf » désigne les premières générations vertueuses de l'Islam : les compagnons, les Tabi'in et les Tabi' at-Tabi'in. Les suivre signifie comprendre le Coran et la Sunnah à travers leur compréhension, leurs explications et leur pratique — car ils vivaient avec la révélation, maîtrisaient l'arabe de manière native, et apprenaient directement du Prophète ﷺ ou de ses compagnons. Allah dit : « Ceux qui sont venus après eux disent : Seigneur, pardonne-nous ainsi qu'à nos frères qui nous ont précédés dans la foi. » (Coran 59:10).
        </p>
        <Points items={[
          'S\'attacher au Coran et à la Sunnah authentique comme sources premières et dernières.',
          'Comprendre les textes selon la compréhension des compagnons, pas selon des avis personnels isolés.',
          'Donner priorité au tawhid, à la pureté de la croyance et à la Sunnah dans les actes d\'adoration.',
          'Corriger les innovatrices par la preuve, avec science, sagesse et bon comportement.',
          'Éviter les polémiques stériles et se concentrer sur l\'éducation et l\'appel à Allah.',
          'Le Prophète ﷺ : « Tenez-vous à ma Sunnah et à celle des califes bien guidés. Mordez-y avec les molaires. » (Abu Dawud, authentifié).',
        ]} />
        <Refs list={['Coran 9:100', 'Coran 59:10', 'Abu Dawud n°4607', 'Ibn Taymiyya, Majmou\' al-Fatawa', 'Britannica, Salafi movement', 'Oxford Bibliographies, Salafism']} />
      </Card>

    </div>
  );
}

// ── Onglet : Grands imams ────────────────────────────────────────────────────

function TabImams() {
  return (
    <div className="grid gap-5">

      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Les quatre imams du Fiqh</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              name: 'Abu Hanifa an-Nu\'man ibn Thabit',
              dates: '80–150 H / 699–767 CE',
              origine: 'Koufa (Irak)',
              ecole: 'École hanafite',
              text: 'Imam de Koufa, premier des quatre grands imams du fiqh dans l\'ordre chronologique. Fils d\'un marchand persan, il s\'est formé auprès des Tabi\'in, notamment Hammad ibn Abi Sulayman. Il est célèbre pour son usage du raisonnement juridique (ra\'y) fondé sur les textes. Son école est la plus répandue dans le monde (Turquie, Asie centrale, Asie du Sud, Égypte).',
              oeuvres: ['Al-Fiqh al-Akbar (croyance)', 'Al-\'Alim wa al-Muta\'allim'],
              refs: ['Al-Khatib al-Baghdadi, Histoire de Bagdad', 'Ibn al-Jawzi, Siyar A\'lam an-Nubala\''],
            },
            {
              name: 'Malik ibn Anas',
              dates: '93–179 H / 711–795 CE',
              origine: 'Médine',
              ecole: 'École malikite',
              text: 'Imam de Médine, connu pour son attachement profond aux traditions médinoises. Son ouvrage Al-Muwatta est l\'un des plus anciens recueils de hadiths et de fiqh. Il accordait une grande importance à l\'ijma\' (consensus) des gens de Médine comme preuve. Son école est dominante en Afrique de l\'Ouest et du Nord, en Andalousie historique.',
              oeuvres: ['Al-Muwatta', 'Al-Mudawwana (compilé par Ibn al-Qasim)'],
              refs: ['Qadi Iyad, Tartib al-Madarik', 'Al-Muwatta (introduction)'],
            },
            {
              name: "Muhammad ibn Idris ash-Shafi'i",
              dates: '150–204 H / 767–820 CE',
              origine: 'Gaza (Palestine), a vécu à Médine, Baghdad et Le Caire',
              ecole: "École chaféite",
              text: "Grand architecte de la théorie juridique islamique. Son ouvrage Ar-Risalah est le premier traité systématique d'usul al-fiqh (fondements du droit islamique). Il a établi la hiérarchie des preuves : Coran, Sunnah, ijma' (consensus), qiyas (analogie). Son école est dominante en Égypte, en Asie du Sud-Est, en Afrique de l'Est.",
              oeuvres: ['Ar-Risalah (usul al-fiqh)', 'Al-Umm (7 volumes de fiqh)'],
              refs: ["Ash-Shafi'i, Ar-Risalah", "Al-Bayhaqi, Manaqib ash-Shafi'i"],
            },
            {
              name: 'Ahmad ibn Muhammad ibn Hanbal',
              dates: '164–241 H / 780–855 CE',
              origine: 'Baghdad (Irak)',
              ecole: 'École hanbalite',
              text: "Imam du hadith par excellence. Auteur du Musnad Ahmad — plus de 30 000 hadiths. Ferme défenseur de la Sunnah et de la croyance transmise, il résista à l'inquisition du Mu'tazilisme (la fitna de la création du Coran) et fut emprisonné pendant 28 mois. Sa fermeté fit reculer cette doctrine. Son école est dominante en Arabie saoudite et dans les pays du Golfe.",
              oeuvres: ['Musnad Ahmad (30 000+ hadiths)', 'Kitab as-Sunnah (croyance)', 'Ar-Radd ala al-Jahmiyyah'],
              refs: ['Ibn al-Jawzi, Manaqib Ahmad', "Adh-Dhahabi, Siyar A'lam an-Nubala'"],
            },
          ].map((imam) => (
            <article key={imam.name} className="hcard flex flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: 'var(--green)' }}>
                  <GraduationCap size={22} />
                </span>
                <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: 'var(--green-tint)', color: 'var(--green)' }}>
                  {imam.dates}
                </span>
              </div>
              <div>
                <h2 className="font-extrabold leading-tight" style={{ color: 'var(--ink)', fontSize: 17 }}>{imam.name}</h2>
                <div className="mt-1 flex flex-wrap gap-2">
                  <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>{imam.origine}</span>
                  <span className="rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: 'var(--paper-2)', color: 'var(--gold-deep)' }}>{imam.ecole}</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{imam.text}</p>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Œuvres</p>
                <div className="flex flex-wrap gap-2">
                  {imam.oeuvres.map((o) => (
                    <span key={o} className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: 'var(--green-tint)', color: 'var(--green)' }}>{o}</span>
                  ))}
                </div>
              </div>
              <Refs list={imam.refs} />
            </article>
          ))}
        </div>
      </div>

      <Card>
        <SectionTitle icon={Library} title="Imams de la croyance et du renouveau" />
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--ink-2)' }}>
          Plusieurs grands savants ont défendu et renouvelé la croyance des Salaf à travers les siècles, en rappelant la communauté au Coran et à la Sunnah authentique :
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Ahmad ibn Taymiyya', dates: '661–728 H / 1263–1328', text: 'Hanbalite syrien, l\'un des plus grands savants de l\'Islam. Connu pour la défense de la croyance des Salaf contre les innovations doctrinales. Emprisonné plusieurs fois. Auteur d\'une encyclopédie monumentale de 37 volumes (Majmou\' al-Fatawa).' },
            { name: 'Ibn al-Qayyim al-Jawziyya', dates: '691–751 H / 1292–1350', text: 'Élève et disciple d\'Ibn Taymiyya. Auteur de nombreux ouvrages de spiritualité, fiqh et croyance. Parmi ses livres : Madarij as-Salikin, Zad al-Ma\'ad, I\'lam al-Muwaqqi\'in.' },
            { name: 'Muhammad ibn Abd al-Wahhab', dates: '1115–1206 H / 1703–1792', text: 'Savant du Najd. A appelé au retour strict au tawhid et à la Sunnah selon l\'école hanbalite. Son ouvrage Kitab at-Tawhid est une référence fondamentale sur l\'unicité d\'Allah.' },
            { name: 'Cheikh Muhammad Nasir ad-Din al-Albani', dates: '1914–1999', text: 'Albanais d\'origine. Grand muhaddith du XXe siècle. A authentifié et classifié des dizaines de milliers de hadiths. Auteur de Silsilat al-Ahadith as-Sahihah et Irwa\' al-Ghalil.' },
            { name: 'Cheikh Abd al-Aziz ibn Baz', dates: '1910–1999', text: 'Grand Mufti d\'Arabie saoudite. Reconnu mondialement pour ses fatwas, son accessibilité et sa pédagogie. Aveugle depuis l\'âge de 16 ans, il a consacré sa vie à l\'enseignement de l\'Islam.' },
            { name: 'Cheikh Muhammad ibn Uthaymin', dates: '1925–2001', text: 'Grand savant saoudien. Auteur de nombreux ouvrages de fiqh, de croyance et de tafsir. Reconnu pour la clarté de ses explications et l\'équilibre de ses positions.' },
          ].map((s) => (
            <div key={s.name} className="rounded-xl p-4" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <div className="mb-1 flex items-center justify-between gap-2 flex-wrap">
                <p className="font-extrabold" style={{ color: 'var(--green)' }}>{s.name}</p>
                <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>{s.dates}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{s.text}</p>
            </div>
          ))}
        </div>
        <Refs list={['Ibn Taymiyya, Majmou\' al-Fatawa', 'Ibn al-Qayyim, Madarij as-Salikin', 'Muhammad ibn Abd al-Wahhab, Kitab at-Tawhid', 'Al-Albani, Silsilat al-Ahadith as-Sahihah', 'Britannica, Salafi movement']} />
      </Card>

      <Card>
        <SectionTitle icon={ScrollText} title="Les grands imams du hadith" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Les imams du hadith ont consacré leur vie à la transmission, la vérification et la classification des paroles du Prophète ﷺ. Leur méthode scientifique rigoureuse — étude des chaînes de transmission, biographies des transmetteurs, détection des anomalies — protège la religion des paroles inventées ou faibles.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: 'Malik ibn Anas', dates: '93–179 H', detail: 'Al-Muwatta : plus ancien recueil de hadiths.' },
            { name: 'Muhammad al-Bukhari', dates: '194–256 H', detail: 'Sahih al-Bukhari : le livre le plus authentique après le Coran. 7563 hadiths sélectionnés parmi 600 000.' },
            { name: 'Muslim ibn al-Hajjaj', dates: '204–261 H', detail: 'Sahih Muslim : 7500 hadiths sélectionnés. Célèbre pour son introduction sur les sciences du hadith.' },
            { name: 'Abu Dawud as-Sijistani', dates: '202–275 H', detail: 'Sunan Abu Dawud : 4800 hadiths axés sur le fiqh.' },
            { name: 'At-Tirmidhi', dates: '209–279 H', detail: 'Sunan at-Tirmidhi (Al-Jami\') : contient les commentaires des savants sur l\'authenticité.' },
            { name: "An-Nasa'i", dates: '215–303 H', detail: "Sunan an-Nasa'i : connu pour sa rigueur dans la critique des transmetteurs." },
            { name: 'Ahmad ibn Hanbal', dates: '164–241 H', detail: 'Musnad Ahmad : plus de 30 000 hadiths. La plus grande compilation.' },
            { name: 'Ibn Majah', dates: '209–273 H', detail: 'Sunan Ibn Majah : le sixième des kutub as-sitta (six livres fondamentaux).' },
          ].map((imam) => (
            <div key={imam.name} className="rounded-xl px-4 py-3" style={{ background: 'var(--paper-2)', border: '1px solid var(--hair)' }}>
              <p className="font-extrabold text-sm" style={{ color: 'var(--green)' }}>{imam.name}</p>
              <p className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--muted)' }}>{imam.dates}</p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-2)' }}>{imam.detail}</p>
            </div>
          ))}
        </div>
        <Refs list={['Ibn al-Salah, Muqaddimah fi Ulum al-Hadith', 'Al-Khatib al-Baghdadi, Al-Kifayah', 'Adh-Dhahabi, Tazkirat al-Huffaz', 'Britannica, Hadith']} />
      </Card>

    </div>
  );
}

// ── Onglet : Islam au Sénégal ────────────────────────────────────────────────

function TabSenegal() {
  return (
    <div className="grid gap-5">

      <Card>
        <SectionTitle icon={MapPin} title="L'Islam en Afrique de l'Ouest — origines (VIIe–XIe siècle)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          L'Islam arrive en Afrique de l'Ouest dès le VIIe siècle via les routes commerciales transsahariennes qui reliaient l'Afrique du Nord aux royaumes subsahariens. Des marchands arabes et berbères musulmans traversaient le Sahara avec des caravanes transportant or, sel, esclaves et épices. Avec eux venait l'Islam. Les savants berbères et les commerçants furent les premiers missionnaires de l'Islam en Afrique de l'Ouest, bien avant les conquêtes militaires.
        </p>
        <Timeline events={[
          { date: 'VIIe s.', title: 'Premières routes commerciales', text: 'Des marchands arabès et berbères musulmans commencent à traverser le Sahara. L\'Islam suit les routes de l\'or et du sel.' },
          { date: 'IXe s.', title: 'Empire du Ghana', text: 'L\'Empire du Ghana (actuel Mali/Mauritanie) entretient des relations avec les marchands musulmans. Des quartiers musulmans existent dans ses villes. Les rois ne se convertissent pas encore mais tolèrent l\'Islam.' },
          { date: 'Xe–XIe s.', title: 'Islamisation des Toucouleurs', text: 'Les Toucouleurs du Fouta Toro (vallée du fleuve Sénégal) sont parmi les premiers peuples de l\'Afrique subsaharienne à embrasser massivement l\'Islam.' },
          { date: '1040s', title: 'Mouvement almoravide', text: "Yahya ibn Ibrahim, chef d'une tribu sanhaja de Mauritanie, revient du pèlerinage et ramène le savant Abdullah ibn Yasin. Début d'un mouvement de réforme islamique rigoureux (al-Murabitun)." },
          { date: '1076', title: 'Chute de Kumbi (Ghana)', text: "Les Almoravides conquièrent la capitale de l'Empire du Ghana. L'Islam s'impose plus profondément dans la région." },
        ]} />
        <Refs list={['Nehemia Levtzion, Ancient Ghana and Mali (Methuen, 1973)', 'Britannica, Almoravid dynasty', 'UNESCO, General History of Africa, Vol. IV', 'Boubacar Barry, Senegambia and the Atlantic Slave Trade']} />
      </Card>

      <Card>
        <SectionTitle icon={Clock} title="L'Islam au Sénégal médiéval (XIe–XVIe siècle)" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          La région de l'actuel Sénégal est influencée par plusieurs grandes puissances islamiques médiévales. L'Empire du Mali sous Mansa Musa (XIVe siècle) donne à l'Islam un rayonnement sans précédent. Les États wolofs (Royaume de Jolof) connaissent une islamisation progressive. L'enseignement coranique (daara) s'installe comme institution centrale dans les villages.
        </p>
        <Timeline events={[
          { date: 'XIIIe–XVe s.', title: 'Empire du Mali', text: "L'Empire du Mali, à son apogée sous Mansa Musa (r. 1312-1337), est l'une des puissances les plus riches du monde médiéval. Mansa Musa effectue un célèbre pèlerinage à La Mecque (1324-1325) et distribue tant d'or qu'il fait chuter le prix du métal en Égypte. Il ramène des savants et des architectes, dont Es-Saheli." },
          { date: 'XIVe s.', title: 'Tombouctou et Djenné', text: "Tombouctou (Mali) devient un centre d'enseignement islamique de renommée mondiale avec des milliers d'étudiants. L'université de Sankoré enseigne la jurisprudence, l'astronomie et les mathématiques." },
          { date: 'XIVe–XVe s.', title: 'Royaume de Jolof', text: "Le Royaume de Jolof (ancêtre des États wolofs actuels du Sénégal) connaît une islamisation progressive de son élite. Des lettrés islamiques (serigne en wolof) jouent un rôle central dans la société." },
          { date: 'XVe–XVIe s.', title: 'Daara — école coranique', text: "Le daara (de l'arabe dar : maison) s'établit comme institution centrale. Les enfants apprennent le Coran, l'arabe, et les règles pratiques de l'Islam." },
        ]} />
        <Refs list={['Nehemia Levtzion, Islam in West Africa', 'Britannica, Mali Empire', 'Djibril Tamsir Niane, Sundiata: An Epic of Old Mali', 'UNESCO, General History of Africa Vol. IV & V']} />
      </Card>

      <Card>
        <SectionTitle icon={BookOpen} title="La tradition savante islamique au Sénégal" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Avant la période contemporaine, le Sénégal possède une tradition savante islamique riche. Des érudits locaux maîtrisaient l'arabe, le fiqh malikite, le hadith et le tafsir. Des manuscrits arabes en abondance attestent de la vitalité intellectuelle islamique dans la région. Le peuple sénégalais a maintenu les enseignements islamiques à travers l'oral, l'écrit et l'institution du daara, pilier de l'éducation islamique jusqu'à aujourd'hui.
        </p>
        <Points items={[
          'La langue arabe était utilisée pour l\'administration, la correspondance diplomatique et l\'enseignement religieux.',
          'Le Coran fut mémorisé et enseigné de génération en génération dans les daara.',
          'Les imams et lettrés locaux étaient les gardiens de la jurisprudence malikite, dominante en Afrique de l\'Ouest.',
          'Des pèlerinages à La Mecque renforçaient les liens des savants sénégalais avec le reste du monde islamique.',
          'La tradition de la récitation du Coran (tajwid) et de l\'apprentissage des textes fondamentaux continue jusqu\'à ce jour.',
          'Des travaux archivistiques révèlent des milliers de manuscrits arabes dans les familles savantes du Sénégal, du Mali et de Mauritanie.',
        ]} />
        <Refs list={['Ousmane Kane, Beyond Timbuktu: An Intellectual History of Muslim West Africa (Harvard University Press, 2016)', 'UNESCO, Timbuktu Manuscripts Project', 'Rüdiger Seesemann, The Divine Flood: Ibrahim Niasse, Islam and the Nigerian Tijaniyya', 'Britannica, Islam in West Africa']} />
      </Card>

      <Card>
        <SectionTitle icon={Star} title="L'Islam sénégalais contemporain" />
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>
          Aujourd'hui, environ 95% de la population sénégalaise est musulmane. L'Islam est au cœur de la vie sociale, familiale et culturelle. La pratique de la prière, du jeûne, de la zakat et du pèlerinage est très répandue. La langue arabe est enseignée dans des milliers d'instituts et de daara à travers le pays. Des savants sénégalais se forment à l'Université islamique de Médine, à Al-Azhar (Égypte) et dans d'autres centres islamiques mondiaux.
        </p>
        <Points items={[
          '~95% de la population sénégalaise est musulmane (estimation de 2023, Pew Research Center).',
          'Le pays compte des milliers de daara où des enfants mémorisent le Coran en entier.',
          'De nombreux étudiants sénégalais se forment dans les grandes universités islamiques mondiales.',
          'Le vendredi, les mosquées sont pleines à travers tout le pays, des villes aux villages les plus reculés.',
          'La culture islamique imprègne profondément l\'hospitalité, le respect des aînés, la solidarité familiale et la générosité.',
          'Des émissions radio et TV islamiques en wolof, pulaar, sérère et mandinka diffusent l\'enseignement de la religion.',
        ]} />
        <Refs list={['Pew Research Center, The Future of World Religions (2015)', 'Ousmane Kane, Muslim Modernity in Postcolonial Nigeria and West Africa', 'Leonardo Alfonso Villalón, Islamic Society and State Power in Senegal', 'Britannica, Senegal']} />
      </Card>

    </div>
  );
}

// ── Onglet : Fiqh pratique ───────────────────────────────────────────────────

function TabFiqh() {
  const sections = [
    {
      icon: Droplets,
      title: 'Purification (Tahara)',
      content: [
        { sub: 'Le wudu (ablutions)', text: 'Conditions : être musulman, avoir la raison, utiliser de l\'eau pure. Piliers (selon les Hanbalites) : laver le visage incluant le rinçage buccal et nasal, laver les deux mains jusqu\'aux coudes, essuyer la totalité de la tête, laver les deux pieds jusqu\'aux chevilles, et respecter l\'ordre. Annulatifs : tout ce qui sort des deux orifices, le sommeil lourd, la perte de conscience, le contact charnel, le toucher des parties intimes sans écran.' },
        { sub: 'Le ghusl (bain rituel)', text: 'Obligatoire après : rapports conjugaux, émission séminale, menstruations, nifas (post-accouchement). Piliers : intention, rinçage de la bouche et du nez, eau sur tout le corps.' },
        { sub: 'Le tayammum', text: 'Alternative en l\'absence d\'eau ou en cas de maladie : intention, frapper la terre pure une fois avec les deux paumes, puis essuyer le visage et les deux mains.' },
        { sub: 'Istinja et istijmar', text: 'Nettoyage après les besoins naturels avec de l\'eau (istinja) ou des pierres/papier (istijmar). Minimum : 3 essuyages jusqu\'à propreté.' },
      ],
      refs: ['Coran 5:6', 'Sahih al-Bukhari, Livre des ablutions', 'Ibn Qudama, Al-Mughni', 'IslamQA n°226422'],
    },
    {
      icon: Landmark,
      title: 'La Prière (As-Salat)',
      content: [
        { sub: 'Les 5 prières et leurs horaires', text: 'Fajr (aube — avant le lever du soleil), Dhuhr (début de l\'après-midi — après le zénith), Asr (milieu d\'après-midi), Maghrib (coucher du soleil), Isha (nuit — après la disparition du crépuscule). La prière est la première chose dont on sera questionné le Jour du Jugement (At-Tirmidhi, authentifié).' },
        { sub: 'Conditions de la prière', text: 'Islam, puberté, raison, pureté de corps (tahara) et de vêtement, pureté du lieu, couverture de la awra, direction de la qibla (La Mecque), entrer dans le temps de la prière, intention.' },
        { sub: 'Piliers de la prière', text: 'Takbir d\'ouverture, station debout (pour celui qui en est capable), récitation de Al-Fatiha dans chaque rak\'a, ruku\' (inclination), redressement du ruku\', deux sujud, position assise entre les deux sujud, dernier tachahud, salutation finale (taslim), ordre des actes.' },
        { sub: 'Prière en voyage', text: 'Qasr : réduire de 4 à 2 rak\'at pour Dhuhr, Asr et Isha à partir d\'une distance d\'environ 83 km (selon les hanbalites). Jam\' : cumuler Dhuhr + Asr ou Maghrib + Isha, en avancement ou en retard.' },
        { sub: 'Prière du vendredi (Jumu\'ah)', text: 'Obligatoire pour les hommes libres, adultes, sains, résidents. Remplace le Dhuhr. Deux khuṭbah (sermons) avant 2 rak\'at en congrégation. Allah dit : « Ô croyants ! Quand on appelle à la prière du vendredi, accourez. » (Coran 62:9).' },
      ],
      refs: ['Coran 4:103', 'Coran 62:9', 'Sahih Muslim n°1 (valeur de la prière)', 'Ibn Uthaymin, Ash-Sharh al-Mumti\'', 'Bulugh al-Maram, Livre de la prière'],
    },
    {
      icon: Moon,
      title: 'Le Jeûne (As-Sawm)',
      content: [
        { sub: 'Obligation et intention', text: 'Le jeûne de Ramadan est obligatoire pour tout musulman adulte, sain d\'esprit, capable physiquement. Il commence au Fajr et se termine au Maghrib. L\'intention doit être faite chaque nuit, avant l\'aube, selon la majorité des savants.' },
        { sub: 'Ce qui annule le jeûne', text: 'Manger et boire intentionnellement, rapports conjugaux, vomissements intentionnels, émission séminale intentionnelle, menstruations et nifas (indépendamment de la volonté — annule le jeûne mais sans péché), apostat, injection nutritive directe dans le sang.' },
        { sub: 'Excuses et rattrapages', text: 'Le voyageur et le malade peuvent rompre leur jeûne et le rattraper plus tard. La femme enceinte ou allaitante selon les savants peut aussi reporter. Pour le vieillard incapable : fidya (nourriture d\'un pauvre par jour).' },
        { sub: 'Jeûnes volontaires recommandés', text: '6 jours de Chawwal (après Ramadan — équivalent à un jeûne de toute l\'année selon un hadith), le lundi et le jeudi, les jours blancs (13, 14, 15 de chaque mois), le jour d\'Arafah (9 Dhul-Hijja — expie les péchés de deux ans), le jour d\'Achura (10 Muharram — expie l\'année précédente).' },
      ],
      refs: ['Coran 2:183-185', 'Sahih al-Bukhari, Livre du jeûne', 'Sahih Muslim n°1162 (6 jours de Chawwal)', 'Ibn Uthaymin, Fath Dhil-Jalal wal-Ikram'],
    },
    {
      icon: Wallet,
      title: 'La Zakat',
      content: [
        { sub: 'Conditions d\'obligation', text: 'Islam, liberté (pas pour les esclaves), possession du nissab (seuil minimum) depuis un an lunaire (hawl) pour l\'or, l\'argent, le bétail et les marchandises commerciales. Les récoltes n\'ont pas de hawl.' },
        { sub: 'Nissab en or et argent', text: 'Or : 85 grammes (environ 5 500–6 000€ selon le cours). Argent : 595 grammes (plus bas — certains savants utilisent ce seuil pour aider les pauvres). Taux : 2,5% sur l\'épargne nette au-delà du nissab.' },
        { sub: 'Les 8 bénéficiaires', text: 'Allah les énumère dans le Coran (9:60) : les pauvres (fuqara), les nécessiteux (masakin), les employés pour la zakat (amilin), ceux dont on cherche à réconcilier les cœurs (mu\'allafatu qulubuhum), l\'affranchissement des esclaves (fi ar-riqab), les endettés (gharimin), dans le chemin d\'Allah (fi sabilillah), et le voyageur en détresse (ibn as-sabil).' },
        { sub: 'Zakat al-Fitr', text: 'Obligatoire pour chaque musulman à la fin du Ramadan, avant la prière de l\'Aïd. Environ 3 kg de nourriture de base locale (riz, orge, dattes) par personne à charge. Doit être distribuée avant la prière.' },
      ],
      refs: ['Coran 9:60', 'Sahih al-Bukhari, Livre de la zakat', 'Sahih Muslim n°984 (zakat al-fitr)', 'Ibn Qudama, Al-Mughni, Livre de la zakat'],
    },
    {
      icon: Star,
      title: 'Le Hajj (Pèlerinage)',
      content: [
        { sub: 'Obligation', text: 'Le Hajj est obligatoire une seule fois dans la vie pour tout musulman adulte, sain d\'esprit, libre et capable physiquement et financièrement. Allah dit : « Et c\'est un devoir envers Allah pour les gens qui peuvent s\'y rendre d\'accomplir le pèlerinage à la Maison. » (Coran 3:97).' },
        { sub: 'Les rites essentiels', text: 'Ihram (intention et vêtement blanc à la miqat), Tawaf (7 circumambulations autour de la Ka\'ba), Sa\'y (7 allers-retours entre Safa et Marwa), Sejour à Arafah le 9 Dhul-Hijja (pilier central), nuit à Muzdalifah, Ramy (jet de cailloux à Mina), sacrifice, rasage.' },
        { sub: 'Umra — pèlerinage mineur', text: 'Réalisable à tout moment de l\'année. Ses rites : Ihram, Tawaf (7 tours), Sa\'y (7 allers-retours), puis rasage ou raccourcissement des cheveux.' },
        { sub: 'Rappel spirituel du Hajj', text: '« Qui accomplit le Hajj sans s\'y livrer à des rapports sexuels ni commettre de péché, en reviendra pur comme le jour de sa naissance. » (Sahih al-Bukhari n°1521).' },
      ],
      refs: ['Coran 3:97', 'Coran 2:197', 'Sahih al-Bukhari n°1521', 'Ibn Uthaymin, Manasik al-Hajj wal-Umra'],
    },
    {
      icon: Scale,
      title: 'Transactions et halal/haram',
      content: [
        { sub: 'Le riba (intérêt usuraire)', text: 'Le riba est formellement interdit dans le Coran : « Allah a rendu licite le commerce et illicite le riba. » (Coran 2:275). Cela inclut tous les intérêts bancaires sur les prêts et les dépôts. Les transactions doivent être équitables, claires et sans exploitation.' },
        { sub: 'Le gharar (incertitude)', text: 'Les contrats contenant une incertitude excessive sont interdits. Le Prophète ﷺ a interdit la vente du produit d\'une plongée avant de plonger, la vente d\'animaux dans le ventre, etc. (Sahih Muslim n°1513).' },
        { sub: 'Halal dans l\'alimentation', text: 'Sont licites : toutes les viandes d\'animaux terrestres abattus au nom d\'Allah sauf porc et carnivores. Les fruits de mer sont en général permis. Sont interdits : porc, sang, charogne, alcool, animaux tués sans invocation d\'Allah.' },
        { sub: 'Honnêteté en commerce', text: 'Le Prophète ﷺ a dit : « Le vendeur et l\'acheteur ont l\'option tant qu\'ils ne se sont pas séparés. S\'ils sont honnêtes et transparents, leur transaction sera bénie. S\'ils cachent et mentent, la bénédiction sera effacée. » (Sahih al-Bukhari n°2079).' },
      ],
      refs: ['Coran 2:275-280', 'Coran 4:29', 'Sahih al-Bukhari n°2079 (honnêteté en commerce)', 'Sahih Muslim n°1513 (gharar)', 'Ibn Qudama, Al-Mughni, Livre des ventes'],
    },
    {
      icon: Heart,
      title: 'Famille et comportement (Adab)',
      content: [
        { sub: 'Droits des parents', text: 'Allah place les droits des parents juste après Son propre droit : « Ton Seigneur a décrété que vous n\'adoriez que Lui et que vous agissiez bien envers les parents. » (Coran 17:23). La birr al-walidayn (bienfaisance envers les parents) est une des meilleures œuvres même si les parents ne sont pas musulmans — sauf obéissance à l\'interdit (Coran 31:15).' },
        { sub: 'Le mariage islamique', text: 'Conditions : wali (tuteur matrimonial), deux témoins, consentement des époux, mahr (dot). La femme a le droit de choisir son époux. Aucun mariage n\'est valide sans wali selon la majorité des savants : « Pas de mariage sans wali. » (Abu Dawud, authentifié par Al-Albani).' },
        { sub: 'Éducation des enfants', text: 'L\'éducation islamique commence dès la naissance (adhan à l\'oreille droite). Le Prophète ﷺ : « Ordonnez à vos enfants de prier à 7 ans et frappez-les pour cela à 10 ans. » (Abu Dawud, authentifié). L\'enseignement du Coran, des piliers et du bon comportement est une responsabilité parentale majeure.' },
        { sub: 'Voisinage et relations sociales', text: '« Jibril me recommandait tellement le voisin que je pensais qu\'il allait lui accorder le droit d\'héritage. » (Sahih al-Bukhari n°6014). L\'Islam ordonne la gentillesse envers le voisin, l\'hospitalité, le respect des engagements, la visite des malades et le suivi des funérailles.' },
      ],
      refs: ['Coran 17:23', 'Coran 31:14-15', 'Abu Dawud n°418 (prière à 7 ans)', 'Sahih al-Bukhari n°6014 (droits du voisin)', 'An-Nawawi, Riyad as-Salihin'],
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid gap-3">
      {sections.map(({ icon: Icon, title, content, refs }, idx) => (
        <div key={title} className="hcard overflow-hidden">
          <button
            className="flex w-full items-center gap-4 p-5 text-left"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: 'var(--green)' }}>
              <Icon size={21} />
            </span>
            <span className="flex-1 text-base font-extrabold" style={{ color: 'var(--ink)' }}>{title}</span>
            <span className="text-xl font-bold" style={{ color: 'var(--green)' }}>{openIndex === idx ? '−' : '+'}</span>
          </button>

          {openIndex === idx && (
            <div className="border-t px-5 pb-6 pt-4" style={{ borderColor: 'var(--hair)' }}>
              <div className="grid gap-4">
                {content.map((c) => (
                  <div key={c.sub}>
                    <p className="mb-1 text-sm font-extrabold" style={{ color: 'var(--green)' }}>{c.sub}</p>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-2)' }}>{c.text}</p>
                  </div>
                ))}
              </div>
              <Refs list={refs} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Onglet : Références ──────────────────────────────────────────────────────

function TabReferences() {
  const sources = [
    {
      cat: 'Sources islamiques classiques',
      links: [
        { label: 'Sahih al-Bukhari (Sunnah.com)', href: 'https://sunnah.com/bukhari' },
        { label: 'Sahih Muslim (Sunnah.com)', href: 'https://sunnah.com/muslim' },
        { label: 'Sunan Abu Dawud (Sunnah.com)', href: 'https://sunnah.com/abudawud' },
        { label: 'Riyad as-Salihin (Sunnah.com)', href: 'https://sunnah.com/riyadussalihin' },
        { label: 'Bulugh al-Maram (Sunnah.com)', href: 'https://sunnah.com/bulugh' },
      ],
    },
    {
      cat: 'Fiqh et Fatawa en ligne',
      links: [
        { label: 'IslamQA.info — Questions de fiqh', href: 'https://islamqa.info' },
        { label: 'IslamWeb.net — Bibliothèque islamique', href: 'https://www.islamweb.net' },
        { label: 'Dorar.net — Encyclopédie islamique', href: 'https://dorar.net' },
      ],
    },
    {
      cat: 'Encyclopédies et références académiques',
      links: [
        { label: 'Britannica — Islam', href: 'https://www.britannica.com/topic/Islam' },
        { label: 'Britannica — Muhammad', href: 'https://www.britannica.com/biography/Muhammad' },
        { label: 'Britannica — Salafi movement', href: 'https://www.britannica.com/topic/Salafi-movement' },
        { label: 'Oxford Islamic Studies Online', href: 'https://www.oxfordislamicstudies.com' },
        { label: 'Pew Research — Muslim Population', href: 'https://www.pewresearch.org/religion/2015/04/02/muslims/' },
      ],
    },
    {
      cat: 'Histoire de l\'Islam en Afrique de l\'Ouest',
      links: [
        { label: 'Britannica — West African Islamic History', href: 'https://www.britannica.com/topic/West-African-history' },
        { label: 'Britannica — Mali Empire', href: 'https://www.britannica.com/place/Mali-historical-empire' },
        { label: 'UNESCO — Histoire générale de l\'Afrique', href: 'https://unesdoc.unesco.org/ark:/48223/pf0000118423' },
      ],
    },
  ];

  const livres = [
    'Ibn Hisham, As-Sirah An-Nabawiyyah (biographie du Prophète)',
    "Ibn Kathir, Al-Bidayah wa An-Nihayah (histoire de l'Islam)",
    "Adh-Dhahabi, Siyar A'lam an-Nubala' (biographies des savants)",
    'Ibn Taymiyya, Majmou\' al-Fatawa (37 volumes)',
    'Ibn al-Qayyim, Madarij as-Salikin (spiritualité)',
    'Muhammad ibn Abd al-Wahhab, Kitab at-Tawhid',
    'Al-Albani, Silsilat al-Ahadith as-Sahihah',
    'Ibn Uthaymin, Ash-Sharh al-Mumti\' (fiqh)',
    "John Esposito, Islam: The Straight Path (Oxford University Press)",
    "Nehemia Levtzion, Ancient Ghana and Mali (Methuen, 1973)",
    "Ousmane Kane, Beyond Timbuktu (Harvard University Press, 2016)",
    "Leonardo Villalón, Islamic Society and State Power in Senegal",
  ];

  return (
    <div className="grid gap-6">
      {sources.map(({ cat, links }) => (
        <section key={cat} className="hcard p-5 sm:p-7">
          <h3 className="mb-4 font-extrabold" style={{ color: 'var(--ink)' }}>{cat}</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border px-4 py-3 text-sm font-bold transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--hair)', background: 'var(--paper-2)', color: 'var(--green)' }}
              >
                {label}
              </a>
            ))}
          </div>
        </section>
      ))}

      <section className="hcard p-5 sm:p-7">
        <h3 className="mb-4 font-extrabold" style={{ color: 'var(--ink)' }}>Ouvrages de référence recommandés</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {livres.map((l) => (
            <li key={l} className="flex items-start gap-2 rounded-xl px-3 py-2 text-sm font-semibold" style={{ background: 'var(--paper-2)', color: 'var(--ink)' }}>
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--gold)' }} />
              {l}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  PAGE PRINCIPALE
// ════════════════════════════════════════════════════════════

export default function ComprendreIslamPage() {
  const [activeTab, setActiveTab] = useState<TabId>('fondements');

  return (
    <main className="min-h-screen pb-24 lg:pb-16" style={{ background: 'var(--paper)' }}>
      <div className="pattern-green" style={{ boxShadow: 'var(--shadow-md)' }}>
        <TopNav onGreen active="Comprendre" />
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-3">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white">
            <ArrowLeft size={16} /> Accueil
          </Link>
          <div className="max-w-3xl">
            <span className="eyebrow on-green">Comprendre la religion</span>
            <h1 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-5xl">
              L'Islam, la Sunnah et la voie des premières générations
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Fondements, histoire, biographies, fiqh pratique et Islam au Sénégal — une référence complète basée sur le Coran, la Sunnah authentique et les savants reconnus.
            </p>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-6 md:py-10">
        {/* Tabs — scroll horizontal sur mobile */}
        <div className="-mx-4 mb-6 overflow-x-auto px-4">
          <div className="flex gap-1.5 rounded-2xl border p-1.5 shadow-sm" style={{ minWidth: 'max-content', background: 'var(--card)', borderColor: 'var(--hair)' }}>
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="rounded-xl px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors"
                  style={{
                    background: active ? 'var(--green)' : 'transparent',
                    color: active ? '#fff' : 'var(--ink-2)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Titre de l'onglet actif */}
        <div className="mb-5">
          <span className="eyebrow">{TABS.find((t) => t.id === activeTab)?.label}</span>
        </div>

        {/* Contenu */}
        {activeTab === 'fondements' && <TabFondements />}
        {activeTab === 'histoire' && <TabHistoire />}
        {activeTab === 'prophete' && <TabProphete />}
        {activeTab === 'generations' && <TabGenerations />}
        {activeTab === 'imams' && <TabImams />}
        {activeTab === 'senegal' && <TabSenegal />}
        {activeTab === 'fiqh' && <TabFiqh />}
        {activeTab === 'references' && <TabReferences />}
      </section>
    </main>
  );
}
