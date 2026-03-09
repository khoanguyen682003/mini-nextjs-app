"use client";
import Image from "next/image";
import styles from "./page.css";
import { useState } from 'react';
import ControlPanel from '../components/controlpanel.jsx';
import Content from '../components/content.jsx';
export default function Home() {
  const [contrast, setContrast] = useState(false);

  return (
    <>
      <ControlPanel contrast={contrast} setContrast={setContrast} />
      <Content/>
    </>
  );
}
