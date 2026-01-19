import { Outlet } from "react-router-dom";
import Header from "./app/components/Header";
import CategoryBar from "./app/components/CategoryBar";
import "./App.css";

export default function App() {
  return (
    <>
      <Header />
      <CategoryBar categories={["Tecnología", "Audio", "Computación", "Monitores"]} />
      <Outlet />
    </>
  );
}