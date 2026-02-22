import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative w-full py-20 md:py-32 bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 tracking-tight">
                    <span className="text-primary">Zano Technologies</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                    Igniting digital transformation with expert Strategic Technology Consulting.
                    We build scalable, high-performance solutions for the modern web.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/careers"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary hover:bg-teal-700 transition-colors rounded-full shadow-lg hover:shadow-xl"
                    >
                        Join Our Team
                    </Link>
                    <a
                        href="mailto:info@zanotech.io"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary bg-white border border-primary hover:bg-gray-50 transition-colors rounded-full"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </section>
    );
}
