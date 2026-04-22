import { motion } from "framer-motion";
import heroImage from './hero.png';
import { Button } from '../utils/Button';

interface NewsItem {
    id: number;
    title: string;
    date: string;
    description: string;
    isFresh?: boolean;
}

export function Hero() {
    const news: NewsItem[] = [
        {
            id: 1,
            title: "Platform Update v2.4",
            date: "Oct 24, 2023",
            description: "We've introduced new automation tools to speed up your workflow by 40%.",
            isFresh: true,
        },
        {
            id: 2,
            title: "New Team Members",
            date: "Oct 22, 2023",
            description: "Welcome our 5 new developers joining the core infrastructure team.",
        },
        {
            id: 3,
            title: "Scheduled Maintenance",
            date: "Oct 20, 2023",
            description: "The dashboard will be offline for 2 hours this Sunday for optimization.",
        },
        {
            id: 4,
            title: "Community Spotlight",
            date: "Oct 18, 2023",
            description: "Read about how 'TechCorp' used our platform to scale their user base.",
        },
        {
            id: 5,
            title: "Community Spotlight",
            date: "Oct 18, 2023",
            description: "Read about how 'TechCorp' used our platform to scale their user base.",
        },
    ];

    return (
        <section className="relative max-w-7xl mx-auto px-4 pt-8 pb-12 mt-14"> {/* Подняли выше за счет pt-8 */}
            <div className="flex flex-col lg:flex-row gap-12 items-center">

                {/* Левая часть: Логотип */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:flex-1 w-full flex justify-center p-8 flex-col"
                >
                    <img
                        src={heroImage}
                        alt="Hero Logo"
                        className="w-full max-w-xl object-contain h-auto opacity-90"
                    />

                    <div className="flex justify-end me-10">
                        <Button
                            className=""
                            href="https://t.me/astrodreamw"
                        >
                            Telegram канал
                        </Button>
                    </div>
                </motion.div>

                {/* Правая часть: Новости (30%) */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full lg:w-[30%] flex-shrink-0"
                >
                    <div className="mr-14 flex items-center justify-between mb-8 border-b border-gray-800/50 pb-4">
                        <h2 className="text-lg font-bold text-white tracking-widest">Latest</h2>
                        <button className="text-xs text-gray-500 hover:text-blue-400 transition-colors cursor-pointer font-bold">
                            View all
                        </button>
                    </div>

                    {/* Контейнер: скролл работает, полоса скрыта */}
                    <div className="mr-14 space-y-8 max-h-[450px] overflow-y-auto no-scrollbar pt-2">
                        {news.map((item) => (
                            <NewsCard key={item.id} item={item} />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function NewsCard({ item }: { item: NewsItem }) {
    if (item.isFresh) {
        return (
            <div className="group cursor-pointer transition-all">
            <div className="relative rounded-2xl bg-blue-600/5 shadow-[0_0_20px_rgba(59,130,246,0.08)]">
                <span className="absolute -top-1 right-2 bg-blue-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full z-10">
          NEW
        </span>
                <div className="mb-1">
                    <h3 className="font-bold text-blue-400 text-sm leading-tight">{item.title}</h3>
                    <span className="text-[9px] text-blue-300/50 font-mono">{item.date}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{item.description}</p>
            </div>
            </div>
        );
    }

    return (
        <div className="group cursor-pointer transition-all">
            <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-semibold text-gray-200 text-sm group-hover:text-white transition-colors">
                    {item.title}
                </h3>
                <span className="text-[9px] text-gray-600 font-mono">{item.date}</span>
            </div>
            <p className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors leading-relaxed line-clamp-2">
                {item.description}
            </p>
        </div>
    );
}