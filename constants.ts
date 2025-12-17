import { Car, FileCheck, RefreshCw, MapPin, ShieldCheck, Clock, CheckCircle2, Calendar } from 'lucide-react';

// Contact Information
export const CONTACT_PHONE = "085706109272";
export const WHATSAPP_NUMBER = "6285706109272"; // International format
export const WHATSAPP_MESSAGE = "Halo, saya ingin konsultasi mengenai jasa pajak kendaraan.";

// Navigation
export const NAV_LINKS = [
  { name: 'Beranda', href: '#home' },
  { name: 'Layanan', href: '#services' },
  { name: 'Keunggulan', href: '#features' },
  { name: 'Cara Kerja', href: '#process' },
  { name: 'FAQ', href: '#faq' },
];

// Services Data
export const SERVICES = [
  {
    title: 'Pajak Tahunan',
    description: 'Pengurusan perpanjangan STNK tahunan motor dan mobil. Cepat tanpa antri.',
    icon: Calendar,
  },
  {
    title: 'Ganti Plat (5 Tahunan)',
    description: 'Bantu cek fisik dan pengurusan ganti kaleng/plat nomor 5 tahunan.',
    icon: Car,
  },
  {
    title: 'Balik Nama (BBN)',
    description: 'Proses balik nama kepemilikan kendaraan second menjadi atas nama Anda.',
    icon: FileCheck,
  },
  {
    title: 'Mutasi Kendaraan',
    description: 'Cabut berkas dan mutasi kendaraan antar daerah atau provinsi.',
    icon: MapPin,
  },
  {
    title: 'STNK Hilang',
    description: 'Pengurusan penerbitan duplikat STNK yang hilang atau rusak.',
    icon: ShieldCheck,
  },
  {
    title: 'Blokir Pajak Progresif',
    description: 'Bantu blokir nopol kendaraan yang sudah dijual agar tidak kena pajak progresif.',
    icon: RefreshCw,
  },
];

// Features Data
export const FEATURES = [
  {
    title: 'Resmi & Amanah',
    description: 'Dokumen dijamin asli dan resmi dari Samsat. Transparansi biaya di awal.',
    icon: ShieldCheck,
  },
  {
    title: 'Layanan Antar Jemput',
    description: 'Kami jemput berkas ke rumah/kantor Anda dan antar kembali setelah selesai.',
    icon: MapPin,
  },
  {
    title: 'Proses Cepat',
    description: 'Tim profesional kami mengurus dokumen Anda dengan estimasi waktu tercepat.',
    icon: Clock,
  },
  {
    title: 'Harga Bersahabat',
    description: 'Biaya jasa yang kompetitif tanpa biaya tersembunyi yang memberatkan.',
    icon: CheckCircle2,
  },
];
