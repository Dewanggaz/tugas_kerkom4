export class Karyawan {
    #nama;
    #gaji;
    #hadir
    constructor(nama, gaji, hadir) {
        // this.#nama = nama
        // this.#gaji = gaji
        if (this.constructor === Karyawan) {
            throw new Error("cek lagii");
            
        }else{
            this.#nama = nama;
            this.#gaji = gaji
            this.#hadir = hadir
        }
    }

    data(){
        throw new Error("cek lagi datanya");
        
    }

    penghasilan(){
        throw new Error("cek lagi di bagian pengahsilan");
    }

}

// export class Anggota extends Karyawan {
//     #nama
//     #gaji
//     constructor(nama,gaji){
//         super(nama,gaji)
//         this.#nama = nama 
//         this.#gaji = gaji
//     }

//     data(){
        
      
        
//     }
// }
