'use client';

import { useState } from "react";
import JobCard from "../components/JobCard";
import ApplicationForm from "../components/ApplicationForm";
import JobModal from "../components/JobModal";

interface Job {
    title: string;
    type: string;
    location: string;
    description: string;
    responsibilities: string[];
    qualifications: string[];
    niceToHave: string[];
    benefits: string[];
}

export default function Careers() {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const jobs: Job[] = [
        {
            title: "Senior Full Stack Java Developer",
            type: "Full-time",
            location: "Remote (South Africa)",
            description: "We are looking for an experienced Java developer with Spring Boot and React expertise to lead complex projects. You'll architect scalable microservices, mentor junior developers, and work directly with UK-based clients to deliver high-quality solutions.",
            responsibilities: [
                "Design and develop enterprise-grade microservices using Spring Boot and Java 17+",
                "Build responsive frontend applications using React and TypeScript",
                "Lead technical architecture decisions and code reviews",
                "Mentor junior and intermediate developers on best practices",
                "Collaborate with UK-based product teams in real-time during GMT business hours",
                "Implement CI/CD pipelines and ensure high test coverage",
                "Optimize application performance and troubleshoot production issues"
            ],
            qualifications: [
                "5+ years of professional Java development experience",
                "Strong expertise in Spring Boot, Spring Cloud, and microservices architecture",
                "Proficient in React, JavaScript/TypeScript, and modern frontend tooling",
                "Experience with RESTful API design and implementation",
                "Solid understanding of SQL and NoSQL databases (PostgreSQL, MySQL, MongoDB)",
                "Familiarity with Docker, Kubernetes, and cloud platforms (AWS/GCP/Azure)",
                "Excellent communication skills for client-facing interactions",
                "Bachelor's degree in Computer Science or equivalent experience"
            ],
            niceToHave: [
                "Experience with Micronaut or Quarkus frameworks",
                "Knowledge of event-driven architectures (Kafka, RabbitMQ)",
                "Contributions to open-source projects",
                "Experience working with distributed teams across time zones",
                "Certifications in Java, Spring, or cloud platforms"
            ],
            benefits: [
                "Competitive salary in USD/GBP",
                "Fully remote work environment",
                "Flexible working hours with core overlap during GMT business hours",
                "Professional development budget for courses and certifications",
                "Latest MacBook Pro or Linux workstation",
                "Annual team retreats and conferences",
                "Medical aid contribution",
                "25 days annual leave plus public holidays"
            ]
        },
        {
            title: "Intermediate Golang Developer",
            type: "Full-time",
            location: "Remote (South Africa)",
            description: "Join our backend team building high-performance microservices. Experience with Go and cloud technologies required. You'll work on cutting-edge distributed systems that power our clients' mission-critical applications.",
            responsibilities: [
                "Develop high-performance backend services using Go",
                "Build and maintain RESTful and gRPC APIs",
                "Implement efficient data processing pipelines",
                "Write comprehensive unit and integration tests",
                "Participate in on-call rotation for production support",
                "Collaborate with DevOps on containerization and orchestration",
                "Optimize code for performance, scalability, and reliability"
            ],
            qualifications: [
                "3+ years of software development experience with at least 1 year in Go",
                "Strong understanding of concurrency patterns and Go best practices",
                "Experience with Docker and container orchestration (Kubernetes preferred)",
                "Proficiency with SQL databases (PostgreSQL, MySQL)",
                "Knowledge of message queues and event streaming (Kafka, NATS, RabbitMQ)",
                "Experience with Git, CI/CD pipelines, and automated testing",
                "Good understanding of cloud platforms (AWS, GCP, or Azure)",
                "Strong problem-solving and debugging skills"
            ],
            niceToHave: [
                "Experience with gRPC and Protocol Buffers",
                "Knowledge of distributed tracing and monitoring (Prometheus, Grafana, Jaeger)",
                "Familiarity with serverless architectures",
                "Experience with NoSQL databases (Redis, MongoDB, Cassandra)",
                "Understanding of security best practices and OAuth2/JWT",
                "Previous experience in fintech or high-traffic systems"
            ],
            benefits: [
                "Competitive salary with performance bonuses",
                "100% remote work flexibility",
                "Work with cutting-edge Go technologies and cloud-native tools",
                "Learning and development opportunities",
                "Home office setup allowance",
                "High-spec development machine of your choice",
                "Health and wellness benefits",
                "20 days annual leave plus public holidays"
            ]
        },
        {
            title: "Frontend Developer (Angular/React)",
            type: "Contract",
            location: "Remote (South Africa)",
            description: "Create stunning user interfaces for our international clients using modern frontend frameworks. We're looking for a creative developer who can transform designs into pixel-perfect, performant web applications.",
            responsibilities: [
                "Build responsive, accessible web applications using Angular or React",
                "Collaborate with UX/UI designers to implement modern, intuitive interfaces",
                "Write clean, maintainable, and well-documented code",
                "Implement state management solutions (NgRx, Redux, or similar)",
                "Optimize applications for maximum speed and scalability",
                "Ensure cross-browser compatibility and responsive design",
                "Participate in code reviews and contribute to frontend best practices",
                "Integrate with backend APIs and handle asynchronous data flows"
            ],
            qualifications: [
                "3+ years of frontend development experience",
                "Strong proficiency in Angular (v14+) or React (v18+)",
                "Expert knowledge of HTML5, CSS3, and modern JavaScript/TypeScript",
                "Experience with responsive design and CSS frameworks (Tailwind, Material UI, Bootstrap)",
                "Understanding of RESTful APIs and asynchronous programming",
                "Familiarity with version control (Git) and agile methodologies",
                "Strong attention to detail and design aesthetics",
                "Portfolio demonstrating previous work"
            ],
            niceToHave: [
                "Experience with both Angular and React",
                "Knowledge of Next.js, Nuxt.js, or other meta-frameworks",
                "Familiarity with testing frameworks (Jest, Cypress, Playwright)",
                "Understanding of web performance optimization techniques",
                "Experience with design tools (Figma, Sketch, Adobe XD)",
                "Knowledge of accessibility standards (WCAG)",
                "Animation and micro-interaction implementation skills"
            ],
            benefits: [
                "Competitive contract rates",
                "Flexible working hours",
                "Opportunity to work on diverse, international projects",
                "Potential for contract-to-permanent conversion",
                "Remote-first culture",
                "Access to premium design and development tools",
                "Collaborative and supportive team environment"
            ]
        }
    ];

    const handleJobClick = (job: Job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedJob(null), 300); // Clear after animation
    };

    return (
        <div className="flex flex-col min-h-screen">
            <div className="bg-secondary py-16 px-6 text-center text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Zano Technologies</h1>
                <p className="text-xl max-w-2xl mx-auto text-gray-300">
                    Build the future with us. We are always looking for talented developers to join our global team.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-3xl font-bold mb-8 text-foreground">Open Positions</h2>
                    <div className="space-y-6">
                        {jobs.map((job, index) => (
                            <JobCard
                                key={index}
                                title={job.title}
                                type={job.type}
                                location={job.location}
                                description={job.description}
                                onClick={() => handleJobClick(job)}
                            />
                        ))}
                    </div>
                    <div className="mt-8 p-6 bg-blue-50 dark:bg-slate-900 rounded-lg border border-blue-100 dark:border-slate-700">
                        <h3 className="font-semibold text-lg mb-2 text-foreground">Don&apos;t see a perfect fit?</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            We are always hiring great talent. Send us your CV and we&apos;ll keep you in mind for future roles.
                        </p>
                        <p className="font-medium text-primary">
                            Email us at <a href="mailto:careers@zanotech.io" className="underline hover:text-accent">careers@zanotech.io</a>
                        </p>
                    </div>
                </div>

                <div>
                    <ApplicationForm />
                </div>
            </div>

            <JobModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                job={selectedJob}
            />
        </div>
    );
}
