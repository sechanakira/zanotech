interface JobProps {
    title: string;
    type: string;
    location: string;
    description: string;
    onClick?: () => void;
}

export default function JobCard({ title, type, location, description, onClick }: JobProps) {
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                    💼 {type}
                </span>
                <span className="flex items-center gap-1">
                    📍 {location}
                </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
                {description}
            </p>
            <button
                onClick={onClick}
                className="text-primary font-medium hover:text-accent transition-colors"
            >
                View Details &rarr;
            </button>
        </div>
    );
}
