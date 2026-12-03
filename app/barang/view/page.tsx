"use client"

import axios from 'axios';
import Link from 'next/link';
import { text } from 'node:stream/consumers';
import React, { useEffect, useState } from 'react'

// buat interface untuk field dan dta type

interface Barang {
  id: number,
  kode: string,
  nama: string,
  harga: number,
  stok: number
}

export default function ViewPage() {
  // buat usestate untuk menyimpan data API barang (GET)
  // formula
  // barang >> output
  // setBarang >> input
  const [barang, setBarang] = useState<Barang[]>([]);

  // buat useEffect
  useEffect(() => {
  // buat arrow function untuk ambil data barang
  const getBarang = async () => {
    // tampilkan API (GET) barang
    const response = await axios.get("http://localhost:3000/api/barang");
    //  tampilkan output dalam console
    // console.log(response.data.data);
    // simpan kedalam state setBarang
    setBarang(response.data.data)
  };
  
      //  panggil fungsi getBarang
  getBarang();
  },[]);

  // buat fungsi format rupiah
  const FormatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      // style: "currency",
      // currency: "IDR",
    }).format(angka);
  };

  return ( 
  <> 

  <div className="px-1 py-2"></div>
  <div className="text-xl font-bold">Tampil Data Barang</div>
  
  {/* {buat tombol tambah data} */}
  <div className="my-5 lg:text-right md:text-left sm:text-right text-center">
    {/* <a href="add"className="btn btn-active btn-success text-white">Tambah Data</a> */}
    <Link href="add"className="btn btn-active btn-success text-white sm:w-auto">Tambah Data</Link>
  </div>

  <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr  className="text-slate-700 text-center border border-rose-800">
        <th className="border border-rose-800">Kode</th>
        <th className="border border-rose-800">Nama</th>
        <th className="border border-rose-800">Harga (Rp)</th>
        <th className="border border-rose-800">Stok</th>
      </tr>
    </thead>
    <tbody>
    {/* tampilkan data barang dari state setBarang */}
    {barang.map((item)=>(
      <tr key={item.id} className="hover:bg-amber-500" text-center>
        <td className="text-center w-[5%]">{item.kode}</td>
        <td className="w-[50%]">{item.nama}</td>
        <td className="text-right w-[10%]">{FormatRupiah(item.harga)}</td>
        <td className="text-justify w-[10%]">{item.stok}</td>
      </tr>
    ))}
      
    </tbody>
  </table>
</div>

  
  </>
  );
 
}