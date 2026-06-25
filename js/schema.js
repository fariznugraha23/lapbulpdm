/* =====================================================
    js/schema.js
===================================================== */

const FORM_SCHEMA = {

    /* =================================================
       PRA PENUNTUTAN SPDP
    ================================================= */

    spdp: {

        title: "Pra Penuntutan SPDP",

        icon: "bi-folder-fill",

        fields: [

            {
                key: "spdp",
                label: "SPDP"
            },

            {
                key: "p16",
                label: "P-16"
            },

            {
                key: "p17",
                label: "P-17"
            },

            {
                key: "pengembalianSpdp",
                label: "Pengembalian SPDP"
            },

            {
                key: "sp3",
                label: "SP-3"
            }

        ]

    },

    /* =================================================
       PRA PENUNTUTAN BERKAS TAHAP I
    ================================================= */

    tahap1: {

        title: "Pra Penuntutan Berkas Tahap I",

        icon: "bi-archive-fill",

        fields: [

            {
                key: "berkasTahap1",
                label: "Berkas Tahap I"
            },

            {
                key: "p18",
                label: "P-18"
            },

            {
                key: "p19",
                label: "P-19"
            },

            {
                key: "p20",
                label: "P-20"
            },

            {
                key: "p21",
                label: "P-21"
            },

            {
                key: "p21a",
                label: "P-21A"
            },

            {
                key: "pengembalianBerkas",
                label: "Pengembalian Berkas"
            },

            {
                key: "sp3TahapBerkas",
                label: "SP-3 Tahap Berkas"
            }

        ]

    },

    /* =================================================
       PENUNTUTAN
    ================================================= */

    penuntutan: {

        title: "Penuntutan",

        icon: "bi-bank",

        fields: [

            {
                key: "tahap2",
                label: "Tahap II"
            },

            {
                key: "p16a",
                label: "P-16A"
            },

            {
                key: "ba4",
                label: "BA-4"
            },

            {
                key: "ba5",
                label: "BA-5"
            },

            {
                key: "t7",
                label: "T-7"
            },

            {
                key: "p26",
                label: "P-26"
            },

            {
                key: "p29",
                label: "P-29"
            },

            {
                key: "p30",
                label: "P-30"
            },

            {
                key: "p33",
                label: "P-33"
            },

            {
                key: "p41",
                label: "P-41"
            },

            {
                key: "p42",
                label: "P-42"
            },

            {
                key: "putusanPn",
                label: "Putusan PN"
            }

        ]

    },

    /* =================================================
       UPAYA HUKUM
    ================================================= */

    upayaHukum: {

        title: "Upaya Hukum",

        icon: "bi-arrow-repeat",

        fields: [

            {
                key: "pengajuanBanding",
                label: "Pengajuan Banding"
            },

            {
                key: "putusanBanding",
                label: "Putusan Banding"
            },

            {
                key: "pengajuanKasasi",
                label: "Pengajuan Kasasi"
            },

            {
                key: "putusanKasasi",
                label: "Putusan Kasasi"
            }

        ]

    },

    /* =================================================
       EKSEKUSI
    ================================================= */

    eksekusi: {

        title: "Eksekusi",

        icon: "bi-check2-square",

        fields: [

            {
                key: "p48",
                label: "P-48"
            },

            {
                key: "ba17",
                label: "BA-17"
            },

            {
                key: "denda",
                label: "Denda"
            },

            {
                key: "biayaPerkara",
                label: "Biaya Perkara"
            }

        ]

    }

};