// CRUD tb_barang
// CREATE
// READ
// UPDATE
// DELETE

import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// READ (GET) DATA
export const GET = async () => {
  try {
    const barang = await prisma.tb_barang.findMany();

    if (barang.length === 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Data tidak ada",
          data: [],
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Data Barang Berhasil Ditampilkan",
        data: barang,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data",
        error: error.message,
      },
      { status: 500 }
    );
  }
};

// CREATE (POST) DATA
export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();

    // cek kode barang ada atau tidak
    const check = await prisma.tb_barang.findUnique({
      where: {
        kode: body.kode,
      },
    });

    // jika kode barang sudah ada
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message: "Data Barang Gagal Disimpan! (kode barang sudah ada)",
          meta: {
            code: 409,
          },
        },
        { status: 409 }
      );
    }

    // simpan data
    const save = await prisma.tb_barang.create({
      data: {
        kode: body.kode,
        nama: body.nama,
        harga: Number(body.harga),
        stok: Number(body.stok),
        keterangan: body.keterangan ?? "",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Data Barang Berhasil Disimpan",
        data: save,
        meta: {
          code: 201,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyimpan data",
        error: error.message,
      },
      { status: 500 }
    );
  }
};