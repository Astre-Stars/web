import type { Route } from "./+types/home";
import {Navbar} from "~/components/navbar/navbar";
import {NatalForm} from "~/components/natal/form/NatalForm";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Astre | Натал" },
        { name: "description", content: "Расчёт матрицы судьбы и натальной карты онлайн." },
    ];
}

export default function Natal() {
    return (
        <>
            <Navbar/>
            <NatalForm />
        </>
    );
}
