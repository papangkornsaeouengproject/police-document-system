'use client';

import { useState, ChangeEvent } from 'react';

interface FormDataType {
  documentName: string;
  documentType: string;
  description: string;
  officer: string;
  file: File | null;
}

export default function UploadPage() {
  const [formData, setFormData] = useState<FormDataType>({
    documentName: '',
    documentType: 'รายงานประจำวัน',
    description: '',
    officer: '',
    file: null,
  });

  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        file,
      }));
    }
  };

  const handleSubmit = async () => {
    setIsUploading(true);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setUploadProgress(i);
    }

    setIsUploading(false);
    setUploadProgress(0);
    // Reset form
    setFormData({
      documentName: '',
      documentType: 'รายงานประจำวัน',
      description: '',
      officer: '',
      file: null,
    });
  };

  const handleReset = () => {
    setFormData({
      documentName: '',
      documentType: 'รายงานประจำวัน',
      description: '',
      officer: '',
      file: null,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-sky-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              📤
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
              มอบฝากเอกสารใหม่
            </h1>
          </div>
          <p className="text-gray-700 text-lg text-center md:text-left">กรอกข้อมูลและอัพโหลดเอกสารลงในระบบ</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
          <div className="space-y-8">
            {/* Document Name */}
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                ชื่อเอกสาร <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="documentName"
                value={formData.documentName}
                onChange={handleInputChange}
                placeholder="เช่น รายงานประจำวัน #245"
                className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 text-lg"
              />
            </div>

            {/* Document Type */}
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                ประเภทเอกสาร <span className="text-red-500">*</span>
              </label>
              <select
                name="documentType"
                value={formData.documentType}
                onChange={handleInputChange}
                className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 text-lg"
              >
                <option value="รายงานประจำวัน">รายงานประจำวัน</option>
                <option value="บันทึกข้อเท็จจริง">บันทึกข้อเท็จจริง</option>
                <option value="หนังสือเวียน">หนังสือเวียน</option>
                <option value="ใบสั่งการ">ใบสั่งการ</option>
                <option value="อื่น ๆ">อื่น ๆ</option>
              </select>
            </div>

            {/* Officer Name */}
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                ชื่อผู้มอบฝาก <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="officer"
                value={formData.officer}
                onChange={handleInputChange}
                placeholder="เช่น ร.ต.สมชาย สมสมัย"
                className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 text-lg"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                รายละเอียด
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="อธิบายเกี่ยวกับเอกสาร..."
                rows={4}
                className="w-full px-5 py-4 border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none text-gray-900 text-lg"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-base font-semibold text-gray-900 mb-3">
                เลือกไฟล์ <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center bg-gradient-to-br from-blue-50 to-sky-50 hover:border-blue-400 hover:bg-gradient-to-br hover:from-blue-100 hover:to-sky-100 transition cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
                />
                <label htmlFor="file-input" className="cursor-pointer">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-sky-600 rounded-2xl flex items-center justify-center text-5xl mb-4 mx-auto shadow-lg">
                    📁
                  </div>
                  <p className="text-gray-900 font-bold text-xl mb-2">
                    {formData.file ? formData.file.name : 'คลิกหรือลาก-วางไฟล์ที่นี่'}
                  </p>
                  <p className="text-gray-600 text-base">
                    ไฟล์ที่รองรับ: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG (ขนาดไม่เกิน 50MB)
                  </p>
                </label>
              </div>
            </div>

            {/* Upload Progress */}
            {isUploading && (
              <div className="bg-gradient-to-r from-blue-50 to-sky-50 p-6 rounded-2xl border-2 border-blue-200">
                <p className="text-base font-bold text-gray-900 mb-3">กำลังอัพโหลด...</p>
                <div className="w-full bg-blue-200 rounded-full h-4 overflow-hidden shadow-inner">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-sky-600 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-base text-gray-700 font-semibold mt-3">{uploadProgress}% เสร็จสิ้น</p>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex flex-col md:flex-row gap-4 pt-8 border-t-2 border-blue-100">
              <button
                onClick={handleSubmit}
                disabled={isUploading}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-500 to-sky-600 text-white rounded-xl hover:shadow-lg disabled:from-gray-400 disabled:to-gray-400 transition transform hover:scale-105 font-bold text-lg"
              >
                ✓ อัพโหลดเอกสาร
              </button>
              <button
                onClick={handleReset}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 rounded-xl hover:shadow-lg transition transform hover:scale-105 font-bold text-lg"
              >
                ✕ ล้างข้อมูล
              </button>
              <a
                href="/documents"
                className="flex-1 px-6 py-4 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl hover:shadow-lg transition transform hover:scale-105 font-bold text-lg text-center"
              >
                ← กลับไป
              </a>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-10 bg-gradient-to-r from-blue-50 to-sky-50 border-l-4 border-blue-500 p-8 rounded-2xl shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-sky-600 rounded-xl flex items-center justify-center text-2xl shadow-md">
              ℹ️
            </div>
            <h3 className="text-xl font-bold text-gray-900">ข้อมูลเพิ่มเติม</h3>
          </div>
          <ul className="text-gray-800 space-y-3 text-base">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>ตรวจสอบให้แน่ใจว่าข้อมูลทั้งหมดถูกต้องก่อนส่ง</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>เอกสารจะต้องผ่านการตรวจสอบของผู้ดูแลระบบก่อน</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>คุณจะได้รับการแจ้งเตือนทาง Email เมื่อสถานะเปลี่ยนแปลง</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">•</span>
              <span>หากมีคำถาม ติดต่อ สารวัต ปรีชา ที่สำนักงานหลัก</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}