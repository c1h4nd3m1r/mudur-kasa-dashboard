import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CreditCard,
  Landmark,
  PencilLine,
  Receipt,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type User = {
  username: string;
  password: string;
  role: 'admin' | 'manager';
  name: string;
};

type Order = {
  id: string;
  tarih: string;
  siparisAdi: string;
  siparisAciklamasi: string;
  tutar: number;
  durum: 'vadeli' | 'odendi';
  cariAdi: string;
  vadeTarihi: string;
};

type BankBalance = {
  bankaAdi: string;
  bakiye: number;
};

type CariStatus = {
  cariAdi: string;
  toplamBorc: number;
  toplamAlacak: number;
  durum: string;
  sonHareket: string;
};

type CariEkstre = {
  id: string;
  tarih: string;
  cariAdi: string;
  islemTuru: string;
  aciklama: string;
  borc: number;
  alacak: number;
  bakiye: number;
};

type Payment = {
  id: string;
  tarih: string;
  saat: string;
  odemeAdi: string;
  aciklama: string;
  tutar: number;
  odemeYontemi: string;
  bankaAdi: string;
};

type Collection = {
  id: string;
  tarih: string;
  saat: string;
  aciklama: string;
  tutar: number;
  tahsilatYontemi: string;
  bankaAdi: string;
};

type DetailSection = {
  label: string;
  value: string;
};

type DetailPanel = {
  title: string;
  subtitle: string;
  sections: DetailSection[];
};

type SummaryItem = {
  label: string;
  value: string;
  raw?: unknown;
};

type DashboardData = {
  orders: Order[];
  bankBalances: BankBalance[];
  cariStatus: CariStatus[];
  cariEkstre: CariEkstre[];
  payments: Payment[];
  collections: Collection[];
};

const initialUsers: User[] = [
  { username: 'admin', password: '1234', role: 'admin', name: 'Yönetici' },
  { username: 'mudur', password: '1234', role: 'manager', name: 'Yönetici' },
];

const ayIsimleri = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

const glassCard =
  'rounded-[28px] border border-white/50 bg-white/70 shadow-[0_16px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl';

const fallbackData: DashboardData = {
  orders: [
    { id: 'SIP-001', tarih: '2026-03-10', siparisAdi: '1. Sınıf Eğitim Seti', siparisAciklamasi: 'Özel Sevinç Ataşehir siparişi', tutar: 125000, durum: 'vadeli', cariAdi: 'Özel Sevinç Ataşehir', vadeTarihi: '2026-04-10' },
    { id: 'SIP-002', tarih: '2026-03-10', siparisAdi: '2. Sınıf Numune Kiti', siparisAciklamasi: 'Numune gönderimi tamamlandı', tutar: 32000, durum: 'odendi', cariAdi: 'Miray Koleji', vadeTarihi: '' },
    { id: 'SIP-003', tarih: '2026-03-11', siparisAdi: 'Deneme Seti', siparisAciklamasi: 'Bahar dönemi siparişi', tutar: 78500, durum: 'vadeli', cariAdi: 'Aka Kolej', vadeTarihi: '2026-03-28' },
    { id: 'SIP-004', tarih: '2026-03-11', siparisAdi: 'Görsel Sanatlar Defterleri', siparisAciklamasi: 'Peşin tahsil edildi', tutar: 21900, durum: 'odendi', cariAdi: 'Bilgi Koleji', vadeTarihi: '' },
    { id: 'SIP-005', tarih: '2026-03-12', siparisAdi: '3. Sınıf Okuma Yazma Seti', siparisAciklamasi: 'Yeni dönem toplu sipariş', tutar: 96400, durum: 'vadeli', cariAdi: 'Oğuz Kaan Koleji', vadeTarihi: '2026-04-05' },
    { id: 'SIP-006', tarih: '2026-03-13', siparisAdi: 'Deneme Paketi', siparisAciklamasi: 'Hafta sonu teslim siparişi', tutar: 64200, durum: 'odendi', cariAdi: 'Özel Sevinç Ataşehir', vadeTarihi: '' },
  ],
  bankBalances: [
    { bankaAdi: 'AKBANK', bakiye: 3164934.81 },
    { bankaAdi: 'İŞBANK', bakiye: 1164009.05 },
    { bankaAdi: 'HALKBANK', bakiye: 779851.28 },
    { bankaAdi: 'DENİZBANK', bakiye: 279123.03 },
    { bankaAdi: 'VAKIFBANK', bakiye: 228951.23 },
    { bankaAdi: 'GARANTİ', bakiye: 82233.47 },
    { bankaAdi: 'FİNANS', bakiye: 17976.7 },
    { bankaAdi: 'ZİRAAT', bakiye: 4497.29 },
    { bankaAdi: 'KASA', bakiye: 22591.55 },
  ],
  cariStatus: [
    { cariAdi: 'Özel Sevinç Ataşehir', toplamBorc: 125000, toplamAlacak: 64200, durum: 'Riskli', sonHareket: '2026-03-13' },
    { cariAdi: 'Miray Koleji', toplamBorc: 0, toplamAlacak: 32000, durum: 'Temiz', sonHareket: '2026-03-10' },
    { cariAdi: 'Aka Kolej', toplamBorc: 78500, toplamAlacak: 0, durum: 'Takipte', sonHareket: '2026-03-11' },
    { cariAdi: 'Bilgi Koleji', toplamBorc: 0, toplamAlacak: 21900, durum: 'Temiz', sonHareket: '2026-03-11' },
    { cariAdi: 'Oğuz Kaan Koleji', toplamBorc: 96400, toplamAlacak: 0, durum: 'Takipte', sonHareket: '2026-03-12' },
  ],
  cariEkstre: [
    { id: 'CR-001', tarih: '2026-03-10', cariAdi: 'Özel Sevinç Ataşehir', islemTuru: 'Sipariş', aciklama: '1. Sınıf Eğitim Seti siparişi açıldı', borc: 125000, alacak: 0, bakiye: 125000 },
    { id: 'CR-002', tarih: '2026-03-10', cariAdi: 'Miray Koleji', islemTuru: 'Tahsilat', aciklama: '2. Sınıf Numune Kiti tahsil edildi', borc: 0, alacak: 32000, bakiye: -32000 },
    { id: 'CR-003', tarih: '2026-03-11', cariAdi: 'Aka Kolej', islemTuru: 'Sipariş', aciklama: 'Deneme Seti vadeli sipariş', borc: 78500, alacak: 0, bakiye: 78500 },
    { id: 'CR-004', tarih: '2026-03-11', cariAdi: 'Bilgi Koleji', islemTuru: 'Tahsilat', aciklama: 'Görsel Sanatlar Defterleri peşin tahsilat', borc: 0, alacak: 21900, bakiye: -21900 },
    { id: 'CR-005', tarih: '2026-03-12', cariAdi: 'Oğuz Kaan Koleji', islemTuru: 'Sipariş', aciklama: '3. Sınıf Okuma Yazma Seti siparişi açıldı', borc: 96400, alacak: 0, bakiye: 96400 },
    { id: 'CR-006', tarih: '2026-03-12', cariAdi: 'Özel Sevinç Ataşehir', islemTuru: 'Not', aciklama: 'Vade görüşmesi yapıldı', borc: 0, alacak: 0, bakiye: 125000 },
    { id: 'CR-007', tarih: '2026-03-13', cariAdi: 'Özel Sevinç Ataşehir', islemTuru: 'Tahsilat', aciklama: 'Deneme Paketi peşin tahsilat', borc: 0, alacak: 64200, bakiye: 60800 },
  ],
  payments: [
    { id: 'ODM-001', tarih: '2026-03-10', saat: '10:15', odemeAdi: 'Kırtasiye Ödemesi', aciklama: 'Ofis malzemeleri alımı', tutar: 8200, odemeYontemi: 'Banka', bankaAdi: 'AKBANK' },
    { id: 'ODM-002', tarih: '2026-03-10', saat: '16:30', odemeAdi: 'Servis Yakıtı', aciklama: 'Günlük servis gideri', tutar: 4150, odemeYontemi: 'Nakit', bankaAdi: '-' },
    { id: 'ODM-003', tarih: '2026-03-11', saat: '11:10', odemeAdi: 'Matbaa Ödemesi', aciklama: 'Baskı maliyeti', tutar: 12600, odemeYontemi: 'Kredi Kartı', bankaAdi: 'GARANTİ' },
    { id: 'ODM-004', tarih: '2026-03-11', saat: '15:45', odemeAdi: 'Personel Avans', aciklama: 'Haftalık avans çıkışı', tutar: 7000, odemeYontemi: 'Banka', bankaAdi: 'İŞBANK' },
    { id: 'ODM-005', tarih: '2026-03-12', saat: '09:20', odemeAdi: 'Temizlik Ödemesi', aciklama: 'Günlük hizmet bedeli', tutar: 2900, odemeYontemi: 'Nakit', bankaAdi: '-' },
  ],
  collections: [
    { id: 'TAH-001', tarih: '2026-03-10', saat: '09:30', aciklama: 'Miray Koleji ödeme aldı', tutar: 32000, tahsilatYontemi: 'Kredi Kartı', bankaAdi: 'VAKIFBANK' },
    { id: 'TAH-002', tarih: '2026-03-11', saat: '13:40', aciklama: 'Bilgi Koleji peşin tahsilat', tutar: 21900, tahsilatYontemi: 'Nakit', bankaAdi: '-' },
    { id: 'TAH-003', tarih: '2026-03-12', saat: '14:15', aciklama: 'Kısmi tahsilat', tutar: 18500, tahsilatYontemi: 'Banka', bankaAdi: 'AKBANK' },
    { id: 'TAH-004', tarih: '2026-03-13', saat: '12:25', aciklama: 'Deneme Paketi tahsilatı', tutar: 64200, tahsilatYontemi: 'Banka', bankaAdi: 'İŞBANK' },
  ],
};

function groupByDate<T extends Record<string, unknown>>(
  list: T[],
  dateKey: keyof T = 'tarih' as keyof T,
) {
  return list.reduce<Record<string, T[]>>((acc, item) => {
    const key = String(item[dateKey] ?? '');
    if (!key) return acc;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}

function getWeekStart(dateStr: string) {
  const d = new Date(dateStr);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setDate(d.getDate() + diff);
  return d.toISOString().slice(0, 10);
}

export default function MudurKasaDashboard() {
  const [users] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [data] = useState<DashboardData>(fallbackData);
  const [selectedDate, setSelectedDate] = useState('2026-03-13');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'weekly'>('dashboard');
  const [detailPanel, setDetailPanel] = useState<DetailPanel | null>(null);
  const [managerNotes, setManagerNotes] = useState<string[]>([
    'Bugün yüksek tutarlı vadeli siparişlerin vade teyitlerini gözden geçir.',
    'Banka ve kasa toplamı ile günlük tahsilat akışını birlikte değerlendir.',
    'Tahsilatı geciken cariler için son hareketleri kontrol edip not bırak.',
  ]);

  const fmt = (n: number) =>
    new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(n || 0);

  const formatDateLabel = (dateString: string) => {
    if (!dateString) return 'Tarih yok';
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return `${date.getDate()} ${ayIsimleri[date.getMonth()]} ${date.getFullYear()}`;
  };

  const orderByDate = useMemo(() => groupByDate(data.orders), [data.orders]);
  const cariEkstreByDate = useMemo(() => groupByDate(data.cariEkstre), [data.cariEkstre]);
  const paymentsByDate = useMemo(() => groupByDate(data.payments), [data.payments]);
  const collectionsByDate = useMemo(() => groupByDate(data.collections), [data.collections]);

  const allDates = useMemo(() => {
    const set = new Set([
      ...Object.keys(orderByDate),
      ...Object.keys(paymentsByDate),
      ...Object.keys(collectionsByDate),
      ...Object.keys(cariEkstreByDate),
    ]);
    return Array.from(set).sort();
  }, [orderByDate, paymentsByDate, collectionsByDate, cariEkstreByDate]);

  const selectedOrders = orderByDate[selectedDate] || [];
  const selectedPayments = paymentsByDate[selectedDate] || [];
  const selectedCollections = collectionsByDate[selectedDate] || [];
  const selectedCariEkstre = cariEkstreByDate[selectedDate] || [];
  const vadeliOrders = selectedOrders.filter((item) => item.durum === 'vadeli');
  const odendiOrders = selectedOrders.filter((item) => item.durum === 'odendi');

  const weeklyReport = useMemo(() => {
    const weekStart = getWeekStart(selectedDate);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    const endStr = weekEnd.toISOString().slice(0, 10);
    const weeklyCollections = data.collections.filter((item) => item.tarih >= weekStart && item.tarih <= endStr);
    const weeklyPayments = data.payments.filter((item) => item.tarih >= weekStart && item.tarih <= endStr);
    const weeklyOrders = data.orders.filter((item) => item.tarih >= weekStart && item.tarih <= endStr);

    const tahsilatKart = weeklyCollections
      .filter((item) => item.tahsilatYontemi === 'Kredi Kartı')
      .reduce((sum, item) => sum + item.tutar, 0);
    const tahsilatNakit = weeklyCollections
      .filter((item) => item.tahsilatYontemi === 'Nakit')
      .reduce((sum, item) => sum + item.tutar, 0);
    const tahsilatBanka = weeklyCollections
      .filter((item) => item.tahsilatYontemi === 'Banka')
      .reduce((sum, item) => sum + item.tutar, 0);

    const odemeBankalari = Object.entries(
      weeklyPayments.reduce<Record<string, number>>((acc, item) => {
        const key = item.bankaAdi || '-';
        acc[key] = (acc[key] || 0) + item.tutar;
        return acc;
      }, {}),
    )
      .sort((a, b) => b[1] - a[1])
      .map(([banka, tutar]) => ({ banka, tutar }));

    const tahsilatBankalari = Object.entries(
      weeklyCollections.reduce<Record<string, number>>((acc, item) => {
        const key = item.bankaAdi || '-';
        acc[key] = (acc[key] || 0) + item.tutar;
        return acc;
      }, {}),
    )
      .sort((a, b) => b[1] - a[1])
      .map(([banka, tutar]) => ({ banka, tutar }));

    const topCustomers = Object.entries(
      weeklyOrders.reduce<Record<string, number>>((acc, item) => {
        acc[item.cariAdi] = (acc[item.cariAdi] || 0) + item.tutar;
        return acc;
      }, {}),
    )
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([cari, tutar]) => ({ cari, tutar }));

    const graphDates = Array.from(new Set(weeklyOrders.map((item) => item.tarih))).sort();
    const topCariNames = topCustomers.map((item) => item.cari);
    const institutionDailyChart: Array<Record<string, string | number>> = graphDates.map((date) => {
      const base: Record<string, string | number> = { tarih: formatDateLabel(date) };
      topCariNames.forEach((cari) => {
        base[cari] = weeklyOrders
          .filter((item) => item.tarih === date && item.cariAdi === cari)
          .reduce((sum, item) => sum + item.tutar, 0);
      });
      return base;
    });

    return {
      weekStart,
      endStr,
      weeklyCollectionsTotal: weeklyCollections.reduce((sum, item) => sum + item.tutar, 0),
      weeklyPaymentsTotal: weeklyPayments.reduce((sum, item) => sum + item.tutar, 0),
      weeklyVadeliTotal: weeklyOrders
        .filter((item) => item.durum === 'vadeli')
        .reduce((sum, item) => sum + item.tutar, 0),
      weeklyOdendiTotal: weeklyOrders
        .filter((item) => item.durum === 'odendi')
        .reduce((sum, item) => sum + item.tutar, 0),
      weeklyOrderTotal: weeklyOrders.reduce((sum, item) => sum + item.tutar, 0),
      weeklyOrdersCount: weeklyOrders.length,
      tahsilatKart,
      tahsilatNakit,
      tahsilatBanka,
      odemeBankalari,
      tahsilatBankalari,
      topCustomers,
      institutionDailyChart,
      topCariNames,
    };
  }, [data, selectedDate]);

  const dashboardSummary = useMemo(
    () => ({
      toplamVadeliSiparis: data.orders
        .filter((item) => item.durum === 'vadeli')
        .reduce((sum, item) => sum + item.tutar, 0),
      toplamOdenmisSiparis: data.orders
        .filter((item) => item.durum === 'odendi')
        .reduce((sum, item) => sum + item.tutar, 0),
      toplamBanka: data.bankBalances.reduce((sum, item) => sum + item.bakiye, 0),
      toplamTahsilat: data.collections.reduce((sum, item) => sum + item.tutar, 0),
      toplamCariBorc: data.cariStatus.reduce((sum, item) => sum + item.toplamBorc, 0),
      toplamCariAlacak: data.cariStatus.reduce((sum, item) => sum + item.toplamAlacak, 0),
    }),
    [data],
  );

  const openWeeklyCustomerDetail = (item: { cari: string }) => {
    const siparisler = data.orders.filter(
      (order) =>
        order.cariAdi === item.cari &&
        order.tarih >= weeklyReport.weekStart &&
        order.tarih <= weeklyReport.endStr,
    );

    setDetailPanel({
      title: item.cari,
      subtitle: 'Hafta içi sipariş özeti',
      sections: siparisler.map((order) => ({
        label: `${formatDateLabel(order.tarih)} • ${order.siparisAdi}`,
        value: `${order.durum === 'vadeli' ? 'Vadeli' : 'Ödendi'} • ${fmt(order.tutar)} • ${order.siparisAciklamasi}`,
      })),
    });
  };

  const openWeeklyBankCollectionDetail = (item: { banka: string }) => {
    const detaylar = data.collections.filter(
      (x) => x.bankaAdi === item.banka && x.tarih >= weeklyReport.weekStart && x.tarih <= weeklyReport.endStr,
    );

    setDetailPanel({
      title: `${item.banka} • Tahsilat Detayı`,
      subtitle: 'Bu bankadan gelen haftalık tahsilatlar',
      sections: detaylar.map((x) => ({
        label: `${formatDateLabel(x.tarih)} • ${x.aciklama}`,
        value: `${x.tahsilatYontemi} • ${fmt(x.tutar)}`,
      })),
    });
  };

  const openWeeklyBankPaymentDetail = (item: { banka: string }) => {
    const detaylar = data.payments.filter(
      (x) => x.bankaAdi === item.banka && x.tarih >= weeklyReport.weekStart && x.tarih <= weeklyReport.endStr,
    );

    setDetailPanel({
      title: `${item.banka} • Ödeme Detayı`,
      subtitle: 'Bu bankadan çıkan haftalık ödemeler',
      sections: detaylar.map((x) => ({
        label: `${formatDateLabel(x.tarih)} • ${x.odemeAdi}`,
        value: `${x.odemeYontemi} • ${fmt(x.tutar)} • ${x.aciklama}`,
      })),
    });
  };

  const openPaymentDetail = (item: Payment) => {
    setDetailPanel({
      title: `${item.odemeAdi} • Ödeme Detayı`,
      subtitle: formatDateLabel(item.tarih),
      sections: [
        { label: 'Açıklama', value: item.aciklama },
        { label: 'Saat', value: item.saat },
        { label: 'Ödeme Yöntemi', value: item.odemeYontemi },
        { label: 'Banka', value: item.bankaAdi },
        { label: 'Tutar', value: fmt(item.tutar) },
      ],
    });
  };

  const openCollectionDetail = (item: Collection) => {
    setDetailPanel({
      title: `${item.aciklama} • Tahsilat Detayı`,
      subtitle: formatDateLabel(item.tarih),
      sections: [
        { label: 'Saat', value: item.saat },
        { label: 'Tahsilat Yöntemi', value: item.tahsilatYontemi },
        { label: 'Banka', value: item.bankaAdi },
        { label: 'Tutar', value: fmt(item.tutar) },
      ],
    });
  };

  const openCariStatusDetail = (item: CariStatus) => {
    const hareketler = data.cariEkstre
      .filter((x) => x.cariAdi === item.cariAdi)
      .sort((a, b) => b.tarih.localeCompare(a.tarih));

    setDetailPanel({
      title: `${item.cariAdi} • Cari Durumu`,
      subtitle: 'Son hareketler ve bakiye görünümü',
      sections: [
        { label: 'Bizden Alacağı', value: fmt(item.toplamBorc) },
        { label: 'Bizim Alacağımız', value: fmt(item.toplamAlacak) },
        { label: 'Durum', value: item.durum },
        { label: 'Son Hareket', value: formatDateLabel(item.sonHareket) },
        ...hareketler.map((x) => ({
          label: `${formatDateLabel(x.tarih)} • ${x.islemTuru}`,
          value: `${x.aciklama} • Borç: ${fmt(x.borc)} • Alacak: ${fmt(x.alacak)} • Bakiye: ${fmt(x.bakiye)}`,
        })),
      ],
    });
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = users.find(
      (u) => u.username === loginForm.username && u.password === loginForm.password,
    );

    if (!found) {
      setLoginError('Kullanıcı adı veya şifre hatalı.');
      return;
    }

    setCurrentUser(found);
    setLoginError('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginForm({ username: '', password: '' });
    setLoginError('');
    setDetailPanel(null);
  };

  if (!currentUser) {
    return (
      <div className='min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_24%),linear-gradient(180deg,#f8fbff_0%,#eef4ff_100%)] p-6 md:p-10'>
        <div className='mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2'>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className='rounded-[30px] bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96),rgba(30,64,175,0.92))] p-8 text-white shadow-[0_24px_80px_rgba(15,23,42,0.25)] ring-1 ring-white/10'
          >
            <p className='text-sm uppercase tracking-[0.2em] text-blue-200'>Özel Akademi Kültür</p>
            <h1 className='mt-4 text-4xl font-bold'>Günlük ve Haftalık Kasa Raporları</h1>
            <p className='mt-4 text-slate-200'>
              Günlük kasa akışı, haftalık özetler, cari durumlar ve sipariş hareketleri tek ekranda izlenir.
            </p>
            <div className='mt-8 grid gap-4 md:grid-cols-2'>
              <InfoCard
                title='Günlük İzleme'
                text='Gün seçerek sipariş, ödeme, tahsilat ve ekstre hareketlerini görebilirsin.'
              />
              <InfoCard
                title='Haftalık Özet'
                text='Hafta içindeki kurum, banka ve sipariş yoğunluğu rapor halinde görünür.'
              />
            </div>
            <div className='mt-8 rounded-2xl bg-white/10 p-4 text-sm'>
              <div className='font-semibold'>Örnek Girişler</div>
              <div className='mt-2'>Admin: <span className='font-bold'>admin / 1234</span></div>
              <div className='mt-1'>Yönetici: <span className='font-bold'>mudur / 1234</span></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className={`${glassCard} p-8`}
          >
            <h2 className='text-2xl font-bold text-slate-800'>Giriş Yap</h2>
            <p className='mt-2 text-sm text-slate-500'>Rolüne göre rapor ekranı açılır.</p>
            <form onSubmit={handleLogin} className='mt-6 space-y-4'>
              <Input
                label='Kullanıcı Adı'
                value={loginForm.username}
                onChange={(value: string) => setLoginForm((p) => ({ ...p, username: value }))}
                placeholder='örn: mudur'
              />
              <Input
                label='Şifre'
                value={loginForm.password}
                type='password'
                onChange={(value: string) => setLoginForm((p) => ({ ...p, password: value }))}
                placeholder='Şifre'
              />
              {loginError ? (
                <div className='rounded-2xl bg-rose-50 p-3 text-sm text-rose-700'>{loginError}</div>
              ) : null}
              <button className='w-full rounded-2xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800'>
                Panele Gir
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.14),_transparent_24%),linear-gradient(180deg,#f8fbff_0%,#eef4ff_100%)] p-6 md:p-10'>
      <div className='mx-auto max-w-7xl space-y-6'>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className='rounded-[30px] bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.96),rgba(30,64,175,0.92))] p-6 text-white shadow-[0_24px_80px_rgba(15,23,42,0.22)] ring-1 ring-white/10'
        >
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='text-sm uppercase tracking-[0.2em] text-blue-200'>Özel Akademi Kültür</p>
              <h1 className='mt-2 text-3xl font-bold md:text-4xl'>Günlük ve Haftalık Kasa Raporları</h1>
            </div>
            <div className='flex flex-col gap-3 md:items-end'>
              <div className='rounded-2xl bg-white/10 px-4 py-3 text-sm backdrop-blur'>
                <div>Giriş Yapan</div>
                <div className='mt-1 text-lg font-semibold'>Yönetici</div>
              </div>
              <button
                onClick={handleLogout}
                className='rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20'
              >
                Çıkış Yap
              </button>
            </div>
          </div>
        </motion.div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6'>
          <Card title='Toplam Vadeli Sipariş' value={fmt(dashboardSummary.toplamVadeliSiparis)} subtitle='Ödemesi sonra yapılacak' icon={<Receipt size={18} />} />
          <Card title='Toplam Ödenmiş Sipariş' value={fmt(dashboardSummary.toplamOdenmisSiparis)} subtitle='Tahsil edilmiş siparişler' icon={<Sparkles size={18} />} />
          <Card title='Toplam Banka + Kasa' value={fmt(dashboardSummary.toplamBanka)} subtitle='Tüm banka bakiyeleri' icon={<Landmark size={18} />} />
          <Card title='Toplam Tahsilat' value={fmt(dashboardSummary.toplamTahsilat)} subtitle='Alınan ödemeler' icon={<CreditCard size={18} />} />
          <Card title='Cari Borç Toplamı' value={fmt(dashboardSummary.toplamCariBorc)} subtitle='Bizden alacağı olanlar' icon={<TrendingUp size={18} />} />
          <Card title='Cari Alacak Toplamı' value={fmt(dashboardSummary.toplamCariAlacak)} subtitle='Bizim alacağımız olanlar' icon={<BarChart3 size={18} />} />
        </div>

        <div className='flex flex-wrap items-center gap-3'>
          <TabButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<Receipt size={16} />}>
            Günlük Dashboard
          </TabButton>
          <TabButton active={activeTab === 'weekly'} onClick={() => setActiveTab('weekly')} icon={<BarChart3 size={16} />}>
            Haftalık Rapor
          </TabButton>
        </div>

        {activeTab === 'dashboard' ? (
          <div className='grid grid-cols-1 gap-6 xl:grid-cols-3'>
            <div className='xl:col-span-2 space-y-6'>
              <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
                <div className='mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
                  <div>
                    <h2 className='text-xl font-bold text-slate-800'>Seçili Gün Özeti</h2>
                    <p className='text-sm text-slate-500'>
                      {formatDateLabel(selectedDate)} tarihine ait sipariş, tahsilat ve ödeme görünümü
                    </p>
                  </div>
                  <div className='rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700'>Takvimden gün seç</div>
                </div>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-4'>
                  <MiniCard title='Vadeli Sipariş' value={fmt(vadeliOrders.reduce((sum, item) => sum + item.tutar, 0))} type='negative' />
                  <MiniCard title='Ödenmiş Sipariş' value={fmt(odendiOrders.reduce((sum, item) => sum + item.tutar, 0))} type='positive' />
                  <MiniCard title='Alınan Tahsilat' value={fmt(selectedCollections.reduce((sum, item) => sum + item.tutar, 0))} type='positive' />
                  <MiniCard title='Yapılan Ödeme' value={fmt(selectedPayments.reduce((sum, item) => sum + item.tutar, 0))} type='negative' />
                </div>
              </motion.div>

              <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
                <OrderPanel
                  title='Vadeli Siparişler'
                  subtitle='Siparişi alınmış, ödemesi sonra yapılacak olanlar'
                  items={vadeliOrders}
                  fmt={fmt}
                  emptyText='Seçili gün için vadeli sipariş yok'
                  tone='negative'
                  onSelect={(item) =>
                    setDetailPanel({
                      title: `${item.cariAdi} • Vadeli Sipariş`,
                      subtitle: item.siparisAdi,
                      sections: [
                        { label: 'Sipariş Açıklaması', value: item.siparisAciklamasi },
                        { label: 'Cari', value: item.cariAdi },
                        { label: 'Tarih', value: formatDateLabel(item.tarih) },
                        { label: 'Vade', value: item.vadeTarihi || '-' },
                        { label: 'Tutar', value: fmt(item.tutar) },
                      ],
                    })
                  }
                />
                <OrderPanel
                  title='Ödenmiş Siparişler'
                  subtitle='Siparişi alınmış ve tahsilatı tamamlanmış olanlar'
                  items={odendiOrders}
                  fmt={fmt}
                  emptyText='Seçili gün için ödenmiş sipariş yok'
                  tone='positive'
                  onSelect={(item) =>
                    setDetailPanel({
                      title: `${item.cariAdi} • Ödenmiş Sipariş`,
                      subtitle: item.siparisAdi,
                      sections: [
                        { label: 'Sipariş Açıklaması', value: item.siparisAciklamasi },
                        { label: 'Cari', value: item.cariAdi },
                        { label: 'Tarih', value: formatDateLabel(item.tarih) },
                        { label: 'Durum', value: 'Ödendi' },
                        { label: 'Tutar', value: fmt(item.tutar) },
                      ],
                    })
                  }
                />
              </div>

              <PanelTable
                title='Yapılan Ödemeler'
                subtitle='Günlük çıkışların detayları'
                columns={['Saat', 'Ödeme Adı', 'Açıklama', 'Yöntem', 'Banka', 'Tutar']}
                rows={selectedPayments.map((item) => [item.saat, item.odemeAdi, item.aciklama, item.odemeYontemi, item.bankaAdi, fmt(item.tutar)])}
                emptyText='Seçili gün için yapılan ödeme yok'
                onRowClick={(rowIndex) => openPaymentDetail(selectedPayments[rowIndex])}
              />
              <PanelTable
                title='Alınan Ödemeler'
                subtitle='Tahsilatların yönteme göre görünümü'
                columns={['Saat', 'Açıklama', 'Yöntem', 'Banka', 'Tutar']}
                rows={selectedCollections.map((item) => [item.saat, item.aciklama, item.tahsilatYontemi, item.bankaAdi, fmt(item.tutar)])}
                emptyText='Seçili gün için tahsilat yok'
                onRowClick={(rowIndex) => openCollectionDetail(selectedCollections[rowIndex])}
              />
              <PanelTable
                title='Cari Durumları'
                subtitle='Kimden alacağımız var, kime borcumuz var görünümü'
                columns={['Cari', 'Bizden Alacağı', 'Bizim Alacağımız', 'Durum', 'Son Hareket']}
                rows={data.cariStatus.map((item) => [item.cariAdi, fmt(item.toplamBorc), fmt(item.toplamAlacak), item.durum, formatDateLabel(item.sonHareket)])}
                emptyText='Cari verisi yok'
                onRowClick={(rowIndex) => openCariStatusDetail(data.cariStatus[rowIndex])}
              />
              <PanelTable
                title='Seçili Gün Cari Ekstre Hareketleri'
                subtitle='Cari bazlı son hareketler ve ekstre görünümü'
                columns={['Tarih', 'Cari', 'İşlem Türü', 'Açıklama', 'Borç', 'Alacak', 'Bakiye']}
                rows={selectedCariEkstre.map((item) => [formatDateLabel(item.tarih), item.cariAdi, item.islemTuru, item.aciklama, fmt(item.borc), fmt(item.alacak), fmt(item.bakiye)])}
                emptyText='Seçili gün için cari ekstre hareketi yok'
              />
            </div>

            <div className='space-y-6'>
              <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
                <div className='mb-4'>
                  <h2 className='text-xl font-bold text-slate-800'>Takvim</h2>
                  <p className='mt-1 text-sm text-slate-500'>Güne tıklanınca o günün sipariş ve ödeme detayları açılır</p>
                </div>
                <div className='grid grid-cols-3 gap-3 sm:grid-cols-4'>
                  {allDates.map((tarih) => {
                    const aktif = selectedDate === tarih;
                    const gun = new Date(tarih).getDate();
                    const ay = ayIsimleri[new Date(tarih).getMonth()];
                    const gunSiparis = (orderByDate[tarih] || []).reduce((sum, item) => sum + item.tutar, 0);

                    return (
                      <motion.button
                        key={tarih}
                        whileHover={{ scale: 1.04, y: -2 }}
                        onClick={() => setSelectedDate(tarih)}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          aktif
                            ? 'border-blue-500 bg-blue-50 shadow-[0_10px_30px_rgba(59,130,246,0.22)]'
                            : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className='text-sm font-bold text-slate-800'>
                          {gun} {ay}
                        </div>
                        <div className='mt-2 text-xs text-slate-500'>Sipariş</div>
                        <div className='text-sm font-bold text-slate-900'>{fmt(gunSiparis)}</div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              <PanelTable
                title='Banka Bakiyeleri'
                subtitle='Hangi bankada ne kadar para var'
                columns={['Banka', 'Bakiye']}
                rows={data.bankBalances.map((item) => [item.bankaAdi, fmt(item.bakiye)])}
                emptyText='Banka verisi yok'
              />

              <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
                <div className='flex items-center gap-3'>
                  <div className='rounded-2xl bg-slate-100 p-3 text-slate-700'>
                    <ShieldCheck size={18} />
                  </div>
                  <h2 className='text-xl font-bold text-slate-800'>Yönetici&apos;ye İletilmesi Gereken Notlar</h2>
                </div>

                {currentUser.role === 'admin' ? (
                  <div className='mt-4 space-y-3'>
                    <div className='rounded-2xl bg-amber-50 p-4 text-sm text-amber-800'>
                      Bu alan admin tarafından değiştirildiğinde yönetici görünümünde aynı şekilde gösterilir.
                    </div>
                    {managerNotes.map((note, index) => (
                      <div key={index} className='rounded-2xl bg-white p-3 ring-1 ring-slate-200'>
                        <label className='mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700'>
                          <PencilLine size={15} /> Not {index + 1}
                        </label>
                        <textarea
                          value={note}
                          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                            const next = [...managerNotes];
                            next[index] = e.target.value;
                            setManagerNotes(next);
                          }}
                          className='min-h-[90px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-slate-400'
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className='mt-4 space-y-3 text-sm text-slate-600'>
                    {managerNotes.map((note, index) => (
                      <div key={index} className='rounded-2xl bg-slate-50 p-4 text-slate-700 ring-1 ring-slate-200'>
                        {note}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        ) : (
          <div className='space-y-6'>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4'>
              <Card title='Bu Hafta Toplam Sipariş' value={fmt(weeklyReport.weeklyOrderTotal)} subtitle={`${weeklyReport.weeklyOrdersCount} sipariş`} icon={<Receipt size={18} />} />
              <Card title='Bu Hafta Tahsilat' value={fmt(weeklyReport.weeklyCollectionsTotal)} subtitle='Alınan toplam ödeme' icon={<CreditCard size={18} />} />
              <Card title='Bu Hafta Yapılan Ödeme' value={fmt(weeklyReport.weeklyPaymentsTotal)} subtitle='Tüm çıkışlar' icon={<Landmark size={18} />} />
              <Card title='Bu Hafta Net' value={fmt(weeklyReport.weeklyCollectionsTotal - weeklyReport.weeklyPaymentsTotal)} subtitle='Tahsilat - ödeme' icon={<BarChart3 size={18} />} />
            </div>

            <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
              <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
                <div className='mb-4 flex items-center gap-3'>
                  <div className='rounded-2xl bg-blue-50 p-3 text-blue-700'>
                    <CalendarDays size={18} />
                  </div>
                  <div>
                    <h2 className='text-xl font-bold text-slate-800'>Haftalık Yönetici Özeti</h2>
                    <p className='text-sm text-slate-500'>
                      {formatDateLabel(weeklyReport.weekStart)} - {formatDateLabel(weeklyReport.endStr)}
                    </p>
                  </div>
                </div>
                <div className='space-y-3 text-sm text-slate-700'>
                  <div className='rounded-2xl bg-slate-50 p-4'>
                    Bu hafta toplam <span className='font-bold text-slate-900'>{fmt(weeklyReport.weeklyOrderTotal)}</span> tutarında sipariş alındı.
                  </div>
                  <div className='rounded-2xl bg-slate-50 p-4'>
                    Vadeli sipariş toplamı <span className='font-bold text-rose-600'>{fmt(weeklyReport.weeklyVadeliTotal)}</span>, ödenmiş sipariş toplamı <span className='font-bold text-emerald-600'>{fmt(weeklyReport.weeklyOdendiTotal)}</span>.
                  </div>
                  <div className='rounded-2xl bg-slate-50 p-4'>
                    Toplam tahsilat <span className='font-bold text-emerald-600'>{fmt(weeklyReport.weeklyCollectionsTotal)}</span>, yapılan ödeme <span className='font-bold text-rose-600'>{fmt(weeklyReport.weeklyPaymentsTotal)}</span>.
                  </div>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
                <div className='mb-4 flex items-center gap-3'>
                  <div className='rounded-2xl bg-emerald-50 p-3 text-emerald-700'>
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <h2 className='text-xl font-bold text-slate-800'>Tahsilat Dağılımı</h2>
                    <p className='text-sm text-slate-500'>Nakit, kart ve banka bazında</p>
                  </div>
                </div>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
                  <MiniCard title='Kartla Alındı' value={fmt(weeklyReport.tahsilatKart)} type='positive' />
                  <MiniCard title='Nakit Alındı' value={fmt(weeklyReport.tahsilatNakit)} type='positive' />
                  <MiniCard title='Bankadan Alındı' value={fmt(weeklyReport.tahsilatBanka)} type='positive' />
                </div>
              </motion.div>
            </div>

            <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
              <div className='mb-4 flex items-center gap-3'>
                <div className='rounded-2xl bg-slate-100 p-3 text-slate-700'>
                  <TrendingUp size={18} />
                </div>
                <div>
                  <h2 className='text-xl font-bold text-slate-800'>Hafta İçi Kurum Sipariş Grafiği</h2>
                  <p className='text-sm text-slate-500'>Öne çıkan kurumların gün gün sipariş toplamları</p>
                </div>
              </div>
              <div className='h-[340px] w-full'>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={weeklyReport.institutionDailyChart}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='tarih' />
                    <YAxis tickFormatter={(value) => `${Math.round(Number(value) / 1000)}K`} />
                    <Tooltip formatter={(value, name) => [fmt(Number(value ?? 0)), String(name)]} />
                    <Legend />
                    {weeklyReport.topCariNames.map((name) => (
                      <Bar key={name} dataKey={name} radius={[8, 8, 0, 0]} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className='mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4'>
                {weeklyReport.topCustomers.map((item, index) => (
                  <button
                    key={item.cari}
                    onClick={() => openWeeklyCustomerDetail({ cari: item.cari })}
                    className='rounded-2xl bg-slate-50 p-4 text-left ring-1 ring-slate-200 hover:bg-white'
                  >
                    <div className='text-xs uppercase tracking-wide text-slate-400'>#{index + 1} öne çıkan kurum</div>
                    <div className='mt-2 text-base font-bold text-slate-900'>{item.cari}</div>
                    <div className='mt-1 text-sm text-slate-600'>{fmt(item.tutar)}</div>
                  </button>
                ))}
              </div>
            </motion.div>

            <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
              <SummaryListCard
                title='Tahsilat Alınan Bankalar'
                subtitle='Ödemeler en çok hangi bankadan geldi'
                icon={<Landmark size={18} />}
                items={weeklyReport.tahsilatBankalari.map((item) => ({ label: item.banka, value: fmt(item.tutar), raw: item }))}
                onItemClick={(item) => openWeeklyBankCollectionDetail(item.raw as { banka: string })}
                emptyText='Bu hafta banka tahsilatı yok'
              />
              <SummaryListCard
                title='Ödeme Çıkılan Bankalar'
                subtitle='Ödemeler en çok hangi bankadan yapıldı'
                icon={<Landmark size={18} />}
                items={weeklyReport.odemeBankalari.map((item) => ({ label: item.banka, value: fmt(item.tutar), raw: item }))}
                onItemClick={(item) => openWeeklyBankPaymentDetail(item.raw as { banka: string })}
                emptyText='Bu hafta banka çıkışı yok'
              />
            </div>

            <PanelTable
              title='Haftalık Sipariş Detayları'
              subtitle='Bu hafta alınan siparişlerin tam listesi'
              columns={['Tarih', 'Kurum', 'Sipariş', 'Durum', 'Tutar']}
              rows={data.orders
                .filter((item) => item.tarih >= weeklyReport.weekStart && item.tarih <= weeklyReport.endStr)
                .map((item) => [
                  formatDateLabel(item.tarih),
                  item.cariAdi,
                  item.siparisAdi,
                  item.durum === 'vadeli' ? 'Vadeli' : 'Ödendi',
                  fmt(item.tutar),
                ])}
              emptyText='Bu hafta sipariş kaydı yok'
            />

            <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
              <PanelTable
                title='Haftalık Tahsilat Hareketleri'
                subtitle='Alınan ödemelerin detayları'
                columns={['Tarih', 'Açıklama', 'Yöntem', 'Banka', 'Tutar']}
                rows={data.collections
                  .filter((item) => item.tarih >= weeklyReport.weekStart && item.tarih <= weeklyReport.endStr)
                  .map((item) => [
                    formatDateLabel(item.tarih),
                    item.aciklama,
                    item.tahsilatYontemi,
                    item.bankaAdi,
                    fmt(item.tutar),
                  ])}
                emptyText='Bu hafta tahsilat yok'
              />
              <PanelTable
                title='Haftalık Yapılan Ödeme Hareketleri'
                subtitle='Çıkan ödemelerin detayları'
                columns={['Tarih', 'Açıklama', 'Yöntem', 'Banka', 'Tutar']}
                rows={data.payments
                  .filter((item) => item.tarih >= weeklyReport.weekStart && item.tarih <= weeklyReport.endStr)
                  .map((item) => [
                    formatDateLabel(item.tarih),
                    item.odemeAdi,
                    item.odemeYontemi,
                    item.bankaAdi,
                    fmt(item.tutar),
                  ])}
                emptyText='Bu hafta ödeme çıkışı yok'
              />
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {detailPanel ? <DetailDrawer detail={detailPanel} onClose={() => setDetailPanel(null)} /> : null}
      </AnimatePresence>
    </div>
  );
}

type CardProps = {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
};
function Card({ title, value, subtitle, icon }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`${glassCard} p-5`}
    >
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <div className='text-sm font-medium text-slate-500'>{title}</div>
          <div className='mt-3 text-3xl font-bold tracking-tight text-slate-900'>{value}</div>
          <div className='mt-2 text-sm text-slate-500'>{subtitle}</div>
        </div>
        <div className='shrink-0 rounded-2xl bg-slate-900/5 p-3 text-slate-700 ring-1 ring-slate-200/70'>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

type MiniCardProps = {
  title: string;
  value: string;
  type: 'negative' | 'positive';
};
function MiniCard({ title, value, type }: MiniCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className='rounded-[26px] border border-white/50 bg-white/70 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl'>
      <div className='text-sm font-medium text-slate-500'>{title}</div>
      <div className={`mt-3 text-2xl font-bold ${type === 'negative' ? 'text-rose-600' : 'text-emerald-600'}`}>{value}</div>
    </motion.div>
  );
}

type OrderPanelProps = {
  title: string;
  subtitle: string;
  items: Order[];
  fmt: (n: number) => string;
  emptyText: string;
  tone: 'negative' | 'positive';
  onSelect?: (item: Order) => void;
};
function OrderPanel({ title, subtitle, items, fmt, emptyText, tone, onSelect }: OrderPanelProps) {
  const toneClasses =
    tone === 'negative'
      ? { chip: 'bg-rose-100 text-rose-700', amount: 'text-rose-600', border: 'border-rose-200' }
      : { chip: 'bg-emerald-100 text-emerald-700', amount: 'text-emerald-600', border: 'border-emerald-200' };

  return (
    <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
      <div className='mb-4 flex items-start justify-between gap-4'>
        <div>
          <h2 className='text-xl font-bold text-slate-800'>{title}</h2>
          <p className='text-sm text-slate-500'>{subtitle}</p>
        </div>
        <div className={`rounded-full px-3 py-1 text-xs font-semibold ${toneClasses.chip}`}>{items.length} kayıt</div>
      </div>
      {items.length === 0 ? (
        <div className='rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500'>
          {emptyText}
        </div>
      ) : (
        <div className='space-y-3'>
          {items.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.01, x: 4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={() => onSelect?.(item)}
              className={`w-full rounded-2xl border bg-slate-50 p-4 text-left ${toneClasses.border}`}
            >
              <div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
                <div className='space-y-2'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='text-base font-bold text-slate-900'>{item.siparisAdi}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${toneClasses.chip}`}>
                      {tone === 'negative' ? 'Vadeli' : 'Ödendi'}
                    </span>
                  </div>
                  <div className='text-sm text-slate-600'>{item.siparisAciklamasi}</div>
                  <div className='grid grid-cols-1 gap-2 text-sm text-slate-500 md:grid-cols-2'>
                    <div><span className='font-medium text-slate-700'>Cari:</span> {item.cariAdi}</div>
                    <div><span className='font-medium text-slate-700'>Tarih:</span> {item.tarih}</div>
                    <div><span className='font-medium text-slate-700'>Vade:</span> {item.vadeTarihi || '-'}</div>
                    <div><span className='font-medium text-slate-700'>Sipariş No:</span> {item.id}</div>
                  </div>
                </div>
                <div className='flex items-center gap-3'>
                  <div className='rounded-2xl bg-white px-4 py-3 text-right shadow-sm ring-1 ring-slate-200'>
                    <div className='text-xs uppercase tracking-wide text-slate-400'>Tutar</div>
                    <div className={`mt-1 text-2xl font-extrabold ${toneClasses.amount}`}>{fmt(item.tutar)}</div>
                  </div>
                  <div className='rounded-2xl bg-slate-900 px-3 py-3 text-white shadow-sm'>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

type SummaryListCardProps = {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: SummaryItem[];
  emptyText: string;
  onItemClick?: (item: SummaryItem) => void;
};
function SummaryListCard({ title, subtitle, icon, items, emptyText, onItemClick }: SummaryListCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
      <div className='mb-4 flex items-center gap-3'>
        <div className='rounded-2xl bg-slate-100 p-3 text-slate-700'>{icon}</div>
        <div>
          <h2 className='text-xl font-bold text-slate-800'>{title}</h2>
          <p className='text-sm text-slate-500'>{subtitle}</p>
        </div>
      </div>
      {items.length === 0 ? (
        <div className='rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500'>
          {emptyText}
        </div>
      ) : (
        <div className='space-y-3'>
          {items.map((item, index) => (
            <motion.button
              key={`${item.label}-${index}`}
              whileHover={{ x: 4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              onClick={() => onItemClick?.(item)}
              className='flex w-full items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-left ring-1 ring-slate-200'
            >
              <div>
                <div className='text-sm font-semibold text-slate-800'>{item.label}</div>
                <div className='text-xs text-slate-400'>#{index + 1} • detay için tıkla</div>
              </div>
              <div className='flex items-center gap-3'>
                <div className='text-sm font-bold text-slate-900'>{item.value}</div>
                <ArrowRight size={16} className='text-slate-500' />
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
}

type TabButtonProps = {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
};
function TabButton({ active, onClick, icon, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
        active
          ? 'bg-slate-900 text-white shadow-[0_10px_30px_rgba(15,23,42,0.18)]'
          : 'bg-white/80 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

type DetailDrawerProps = {
  detail: DetailPanel;
  onClose: () => void;
};
function DetailDrawer({ detail, onClose }: DetailDrawerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className='fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm'
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 420 }}
        animate={{ x: 0 }}
        exit={{ x: 420 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className='h-full w-full max-w-xl border-l border-white/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(243,247,255,0.98))] p-6 shadow-[0_20px_80px_rgba(15,23,42,0.28)]'
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <div className='mb-6 flex items-start justify-between gap-4'>
          <div>
            <div className='text-xs uppercase tracking-[0.22em] text-slate-400'>Detay Paneli</div>
            <h3 className='mt-2 text-2xl font-bold text-slate-900'>{detail.title}</h3>
            <p className='mt-1 text-sm text-slate-500'>{detail.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className='rounded-2xl bg-slate-900/5 p-3 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-900 hover:text-white'
          >
            <X size={18} />
          </button>
        </div>
        <div className='space-y-3 overflow-y-auto pr-1'>
          {detail.sections.map((section, index) => (
            <motion.div
              key={`${section.label}-${index}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className='rounded-2xl border border-white/60 bg-white/80 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)]'
            >
              <div className='text-sm font-semibold text-slate-800'>{section.label}</div>
              <div className='mt-1 text-sm text-slate-500'>{section.value}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

type PanelTableProps = {
  title: string;
  subtitle: string;
  columns: string[];
  rows: (string | number)[][];
  emptyText: string;
  onRowClick?: (rowIndex: number) => void;
};
function PanelTable({ title, subtitle, columns, rows, emptyText, onRowClick }: PanelTableProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className={`${glassCard} p-5`}>
      <div className='mb-4'>
        <h2 className='text-xl font-bold text-slate-800'>{title}</h2>
        <p className='text-sm text-slate-500'>{subtitle}</p>
      </div>
      <div className='overflow-hidden rounded-2xl border border-slate-200'>
        <table className='min-w-full text-sm'>
          <thead className='bg-slate-50 text-slate-600'>
            <tr>
              {columns.map((col) => (
                <th key={col} className='px-4 py-3 text-left font-semibold'>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr className='border-t border-slate-100 bg-white'>
                <td colSpan={columns.length} className='px-4 py-6 text-center text-slate-500'>
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, i) => (
                <tr
                  key={i}
                  onClick={() => onRowClick?.(i)}
                  className={`border-t border-slate-100 bg-white hover:bg-slate-50/70 ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {row.map((cell, j) => (
                    <td key={`${i}-${j}`} className='px-4 py-3 text-slate-700'>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
};
function Input({ label, value, onChange, placeholder, type = 'text' }: InputProps) {
  return (
    <label className='block'>
      <div className='mb-2 text-sm font-medium text-slate-600'>{label}</div>
      <input
        type={type}
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        placeholder={placeholder}
        className='w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-slate-400'
      />
    </label>
  );
}

type InfoCardProps = {
  title: string;
  text: string;
};
function InfoCard({ title, text }: InfoCardProps) {
  return (
    <div className='rounded-2xl bg-white/10 p-4 backdrop-blur'>
      <div className='font-semibold'>{title}</div>
      <div className='mt-2 text-sm text-slate-200'>{text}</div>
    </div>
  );
}
