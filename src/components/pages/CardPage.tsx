'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import {
    ArrowTopRightOnSquareIcon,
    MagnifyingGlassPlusIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import { CardPageConfig } from '@/types/page';

interface LightboxState {
    src: string;
    alt: string;
    caption?: string;
    pdfUrl?: string;
}

const markdownComponents = {
    p: ({ children }: React.ComponentProps<'p'>) => <p className="mb-3 last:mb-0">{children}</p>,
    ul: ({ children }: React.ComponentProps<'ul'>) => <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>,
    ol: ({ children }: React.ComponentProps<'ol'>) => <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>,
    li: ({ children }: React.ComponentProps<'li'>) => <li className="mb-1">{children}</li>,
    a: ({ ...props }) => (
        <a
            {...props}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"
        />
    ),
    blockquote: ({ children }: React.ComponentProps<'blockquote'>) => (
        <blockquote className="border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500">
            {children}
        </blockquote>
    ),
    strong: ({ children }: React.ComponentProps<'strong'>) => <strong className="font-semibold text-primary">{children}</strong>,
    em: ({ children }: React.ComponentProps<'em'>) => <em className="italic">{children}</em>,
    code: ({ children }: React.ComponentProps<'code'>) => (
        <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-[0.95em]">{children}</code>
    ),
};

export default function CardPage({ config, embedded = false }: { config: CardPageConfig; embedded?: boolean }) {
    const [lightbox, setLightbox] = useState<LightboxState | null>(null);

    useEffect(() => {
        if (!lightbox) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setLightbox(null);
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightbox]);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <div className={embedded ? "mb-4" : "mb-8"}>
                    <h1 className={`${embedded ? "text-2xl" : "text-4xl"} font-serif font-bold text-primary mb-4`}>{config.title}</h1>
                    {config.description && (
                        <div className={`${embedded ? "text-base" : "text-lg"} text-neutral-600 dark:text-neutral-500 max-w-2xl leading-relaxed`}>
                            <ReactMarkdown components={markdownComponents}>
                                {config.description}
                            </ReactMarkdown>
                        </div>
                    )}
                </div>

                <div className={`grid ${embedded ? "gap-4" : "gap-6"}`}>
                    {config.items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * index }}
                            className={`bg-white dark:bg-neutral-900 ${item.image || !embedded ? "p-6" : "p-4"} rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800`}
                        >
                            <div className={item.image ? "flex flex-col md:flex-row gap-6 items-start" : ""}>
                                {item.image && (
                                    <div className="w-full md:w-48 flex-shrink-0">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setLightbox({
                                                    src: item.image!,
                                                    alt: item.image_alt || item.title,
                                                    caption: item.image_caption || item.subtitle || item.title,
                                                    pdfUrl: item.image_link,
                                                })
                                            }
                                            aria-label={`View ${item.image_caption || item.title} full size`}
                                            className="group relative block w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white shadow-sm hover:border-accent/70 hover:shadow-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-zoom-in"
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={item.image}
                                                alt={item.image_alt || item.title}
                                                loading="lazy"
                                                className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                                            />
                                            <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/65 px-2 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                                                <MagnifyingGlassPlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span>Zoom</span>
                                            </span>
                                        </button>
                                    </div>
                                )}

                                <div className="flex-grow min-w-0">
                                    <div className="flex justify-between items-start gap-3 mb-2">
                                        <h3 className={`${embedded ? "text-lg" : "text-xl"} font-semibold text-primary`}>{item.title}</h3>
                                        {item.date && (
                                            <span className="text-sm text-neutral-500 font-medium bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded flex-shrink-0">
                                                {item.date}
                                            </span>
                                        )}
                                    </div>
                                    {item.subtitle && (
                                        <p className={`${embedded ? "text-sm" : "text-base"} text-accent font-medium mb-3`}>{item.subtitle}</p>
                                    )}
                                    {item.content && (
                                        <div className={`${embedded ? "text-sm" : "text-base"} text-neutral-600 dark:text-neutral-500 leading-relaxed`}>
                                            <ReactMarkdown components={markdownComponents}>
                                                {item.content}
                                            </ReactMarkdown>
                                        </div>
                                    )}
                                    {item.tags && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {item.tags.map(tag => (
                                                <span key={tag} className="text-xs text-neutral-500 bg-neutral-50 dark:bg-neutral-800/50 px-2 py-1 rounded border border-neutral-100 dark:border-neutral-800">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    {item.links && item.links.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {item.links.map((link) => (
                                                <a
                                                    key={link.url}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 hover:bg-accent hover:text-white transition-colors"
                                                >
                                                    <span>{link.label}</span>
                                                    <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setLightbox(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={lightbox.caption || lightbox.alt}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.2 }}
                            onClick={(event) => event.stopPropagation()}
                            className="relative flex flex-col items-center max-w-4xl w-full"
                        >
                            <div className="flex items-center justify-between w-full mb-3 gap-3 text-white">
                                <p className="text-sm font-medium text-white/90 truncate">
                                    {lightbox.caption || lightbox.alt}
                                </p>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    {lightbox.pdfUrl && (
                                        <a
                                            href={lightbox.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-md bg-white/15 hover:bg-accent px-3 py-1.5 text-xs font-medium text-white transition-colors"
                                        >
                                            <span>Open PDF</span>
                                            <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => setLightbox(null)}
                                        aria-label="Close preview"
                                        className="inline-flex items-center justify-center rounded-md bg-white/15 hover:bg-white/25 p-1.5 text-white transition-colors cursor-pointer"
                                    >
                                        <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={lightbox.src}
                                alt={lightbox.alt}
                                className="max-h-[82vh] w-auto max-w-full rounded-lg shadow-2xl border border-white/15 bg-white"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
