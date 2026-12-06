'use client';

import { motion } from 'framer-motion';

export interface AffiliationItem {
    name: string;
    logo: string;
    height?: number;
    url?: string;
}

export interface AffiliationsConfig {
    title: string;
    items: AffiliationItem[];
}

interface AffiliationsProps {
    config: AffiliationsConfig;
}

export default function Affiliations({ config }: AffiliationsProps) {
    if (!config.items || config.items.length === 0) {
        return null;
    }

    return (
        <motion.section
            id="affiliations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="scroll-mt-24 pt-2"
        >
            <h2 className="text-2xl font-serif font-bold text-primary mb-5">
                {config.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-6 sm:gap-x-8 dark:bg-white/95 dark:px-6 dark:py-5 dark:rounded-xl">
                {config.items.map((item) => {
                    const img = (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                            src={item.logo}
                            alt={item.name}
                            title={item.name}
                            style={{ height: `${item.height || 48}px` }}
                            className="w-auto max-w-full object-contain transition-transform duration-200 hover:scale-105"
                        />
                    );

                    if (item.url) {
                        return (
                            <a
                                key={item.name}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={item.name}
                                className="inline-flex items-center"
                            >
                                {img}
                            </a>
                        );
                    }

                    return (
                        <div key={item.name} className="inline-flex items-center">
                            {img}
                        </div>
                    );
                })}
            </div>
        </motion.section>
    );
}
