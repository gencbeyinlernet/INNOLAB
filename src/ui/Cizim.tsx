/** Modül düzenek çizimleri. Bütün hareket ve renkler modelin durumundan gelir. */
const kar = (a: number[], b: number[], t: number) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * Math.min(1, Math.max(0, t)))).join(',')})`;
export function KimyaCizim({ T, donusum, besl, hiz, karis, cekis, a }: { T: number; donusum: number; besl: number; hiz: number; karis: number; cekis: number; a: number }) {
  const sivi = kar([72, 160, 214], [226, 60, 38], (T - 25) / 55);
  const cam = 40 + ((cekis - 40) / 60) * 210; // sürgü cam iner
  const kabarcik = T > 40 ? Math.min(14, Math.round((T - 40) / 3)) : 0;
  const kanat = Math.cos(a) * 34;
  return <svg viewBox="0 0 440 400" className="cizim" role="img" aria-label={`Çeker ocak içinde tepkime kabı, sıvı ${T.toFixed(0)} derece`}>
    <path d="M20 30h400v340H20z" className="ocak" /><path d="M44 54h352v292H44z" className="ocak-ic" />
    <path d="M160 6h120v26H160z" className="ocak" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${190 + i * 30} ${54 + ((a * 6 * cekis / 40 + i * 9) % 26 > 13 ? 4 : 0)}v-${10 + cekis / 6}`} className="hava" />)}
    {/* huni */}
    <path d="M196 74h48v44l-18 22v26h-12v-26l-18-22z" className="cam" /><path d={`M198 ${74 + 44 * besl}h44v${44 * (1 - besl)}l-18 22h-8l-18-22z`} fill="#f2a900" opacity={besl >= 1 ? 0 : .9} />
    <path d="M210 144h20" className="celik" />
    {hiz > 0 && besl < 1 && [0, 1, 2].map((i) => <ellipse key={i} cx="220" cy={172 + ((a * 20 + i * 20) % 58)} rx="3.4" ry="5" fill="#f2a900" />)}
    {/* ceket + kap */}
    <path d="M118 176h204v110q0 46-46 46H164q-46 0-46-46z" className="ceket" /><path d="M96 296h26M318 200h28" className="hortum" />
    <path d="M136 166h168v116q0 34-34 34H170q-34 0-34-34z" className="cam" /><path d="M140 216h160v64q0 32-32 32H172q-32 0-32-32z" fill={sivi} />
    <path d="M140 216q40 -7 80 0t80 0v8H140z" fill="#fff" opacity=".28" />
    {Array.from({ length: kabarcik }, (_, i) => <circle key={i} cx={152 + ((i * 53) % 136)} cy={306 - ((a * 14 + i * 23) % 84)} r={2 + (i % 3)} fill="#fff" opacity=".65" />)}
    {T > 55 && [0, 1, 2].map((i) => <path key={i} d={`M${160 + i * 48} 160q-12 -16 0 -30t0 -30`} className="buhar" style={{ opacity: Math.min(.8, (T - 55) / 25) }} />)}
    <path d="M176 92v196" className="mil" /><path d={`M${176 - kanat} 292h${kanat * 2}`} className="kanat" /><path d="M158 72h36v22h-36z" className="celik" />
    {/* termometre */}
    <path d="M282 128v152" className="prob" /><path d="M262 104h64v28h-64z" className="gosterge" /><text x="294" y="124" textAnchor="middle" className="gosterge-y">{T.toFixed(0)}°C</text>
    <path d={`M48 54h344v${cam}H48z`} className="surgu" /><path d={`M48 ${54 + cam}h344`} className="surgu-kol" />
    <text x="34" y="363" className="etk">Dönüşüm %{donusum.toFixed(0)}</text><text x="406" y="363" className="etk" textAnchor="end">{karis > 0 ? 'Karıştırıcı açık' : 'Karıştırıcı kapalı'}</text>
  </svg>;
}
export function MotorCizim({ rpm, Ts, yag, su, fan, Tb, yatak, conta, a }: { rpm: number; Ts: number; yag: number; su: number; fan: boolean; Tb: number; yatak: number; conta: number; a: number }) {
  const suR = kar([64, 156, 214], [222, 58, 38], (Ts - 60) / 60), yatR = kar([150, 158, 166], [226, 60, 38], (Tb - 80) / 80);
  const r = 26;
  const pis = (f: number) => { const x = Math.sin(a + f) * r, y = -Math.cos(a + f) * r; return { x, y, py: y - Math.sqrt(92 * 92 - x * x) }; };
  return <svg viewBox="0 0 560 400" className="cizim" role="img" aria-label={`Motor kesiti, ${rpm.toFixed(0)} devir, soğutma sıvısı ${Ts.toFixed(0)} derece`}>
    {/* radyatör */}
    <path d="M22 92h54v196H22z" className="blok" /><path d={`M28 ${98 + 184 * (1 - su / 100)}h42v${184 * su / 100}H28z`} fill={suR} />{[...Array(8)].map((_, i) => <path key={i} d={`M28 ${116 + i * 21}h42`} className="ince" />)}
    <path d="M76 110q40 -8 60 0" stroke={suR} className="hort" /><path d="M76 268q40 8 60 0" stroke={suR} className="hort" />
    <g transform={`translate(102 190) scale(${0.25 + Math.abs(Math.cos(a * (fan && Ts > 90 ? 1.6 : 0.2))) * .1} 1)`}><ellipse rx="34" ry="56" className="fan" /></g>
    {/* kapak + blok kesiti */}
    <path d="M136 62h300v46H136z" className="blok" /><path d="M150 44h272v20H150z" className="supap" /><path d="M136 108h300v7H136z" fill={conta > 0 ? kar([60, 66, 74], [226, 60, 38], conta / 100) : '#3c424a'} />
    <path d="M136 115h300v150H136z" className="blok" />
    {[0, 1, 2, 3].map((i) => { const cx = 176 + i * 73, p = pis(i === 0 || i === 3 ? 0 : Math.PI); const top = 262 + p.py; return <g key={i}>
      <path d={`M${cx - 27} 115h54v150h-54z`} className="silindir" /><path d={`M${cx - 33} 118h5v142h-5zM${cx + 28} 118h5v142h-5z`} fill={suR} />
      {rpm > 100 && p.y < -16 && <path d={`M${cx - 25} 117h50v${Math.max(4, top - 134)}h-50z`} fill="#ffb300" opacity=".85" />}
      <path d={`M${cx} ${top}L${cx + p.x} ${262 + p.y}`} className="biyel" /><path d={`M${cx - 25} ${top - 18}h50v30h-50z`} className="piston" /><path d={`M${cx - 25} ${top - 11}h50M${cx - 25} ${top - 4}h50`} className="ince" />
      <path d={`M${cx} 262L${cx + p.x} ${262 + p.y}`} className="kol" /><circle cx={cx + p.x} cy={262 + p.y} r="7" className="mafsal" /></g>; })}
    <path d="M136 256h300v12H136z" fill={yatR} opacity=".85" />
    {/* karter */}
    <path d="M136 292h300l-22 62H158z" className="blok" /><path d={`M${142 + 16 * (1 - yag / 100)} ${298 + 50 * (1 - yag / 100)}h${288 - 32 * (1 - yag / 100)}l-${18 * yag / 100} ${50 * yag / 100}h-${252}z`} fill="#c98a12" opacity={yag > 0 ? 1 : 0} />
    {/* dinamometre */}
    <path d="M436 254h30v16h-30z" className="celik" /><circle cx="500" cy="262" r="40" className="blok" /><g transform={`rotate(${(a * 180) / Math.PI} 500 262)`}><path d="M500 228v68M466 262h68" className="kol" /></g><text x="500" y="324" textAnchor="middle" className="etk">Dinamometre</text>
    <text x="49" y="312" textAnchor="middle" className="etk">Radyatör</text><text x="286" y="376" textAnchor="middle" className="etk">{yatak >= 100 ? 'Krank yatağı sardı' : conta >= 100 ? 'Kapak contası yandı' : `Yağ seviyesi %${yag}`}</text>
  </svg>;
}
export function LipoCizim({ T, V, I, soc, ters, a }: { T: number; V: number; I: number; soc: number; ters: boolean; a: number }) {
  const sis = Math.max(0, Math.min(24, (T - 42) * 1.1));
  return <svg viewBox="0 0 520 340" className="cizim" role="img" aria-label={`LiPo hücre ${T.toFixed(0)} derece, ${V.toFixed(2)} volt`}>
    <path d="M24 60h170v210H24z" className="blok" /><path d="M42 80h134v80H42z" className="gosterge" /><text x="109" y="114" textAnchor="middle" className="gosterge-y">{V.toFixed(2)} V</text><text x="109" y="144" textAnchor="middle" className="gosterge-y">{I.toFixed(1)} A</text>
    <circle cx="70" cy="214" r="16" fill="#d81f26" /><circle cx="148" cy="214" r="16" fill="#22272d" /><text x="70" y="256" textAnchor="middle" className="etk">artı</text><text x="148" y="256" textAnchor="middle" className="etk">eksi</text>
    <path d={ters ? 'M70 214C150 330 250 250 300 220' : 'M70 214C120 330 260 100 300 130'} stroke="#d81f26" className="kablo" /><path d={ters ? 'M148 214C210 150 240 110 300 130' : 'M148 214C200 330 260 260 300 220'} stroke="#22272d" className="kablo" />
    <path d={`M300 84q95 ${-sis} 190 0v176q-95 ${sis} -190 0z`} fill={kar([184, 192, 200], [226, 60, 38], (T - 35) / 30)} stroke="#22272d" strokeWidth="3" />
    <path d={`M320 ${240 - 136 * Math.min(1, soc / 100)}h150v${136 * Math.min(1, soc / 100)}H320z`} fill="#2f8f57" opacity=".85" /><path d="M320 104h150v136H320z" fill="none" stroke="#22272d" strokeWidth="2" />
    <path d="M296 118h16v24h-16z" fill="#d81f26" /><path d="M296 208h16v24h-16z" fill="#22272d" />
    <text x="395" y="184" textAnchor="middle" className="hucre-y">%{soc.toFixed(0)}</text><text x="395" y="304" textAnchor="middle" className="etk">LiPo 2000 mAh, {T.toFixed(0)} °C</text>
    {I > .05 && !ters && [0, 1, 2].map((i) => <circle key={i} cx={310 + ((a * 30 + i * 60) % 170)} cy="96" r="3.5" fill="#1f5fd0" />)}
  </svg>;
}
