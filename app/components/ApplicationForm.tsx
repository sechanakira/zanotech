'use client'; // Client component for form handling

import { useState, useEffect } from 'react';

interface ApplicationFormProps {
    roles?: string[];
}

const DEFAULT_ROLES = [
    'Senior Full Stack Java Developer',
    'Intermediate Golang Developer',
    'Frontend Developer (Angular/React)',
];

const DIAL_CODES = [
    { code: '+27', country: 'ZA', flag: '🇿🇦' },
    { code: '+44', country: 'GB', flag: '🇬🇧' },
    { code: '+1', country: 'US', flag: '🇺🇸' },
    { code: '+61', country: 'AU', flag: '🇦🇺' },
    { code: '+49', country: 'DE', flag: '🇩🇪' },
    { code: '+33', country: 'FR', flag: '🇫🇷' },
    { code: '+31', country: 'NL', flag: '🇳🇱' },
    { code: '+91', country: 'IN', flag: '🇮🇳' },
    { code: '+86', country: 'CN', flag: '🇨🇳' },
    { code: '+81', country: 'JP', flag: '🇯🇵' },
    { code: '+82', country: 'KR', flag: '🇰🇷' },
    { code: '+55', country: 'BR', flag: '🇧🇷' },
    { code: '+234', country: 'NG', flag: '🇳🇬' },
    { code: '+254', country: 'KE', flag: '🇰🇪' },
    { code: '+233', country: 'GH', flag: '🇬🇭' },
    { code: '+263', country: 'ZW', flag: '🇿🇼' },
    { code: '+267', country: 'BW', flag: '🇧🇼' },
    { code: '+258', country: 'MZ', flag: '🇲🇿' },
    { code: '+260', country: 'ZM', flag: '🇿🇲' },
    { code: '+971', country: 'AE', flag: '🇦🇪' },
    { code: '+966', country: 'SA', flag: '🇸🇦' },
    { code: '+65', country: 'SG', flag: '🇸🇬' },
    { code: '+353', country: 'IE', flag: '🇮🇪' },
    { code: '+351', country: 'PT', flag: '🇵🇹' },
    { code: '+34', country: 'ES', flag: '🇪🇸' },
    { code: '+39', country: 'IT', flag: '🇮🇹' },
    { code: '+46', country: 'SE', flag: '🇸🇪' },
    { code: '+47', country: 'NO', flag: '🇳🇴' },
    { code: '+45', country: 'DK', flag: '🇩🇰' },
    { code: '+41', country: 'CH', flag: '🇨🇭' },
    { code: '+48', country: 'PL', flag: '🇵🇱' },
    { code: '+64', country: 'NZ', flag: '🇳🇿' },
    { code: '+52', country: 'MX', flag: '🇲🇽' },
    { code: '+54', country: 'AR', flag: '🇦🇷' },
    { code: '+57', country: 'CO', flag: '🇨🇴' },
    { code: '+20', country: 'EG', flag: '🇪🇬' },
    { code: '+212', country: 'MA', flag: '🇲🇦' },
    { code: '+216', country: 'TN', flag: '🇹🇳' },
    { code: '+7', country: 'RU', flag: '🇷🇺' },
    { code: '+380', country: 'UA', flag: '🇺🇦' },
    { code: '+90', country: 'TR', flag: '🇹🇷' },
    { code: '+60', country: 'MY', flag: '🇲🇾' },
    { code: '+63', country: 'PH', flag: '🇵🇭' },
    { code: '+66', country: 'TH', flag: '🇹🇭' },
    { code: '+84', country: 'VN', flag: '🇻🇳' },
    { code: '+62', country: 'ID', flag: '🇮🇩' },
    { code: '+92', country: 'PK', flag: '🇵🇰' },
    { code: '+880', country: 'BD', flag: '🇧🇩' },
    { code: '+94', country: 'LK', flag: '🇱🇰' },
];

export default function ApplicationForm({ roles = DEFAULT_ROLES }: ApplicationFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        email: '',
        dialCode: '+27',
        phone: '',
        coverLetter: '',
        cv: null as File | null,
        website: '', // Honeypot field
    });

    const [phoneError, setPhoneError] = useState('');

    const validatePhone = (phone: string): boolean => {
        if (!phone) return true; // Phone is optional
        const cleaned = phone.replace(/[\s\-()]/g, '');
        return /^\d{4,15}$/.test(cleaned);
    };

    const [formLoadTime, setFormLoadTime] = useState<number>(0);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [successMessage, setSuccessMessage] = useState('');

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

        // Validate phone number format
        if (formData.phone && !validatePhone(formData.phone)) {
            setErrorMessage('Please enter a valid phone number (digits only, 4-15 digits).');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (!validateSubmission()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const submitData = new FormData();
            submitData.append('name', formData.name);
            submitData.append('role', formData.role);
            submitData.append('email', formData.email);
            submitData.append('phone', formData.phone ? `${formData.dialCode} ${formData.phone}` : '');
            submitData.append('coverLetter', formData.coverLetter);
            if (formData.cv) {
                submitData.append('cv', formData.cv);
            }

            const response = await fetch('/api/apply', {
                method: 'POST',
                body: submitData,
            });

            const result = await response.json();

            if (!response.ok) {
                setErrorMessage(result.error || 'Failed to submit application.');
                return;
            }

            // Store submission timestamp
            localStorage.setItem('lastApplicationSubmission', Date.now().toString());

            setSuccessMessage('Application submitted successfully! We will review your application and get back to you soon.');

            // Reset form
            setFormData({
                name: '',
                role: '',
                email: '',
                dialCode: '+27',
                phone: '',
                coverLetter: '',
                cv: null,
                website: '',
            });
            setPhoneError('');
            setHasInteracted(false);
            setFormLoadTime(Date.now());
        } catch {
            setErrorMessage('Failed to submit application. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-foreground mb-6">Apply Now</h3>

            {errorMessage && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
                </div>
            )}

            {successMessage && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-sm text-green-600 dark:text-green-400">{successMessage}</p>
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
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role Applying For</label>
                <select
                    id="role"
                    required
                    value={formData.role}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    onChange={(e) => {
                        handleFieldInteraction();
                        setFormData({ ...formData, role: e.target.value });
                    }}
                >
                    <option value="" disabled>Select a role</option>
                    {roles.map((role, index) => (
                        <option key={index} value={role}>{role}</option>
                    ))}
                    <option value="General Application">General Application</option>
                </select>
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
                <div className="flex gap-2">
                    <select
                        id="dialCode"
                        value={formData.dialCode}
                        className="w-[130px] shrink-0 px-2 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        onChange={(e) => {
                            handleFieldInteraction();
                            setFormData({ ...formData, dialCode: e.target.value });
                        }}
                    >
                        {DIAL_CODES.map((dc) => (
                            <option key={dc.code + dc.country} value={dc.code}>
                                {dc.flag} {dc.code}
                            </option>
                        ))}
                    </select>
                    <input
                        type="tel"
                        id="phone"
                        placeholder="82 123 4567"
                        value={formData.phone}
                        className={`flex-1 px-4 py-2 rounded-lg border bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all ${phoneError ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'
                            }`}
                        onChange={(e) => {
                            handleFieldInteraction();
                            const value = e.target.value;
                            setFormData({ ...formData, phone: value });
                            if (value && !validatePhone(value)) {
                                setPhoneError('Enter a valid phone number (digits only)');
                            } else {
                                setPhoneError('');
                            }
                        }}
                    />
                </div>
                {phoneError && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{phoneError}</p>}
            </div>

            <div>
                <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cover Letter</label>
                <textarea
                    id="coverLetter"
                    rows={5}
                    placeholder="Tell us why you're a great fit for this role..."
                    value={formData.coverLetter}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-y"
                    onChange={(e) => {
                        handleFieldInteraction();
                        setFormData({ ...formData, coverLetter: e.target.value });
                    }}
                />
            </div>

            <div>
                <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Upload CV (PDF/Word)</span>
                <label htmlFor="cv" className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg hover:border-primary transition-colors cursor-pointer">
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="flex text-sm text-gray-600 dark:text-gray-400">
                            <span className="font-medium text-primary hover:text-accent">Upload a file</span>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">PDF, DOC up to 10MB</p>
                        {formData.cv && <p className="text-sm font-semibold text-primary mt-2">{formData.cv.name}</p>}
                    </div>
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
                </label>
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
