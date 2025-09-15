import {Karyawan} from "./employer.js";

export class Bos extends Karyawan {
    #nama
    #gaji
    #hadir
    constructor(nama, gaji, hadir) {
        super(nama,gaji,hadir);
        this.#nama = nama
        this.#gaji = gaji  
        this.#hadir = hadir
      }
    data(){
        console.log(`Halo nama : ${this.#nama} dan gaji : ${this.#gaji} saya hadir ${this.#hadir}`);
        
    }  
    penghasilan(){
        console.log(`Penghasilan: ${this.#gaji}`);
        console.log(`Hadir : ${this.#hadir}`);
        
        
        if (this.#hadir > 10) {
            console.log(`Pajak 5%`);
            console.log(`Total Gaji :${this.#gaji - this.#gaji * 0.05}`);          
            console.log(`karena kamu rajin kamu dapet bonus gaji : ${this.#gaji - this.#gaji * 0.05 + 500000}`)
        }else if(this.#hadir< 10){
            console.log(`Total Gaji karena kamu kurang rajin jadi ga dapet bonus : ${this.#gaji - this.#gaji * 0.05} `);
            console.log(`karena kamu malas gaji kamu jadi : ${this.#gaji - this.#gaji * 0.05 - 250000}`);
            
        }
                
    }
}