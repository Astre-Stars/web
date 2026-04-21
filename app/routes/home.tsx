import type { Route } from "./+types/home";
import {Navbar} from "~/components/navbar/navbar";
import {Hero} from "~/components/hero/hero";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Astre" },
    { name: "description", content: "Расчёт матрицы судьбы и натальной карты онлайн." },
  ];
}

export default function Home() {
  return (
      <>
        <Navbar/>
        <Hero/>
      </>
  );
}
