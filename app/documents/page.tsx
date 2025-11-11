'use client';

import { useState } from 'react';

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const documents = [
    {
      id: 1,
      name: 'เอกสารประเมิน #245',
      date: '2025-11-10',
      officer: 'ร.ต.สมชาย',
      type: 'รายงานประจำวัน',
      status: 'อนุมัติแล้ว',
      size: '2.4 MB',
    },
    {
      id: 2,
      name: 'บันทึกข้อเท็จจริง เหตุ 245/65',
      date: '2025-11-09',
      officer: 'ร.ต.สมศรี',
      type: 'บันทึกข้อเท็จจริง',
      status: 'อนุมัติแล้ว',
      size: '1.8 MB',
    },
    {
      id: 3,
      name: 'หนังสือเวียนกำหนดกิจกรรม',
      date: '2025-11-08',
      officer: 'ร.ต.สมหญิง',
      type: 'หนังสือเวียน',
      status: 'รออนุมัติ',
      size: '0.9 MB',
    },
    {
      id: 4,
      name: 'รายงานจำนวนคนเสียชีวิต',
      date: '2025-11-07',
      officer: 'ร.ต.วินัย',
      type: 'รายงานประจำวัน',
      status: 'อนุมัติแล้ว',
      size: '3.2 MB',
    },
    {
      id: 5,
      name: 'ใบสั่งการปฏิบัติงาน',
      date: '2025-11-06',
      officer: 'ร.ต.สมศรี',
      type: 'บันทึกข้อเท็จจริง',
      status: 'ปฏิเสธ',
      size: '1.1 MB',
    },
  ];

  const getStatusColor = (status: 'อนุมัติแล้ว' | 'รออนุมัติ' | 'ปฏิเสธ' | string) => {
    switch (status) {
      case 'อนุมัติแล้ว':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'รออนุมัติ':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'ปฏิเสธ':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-sky-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              📋
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
              รายการเอกสารทั้งหมด
            </h1>
          </div>
          <p className="text-gray-700 text-lg text-center md:text-left">ค้นหาและจัดการเอกสารในระบบ</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">🔍 ค้นหา</label>
              <input
                type="text"
                placeholder="ชื่อเอกสาร, ผู้มอบฝาก..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
              />
            </div>
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">📊 สถานะ</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
              >
                <option value="all">ทั้งหมด</option>
                <option value="approved">อนุมัติแล้ว</option>
                <option value="pending">รออนุมัติ</option>
                <option value="rejected">ปฏิเสธ</option>
              </select>
            </div>
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">⬇️ เรียงตาม</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-5 py-3 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900"
              >
                <option value="recent">ล่าสุดก่อน</option>
                <option value="oldest">เก่าสุดก่อน</option>
                <option value="name">ชื่อ (ก-ฮ)</option>
                <option value="size">ขนาดใหญ่สุด</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-sky-600 text-white rounded-xl hover:shadow-lg transition transform hover:scale-105 font-semibold">
              🔍 ค้นหา
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 rounded-xl hover:shadow-lg transition transform hover:scale-105 font-semibold">
              🔄 รีเซ็ต
            </button>
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-500 via-blue-600 to-sky-600 text-white">
                <tr>
                  <th className="px-6 py-5 text-left font-bold text-lg">#</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">ชื่อเอกสาร</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">ประเภท</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">ผู้มอบฝาก</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">วันที่</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">สถานะ</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">ขนาด</th>
                  <th className="px-6 py-5 text-left font-bold text-lg">การกระทำ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent transition-all duration-200">
                    <td className="px-6 py-5 text-gray-800 font-semibold text-lg">{doc.id}</td>
                    <td className="px-6 py-5 text-gray-900 font-bold">{doc.name}</td>
                    <td className="px-6 py-5">
                      <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-sky-100 text-blue-900 rounded-full text-sm font-semibold">
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-gray-700 font-medium">{doc.officer}</td>
                    <td className="px-6 py-5 text-gray-700 font-medium">{doc.date}</td>
                    <td className="px-6 py-5">
                      <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-gray-700 font-medium">{doc.size}</td>
                    <td className="px-6 py-5">
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-md text-sm transition transform hover:scale-105 font-semibold">
                          👁️ ดู
                        </button>
                        <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-md text-sm transition transform hover:scale-105 font-semibold">
                          📥 ดาวน์โหลด
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-3 mt-10">
          <button className="px-5 py-3 border-2 border-blue-200 text-gray-700 rounded-xl hover:bg-blue-50 transition font-semibold">
            ← ก่อนหน้า
          </button>
          <button className="px-5 py-3 bg-gradient-to-r from-blue-500 to-sky-600 text-white rounded-xl shadow-lg font-bold">
            1
          </button>
          <button className="px-5 py-3 border-2 border-blue-200 text-gray-700 rounded-xl hover:bg-blue-50 transition font-semibold">
            2
          </button>
          <button className="px-5 py-3 border-2 border-blue-200 text-gray-700 rounded-xl hover:bg-blue-50 transition font-semibold">
            3
          </button>
          <button className="px-5 py-3 border-2 border-blue-200 text-gray-700 rounded-xl hover:bg-blue-50 transition font-semibold">
            ถัดไป →
          </button>
        </div>
      </div>
    </div>
  );
}