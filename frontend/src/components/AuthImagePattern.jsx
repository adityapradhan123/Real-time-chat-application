const AuthImagePattern = ({ title, subtitle }) => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 p-12">
            <div className="max-w-md text-center">
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {[...Array(9)].map((_, i) => (
                        <div 
                            key={i}
                            className={`w-16 h-16 rounded-2xl bg-gray-500 ${
                                i % 2 === 0 ? "animate-pulse" : ""
                            }`}
                        />
                    ))}
                </div>
                <h2 className="text-2xl font-bold mb-4">{title}</h2>
                <h2 className="text-base-content/60">{subtitle}</h2>
            </div>
        </div>
    );
};

export default AuthImagePattern;
