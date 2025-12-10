import React, { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";
import { Header } from "@/components/header";
import {  Edit } from "lucide-react";

const fakultasList = [
	{
		kode: "STBA",
		nama: "Sekolah Tinggi Bahasa Asing",
		status: "aktif",
		prodi: [
			{ kode: "BI-D1", nama: "Bahasa Inggris", jenjang: "D1", format_nim: "246~YY~331~NMR4~", batas: "5/2", na: true },
			{ kode: "BI-D3", nama: "BAHASA INGGRIS", jenjang: "D3", format_nim: "246~YY~333~NMR4~", batas: "10/2", na: true },
			{ kode: "BI-S1", nama: "SASTRA INGGRIS", jenjang: "S1", format_nim: "246~YY~334~NMR4~", batas: "14/2", na: true },
			{ kode: "BJ-D1", nama: "Bahasa Jepang", jenjang: "D1", format_nim: "246~YY~441~NMR4~", batas: "5/2", na: true },
			{ kode: "BJ-D3", nama: "BAHASA JEPANG", jenjang: "D3", format_nim: "246~YY~443~NMR4~", batas: "10/2", na: true },
		],
	},
	{
		kode: "STMIK",
		nama: "Sekolah Tinggi Manajemen Informatika dan Komputer",
		status: "aktif",
		prodi: [],
	},
];

export default function Index() {
	const [selectedFakultas, setSelectedFakultas] = useState(fakultasList[0]);

	return (
		<>
			<Head title="Fakultas - Program Studi" />
			<div className="w-full">
				<Header title="Fakultas - Program Studi" subtitle="Kelola data Fakultas dan Program Studi dengan mudah." />
				<div className="flex flex-col md:flex-row gap-6 p-6">
					{/* Kiri: Daftar Fakultas */}
					<div className="md:w-1/3 w-full bg-white rounded-lg shadow p-4">
						<div className="flex gap-2 mb-4">
							<button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold">Tambah Fakultas</button>

						</div>
						<table className="w-full text-sm">
							<thead>
								<tr className="text-left text-gray-600 border-b">
									<th className="py-1">Kode</th>
									<th>Fakultas</th>
									<th>NA</th>
								</tr>
							</thead>
							<tbody>
								{fakultasList.map((f) => (
									<tr
										key={f.kode}
										className={`hover:bg-blue-50 cursor-pointer ${selectedFakultas.kode === f.kode ? "border-l-4 border-blue-600 bg-blue-50" : ""}`}
										onClick={() => setSelectedFakultas(f)}
									>
										<td className="text-center py-1 align-center px-2">
                                            <Edit size={18}/>
                                        </td>
										<td className="align-top">
											<span className="inline-flex items-center gap-1">
												{/* <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="inline-block text-blue-600">
													<path d="M2 12V2h10v10H2zm2-2h6V4H4v6z" />
												</svg> */}
												<span className="text-blue-600 ">{f.nama } ({f.kode})</span>
											</span>
										</td>
										<td className="align-top">
											{f.status === "aktif" && <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">Aktif</span>}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Kanan: Tabel Prodi */}
					<div className="md:w-2/3 w-full bg-white rounded-lg shadow p-4 overflow-x-auto">
						<div className="font-semibold text-lg mb-2">
                            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold ">Tambah Prodi</button> <br />
							{selectedFakultas.kode} <span className="ml-2">{selectedFakultas.nama}</span>
						</div>
						<table className="w-full text-sm border">
							<thead>
								<tr className="bg-gray-100 text-gray-700">
									<th className="py-2 px-2" >Kode</th>
									<th>Program Studi</th>
									<th>Jenjang</th>
									<th>Format NIM</th>
									<th>Batas Studi</th>
									<th>NA</th>
								</tr>
							</thead>
							<tbody>
								{selectedFakultas.prodi.length === 0 ? (
									<tr>
										<td colSpan={6} className="text-center py-4 text-gray-400">
											Belum ada program studi
										</td>
									</tr>
								) : (
									selectedFakultas.prodi.map((p) => (
										<tr key={p.kode} className="border-b hover:bg-blue-50 text-center">
                                            <td className="">
                                                <div className="flex gap-2">
                                                    <Edit size={16}/>
                                                {p.kode}
                                                </div>
                                                </td>
											<td className="">
												{p.nama}
											</td>
											<td className="">{p.jenjang}</td>
											<td className="">{p.format_nim}</td>
											<td className="">{p.batas}</td>
											<td className="">
												{p.na && (
													<img
														src="/icons/active.svg"
														alt="Aktif"
														className="w-5 h-5 inline"
														onError={(e) => (e.currentTarget.style.display = "none")}
													/>
												)}
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</>
	);
}

Index.layout = (page: React.ReactNode) => <AppLayout children={page} />;
