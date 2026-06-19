
const { createApp } = Vue;

createApp({

    data() {

        return {

            tab:'dashboard',

            bulanDipilih:'',

            editIndex:-1,

            arsip:[],

            laporan:{
                bulan:'',

                spdp:{
                    spdp:0
                },

                tahap1:{
                    p21:0
                },

                penuntutan:{
                    putusanPn:0
                },

                upayaHukum:{
                    banding:0
                }

            }

        };

    },

    computed:{

        laporanAktif(){

            return this.arsip.find(
                item =>
                    item.bulan ===
                    this.bulanDipilih
            );

        }

    },

    methods:{

        simpanLaporan(){

            const data =
                JSON.parse(
                    JSON.stringify(
                        this.laporan
                    )
                );

            if(this.editIndex >= 0){

                this.arsip.splice(
                    this.editIndex,
                    1,
                    data
                );

            }else{

                this.arsip.push(data);

            }

            this.editIndex = -1;

            this.laporan = {

                bulan:'',

                spdp:{
                    spdp:0
                },

                tahap1:{
                    p21:0
                },

                penuntutan:{
                    putusanPn:0
                },

                upayaHukum:{
                    banding:0
                }

            };

        },

        editLaporan(index){

            this.editIndex = index;

            this.laporan =
                JSON.parse(
                    JSON.stringify(
                        this.arsip[index]
                    )
                );

            this.tab = 'input';

        },

        hapusLaporan(index){

            if(confirm('Hapus laporan?')){

                this.arsip.splice(
                    index,
                    1
                );

            }

        }

    },

    async mounted(){

        const response =
            await fetch(
                'data/bank_data_pidum.json'
            );

        this.arsip =
            await response.json();

        if(this.arsip.length){

            this.bulanDipilih =
                this.arsip[
                    this.arsip.length - 1
                ].bulan;

        }

    }

}).mount('#app');

