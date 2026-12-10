import { Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SocialShareButtons from "./SocialShareButtons";

const BlogMobileShare = ({title, summary, contentType = "article"}) => {
    const [isOpen, setIsOpen] = useState(false);
    const shareRef = useRef(null);
    const panelId = `mobile-${contentType}-share`;

    useEffect(() => {
        if (!isOpen) return undefined;

        const closeOnOutsidePointer = (event) => {
            if (!shareRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("pointerdown", closeOnOutsidePointer);

        return () => {
            document.removeEventListener("pointerdown", closeOnOutsidePointer);
        };
    }, [isOpen]);

    return (
        <div ref={shareRef} className="print-hidden fixed bottom-[calc(12rem+env(safe-area-inset-bottom))] right-4 z-[110] lg:hidden md:bottom-[calc(8rem+env(safe-area-inset-bottom))]">
            {isOpen && (
                <div
                    id={panelId}
                    className="mb-3 rounded-sm border border-border bg-background p-3 shadow-xl"
                >
                    <SocialShareButtons
                        title={title}
                        summary={summary}
                        url={window.location.href}
                        grid
                        contentType={contentType}
                    />
                </div>
            )}
            <button
                type="button"
                aria-label={isOpen ? "Close share options" : `Share this ${contentType}`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
                <Share2 aria-hidden="true" className="h-5 w-5" />
            </button>
        </div>
    );
};

export default BlogMobileShare;
