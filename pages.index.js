import React, { useState, useEffect } from 'react';
import { 
  BookOpen, CheckCircle, Clock, Award, Users, PlusCircle, 
  TrendingUp, Search, Calendar, User
} from 'lucide-react';

const SURAH_LIST = [
  { id: 1, name: "Al-Fatihah", verses: 7, juz: 1 },
  { id: 78, name: "An-Naba'", verses: 40, juz: 30 },
  { id: 79, name: "An-Nazi'at", verses: 46, juz: 30 },
  { id: 80, name: "'Abasa", verses: 42, juz: 30 },
  { id: 81, name: "At-Takwir", verses: 29, juz: 30 },
  { id: 82, name: "Al-Infitar", verses: 19, juz: 30 },
  { id: 83, name: "Al-Mutaffifin", verses: 36, juz: 30 },
  { id: 84, name: "Al-Inshiqaq", verses: 25, juz: 30 },
  { id: 85, name: "Al-Buruj", verses: 22, juz: 30 },
  { id: 86, name: "At-Tariq", verses: 17, juz: 30 },
  { id: 87, name: "Al-A'la", verses: 19, juz: 30 },
  { id: 88, name: "Al-Ghashiyah", verses: 26, juz: 30 },
  { id: 89, name: "Al-Fajr", verses: 30, juz: 30 },
  { id: 90, name: "Al-Balad", verses: 20, juz: 30 },
  { id: 114, name: "An-Nas", verses: 6, juz: 30 }
];

const INITIAL_SANTRI = [
  { id: "S001", name: "Muhammad Zikra", kelas: "3-A", totalJuz: 2, lastZiadah: "An-Naba': 1-10", status: "Lancar" },
  { id: "S002", name: "Siti Sarah", kelas: "3-A", totalJuz: 3, lastZiadah: "An-Nazi'at: 1-15", status: "Sedang" },
  { id: "S003", name: "Ahmad Malik", kelas: "3-B", totalJuz: 1, lastZiadah: "Al-Fajr: 1-20", status: "Belum Lancar" }
];

const INITIAL_RECORDS = [
  { id: 1, santriId: "S001", santriName: "Muhammad Zikra", type: "Ziadah", surah: "An-Naba'", verses: "1-10", status: "Lancar", date: "2026-06-21", ustadz: "Ustadz Hidayat" },
  { id: 2, santriId: "S001", santriName: "Muhammad Zikra", type: "Muraja'ah", surah: "Al-Fatihah", verses: "1-7", status: "Lancar", date: "2026-06-20", ustadz: "Ustadz Hidayat" },
  { id: 3, santriId: "S002", santriName: "Siti Sarah", type: "Ziadah", surah: "An-Nazi'at", verses: "1-15", status: "Sedang", date: "2026-06-21", ustadz: "Ustadzah Aminah" }
];

export default function HafalankuApp() {
  const [user, setUser] = useState({ loggedIn: true, role: 'ustadz', name: 'Ustadz Hidayat' }); 
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [santriList, setSantriList] = useState(INITIAL_SANTRI);
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedSantri, setSelectedSantri] = useState('S001');
  const [recordType, setRecordType] = useState('Ziadah');
  const [selectedSurah, setSelectedSurah] = useState("An-Naba'");
  const [versesInput, setVersesInput] = useState('');
  const [statusQuality, setStatusQuality] = useState('Lancar');

  useEffect(() => {
    const savedSantri = localStorage.getItem('akhyar_santri');
    const savedRecords = localStorage.getItem('akhyar_records');
    if (savedSantri) setSantriList(JSON.parse(savedSantri));
    if (savedRecords) setRecords(JSON.parse(savedRecords));
  }, []);

  const saveToLocal = (newSantri, newRecords) => {
    localStorage.setItem('akhyar_santri', JSON.stringify(newSantri));
    localStorage.setItem('akhyar_records', JSON.stringify(newRecords));
  };

  const handleSubmitRecord = (e) => {
    e.preventDefault();
    if (!versesInput) return alert('Silakan isi rentang ayat!');

    const targetSantri = santriList.find(s => s.id === selectedSantri);
    
    const newRecord = {
      id: Date.now(),
      santriId: selectedSantri,
      santriName: targetSantri.name,
      type: recordType,
      surah: selectedSurah,
      verses: versesInput,
      status: statusQuality,
      date: new Date().toISOString().split('T')[0],
      ustadz: user.name
    };

    const updatedRecords = [newRecord, ...records];
    
    const updatedSantri = santriList.map(s => {
      if (s.id === selectedSantri) {
        return {
          ...s,
          lastZiadah: `${selectedSurah}: ${versesInput}`,
          status: statusQuality
        };
      }
      return s;
    });

    setRecords(updatedRecords);
    setSantriList(updatedSantri);
    saveToLocal(updatedSantri, updatedRecords);
    
    setVersesInput('');
    alert('Alhamdulillah, data hafalan berhasil disimpan!');
  };

  const filteredSantri = santriList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.kelas.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-[#064e3b] text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-[#064e3b] p-2 rounded-xl font-bold text-xl shadow">AIIS</div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-wide">Hafalanku AIIS</h1>
              <p className="text-xs text-amber-400 font-medium">SDIT Akhyar International Islamic School Bekasi</p>
            </div>
          </div>
          <nav className="flex items-center gap-2 text-sm">
            <button onClick={() => setActiveTab('dashboard')} className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'dashboard' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>Dashboard</button>
            <button onClick={() => setActiveTab('input')} className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'input' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>+ Input Hafalan</button>
            <button onClick={() => setActiveTab('santri')} className={`px-3 py-1.5 rounded-lg transition font-medium ${activeTab === 'santri' ? 'bg-amber-500 text-[#064e3b]' : 'hover:bg-[#08664e]'}`}>Data Santri</button>
            <div className="h-6 w-px bg-emerald-800 mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-xs bg-[#043427] px-3 py-1.5 rounded-full border border-emerald-700">
              <User size={14} className="text-amber-400" />
              <span className="hidden md:inline font-medium">{user.name}</span>
            </div>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-[#064e3b] to-[#0a7358] text-white p-6 rounded-2xl shadow-sm relative overflow-hidden">
              <div className="relative z-10 max-w-xl">
                <h2 className="text-2xl font-bold mb-1 text-amber-300">Sistem Monitoring Mutaba{"'"}ah Tahfizh</h2>
                <p class="text-sm text-emerald-100 leading-relaxed">Selamat datang di Dashboard Hafalanku Akhyar. Memudahkan Ustadz/Ustadzah mengelola capaian Ziadah dan Muraja{"'"}ah santri secara realtime, transparan, dan terukur.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700"><Users size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Total Santri</p>
                  <p className="text-xl font-bold text-slate-800">{santriList.length}</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-amber-50 rounded-xl text-amber-700"><BookOpen size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Setoran Pekan Ini</p>
                  <p className="text-xl font-bold text-slate-800">{records.length} Kali</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-700"><CheckCircle size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Predikat Lancar</p>
                  <p className="text-xl font-bold text-slate-800">{santriList.filter(s => s.status === 'Lancar').length} Siswa</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-indigo-50 rounded-xl text-indigo-700"><TrendingUp size={24} /></div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Rata-rata Capaian</p>
                  <p className="text-xl font-bold text-slate-800">2.1 Juz</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="text-[#064e3b]" size={18} />
                    <h3 className="font-bold text-slate-800 text-base">Riwayat Setoran Mutaba{"'"}ah Terbaru</h3>
                  </div>
                  <span className="text-xs font-semibold bg-emerald-50 text-[#064e3b] px-2.5 py-1 rounded-full">Live</span>
                </div>
                <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-1">
                  {records.map((rec) => (
                    <div key={rec.id} className="py-3 flex justify-between items-start gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 text-sm">{rec.santriName}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${rec.type === 'Ziadah' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}`}>{rec.type}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">Surah <span className="font-semibold text-slate-900">{rec.surah}</span> Ayat {rec.verses}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1"><Calendar size={10} /> {rec.date} • Disimak oleh {rec.ustadz}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${rec.status === 'Lancar' ? 'bg-green-50 text-green-700 border border-green-200' : rec.status === 'Sedang' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>{rec.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 md:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="text-amber-500" size={18} />
                  <h3 className="font-bold text-slate-800 text-base">Apresiasi Hafalan Tertinggi</h3>
                </div>
                <div class="space-y-3">
                  {santriList.sort((a,b) => b.totalJuz - a.totalJuz).map((s, idx) => (
                    <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${idx === 0 ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-600'}`}>{idx + 1}</span>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{s.name}</p>
                          <p className="text-xs text-slate-500">Kelas {s.kelas}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-extrabold text-[#064e3b]">{s.totalJuz} Juz</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'input' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#064e3b] text-white p-5">
              <h3 className="font-bold text-lg flex items-center gap-2 text-amber-300"><PlusCircle size={20} /> Form Input Hafalan &amp; Muraja{"'"}ah</h3>
            </div>
            <form onSubmit={handleSubmitRecord} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Pilih Santri</label>
                <select value={selectedSantri} onChange={(e) => setSelectedSantri(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none">
                  {santriList.map(s => <option key={s.id} value={s.id}>{s.name} - Kelas {s.kelas}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Jenis Setoran</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setRecordType('Ziadah')} className={`p-3 rounded-xl border text-center font-bold text-sm ${recordType === 'Ziadah' ? 'bg-emerald-50 border-[#064e3b] text-[#064e3b]' : 'bg-white text-slate-600'}`}>Ziadah</button>
                  <button type="button" onClick={() => setRecordType("Muraja'ah")} className={`p-3 rounded-xl border text-center font-bold text-sm ${recordType === "Muraja'ah" ? 'bg-blue-50 border-blue-600 text-blue-600' : 'bg-white text-slate-600'}`}>Muraja{"'"}ah</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Surah</label>
                  <select value={selectedSurah} onChange={(e) => setSelectedSurah(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm">
                    {SURAH_LIST.map(surah => <option key={surah.id} value={surah.name}>{surah.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Ayat</label>
                  <input type="text" placeholder="Contoh: 1-10" value={versesInput} onChange={(e) => setVersesInput(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Kelancaran</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Lancar', 'Sedang', 'Belum Lancar'].map((lvl) => (
                    <button key={lvl} type="button" onClick={() => setStatusQuality(lvl)} className={`py-2 rounded-lg border text-xs font-semibold ${statusQuality === lvl ? 'bg-amber-500 text-white' : 'bg-white'}`}>{lvl}</button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-[#064e3b] text-white py-3 rounded-xl font-bold text-sm shadow">Simpan Setoran</button>
            </form>
          </div>
        )}

        {activeTab === 'santri' && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Database Capaian Murid</h3>
              <input type="text" placeholder="Cari..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="border rounded-lg px-3 py-1 text-sm" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-xs font-bold uppercase border-b">
                    <th className="p-4">Nama</th>
                    <th className="p-4">Kelas</th>
                    <th className="p-4">Hafalan</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y text-sm">
                  {filteredSantri.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold">{s.name}</td>
                      <td className="p-4">{s.kelas}</td>
                      <td className="p-4 text-[#064e3b] font-semibold">{s.totalJuz} Juz</td>
                      <td className="p-4"><span className="px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-800">{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 text-xs py-4 text-center mt-12">
        <p>© 2026 SDIT Akhyar International Islamic School Bekasi</p>
      </footer>
    </div>
  );
}