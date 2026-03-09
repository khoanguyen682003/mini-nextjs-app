"use client";

import { useState } from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

import ListUser from "./listusers"; // đúng theo yêu cầu ./listusers.tsx

export function MenubarDemo() {
  const [showUsers, setShowUsers] = useState(false);

  return (
    <>
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger
            onClick={() => setShowUsers((prev) => !prev)}
          >
            Users
          </MenubarTrigger>
        </MenubarMenu>
      </Menubar>

      {/* Render ListUser */}
      {showUsers && <ListUser />}
    </>
  );
}

export default MenubarDemo;
