import { createRoot } from 'react-dom/client';
import { Component, type ReactNode } from 'react';
import { yaz } from './data/depo';
import { App } from './ui/App';
/** Beklenmeyen hata: denetim kaydına yazılır, öğrenci boş sayfada kalmaz. */
class HataSiniri extends Component<{ children: ReactNode }, { hata: string | null }> {
  state = { hata: null as string | null };
  static getDerivedStateFromError(e: Error) { return { hata: e.message || 'Bilinmeyen hata' }; }
  componentDidCatch(e: Error) { yaz((v) => v, `Uygulama hatası (${location.hash || 'ana sayfa'}): ${e.message}`); }
  render() { return this.state.hata ? <main className="sayfa"><h1>Bu ekran açılamadı</h1><p>Hata yönetici kaydına yazıldı: {this.state.hata}</p><button className="ana" onClick={() => { location.hash = 'atolyeler'; location.reload(); }}>Atölyelere dön</button></main> : this.props.children; }
}
createRoot(document.getElementById('kok')!).render(<HataSiniri><App /></HataSiniri>);
