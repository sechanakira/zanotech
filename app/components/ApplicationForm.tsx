'use client'; // Client component for form handling

import { useState, useEffect } from 'react';

export default function ApplicationForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        cv: null as File | null,
        website: '', // Honeypot field
    });

    const [formLoadTime, setFormLoadTime] = useState<number>(0);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        setFormLoadTime(Date.now());
    }, []);

    const handleFieldInteraction = () => {
        if (!hasInteracted) {
            setHasInteracted(true);
        }
    };

    const checkRateLimit = (): boolean => {
        const lastSubmission = localStorage.getItem('lastApplicationSubmission');
        if (lastSubmission) {
            const timeSinceLastSubmission = Date.now() - parseInt(lastSubmission);
            const fiveMinutes = 5 * 60 * 1000;

            if (timeSinceLastSubmission < fiveMinutes) {
                const minutesRemaining = Math.ceil((fiveMinutes - timeSinceLastSubmission) / 60000);
                setErrorMessage(`Please wait ${minutesRemaining} minute${minutesRemaining > 1 ? 's' : ''} before submitting another application.`);
                return false;
            }
        }
        return true;
    };

    const validateSubmission = (): boolean => {
        // Check honeypot field
        if (formData.website) {
            setErrorMessage('Invalid submission detected.');
            return false;
        }

        // Check if form was submitted too quickly (less than 3 seconds)
        const timeSinceLoad = Date.now() - formLoadTime;
        if (timeSinceLoad < 3000) {
            setErrorMessage('Please take your time to fill out the form properly.');
            return false;
        }

        // Check if user has interacted with the form
        if (!hasInteracted) {
            setErrorMessage('Please fill out the form before submitting.');
            return false;
        }

        // Check rate limiting
        if (!checkRateLimit()) {
            return false;
        }

        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');

        if (!validateSubmission()) {
            return;
        }

        setIsSubmitting(true);

        // Store submission timestamp
        localStorage.setItem('lastApplicationSubmission', Date.now().toString());

        console.log('Form Submitted:', formData);
        alert('Application submitted successfully! We will review your application and get back to you soon.');

        // Reset form
        setFormData({
            name: '',
            email: '',
            phone: '',
            cv: null,
            website: '',
        });
        setHasInteracted(false);
        setIsSubmitting(false);
        setFormLoadTime(Date.now());
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-foreground mb-6">Apply Now</h3>

            {errorMessage && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
                </div>
            )}

            {/* Honeypot field - hidden from users but visible to bots */}
            <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
            </div>

            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    onChange={(e) => {
                        handleFieldInteraction();
                        setFormData({ ...formData, name: e.target.value });
                    }}
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
                <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    onChange={(e) => {
                        handleFieldInteraction();
                        setFormData({ ...formData, email: e.target.value });
                    }}
                />
            </div>

            <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    onChange={(e) => {
                        handleFieldInteraction();
                        setFormData({ ...formData, phone: e.target.value });
                    }}
                />
            </div>

            <div>
                <label htmlFor="cv" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Upload CV (PDF/Word)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg hover:border-primary transition-colors cursor-pointer">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600 dark:text-gray-400">
                            <span className="relative cursor-pointer rounded-md font-medium text-primary hover:text-accent focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                                <span>Upload a file</span>
                                <input
                                    id="cv"
                                    name="cv"
                                    type="file"
                                    className="sr-only"
                                    accept=".pdf,.doc,.docx"
                                    onChange={(e) => {
                                        handleFieldInteraction();
                                        setFormData({ ...formData, cv: e.target.files?.[0] || null });
                                    }}
                                />
                            </span>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">PDF, DOC up to 10MB</p>
                        {formData.cv && <p className="text-sm font-semibold text-primary mt-2">{formData.cv.name}</p>}
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
        </form>
    );
}
