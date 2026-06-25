/* =====================================================
    js/dashboard.js
===================================================== */

const dashboardComputed = {

    laporanAktif() {

        return this.arsip.find(

            item =>

            item.bulan === this.bulanDipilih

        ) || null;

    },

    dashboardCards() {

        if (!this.laporanAktif) {

            return [];

        }

        return [

            {

                title: 'SPDP',

                value: this.laporanAktif.spdp.spdp|| 0,

                icon: 'bi-folder-fill'

            },

            {

                title: 'P-21',

                value: this.laporanAktif.tahap1.p21|| 0,

                icon: 'bi-check-circle-fill'

            },

            {

                title: 'Putusan PN',

                value: this.laporanAktif.penuntutan.putusanPn|| 0,

                icon: 'bi-bank2'

            },

            {

                title: 'Banding',

                value: this.laporanAktif.upayaHukum.pengajuanBanding || 0,

                icon: 'bi-arrow-repeat'

            }

        ];

    },

    totalSPDP() {

        return this.arsip.reduce(

            (t, item) =>

                t + Number(item.spdp.spdp),

            0

        );

    },

    totalP21() {

        return this.arsip.reduce(

            (t, item) =>

                t + Number(item.tahap1.p21),

            0

        );

    },

    totalPutusanPN() {

        return this.arsip.reduce(

            (t, item) =>

                t + Number(item.penuntutan.putusanPn),

            0

        );

    },

    totalBanding() {

        return this.arsip.reduce(

            (t, item) =>

                t + Number(item.upayaHukum.pengajuanBanding),

            0

        );

    },

    statistikTahunan() {

        const hasil = {};

        this.arsip.forEach(item => {

            if (!hasil[item.tahun]) {

                hasil[item.tahun] = {

                    spdp: 0,

                    p21: 0,

                    putusanPn: 0,

                    banding: 0

                };

            }

            hasil[item.tahun].spdp += Number(item.spdp.spdp);

            hasil[item.tahun].p21 += Number(item.tahap1.p21);

            hasil[item.tahun].putusanPn += Number(item.penuntutan.putusanPn);

            hasil[item.tahun].banding += Number(item.upayaHukum.pengajuanBanding);

        });

        return hasil;

    }

};