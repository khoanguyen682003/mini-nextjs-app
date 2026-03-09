// page.tsx
"use client";
import React from "react";
import { Avatars } from "../components/ui/avatar-use";
import Commands from "../components/ui/command-use";
import Pagination from "../components/ui/pagination";
import { BookOpen } from "lucide-react";
import { Cards as cardItems } from "../components/ui/card-information";
import { Modal } from "./modal"; // import modal từ file modal.tsx (đặt cùng thư mục)
import { ChevronUp, ChevronDown } from "lucide-react";
import "./globals.css";

export default function Home() {
  // Filter state (managed here)
  const [subjects, setSubjects] = React.useState<string[]>([]);
  const [levels, setLevels] = React.useState<string[]>([]);
  const [durations, setDurations] = React.useState<string[]>([]);
  const [query, setQuery] = React.useState<string>("");
  const [isOpen, setIsOpen] = React.useState(true);
  // count từ pagination
  const [totalFound, setTotalFound] = React.useState<number>(cardItems.length);

  // modal open state
  const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false);

  // Toggle helpers
  function toggleIn(arr: string[], val: string, setter: (v: string[]) => void) {
    if (arr.includes(val)) setter(arr.filter((x) => x !== val));
    else setter([...arr, val]);
  }
  const toggleSubject = (s: string) => toggleIn(subjects, s, setSubjects);
  const toggleLevel = (l: string) => toggleIn(levels, l, setLevels);
  const toggleDuration = (d: string) => toggleIn(durations, d, setDurations);

  return (
    <>
      <div id="header" className="flex bg-white p-5">
        <BookOpen className="text-[#4647EB] ml-10 mt-1.5" />
        <h1 className="bg-gradient-to-r from-[#4647EB] to-[#F5731C] bg-clip-text text-transparent ml-3 font-bold text-2xl">
          Luyện bài tập
        </h1>
        <input
          type="search"
          placeholder="Tìm kiếm bài tập..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`border border-black w-80 pl-10 rounded-xl h-10 ml-80 bg-[#F9F9FA] text-black bg-[url("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22M21%2021l-4.35-4.35%22%2F%3E%3C%2Fsvg%3E")] bg-no-repeat bg-[length:18px_18px] bg-[position:10px_center]`}
        />

        {/* Nút mở modal: thay <a href="./modal.tsx"> bằng onClick */}
        <button
          id="create"
          className="ml-80 mr-5 h-10 flex items-center gap-2 bg-transparent"
          onClick={() => setIsModalOpen(true)}
        >
          <p className="ml-2 -mt-0.5">+</p>
          <p className="-mt-0.5 mr-1">Tạo bài tập</p>
        </button>
        <Avatars id="avatar" className="mt-5" />
      </div>

      <div id="body" className="flex flex-col lg:flex-row mt-5">

        <nav  
          className={`ml-10 -mr-5 mt-4 bg-white p-5 rounded-2xl transition-all duration-300
            w-full md:w-60`}
        >
          {/* Header của vùng Bộ lọc: luôn hiển thị, có mũi tên */}
          <div id="nav"
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setIsOpen((s) => !s)}
            aria-expanded={isOpen}
          >
            <h1 className="font-semibold text-lg">Bộ lọc</h1>
            <div className={`transform transition-transform duration-300 ${isOpen ? "rotate-0" : "-rotate-90"}`}>
              {/* dùng lucide icon (hoặc svg khác) */}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"></path>
              </svg>
            </div>
          </div>

          {/* Phần nội dung lọc — ẩn/hiện mượt, khi ẩn thì chiếm min-height bằng header */}
          <div
            className={`overflow-hidden transition-[max-height,opacity,margin] duration-300 ease-in-out
              ${isOpen ? "max-h-[800px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"}`}
          >
            <div className="pt-2">
              <Commands
                subjects={subjects}
                levels={levels}
                durations={durations}
                toggleSubject={toggleSubject}
                toggleLevel={toggleLevel}
                toggleDuration={toggleDuration}
              />
            </div>
          </div>
        </nav>


        <section className="w-full">
          <p id="found" className="text-2xl mb-5">
            Tìm thấy <b>{totalFound}</b> bài tập
          </p>

          <div className="cards flex-wrap mt-25">
            <Pagination
              subjects={subjects}
              levels={levels}
              durations={durations}
              searchQuery={query} // <-- thêm prop searchQuery
              onTotalChange={(n: number) => setTotalFound(n)}
            />
          </div>
        </section>
      </div>

      {/* Modal component: truyền open/onClose. Nội dung modal có thể thay bằng form bạn muốn */}
  <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
    <div className="w-[500px] bg-white rounded-2xl p-6 shadow-lg mx-auto">
      {/* Header */}
      <h1 className="text-xl font-semibold mb-1 text-gray-900">Tạo bài tập mới</h1>
      <p className="text-sm text-gray-500 mb-6">Điền thông tin để tạo bài tập luyện mới</p>

      {/* Form content */}
      <div className="space-y-4">
        {/* Tiêu đề */}
        <div>
          <label className="block text-sm font-medium mb-1">Tiêu đề</label>
          <input
            placeholder="Nhập tiêu đề bài tập"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block text-sm font-medium mb-1">Mô tả</label>
          <textarea
            placeholder="Mô tả chi tiết bài tập"
            className="w-full border border-gray-300 rounded-md p-2 h-24 resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Loại bài */}
        <div>
          <label className="block text-sm font-medium mb-1">Loại bài</label>
          <select className="w-full border border-gray-300 rounded-md p-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option>Chọn loại bài</option>
            <option>Toán</option>
            <option>Lý</option>
            <option>Hóa</option>
            <option>Tiếng Anh</option>
          </select>
        </div>

        {/* Độ khó */}
        <div>
          <label className="block text-sm font-medium mb-1">Độ khó</label>
          <select className="w-full border border-gray-300 rounded-md p-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option>Chọn độ khó</option>
            <option>Dễ</option>
            <option>Trung bình</option>
            <option>Khó</option>
          </select>
        </div>

        {/* Thời lượng */}
        <div>
          <label className="block text-sm font-medium mb-1">Thời lượng</label>
          <select className="w-full border border-gray-300 rounded-md p-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
            <option>Chọn thời lượng</option>
            <option>5-10 phút</option>
            <option>10-30 phút</option>
            <option> 30 phút</option>
          </select>
        </div>
      </div>

      {/* Footer buttons */}
      <div className="flex justify-end mt-6 gap-2">
        <button
          onClick={() => setIsModalOpen(false)}
          className="rounded-md border text-gray-700 hover:bg-gray-50 transition"
          style={{background:"none", color:"black"}}
        >
          Hủy
        </button>
        <button className="rounded-md text-white hover:bg-blue-700 transition" style={{background:"#4346EF"}}>
          Tạo bài tập
        </button>
      </div>
    </div>
  </Modal>

    </>
  );
}
