"use client"
import React, { useState } from 'react'

export default function AddPage() {
  // buat state untuk input angka
  const [angka, setAngka] = useState("");
// buat fungsi untuk isi harga dan stok hanya bisa angka saja
const handleInputAngka=  (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    //regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setAngka(value);
    }

}

  return (
    <>
      <div className="text-xl font-bold">Tambah Data Barang</div>

      {/* area form tambah barang */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="grid grid-rows-2 gap-0">  
        <div>Kode Barang</div>
        <div className="w-full">
          <input type="text" placeholder="Isi Kode Barang" maxLength={100} className="input w-full 
          focus:outline-none border-sky-600 focus:ring-1 focus:ring-sky-700 transition-all duration-200" />
        </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
        <div>Nama Barang</div>
        <div>
          <input type="text" placeholder="Isi Kode Barang" maxLength={100}className="input w-full 
          focus:outline-none border-sky-600 focus:ring-2 focus:ring-sky-700 transition-all duration-200" />
        </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
        <div>Harga Barang</div>
        <div>
          <input type="text" placeholder="Isi Kode Barang" maxLength={100} value={angka} onChange={handleInputAngka} className="input w-full 
          focus:outline-none border-sky-600 focus:ring-2 focus:ring-sky-700 transition-all duration-200" />
        </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
        <div>Stok Barang</div>
        <div>
          <input type="text" placeholder="Isi Kode Barang" maxLength={100} value={angka} onChange={handleInputAngka} className="input w-full 
          focus:outline-none border-sky-600 focus:ring-2 focus:ring-sky-700 transition-all duration-200" />

        </div>
        </div>

        <div className="grid grid-rows-2 gap-0">
        <div>Keterangan Barang</div>
        <div>
          <input type="text" placeholder="Isi Kode Barang" maxLength={100}className="input w-full 
          focus:outline-none border-sky-600 focus:ring-2 focus:ring-sky-700 transition-all duration-200" />
        </div>
      </div>
      </div>

      
      {/* area tombol */}
      <div className="my-5 flex sm:flex-row flex-col  sm:gap-5 gap:3">
        <button className="btn btn-active btn-info sm:w-40 w-full">Simpan</button>
        <button className="btn btn-outline sm:w-40 w-full">Batal</button>
      </div>
    </>
  )
}