import React from 'react';
import { useBarrages, useStats } from '../hooks/useBarrages';
// تأكد أن هذه المكونات موجودة في مشروعك أو استوردها من مسارها الصحيح
import MoroccoMap from '../components/MoroccoMap'; 
import BarChart from '../components/BarChart';
import HorizBars from '../components/HorizBars';
import { useTheme } from '../context/ThemeContext'; // أو المسار اللي داير فيه الـ Theme

// دالة لتحديد اللون حسب النسبة المئوية (Taux de remplissage)
const gc = (pct) => {
  if (pct >= 80) return '#1D9E75'; // أخضر (حالة جيدة)
  if (pct >= 50) return '#BA7517'; // برتقالي (متوسط)
  return '#E24B4A'; // أحمر (منخفض)
};

function PageDashboard({ onLogin }) {
  const { t, dark } = useTheme();

  // ── جلب البيانات من API Laravel عبر الـ Hooks ─────────────────
  const { barrages, meta, loading, error } = useBarrages();
  const { stats, loading: statsLoading } = useStats();

  // ── حالة التحميل (Spinner) ────────────────────────────────────────
  if (loading || statsLoading) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: '80vh', gap: 14, color: t.textSec,
      }}>
        <div style={{
          width: 40, height: 40,
          border: `4px solid ${t.border}`,
          borderTopColor: '#185FA5',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }}/>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
        <span style={{ fontSize: 14, fontWeight: 500 }}>Chargement des données de l'ABHS...</span>
      </div>
    );
  }

  // ── حالة الخطأ (Error) ───────────────────────────────────────────
  if (error) {
    return (
      <div style={{ padding: '5rem', textAlign: 'center', background: t.bg }}>
        <div style={{ fontSize: 40, marginBottom: 15 }}>⚠️</div>
        <p style={{ color: '#E24B4A', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
          Impossible de se connecter au serveur Laravel
        </p>
        <p style={{ color: t.textSec, fontSize: 13 }}>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          style={{ marginTop: 20, padding: '8px 20px', borderRadius: 6, border: 'none', background: '#185FA5', color: '#fff', cursor: 'pointer' }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  // ── معالجة البيانات القادمة من الـ API ────────────────────────────
  const totalVol  = meta?.vol_total   ?? 0;
  const totalCap  = meta?.cap_totale  ?? 0;
  const avgPct    = meta?.taux_moyen  ?? 0;
  const normaux   = meta?.normaux     ?? 0;
  const critiques = meta?.critiques   ?? 0;
  const attn      = meta?.attention   ?? 0;
  const histBassin = stats?.hist_bassin ?? [];

  // بطاقات الإحصائيات (KPIs)
  const kpis = [
    {
      val:   `${(totalVol / 1000).toFixed(2)} Mm³`,
      lbl:   'Volume stocké',
      sub:   `sur ${(totalCap / 1000).toFixed(2)} Mm³ capacité`,
      color: '#185FA5',
    },
    {
      val:   `${avgPct}%`,
      lbl:   'Taux moyen bassin',
      sub:   'Mise à jour en temps réel',
      color: gc(avgPct),
    },
    {
      val:   '73,1%',
      lbl:   'Taux national',
      sub:   'Source: Maadialna.ma',
      color: '#1D9E75',
    },
    {
      val:   `${normaux}/${barrages.length}`,
      lbl:   'Barrages en état normal',
      sub:   `${critiques} critique(s) détectée(s)`,
      color: critiques > 0 ? '#E24B4A' : '#1D9E75',
    },
  ];

  const alerts = [
    {
      title: 'Al Wahda — Record Mars 2026',
      body:  'Niveau exceptionnel sécurisant l\'irrigation du Gharb.',
      bg:    dark ? '#0a1e35' : '#E6F1FB',
      dot:   '#185FA5',
      tc:    dark ? '#85B7EB' : '#0C447C',
    },
    {
      title: 'Barrages à 100%',
      body:  'Bouhouda et Sahla ont atteint leur capacité maximale.',
      bg:    dark ? '#0d2e1a' : '#EAF3DE',
      dot:   '#1D9E75',
      tc:    dark ? '#5DCAA5' : '#085041',
    }
  ];

  return (
    <div style={{ background: t.bg, color: t.text, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '1.5rem', borderBottom: `1px solid ${t.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600 }}>Dashboard — Bassin Hydraulique du Sebou</h2>
          <p style={{ fontSize: 13, color: t.textSec }}>Données synchronisées avec l'API Laravel (ABHS)</p>
        </div>
        <button onClick={onLogin} style={{ padding: '10px 20px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 500 }}>
          🔒 Espace Privé
        </button>
      </div>

      {/* KPIs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', background: t.bgSec }}>
        {kpis.map((k, i) => (
          <div key={i} style={{ padding: '1.5rem', borderRight: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: k.color }}>{k.val}</div>
            <div style={{ fontSize: 12, color: t.textSec, marginTop: 4, fontWeight: 500 }}>{k.lbl}</div>
            <div style={{ fontSize: 11, color: t.textTer, marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Main Content: Map & Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 280px', minHeight: '500px' }}>
        
        {/* Column 1: Map */}
        <div style={{ padding: '1.5rem', borderRight: `1px solid ${t.border}` }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.textSec, marginBottom: 15, textTransform: 'uppercase' }}>Situation Géographique</div>
          <MoroccoMap barrages={barrages} />
        </div>

        {/* Column 2: Charts */}
        <div style={{ padding: '1.5rem', borderRight: `1px solid ${t.border}` }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.textSec, marginBottom: 15 }}>HISTORIQUE DU BASSIN (%)</div>
            <BarChart data={histBassin} dark={dark} t={t} />
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.textSec, marginBottom: 15 }}>TAUX PAR BARRAGE</div>
            <HorizBars barrages={barrages} dark={dark} t={t} />
          </div>
        </div>

        {/* Column 3: Alerts & Info */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.textSec, marginBottom: 15 }}>ALERTES ACTIVES</div>
          {alerts.map((a, i) => (
            <div key={i} style={{ padding: '12px', borderRadius: 8, background: a.bg, marginBottom: 10, border: `1px solid ${t.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: a.dot }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: a.tc }}>{a.title}</span>
              </div>
              <p style={{ fontSize: 11, color: t.textSec, lineHeight: 1.4 }}>{a.body}</p>
            </div>
          ))}

          <div style={{ marginTop: 25 }}>
             <div style={{ fontSize: 11, fontWeight: 700, color: t.textSec, marginBottom: 10 }}>RÉSUMÉ DU BASSIN</div>
             <div style={{ fontSize: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${t.border}` }}>
                  <span>Nombre de barrages</span>
                  <span style={{ fontWeight: 600 }}>{barrages.length}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${t.border}` }}>
                  <span>Province principale</span>
                  <span style={{ fontWeight: 600 }}>Fès / Taounate</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageDashboard;