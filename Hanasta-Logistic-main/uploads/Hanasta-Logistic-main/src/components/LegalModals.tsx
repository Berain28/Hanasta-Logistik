import React from 'react';
import { X } from 'lucide-react';
import { translations } from '../translations';

interface LegalModalProps {
  lang: 'ID' | 'EN';
  type: 'terms' | 'privacy';
  onClose: () => void;
}

export default function LegalModal({ lang, type, onClose }: LegalModalProps) {
  const isID = lang === 'ID';

  const termsID = (
    <div className="space-y-4">
      <p>Selamat datang di Hanasta Logistics (Hanalog.id). Dengan mengakses dan menggunakan layanan kami, Anda menyetujui Syarat dan Ketentuan berikut.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">1. Penggunaan Layanan</h3>
      <p>Layanan yang disediakan oleh Hanasta Logistics hanya diperuntukkan bagi pengiriman kargo segmen B2B (Business-to-Business) dengan spesifikasi minimum muatan (contoh: 10kg untuk kargo udara, 100kg untuk transportasi laut/darat). Kami berhak menolak layanan jika syarat muatan minimum tidak terpenuhi.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">2. Tanggung Jawab Pelanggan</h3>
      <p>Pelanggan bertanggung jawab penuh atas keakuratan data pengiriman, kelengkapan dokumen pabean, dan keamanan kemasan barang. Kami tidak bertanggung jawab atas kerugian yang diakibatkan oleh pemberian informasi yang tidak benar atau pelanggaran regulasi hukum asal maupun tujuan kargo.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">3. Penetapan Harga & Asuransi</h3>
      <p>Estimasi tarif awal dapat berubah menyesuaikan faktor cuaca, biaya tambat kapal, fluktuasi bahan bakar, dan regulasi pemerintah terkait. Kami sangat menyarankan pengguna untuk menyertakan asuransi premium pengiriman kargo dalam setiap pengangkutan guna melindungi dari situasi force majeure.</p>

      <h3 className="font-bold text-lg text-midnight mt-6">4. Perubahan Kebijakan</h3>
      <p>Hanasta Logistics berhak sewaktu-waktu memperbarui Syarat dan Ketentuan ini tanpa pemberitahuan mutlak terlebih dahulu. Penggunaan layanan lanjutan berarti Anda menyetujui seluruh pembaruan perjanjian.</p>
    </div>
  );

  const termsEN = (
    <div className="space-y-4">
      <p>Welcome to Hanasta Logistics (Hanalog.id). By accessing and utilizing our services, you agree to the following Terms of Service.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">1. Usage of Services</h3>
      <p>The services provided by Hanasta Logistics are strictly intended for B2B (Business-to-Business) heavy cargo shipments meeting absolute minimum capacity thresholds (e.g., 10kg for air freight, 100kg for sea/land transport). We reserve the right to refuse service if the requirement is not met.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">2. Client Responsibilities</h3>
      <p>Clients are solely responsible for the accuracy of freight data, completeness of custom documentations, and intrinsic packaging safety. We are not liable for losses induced by false declarations or breaches of legal regulations at origin or destination ports.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">3. Pricing & Insurance Policy</h3>
      <p>Initial rate estimations are subject to change based on weather scenarios, ship berthing costs, fuel fluctuation, and respective governmental logistics reforms. We highly advise incorporating premium transit insurance for every shipment to protect against force majeure scenarios.</p>

      <h3 className="font-bold text-lg text-midnight mt-6">4. Policy Standard Amendments</h3>
      <p>Hanasta Logistics reserves the right to amend these Terms and Conditions at any given time without prior absolute notice. Continued use of services denotes your acceptance of the updated agreements.</p>
    </div>
  );

  const privacyID = (
    <div className="space-y-4">
      <p>Hanasta Logistics ("Kami") berkomitmen tinggi melindungi kerahasiaan Data Pribadi Anda, sejalan dengan Undang-Undang Pelindungan Data Pribadi (UU PDP) dan hukum yang berlaku di Indonesia.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">1. Pengumpulan Data Pribadi</h3>
      <p>Kami hanya mengumpulkan informasi yang esensial, seperti nama perwakilan, kontak perusahaan, alamat titik jemput/pengiriman, identitas pajak logistik, dan riwayat komunikasi untuk keperluan pendaftaran kargo, kalkulasi penawaran harga, serta pelacakan resi unit.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">2. Penggunaan & Pemrosesan Data</h3>
      <p>Data yang dikumpulkan diolah untuk dasar hukum pelaksanaan kontrak jasa logistik. Kami menggunakan data Anda untuk verifikasi identitas (KYB), manajemen risiko transaksi, pelaporan rute, dan peningkatan fungsional layanan kargo secara berkelanjutan.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">3. Pengungkapan kepada Pihak Ketiga</h3>
      <p>Kami tidak pernah memperjualbelikan data pengguna. Data hanya dibagikan dalam ekosistem rantai pasok terbatas—kepada otoritas pelabuhan, bea cukai, maskapai transportasi terafiliasi, staf pergudangan lokal, serta otoritas penegak hukum (apabila dimandatkan oleh pengadilan).</p>

      <h3 className="font-bold text-lg text-midnight mt-6">4. Hak Subjek Data Pribadi</h3>
      <p>Mengacu pada UU PDP, klien korporasi berhak menghubungi kami (Tim DPO Hanasta) kapan saja untuk memperbarui informasi, menanyakan metode retensi, dan/atau menarik kembali persetujuan pemrosesan data, dengan catatan bahwa penarikan dapat menghentikan operasional distribusi logistik yang sedang berlangsung.</p>
    </div>
  );

  const privacyEN = (
    <div className="space-y-4">
      <p>Hanasta Logistics ("We") are strongly committed to safeguarding your Personal Data, fully complying with standard Data Protection Acts and applicable corporate regulations within Indonesia.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">1. Data Collection Practices</h3>
      <p>We solely acquire essential corporate identifiers—such as representative names, direct contact numbers, warehousing pickup/drop-off endpoints, freight tax identities, and communication logs. This is necessary for registering cargo manifests, calculating shipment quotes, and actively updating tracking routes.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">2. Utilization & Data Processing</h3>
      <p>Data processing operations revolve around the legal execution of contracted logistics services. We utilize your data for identity verifications (Know Your Business), transaction risk assessment, route logging, and continuous functional service optimization.</p>
      
      <h3 className="font-bold text-lg text-midnight mt-6">3. Third-Party Disclosures</h3>
      <p>We absolutely prohibit the bartering of client data. Data is exclusively shared within strategic supply chain perimeters—specifically with port control authorities, customs officials, affiliated transportation lines, local operational hubs, or formal law enforcement bodies (if formally mandated by law).</p>

      <h3 className="font-bold text-lg text-midnight mt-6">4. Rights of the Data Subject</h3>
      <p>Clients reserve the explicit right to contact our DPO (Data Protection Officer) division at any moment. You may request data modification, investigate retention methods, or formally withdraw your processing consent, with the understanding that withdrawals may forcefully halt active freight operations globally.</p>
    </div>
  );

  const title = type === 'terms' 
    ? (isID ? 'Syarat & Ketentuan Layanan' : 'Terms of Services')
    : (isID ? 'Kebijakan Privasi' : 'Privacy Policy');

  const content = type === 'terms' ? (isID ? termsID : termsEN) : (isID ? privacyID : privacyEN);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-12">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-midnight/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl flex flex-col max-h-full overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0">
          <div>
             <span className="text-xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase block mb-1">
               HANALOG.ID LEGAL
             </span>
             <h2 className="font-display text-2xl font-bold text-midnight">{title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 hover:bg-gray-200 text-midnight flex items-center justify-center rounded-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-10 overflow-y-auto w-full h-full">
          <div className="prose prose-sm sm:prose-base prose-slate max-w-none text-charcoal/85">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
}
