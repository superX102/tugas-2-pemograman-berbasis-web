const initialData = {
    pengirimanList: [
        { kode: "REG", nama: "Reguler (3-5 hari)" },
        { kode: "EXP", nama: "Ekspres (1-2 hari)" }
    ],
    paket: [
        { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
        { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
    ],
    initialDOList: [
        { doNumber: "DO2025-0001", nim: "123456789", nama: "Rina Wulandari", paketKode: "PAKET-UT-001", ekspedisiKode: "REG", tanggalKirim: "2025-08-25", total: 120000, status: "Dalam Perjalanan" },
        { doNumber: "DO2025-0002", nim: "12321412", nama: "Sdfdsfsd", paketKode: "PAKET-UT-002", ekspedisiKode: "REG", tanggalKirim: "2025-11-09", total: 140000, status: "Dalam Proses" }
    ],
    trackingDetails: {
        "DO2025-0001": [
            { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" },
            { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
            { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" }
        ]
    }
};


var appTracking = new Vue({
    el: '#app',
    data: {
        pengirimanList: initialData.pengirimanList,
        paketList: initialData.paket,
        daftarDO: initialData.initialDOList, 
        trackingDetails: initialData.trackingDetails,
        
        formDO: {
            doNumber: 'DO2025-0003',
            nim: '',
            nama: '',
            paketKode: '',
            ekspedisiKode: '',
            tanggalKirim: new Date().toISOString().slice(0, 10),
            total: 0,
            status: 'Baru'
        }
    },

    computed: {
        selectedPackage() {
            return this.paketList.find(p => p.kode === this.formDO.paketKode);
        },
        
        isFormValid() {
            return this.formDO.doNumber && this.formDO.nim && this.formDO.nama && 
                   this.formDO.paketKode && this.formDO.ekspedisiKode && this.formDO.tanggalKirim;
        }
    },

    methods: {
        simpanDO() {
            if (!this.isFormValid) {
                alert("Mohon lengkapi semua field wajib (*) sebelum menyimpan.");
                return;
            }
            
            const totalHarga = this.selectedPackage ? this.selectedPackage.harga : 0;
            const newDO = {
                ...this.formDO,
                total: totalHarga,
                status: 'Dalam Proses' 
            };
            
            this.daftarDO.push(newDO);
            alert(`Delivery Order ${newDO.doNumber} berhasil disimpan!`);
            this.resetForm();
            
            let lastNum = parseInt(newDO.doNumber.split('-')[1]);
            if (!isNaN(lastNum)) {
                let nextNum = lastNum + 1;
                this.formDO.doNumber = `DO2025-${String(nextNum).padStart(4, '0')}`;
            }
        },

        resetForm() {
             this.formDO.nim = '';
             this.formDO.nama = '';
             this.formDO.paketKode = '';
             this.formDO.ekspedisiKode = '';
             this.formDO.tanggalKirim = new Date().toISOString().slice(0, 10);
        },
        
        getPackageName(kode) {
            const paket = this.paketList.find(p => p.kode === kode);
            return paket ? paket.nama : '-';
        },

        getExpeditionName(kode) {
            const ekspedisi = this.pengirimanList.find(e => e.kode === kode);
            return ekspedisi ? ekspedisi.nama : '-';
        },

        formatRupiah(angka) {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
            }).format(angka);
        },

        formatDate(dateString) {
            if (!dateString) return '-';
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        },

        showTrackingDetail(doNumber) {
            const detail = this.trackingDetails[doNumber];
            if (detail) {
                let logMessage = `Riwayat Perjalanan DO ${doNumber}:\n\n`;
                detail.forEach(log => {
                    const date = new Date(log.waktu);
                    const formattedTime = date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
                    logMessage += `${formattedTime} - ${log.keterangan}\n`;
                });
                alert(logMessage);
            } else {
                alert(`Riwayat Perjalanan DO ${doNumber} belum tersedia.`);
            }
        }
    },
    
    watch: {
         'formDO.paketKode': function(newVal) {
             console.log(`Paket di form diubah menjadi: ${newVal}`);
         }
    }
});