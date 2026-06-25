/* =====================================================
    js/helper.js
===================================================== */

const helperMethods = {

    /* ============================================
       FORMAT ANGKA
    ============================================ */

    number(value) {

        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {

            return 0;

        }

        return Number(value).toLocaleString("id-ID");

    },

    /* ============================================
       BULAN INDONESIA
    ============================================ */

    namaBulan(value) {

        if (!value) {

            return "";

        }

        const bulan = [

            "Januari",
            "Februari",
            "Maret",
            "April",
            "Mei",
            "Juni",
            "Juli",
            "Agustus",
            "September",
            "Oktober",
            "November",
            "Desember"

        ];

        const data = value.split("-");

        return bulan[
            Number(data[1]) - 1
        ] + " " + data[0];

    },

    /* ============================================
       TOTAL SATU BAGIAN
    ============================================ */

    totalSection(section) {

        if (!this.laporanAktif) {

            return 0;

        }

        return Object.values(

            this.laporanAktif[section]

        ).reduce(

            (total, nilai) =>

                total + Number(nilai),

            0

        );

    },

    /* ============================================
       TOTAL FIELD
    ============================================ */

    totalField(section, key) {

        return this.arsip.reduce(

            (total, item) =>

                total +

                Number(

                    item[section][key]

                ),

            0

        );

    },

    /* ============================================
       SUMMARY
    ============================================ */

    summary(laporan) {

        if (!laporan) {

            return "";

        }

        return `Pada bulan ${this.namaBulan(laporan.bulan)} diterima ${laporan.spdp.spdp} SPDP, ${laporan.tahap1.p21} perkara dinyatakan lengkap (P-21), ${laporan.penuntutan.putusanPn} perkara telah memperoleh putusan Pengadilan Negeri, ${laporan.upayaHukum.pengajuanBanding} pengajuan banding, ${laporan.upayaHukum.pengajuanKasasi} pengajuan kasasi dan dilakukan ${laporan.eksekusi.p48} eksekusi.`;

    },

    /* ============================================
       DETAIL
    ============================================ */

    detail(laporan) {

        alert(

            this.summary(

                laporan

            )

        );

    },

    /* ============================================
       RESET FILTER
    ============================================ */

    resetDashboard() {

        if (

            this.arsip.length

        ) {

            this.bulanDipilih =

                this.arsip[
                    this.arsip.length - 1
                ].bulan;

        }

    },

    /* ============================================
       COPY SUMMARY
    ============================================ */

    async copySummary() {

        if (

            !this.laporanAktif

        ) {

            return;

        }

        try {

            await navigator.clipboard.writeText(

                this.summary(

                    this.laporanAktif

                )

            );

            alert(

                "Ringkasan berhasil disalin."

            );

        }

        catch {

            alert(

                "Clipboard tidak didukung browser."

            );

        }

    }

};