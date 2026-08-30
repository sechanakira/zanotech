import Link from 'next/link';

export default function Hero() {
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative w-full py-20 md:py-32 bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-center"
        >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <p className="text-sm md:text-base font-semibold uppercase tracking-wider text-primary mb-4">
                    Nearshore software development · UK &amp; Western Europe
                </p>
                <h1
                    id="hero-heading"
                    className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 tracking-tight"
                >
                    Nearshore Software Teams in South Africa for UK, Irish &amp; European Businesses
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                    <strong className="text-foreground">Zano Technologies</strong> builds dedicated,
                    English-speaking engineering teams across South Africa and Southern Africa —
                    including Zimbabwe — that work your business hours in a GMT+2 time zone.
                    Nearshore quality and cost savings, without the offshore friction.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="mailto:info@zanotech.io?subject=Nearshoring%20enquiry"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary hover:bg-teal-700 transition-colors rounded-full shadow-lg hover:shadow-xl"
                    >
                        Book a nearshoring consultation
                    </a>
                    <Link
                        href="/careers"
                        className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary bg-white border border-primary hover:bg-gray-50 transition-colors rounded-full"
                    >
                        Join our team
                    </Link>
                </div>
            </div>
        </section>
    );
}
