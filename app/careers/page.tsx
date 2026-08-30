'use client';

import { useState } from "react";
import JobCard from "../components/JobCard";
import ApplicationForm from "../components/ApplicationForm";
import JobModal from "../components/JobModal";
import { JOBS, type Job } from "./jobs";

export default function Careers() {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const jobs: Job[] = JOBS;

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
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Careers at Zano Technologies — remote developer jobs in South Africa &amp; Southern Africa
                </h1>
                <p className="text-xl max-w-2xl mx-auto text-gray-300">
                    Join a UK-headquartered nearshoring company and build software for clients across
                    the UK, Ireland and Western Europe — remotely, in your own time zone.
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
