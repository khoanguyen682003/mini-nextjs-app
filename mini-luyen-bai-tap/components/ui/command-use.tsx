// components/ui/command-use.tsx
"use client";
import React from "react";
import { Command, CommandList, CommandGroup } from "./command";
import { Checkbox } from "@/components/ui/checkbox";

type Props = {
  subjects: string[];
  levels: string[];
  durations: string[];
  toggleSubject: (s: string) => void;
  toggleLevel: (l: string) => void;
  toggleDuration: (d: string) => void;
};

export function Commands({
  subjects,
  levels,
  durations,
  toggleSubject,
  toggleLevel,
  toggleDuration,
}: Props) {
  return (
    <>
      <Command id="table" className="h-100">
        <CommandList>
          <CommandGroup heading="Loại bài">
            <label className="flex items-center cursor-pointer">
              <Checkbox checked={subjects.includes("Toán")} onCheckedChange={() => toggleSubject("Toán")} className="bg-none" />
              <p className="ml-2">Toán </p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={subjects.includes("Lý")} onCheckedChange={() => toggleSubject("Lý")} className="bg-none" />
              <p className="ml-2">Lý</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={subjects.includes("Hoá")} onCheckedChange={() => toggleSubject("Hoá")} className="bg-none" />
              <p className="ml-2">Hoá</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={subjects.includes("Tiếng Anh")} onCheckedChange={() => toggleSubject("Tiếng Anh")} className="bg-none" />
              <p className="ml-2">Tiếng Anh</p>
            </label>
          </CommandGroup>

          <CommandGroup heading="Độ khó">
            <label className="flex items-center cursor-pointer">
              <Checkbox checked={levels.includes("Dễ")} onCheckedChange={() => toggleLevel("Dễ")} className="bg-none" />
              <p className="ml-2">Dễ</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={levels.includes("Trung bình")} onCheckedChange={() => toggleLevel("Trung bình")} className="bg-none" />
              <p className="ml-2">Trung bình</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={levels.includes("Khó")} onCheckedChange={() => toggleLevel("Khó")} className="bg-none" />
              <p className="ml-2">Khó</p>
            </label>
          </CommandGroup>

          <CommandGroup heading="Thời lượng">
            <label className="flex items-center cursor-pointer">
              <Checkbox checked={durations.includes("5 - 10 phút")} onCheckedChange={() => toggleDuration("5 - 10 phút")} className="bg-none" />
              <p className="ml-2">5 - 10 phút</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={durations.includes("10 - 30 phút")} onCheckedChange={() => toggleDuration("10 - 30 phút")} className="bg-none" />
              <p className="ml-2">10 - 30 phút</p>
            </label>
            <label className="flex items-center cursor-pointer mt-2">
              <Checkbox checked={durations.includes("- hơn 30 phút")} onCheckedChange={() => toggleDuration("- hơn 30 phút")} className="bg-none" />
              <p className="ml-2">- hơn 30 phút</p>
            </label>
          </CommandGroup>
        </CommandList>
      </Command>
    </>
  );
}

export default Commands;
