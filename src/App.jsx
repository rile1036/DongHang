import { useEffect, useRef } from "react";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import TopNavigation from "./components/layout/TopNavigation.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import EtaView from "./components/views/EtaView.jsx";
import EquipmentView from "./components/views/EquipmentView.jsx";
import CalculatorView from "./components/views/CalculatorView.jsx";
import SimulatorView from "./components/views/SimulatorView.jsx";
import ExtraView from "./components/views/ExtraView.jsx";
import RateModal from "./components/shared/RateModal.jsx";
import EmptyTemplate from "./components/shared/EmptyTemplate.jsx";

const APP_SCRIPT_URL = `${import.meta.env.BASE_URL}assets/app.js?v=20260827-extra-exp-buff-1`;

export default function App() {
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;
    import(/* @vite-ignore */ APP_SCRIPT_URL).catch((error) => {
      console.error("DongHang TW 앱 초기화 실패", error);
    });
  }, []);

  return (
    <>
      <main className="app-shell">
        <SiteHeader />
        <TopNavigation />
        <EtaView />
        <EquipmentView />
        <CalculatorView />
        <SimulatorView />
        <ExtraView />
        <SiteFooter />
      </main>
      <RateModal />
      <EmptyTemplate />
    </>
  );
}
