import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Calendar, Settings } from "lucide-react";
import { Button } from "../../utils/Button";

export function NatalForm() {
    const [formData, setFormData] = useState({
        city: "",
        hours: "12",
        minutes: "00",
        date: "",
        coords: null
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bgLoaded, setBgLoaded] = useState(false);

    // @ts-ignore
    const handleCalculate = (e) => {
        e.preventDefault();
        console.log("Отправка на сервер:", formData);
        alert("Данные отправлены! Проверь консоль.");
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#111827] overflow-hidden p-4">

            {/* Фоновая картинка с отложенной загрузкой */}
            <img
                src="https://abrakadabra.fun/uploads/posts/2022-01/1642496377_1-abrakadabra-fun-p-oboi-zvezdnogo-neba-1.jpg"
                alt="background"
                loading="lazy"
                onLoad={() => setBgLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 opacity-20 ${
                    bgLoaded ? "opacity-30" : "opacity-0"
                }`}
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-md bg-[#1f2937]/80 backdrop-blur-md p-8 rounded-3xl border border-gray-700 shadow-2xl"
            >
                <h2 className="text-2xl font-bold text-white mb-6 text-center">Расчет карты</h2>

                <form className="space-y-5" onSubmit={handleCalculate}>

                    {/* Город (Select2 style) */}
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400 ml-1 flex items-center gap-1">
                            <MapPin size={12} /> Место рождения
                        </label>
                        <select
                            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                            onChange={(e) => {
                                if (e.target.value === "manual") setIsModalOpen(true);
                                else setFormData({ ...formData, city: e.target.value });
                            }}
                        >
                            <option value="">Выберите город...</option>
                            <option value="manual" className="text-blue-400 font-bold">📍 Ввести координаты вручную</option>
                            <option value="moscow">Москва</option>
                            <option value="kharkiv">Харьков</option>
                            {/* Тут будет твой маппинг данных с сервера */}
                        </select>
                    </div>

                    {/* Время (2 колонки) */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 ml-1 flex items-center gap-1">
                                <Clock size={12} /> Часы
                            </label>
                            <select
                                className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2 text-gray-200"
                                value={formData.hours}
                                onChange={(e) => setFormData({...formData, hours: e.target.value})}
                            >
                                {[...Array(24)].map((_, i) => (
                                    <option key={i} value={i}>{i < 10 ? `0${i}` : i}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400 ml-1">Минуты</label>
                            <select
                                className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-2 text-gray-200"
                                value={formData.minutes}
                                onChange={(e) => setFormData({...formData, minutes: e.target.value})}
                            >
                                {[...Array(60)].map((_, i) => (
                                    <option key={i} value={i}>{i < 10 ? `0${i}` : i}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Дата рождения */}
                    <div className="space-y-1">
                        <label className="text-xs text-gray-400 ml-1 flex items-center gap-1">
                            <Calendar size={12} /> Дата рождения
                        </label>
                        <input
                            type="date"
                            className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-400 [color-scheme:dark]"
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>

                    {/* Кнопка */}
                    <div className="flex justify-center pt-2">
                        <Button className="w-full">Рассчитать</Button>
                    </div>
                </form>
            </motion.div>

            {/* Модалка координат */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-[#1f2937] border border-gray-700 p-6 rounded-2xl w-full max-w-xs shadow-2xl"
                        >
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <Settings size={18} className="text-blue-400" /> Координаты
                            </h3>
                            <div className="space-y-4">
                                <input placeholder="Широта (напр. 55.75)" className="w-full bg-[#111827] border border-gray-700 p-2 rounded-lg text-white" />
                                <input placeholder="Долгота (напр. 37.61)" className="w-full bg-[#111827] border border-gray-700 p-2 rounded-lg text-white" />
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="w-full bg-blue-500 text-white py-2 rounded-xl font-bold hover:bg-blue-600 transition-colors"
                                >
                                    Сохранить
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}