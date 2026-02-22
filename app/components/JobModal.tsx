'use client';

interface JobModalProps {
    isOpen: boolean;
    onClose: () => void;
    job: {
        title: string;
        type: string;
        location: string;
        description: string;
        responsibilities?: string[];
        qualifications?: string[];
        niceToHave?: string[];
        benefits?: string[];
    } | null;
}

export default function JobModal({ isOpen, onClose, job }: JobModalProps) {
    if (!isOpen || !job) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-slate-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">{job.title}</h2>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                                💼 {job.type}
                            </span>
                            <span className="flex items-center gap-1">
                                📍 {job.location}
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl font-bold"
                    >
                        ×
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">About the Role</h3>
                        <p className="text-gray-600 dark:text-gray-300">{job.description}</p>
                    </div>

                    {job.responsibilities && job.responsibilities.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-foreground mb-3">Key Responsibilities</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                                {job.responsibilities.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {job.qualifications && job.qualifications.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-foreground mb-3">Required Qualifications</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                                {job.qualifications.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {job.niceToHave && job.niceToHave.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-foreground mb-3">Nice to Have</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                                {job.niceToHave.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {job.benefits && job.benefits.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-foreground mb-3">What We Offer</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                                {job.benefits.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                            Interested in this position? Fill out the application form on this page or email us directly.
                        </p>
                        <button
                            onClick={onClose}
                            className="w-full bg-primary hover:bg-accent text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
