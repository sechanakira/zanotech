export default function Footer() {
    return (
        <footer className="w-full py-8 px-6 bg-secondary text-white mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold mb-2 text-accent">Zano Technologies</h3>
                    <p className="text-sm text-gray-300">
                        Technology Consulting & Development
                    </p>
                </div>

                <div className="text-center md:text-right text-sm text-gray-300">
                    <p className="font-semibold text-white mb-1">Headquarters</p>
                    <p>Tiverton Work Hub, Market Centre</p>
                    <p>Off Newport Street, Tiverton, EX16 6NH</p>
                    <p className="mt-2">United Kingdom</p>
                </div>

                <div className="text-center md:text-right">
                    <a href="mailto:careers@zanotech.io" className="text-accent hover:text-white transition-colors">
                        careers@zanotech.io
                    </a>
                    <p className="text-xs text-gray-400 mt-2">
                        &copy; {new Date().getFullYear()} Zano Technologies. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
