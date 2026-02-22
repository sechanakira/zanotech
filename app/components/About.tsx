export default function About() {
    return (
        <section className="py-20 px-6 bg-gray-50 dark:bg-slate-900">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Global Reach, Local Expertise</h2>
                    <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300">
                        <p>
                            Zano Technologies is a premier technology consulting firm headquartered in the United Kingdom.
                            We bridge the gap between UK businesses and world-class technical talent.
                        </p>
                        <p>
                            Our development center in <strong>South Africa</strong> allows us to offer you English-speaking,
                            highly skilled developers who operate in a timezone (GMT+2) that aligns perfectly with the UK and Europe.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 mt-4">
                            <li><strong>Cultural Alignment:</strong> Seamless integration with UK teams.</li>
                            <li><strong>Timezone Overlap:</strong> Real-time collaboration throughout the workday.</li>
                            <li><strong>Cost Effective:</strong> Premium talent at competitive rates.</li>
                        </ul>
                    </div>
                </div>
                <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                    {/* Placeholder for an image or map visualization */}
                    <div className="text-center p-8">
                        <h3 className="text-2xl font-bold mb-2">UK &harr; South Africa</h3>
                        <p className="opacity-90">Bridging the distance with code.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
