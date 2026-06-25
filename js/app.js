const { createApp } = Vue;

createApp({

    data() {

        return {

            tab: 'dashboard',

            inputTab: 'spdp',

            arsip: [],

            bulanDipilih: '',

            editIndex: -1,

            schema: FORM_SCHEMA,

            laporan: {}

        };

    },

    computed: {

        ...dashboardComputed

    },

methods:{

    ...importExportMethods,

    ...helperMethods,

    formBaru(){

        this.laporan = {

            id:Date.now(),

            tahun:new Date().getFullYear(),

            bulan:'',

            spdp:{
                spdp:0,
                p16:0,
                p17:0,
                pengembalianSpdp:0,
                sp3:0
            },

            tahap1:{
                berkasTahap1:0,
                p18:0,
                p19:0,
                p20:0,
                p21:0,
                p21a:0,
                pengembalianBerkas:0,
                sp3TahapBerkas:0
            },

            penuntutan:{
                tahap2:0,
                p16a:0,
                ba4:0,
                ba5:0,
                t7:0,
                p26:0,
                p29:0,
                p30:0,
                p33:0,
                p41:0,
                p42:0,
                putusanPn:0
            },

            upayaHukum:{
                pengajuanBanding:0,
                putusanBanding:0,
                pengajuanKasasi:0,
                putusanKasasi:0
            },

            eksekusi:{
                p48:0,
                ba17:0,
                denda:0,
                biayaPerkara:0
            },

            catatan:''

        };

    }

},

    mounted() {

        this.formBaru();

        this.loadData();

    }

}).mount('#app');