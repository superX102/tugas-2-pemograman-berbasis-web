const initialData = {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
      { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
      { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
      { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" }
    ],
};


var appStok = new Vue({
    el: '#app',
    data: {
        stok: initialData.stok,
        kategoriList: initialData.kategoriList,
        upbjjList: initialData.upbjjList,
        
        upbjjFilter: '', 
        kategoriFilter: '',
        statusFilter: '',
        
        isFormVisible: false,
        isEditing: false,
        formItem: {
            kode: '',
            judul: '',
            kategori: initialData.kategoriList[0],
            upbjj: initialData.upbjjList[0],
            lokasiRak: '',
            harga: 0,
            qty: 0,
            safety: 0,
            catatanHTML: ''
        },
    },
    
    computed: {
        filteredStok() {
            let filtered = this.stok;

            if (this.upbjjFilter) {
                filtered = filtered.filter(item => 
                    item.upbjj === this.upbjjFilter
                );
            }

            if (this.kategoriFilter) {
                filtered = filtered.filter(item => 
                    item.kategori === this.kategoriFilter
                );
            }

            if (this.statusFilter) {
                filtered = filtered.filter(item => 
                    this.getStatus(item.qty, item.safety) === this.statusFilter
                );
            }

            return filtered;
        }
    },

    methods: {
        formatRupiah(angka) {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
            }).format(angka);
        },
        
        getStatus(qty, safety) {
            if (qty === 0) {
                return "HABIS";
            } else if (qty <= safety) {
                return "KRITIS";
            } else {
                return "AMAN";
            }
        },

        getStatusClass(qty, safety) {
            const status = this.getStatus(qty, safety);
            switch (status) {
                case 'AMAN':
                    return 'status-aman';
                case 'KRITIS':
                    return 'status-kritis'; 
                case 'HABIS':
                    return 'status-habis';
                default:
                    return '';
            }
        },

        resetFilters() {
            this.upbjjFilter = '';
            this.kategoriFilter = '';
            this.statusFilter = '';
        },
        
        resetForm() {
            this.formItem = {
                kode: '',
                judul: '',
                kategori: initialData.kategoriList[0],
                upbjj: initialData.upbjjList[0],
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            };
        },

        tambahItem() {
            this.isEditing = false;
            this.resetForm();
            this.isFormVisible = true;
        },

        editItem(kode) {
            const item = this.stok.find(i => i.kode === kode);
            if (item) {
                this.isEditing = true;
                this.formItem = JSON.parse(JSON.stringify(item));
                this.isFormVisible = true;
            }
        },

        simpanItem() {
            if (this.isEditing) {
                const index = this.stok.findIndex(i => i.kode === this.formItem.kode);
                if (index !== -1) {
                    this.$set(this.stok, index, this.formItem);
                    alert(`Data bahan ajar ${this.formItem.kode} berhasil diperbarui!`);
                }
            } else {
                if (this.stok.some(i => i.kode === this.formItem.kode)) {
                    alert('Kode bahan ajar sudah ada!');
                    return;
                }
                this.stok.push(this.formItem);
                alert(`Bahan ajar ${this.formItem.kode} berhasil ditambahkan!`);
            }
            this.isFormVisible = false;
            this.resetForm();
        }
    },

    watch: {
        upbjjFilter(newVal, oldVal) {
            console.log(`Filter UPBJJ diubah dari: "${oldVal || 'Semua'}" menjadi: "${newVal || 'Semua'}"`);
        },

        statusFilter(newVal, oldVal) {
            console.log(`Filter Status diubah dari: "${oldVal || 'Semua'}" menjadi: "${newVal || 'Semua'}"`);
        }
    }
});