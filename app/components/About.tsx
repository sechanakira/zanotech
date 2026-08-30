export default function About() {
    return (
        <section
            aria-labelledby="about-heading"
            className="py-20 px-6 bg-gray-50 dark:bg-slate-900"
        >
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2
                        id="about-heading"
                        className="text-3xl md:text-4xl font-bold mb-6 text-foreground"
                    >
                        Why nearshore to South Africa and Southern Africa?
                    </h2>
                    <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300">
                        <p>
                            Zano Technologies is a technology consultancy headquartered in the
                            United Kingdom. We connect businesses in the UK, Ireland and Western
                            Europe with world-class engineering talent across English-speaking
                            Southern Africa.
                        </p>
                        <p>
                            Our delivery centres in <strong>South Africa</strong> and{" "}
                            <strong>Zimbabwe</strong> give you senior, English-speaking developers
                            who work in a time zone (GMT+2 / SAST) that overlaps the full working
                            day in London, Dublin, Amsterdam, Berlin and Paris — so this is true
                            nearshoring, not offshore.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 mt-4">
                            <li>
                                <strong>Same working day:</strong> 8+ hours of live overlap with UK,
                                Irish and Western European teams — no overnight handoffs.
                            </li>
                            <li>
                                <strong>Fluent English &amp; cultural fit:</strong> Commonwealth
                                business culture and English as a first working language.
                            </li>
                            <li>
                                <strong>Cost effective:</strong> Senior engineers at 40–60% of UK and
                                Eurozone day rates.
                            </li>
                            <li>
                                <strong>GDPR &amp; UK GDPR aligned:</strong> South Africa&apos;s POPIA
                                framework maps closely to European data-protection law.
                            </li>
                            <li>
                                <strong>Deep talent pool:</strong> Cape Town, Johannesburg, Pretoria,
                                Durban and Harare produce thousands of computer-science graduates a
                                year.
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                    <div className="text-center p-8">
                        <p className="text-2xl font-bold mb-2">UK &amp; Europe &harr; Southern Africa</p>
                        <p className="opacity-90">
                            One time zone. One working day. Bridging the distance with code.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
