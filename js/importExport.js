/* =====================================================
    js/importExport.js
===================================================== */

const importExportMethods = {

    /* ============================================
       LOAD DATA DARI JSON
    ============================================ */

    async loadData() {

        try {

            const response =
                await fetch(
                    'data/bank_data_pidum.json'
                );

            if (!response.ok) {

                throw new Error(
                    'Gagal membaca file JSON'
                );

            }

            this.arsip =
                await response.json();

            if (this.arsip.length > 0) {

                this.bulanDipilih =
                    this.arsip[
                        this.arsip.length - 1
                    ].bulan;

            }

        }

        catch (error) {

            console.error(error);

            alert(
                'Data gagal dimuat.'
            );

        }

    },

    /* ============================================
       IMPORT JSON
    ============================================ */

    importJson(event) {

        const file =
            event.target.files[0];

        if (!file) {

            return;

        }

        const reader =
            new FileReader();

        reader.onload = e => {

            try {

                const data =
                    JSON.parse(
                        e.target.result
                    );

                if (!Array.isArray(data)) {

                    alert(
                        'Format JSON tidak sesuai.'
                    );

                    return;

                }

                this.arsip = data;

                if (this.arsip.length > 0) {

                    this.bulanDipilih =
                        this.arsip[
                            this.arsip.length - 1
                        ].bulan;

                }

                alert(
                    'Import berhasil.'
                );

            }

            catch (err) {

                alert(
                    'JSON tidak valid.'
                );

            }

        };

        reader.readAsText(file);

    },

    /* ============================================
       EXPORT JSON
    ============================================ */

    exportJson() {

        const json =
            JSON.stringify(
                this.arsip,
                null,
                4
            );

        const blob =
            new Blob(

                [json],

                {

                    type:
                        'application/json'

                }

            );

        const url =
            URL.createObjectURL(
                blob
            );

        const link =
            document.createElement(
                'a'
            );

        link.href = url;

        link.download =
            'bank_data_pidum.json';

        link.click();

        URL.revokeObjectURL(
            url
        );

    },

    /* ============================================
       DOWNLOAD TEMPLATE KOSONG
    ============================================ */

    downloadTemplate() {

        const template = [

            {

                id: 1,

                tahun: "",

                bulan: "",

                spdp: {

                    spdp: 0,

                    p16: 0,

                    p17: 0,

                    pengembalianSpdp: 0,

                    sp3: 0

                },

                tahap1: {

                    berkasTahap1: 0,

                    p18: 0,

                    p19: 0,

                    p20: 0,

                    p21: 0,

                    p21a: 0,

                    pengembalianBerkas: 0,

                    sp3TahapBerkas: 0

                },

                penuntutan: {

                    tahap2: 0,

                    p16a: 0,

                    ba4: 0,

                    ba5: 0,

                    t7: 0,

                    p26: 0,

                    p29: 0,

                    p30: 0,

                    p33: 0,

                    p41: 0,

                    p42: 0,

                    putusanPn: 0

                },

                upayaHukum: {

                    pengajuanBanding: 0,

                    putusanBanding: 0,

                    pengajuanKasasi: 0,

                    putusanKasasi: 0

                },

                eksekusi: {

                    p48: 0,

                    ba17: 0,

                    denda: 0,

                    biayaPerkara: 0

                },

                catatan: ""

            }

        ];

        const blob =
            new Blob(

                [

                    JSON.stringify(
                        template,
                        null,
                        4
                    )

                ],

                {

                    type:
                        'application/json'

                }

            );

        const url =
            URL.createObjectURL(
                blob
            );

        const link =
            document.createElement(
                'a'
            );

        link.href = url;

        link.download =
            'template_bank_data_pidum.json';

        link.click();

        URL.revokeObjectURL(
            url
        );

    }

};