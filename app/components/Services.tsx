/* eslint-disable @next/next/no-img-element */
export default function Services() {
    const techs = [
        { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
        { name: "Kotlin", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "Golang", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
        { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
        { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
        { name: "Micronaut", icon: "https://github.com/micronaut-projects.png" }, // Official GitHub avatar as reliable source
        { name: "Quarkus", icon: "https://design.jboss.org/quarkus/logo/final/SVG/quarkus_icon_rgb_default.svg" },
        { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" }, // Using standard Angular
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    ];

    // Note: Using Devicon or official URLs for better quality than simple monochrome icons sometimes. 
    // Let's settle on a cohesive style. Simple Icons is great for monochrome but "actual logos" usually implies color.
    // Devicon offers colored SVGs.
    // Micronaut might need a specific URL. 

    // Let's try to use consistent sized img tags.

    const engagementModels = [
        {
            title: "Dedicated nearshore teams",
            body: "A full cross-functional squad in South Africa or Zimbabwe, managed by you or by us, working your sprint cadence.",
        },
        {
            title: "Staff augmentation",
            body: "Drop senior Java, Golang, Python, C# or full-stack engineers straight into your existing UK or European team.",
        },
        {
            title: "Project delivery",
            body: "Fixed-scope builds and modernisation programmes delivered end to end from our Southern Africa delivery centres.",
        },
    ];

    return (
        <section
            aria-labelledby="services-heading"
            className="py-20 px-6 bg-white dark:bg-black"
        >
            <div className="max-w-7xl mx-auto text-center">
                <h2
                    id="services-heading"
                    className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
                >
                    Nearshore engineering services &amp; tech stack
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
                    We build robust backend systems and modern frontends for clients across the UK,
                    Ireland and Western Europe. Our teams of full-stack Java and Golang engineers in
                    South Africa and Zimbabwe deliver production software your in-house team can rely on.
                </p>

                <div className="grid gap-6 md:grid-cols-3 mb-16 text-left">
                    {engagementModels.map((model) => (
                        <div
                            key={model.title}
                            className="p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-gray-700"
                        >
                            <h3 className="text-lg font-bold text-foreground mb-2">{model.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300 text-base">{model.body}</p>
                        </div>
                    ))}
                </div>

                <h3 className="text-xl font-semibold mb-8 text-foreground">
                    Technologies our Southern African developers work with
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
                    {techs.map((tech) => (
                        <div key={tech.name} className="flex flex-col items-center p-6 bg-gray-50 dark:bg-slate-800 rounded-xl hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700 h-32 justify-center">
                            <div className="h-12 w-12 relative mb-3 flex items-center justify-center">
                                <img src={tech.icon} alt={tech.name} className="max-h-full max-w-full" />
                            </div>
                            <span className="font-semibold text-foreground text-sm">{tech.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
