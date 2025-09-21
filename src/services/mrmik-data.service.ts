import { Injectable, signal, WritableSignal } from '@angular/core';
import { ChecklistGroup, ChecklistItem, ItemStatus } from '../models/checklist.model';

@Injectable({
  providedIn: 'root',
})
export class MrmikDataService {
  // FIX: Corrected the type definition for checklistData by wrapping it in parentheses.
  // The original type was interpreted as an intersection of an object and an array,
  // causing properties like 'id' to be considered invalid on the array's elements.
  // The new type correctly defines an array of objects, which also fixes the downstream
  // error in `getChecklistData`.
  private checklistData: (Omit<ChecklistGroup, 'items' | 'sanitizedId'> & { items: Omit<ChecklistItem, 'status' | 'userEvidence' | 'userFile'>[] })[] = [
    {
      id: 'MRMIK 1',
      title: 'Standar MRMIK 1',
      description: 'Manajemen informasi untuk memenuhi kebutuhan internal maupun eksternal.',
      items: [
        { id: '1a', text: 'Rumah sakit menetapkan regulasi pengelolaan informasi sesuai poin a) – g) dalam gambaran umum.', evidence: 'R: Penetapan Kebijakan Pengelolaan Sistem Informasi Rumah Sakit meliputi poin a) – g) yang terdapat dalam gambaran umum' },
        { id: '1b', text: 'Terdapat bukti rumah sakit telah menerapkan proses pengelolaan informasi untuk memenuhi kebutuhan PPA, pimpinan, kepala departemen/unit layanan dan badan/individu dari luar.', evidence: 'D: Bukti penerapan proses pengelolaan informasi dalam bentuk Sistem Informasi Rumah Sakit untuk memenuhi kebutuhan PPA, pimpinan, kepala departemen/unit layanan dan badan/individu dari luar rumah sakit.' },
      ]
    },
    {
      id: 'MRMIK 2',
      title: 'Standar MRMIK 2',
      description: 'Seluruh komponen rumah sakit dilatih mengenai prinsip manajemen dan penggunaan informasi.',
      items: [
        { id: '2a', text: 'Terdapat bukti PPA, pimpinan, kepala departemen, unit layanan dan staf telah dilatih tentang prinsip pengelolaan dan penggunaan informasi sistem sesuai dengan peran dan tanggung jawab mereka.', evidence: 'D: Bukti pelatihan bagi PPA, pimpinan, kepala departemen, unit layanan dan staf tentang prinsip pengelolaan dan penggunaan sistem informasi termasuk rekam medis elektronik.' },
        { id: '2b', text: 'Terdapat bukti bahwa data dan informasi klinis serta non klinis diintegrasikan sesuai kebutuhan dan digunakan dalam mendukung proses pengambilan keputusan.', evidence: 'D: Bukti data dan informasi klinis serta non klinis diintegrasikan sesuai kebutuhan dan digunakan dalam mendukung proses pengambilan keputusan.' },
      ]
    },
    {
      id: 'MRMIK 3',
      title: 'Standar MRMIK 3',
      description: 'Pengelolaan dokumen, termasuk kebijakan, pedoman, prosedur, dan program kerja secara konsisten dan seragam.',
      items: [
        { id: '3a', text: 'Rumah sakit menerapkan pengelolaan dokumen sesuai dengan butir a) - h) dalam maksud dan tujuan.', evidence: 'R: Penetapan Pedoman Tata Naskah meliputi butir a) - h) dalam maksud dan tujuan.' },
        { id: '3b', text: 'Rumah sakit memiliki dan menerapkan format yang seragam untuk semua dokumen sejenis sesuai dengan ketentuan rumah sakit.', evidence: 'D: Bukti penerapan format yang seragam untuk semua dokumen sejenis sesuai dengan pedoman tata naskah.' },
        { id: '3c', text: 'Rumah sakit telah memiliki dokumen internal mencakup butir a) - c) dalam maksud dan tujuan.', evidence: 'D: Bukti dokumen internal, yang mencakup butir a) - c) dalam maksud dan tujuan.' }
      ]
    },
     {
      id: 'MRMIK 4',
      title: 'Standar MRMIK 4',
      description: 'Kebutuhan data dan informasi dari pihak dalam dan luar rumah sakit dipenuhi secara tepat waktu dan format yang sesuai.',
      items: [
        { id: '4a', text: 'Terdapat bukti bahwa penyebaran data dan informasi memenuhi kebutuhan internal dan eksternal rumah sakit sesuai dengan yang tercantum dalam maksud dan tujuan.', evidence: 'D: Bukti penyebaran data dan informasi memenuhi kebutuhan internal dan eksternal rumah sakit sesuai dengan yang tercantum dalam maksud dan tujuan (Tepat waktu, Sesuai format, Sesuai frekuensi).' },
        { id: '4b', text: 'Terdapat proses yang memastikan bahwa data dan informasi yang dibutuhkan untuk perawatan pasien telah diterima tepat waktu dan sesuai format.', evidence: 'D: Bukti data dan informasi yang dibutuhkan untuk perawatan pasien telah diterima (Tepat waktu, Sesuai format, Sesuai kebutuhan).' }
      ]
    },
    {
      id: 'MRMIK 5',
      title: 'Standar MRMIK 5',
      description: 'Penyelenggaraan dan pengelolaan rekam medis elektronik terkait asuhan pasien sesuai peraturan.',
      items: [
        { id: '5a', text: 'Rumah sakit telah menetapkan regulasi tentang penyelenggaraan rekam medis di rumah sakit.', evidence: 'R: Penetapan Pedoman Penyelenggaraan Rekam Medis Elektronik di rumah sakit.' },
        { id: '5b', text: 'Rumah sakit menetapkan unit penyelenggara rekam medis dan 1 (satu) orang yang kompeten mengelola rekam medis.', evidence: 'R: 1. Penetapan Pedoman Organisasi Unit Penyelenggara Rekam Medis. 2. SK Penunjukan 1 (satu) orang yang kompeten mengelola rekam medis.' },
        { id: '5c', text: 'Rumah Sakit menerapkan penyelenggaraan Rekam Medis sejak pasien masuk sampai pasien pulang, dirujuk, atau meninggal.', evidence: 'D: Bukti penerapan penyelenggaraan rekam medis elektronik sejak pasien masuk sampai pasien pulang, dirujuk, atau meninggal.' },
        { id: '5d', text: 'Pengelolaan rekam medis menjamin keamanan dan kerahasiaannya, melalui penjaminan mutu secara berkala oleh tim reviu.', evidence: 'D: Bukti audit pengelolaan rekam medis elektronik yang menjamin keamanan dan kerahasiaannya oleh staf IT yang ditetapkan oleh pimpinan rumah sakit.' }
      ]
    },
    {
      id: 'MRMIK 6',
      title: 'Standar MRMIK 6',
      description: 'Setiap pasien memiliki rekam medis yang terstandar, seragam, dan selalu diperbaharui.',
      items: [
        { id: '6a', text: 'Terdapat bukti bahwa setiap pasien memiliki rekam medik dengan 1 (satu) nomor RM sesuai sistem penomoran.', evidence: 'O: Bukti penomoran rekam medis hanya 1 (satu) nomor sesuai dengan sistem penomoran yang telah ditetapkan.' },
        { id: '6b', text: 'Rekam medis rawat jalan, rawat inap, gawat darurat dan pemeriksaan penunjang disusun dan diisi sesuai ketetapan.', evidence: 'D: Bukti rekam medis rawat jalan, rawat inap, gawat darurat dan pemeriksaan penunjang disusun dan diisi sesuai ketetapan rumah sakit.' },
        { id: '6c', text: 'Terdapat bukti bahwa formulir rekam medis dievaluasi dan diperbaharui (terkini) sesuai kebutuhan.', evidence: 'D: Bukti evaluasi formulir rekam medis dan pembaharuan (terkini) sesuai dengan kebutuhan dan dilakukan secara periodik.' }
      ]
    },
    {
      id: 'MRMIK 7',
      title: 'Standar MRMIK 7',
      description: 'Rumah sakit menetapkan informasi yang akan dimuat pada rekam medis pasien.',
      items: [
        { id: '7a', text: 'Terdapat bukti rekam medis pasien telah berisi informasi yang sesuai dengan ketetapan rumah sakit dan peraturan perundangan yang berlaku.', evidence: 'D: Bukti rekam medis elektronik pasien telah berisi informasi yang sesuai dengan ketetapan rumah sakit dan peraturan perundangan.\nO: Rekam medis elektronik pasien.' },
        { id: '7b', text: 'Terdapat bukti rekam medis pasien mengandung informasi yang memadai sesuai butir a) – f) pada maksud dan tujuan.', evidence: 'D: Bukti rekam medis elektronik pasien telah berisi informasi yang memadai sesuai butir a) - f) pada maksud dan tujuan.\nO: Rekam medis elektronik pasien.' }
      ]
    },
    {
      id: 'MRMIK 8',
      title: 'Standar MRMIK 8',
      description: 'Setiap catatan (entry) mencantumkan identitas PPA dan kapan ditulis.',
      items: [
        { id: '8a', text: 'PPA mencantumkan identitas secara jelas pada saat mengisi RM.', evidence: 'D: Bukti rekam medis elektronik yang mencantumkan identitas PPA secara jelas.' },
        { id: '8b', text: 'Tanggal dan waktu penulisan setiap catatan dalam rekam medis pasien dapat diidentifikasi.', evidence: 'D: Bukti rekam medis elektronik yang mencantumkan tanggal dan waktu penulisan oleh PPA.' },
        { id: '8c', text: 'Terdapat prosedur koreksi penulisan dalam pengisian RM elektronik dan non elektronik.', evidence: 'R: Penetapan prosedur koreksi penulisan dalam pengisian rekam medis elektronik dan non elektronik.\nO: Rekam medis elektronik.' },
        { id: '8d', text: 'Telah dilakukan pemantauan dan evaluasi terhadap penulisan identitas, tanggal dan waktu, serta koreksi, dan hasilnya digunakan untuk perbaikan.', evidence: 'D: 1. Bukti pemantauan dan evaluasi (reviu) rekam medis pasien terhadap penulisan identitas, tanggal, waktu penulisan serta koreksi penulisan.\n2. Bukti rencana tindak-lanjut hasil evaluasi (reviu) sebagai dasar upaya perbaikan di rumah sakit.\nW: Komite/Tim Rekam Medis.' }
      ]
    },
    {
      id: 'MRMIK 9',
      title: 'Standar MRMIK 9',
      description: 'Penggunaan kode diagnosis, prosedur, simbol, dan singkatan yang seragam.',
      items: [
        { id: '9a', text: 'Penggunaan kode diagnosis, kode prosedur, singkatan dan simbol sesuai dengan ketetapan rumah sakit.', evidence: 'R: Penetapan kode diagnosis, kode prosedur, singkatan dan simbol dalam rekam medis.\nO: Bukti penggunaan kode diagnosis, kode prosedur, singkatan dan simbol dalam rekam medis.' },
        { id: '9b', text: 'Dilakukan evaluasi secara berkala penggunaan kode, simbol, dan singkatan yang berlaku dan hasilnya digunakan untuk perbaikan.', evidence: 'D: 1. Bukti evaluasi penggunaan kode diagnosis, kode prosedur, singkatan dan simbol yang berlaku di rumah sakit.\n2. Bukti perbaikan sesuai hasil evaluasi.' }
      ]
    },
    {
      id: 'MRMIK 10',
      title: 'Standar MRMIK 10',
      description: 'Menjamin keamanan, kerahasiaan, kepemilikan rekam medis, dan privasi pasien.',
      items: [
        { id: '10a', text: 'Rumah sakit menentukan otoritas pengisian rekam medis termasuk isi dan format rekam medis.', evidence: 'R: Penetapan penentuan otoritas pengisian rekam medis termasuk isi dan format rekam medis.' },
        { id: '10b', text: 'Rumah Sakit menentukan hak akses dalam pelepasan informasi rekam medis.', evidence: 'R: Penetapan penentuan hak akses dalam pelepasan informasi rekam medis.' },
        { id: '10c', text: 'Rumah sakit menjamin otentifikasi, keamanan dan kerahasiaan data rekam medis baik kertas maupun elektronik sebagai bagian dari hak pasien.', evidence: 'D: Bukti rekam medis elektronik terjamin otentifikasi, keamanan dan kerahasiaan data sebagai bagian dari hak pasien dan dokumen tertentu yang ditetapkan rumah sakit dalam bentuk kertas.' }
      ]
    },
    {
      id: 'MRMIK 11',
      title: 'Standar MRMIK 11',
      description: 'Mengatur lama penyimpanan rekam medis, data, dan informasi pasien.',
      items: [
        { id: '11a', text: 'Rumah sakit memiliki regulasi jangka waktu penyimpanan berkas rekam medis, data, dan informasi lainnya terkait pasien dan prosedur pemusnahannya.', evidence: 'R: 1. Penetapan jangka waktu penyimpanan berkas rekam medis.\n2. Penetapan prosedur pemusnahan rekam medis.' },
        { id: '11b', text: 'Dokumen, data dan/informasi terkait pasien dimusnahkan setelah melampaui periode waktu penyimpanan dengan prosedur yang aman.', evidence: 'D: Bukti pelaksanaan dan berita acara pemusnahan rekam medis sesuai peraturan perundang-undangan.' },
        { id: '11c', text: 'Dokumen, data dan/atau informasi tertentu yang bernilai guna, disimpan abadi (permanen).', evidence: 'D: Bukti data dan/atau informasi tertentu terkait pasien yang bernilai guna, disimpan abadi (permanen) sesuai dengan ketetapan rumah sakit.' }
      ]
    },
    {
      id: 'MRMIK 12',
      title: 'Standar MRMIK 12',
      description: 'Evaluasi atau pengkajian rekam medis secara teratur.',
      items: [
        { id: '12a', text: 'Rumah sakit menetapkan komite/tim rekam medis.', evidence: 'R: Penetapan komite/tim rekam medis disertai uraian tugas, tanggung jawab dan wewenang.' },
        { id: '12b', text: 'Komite/tim melakukan pengkajian rekam medis secara berkala setiap tahun menggunakan sampel yang representatif.', evidence: 'D: Bukti evaluasi pengkajian rekam medis setiap tahun dan menggunakan sampel yang mewakili.' },
        { id: '12c', text: 'Fokus pengkajian mencakup ketepatan waktu, keterbacaan, kelengkapan, dan isi rekam medis sesuai peraturan.', evidence: 'D: Bukti pengkajian rekam medis berfokus pada ketepatan waktu, keterbacaan dan kelengkapan rekam medis dan isi rekam medis.' },
        { id: '12d', text: 'Hasil pengkajian dilaporkan kepada pimpinan rumah sakit dan dibuat upaya perbaikan.', evidence: 'D: 1. Bukti hasil pengkajian rekam medis dilaporkan kepada pimpinan.\n2. Bukti tindak-lanjut sebagai upaya perbaikan.' }
      ]
    },
    {
      id: 'MRMIK 13',
      title: 'Standar MRMIK 13',
      description: 'Menerapkan sistem teknologi informasi kesehatan (TIK) di pelayanan kesehatan.',
      items: [
        { id: '13a', text: 'Rumah sakit menetapkan regulasi tentang penyelenggaraan TIK.', evidence: 'R: Penetapan Pedoman Sistem Informasi Rumah Sakit.' },
        { id: '13b', text: 'Rumah sakit menerapkan SIMRS sesuai peraturan perundangan.', evidence: 'D: Bukti penerapan Sistem Informasi Rumah Sakit sesuai dengan ketetapan dan peraturan perundangan yang berlaku.' },
        { id: '13c', text: 'Rumah sakit menetapkan unit penyelenggara SIMRS yang dipimpin oleh staf kompeten.', evidence: 'R: 1. Penetapan Pedoman Pengorganisasian Unit penyelenggara SIMRS.\n2. SK Penunjukan staf kompeten yang memimpin unit.' },
        { id: '13d', text: 'Data serta informasi klinis dan non klinis diintegrasikan untuk mendukung pengambilan keputusan.', evidence: 'D: Bukti data dan informasi klinis dan non klinis diintegrasikan sesuai dengan kebutuhan.' },
        { id: '13e', text: 'Rumah sakit menerapkan proses untuk menilai efektivitas sistem rekam medis elektronik dan melakukan upaya perbaikan.', evidence: 'D: 1. Bukti penerapan penilaian efektivitas sistem rekam medis elektronik.\n2. Bukti rencana tindak lanjut untuk perbaikan.' }
      ]
    },
    {
      id: 'MRMIK 13.1',
      title: 'Standar MRMIK 13.1',
      description: 'Mengembangkan, memelihara, dan menguji program untuk mengatasi waktu henti (down time) sistem data.',
      items: [
        { id: '13.1a', text: 'Terdapat prosedur yang harus dilakukan jika terjadi waktu henti sistem data (down time).', evidence: 'R: Penetapan prosedur jika terjadi waktu henti sistem data (down time).' },
        { id: '13.1b', text: 'Staf dilatih dan memahami perannya dalam prosedur penanganan waktu henti sistem data.', evidence: 'D: Bukti staf dilatih prosedur penanganan waktu henti sistem data.\nW: Kepala Unit, Staf IT, PPA.' },
        { id: '13.1c', text: 'Rumah sakit melakukan evaluasi pasca terjadinya waktu henti dan menggunakan informasi tersebut untuk perbaikan.', evidence: 'D: 1. Bukti evaluasi pasca terjadinya waktu henti sistem data.\n2. Bukti rencana tindak lanjut perbaikan.' }
      ]
    }
  ];

  getChecklistData(): ChecklistGroup[] {
    return this.checklistData.map(group => ({
      ...group,
      sanitizedId: group.id.replace(/\s+/g, '-'),
      items: group.items.map(item => ({
        ...item,
        status: signal('not-completed'),
        userEvidence: signal(''),
        userFile: signal(null),
      }))
    }));
  }
}