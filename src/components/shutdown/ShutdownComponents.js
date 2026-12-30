// Kapanma işlemi sırasında gösterilecek component
const ShuttingDown = ({
    logo,
    currentStep = 0,
    progress = 0,
    shutdownSteps = [
        "Closure request received...",
        "Completing existing transactions...",
        "Saving model states...",
        "Active connections are terminated...",
        "Docker containers are being stopped...",
        "The environment is being cleaned...",
        "The system is shutting down safely..."
    ]
}) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 px-40 max-w-2xl mx-auto">
            <div className="text-center">
                {/* Logo placeholder */}
                <div className="pb-12">
                    <div className="flex items-center justify-center">
                        <img src={logo} alt="AI Nextus" className="w-40 h-40" />
                    </div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-800 to-blue-600 bg-clip-text text-transparent">
                        AI Nextus
                    </h1>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-4">System Shutting Down</h2>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
                    <div
                        className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                {/* Current Step */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-center space-x-3">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-500"></div>
                        <span className="text-gray-700 font-medium">
                            {shutdownSteps[currentStep]}
                        </span>
                    </div>
                </div>

                {/* Steps List */}
                <div className="text-left space-y-2">
                    {shutdownSteps.map((step, index) => (
                        <div
                            key={index}
                            className={`flex items-center space-x-3 p-2 rounded transition-colors ${index < currentStep ? 'text-green-600 bg-green-50' :
                                index === currentStep ? 'text-purple-600 bg-purple-50' :
                                    'text-gray-400'
                                }`}
                        >
                            {index < currentStep ? (
                                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            ) : index === currentStep ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
                            ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                            )}
                            <span className="text-sm">{step}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Sunucu kapandıktan sonra gösterilecek component
const ServerShutdown = ({
    logo,
    uptime = "2 saat 34 dakika",
    shutdownTime = new Date().toLocaleTimeString('tr-TR'),
    onClosePage
}) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto text-center">
            {/* Logo */}

            <div className="flex items-center justify-center">
                <img src={logo} alt="AI Nextus" className="w-50 h-50" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-800 to-blue-600 bg-clip-text text-transparent">
                AI Nextus
            </h1>
            <br></br>
            <br></br>



            <h2 className="text-3xl font-bold text-gray-800 mb-4">System Shutdown Successfully</h2>

            <p className="text-gray-600 mb-8 text-lg">
                The system has been safely shut down. You can close this page.
            </p>
            {/* Uptime Info */}
            {/* <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">{uptime}</div>
                        <div className="text-sm text-gray-500">Toplam Çalışma Süresi</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{shutdownTime}</div>
                        <div className="text-sm text-gray-500">Kapanma Zamanı</div>
                    </div>
                </div>
            </div> */}




            {/* Action Buttons */}
            <div className="space-y-4">
                <button
                    onClick={onClosePage || (() => window.close())}
                    className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-colors font-medium"
                >
                    Close Page
                </button>
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-400">
                    All operations completed successfully • {/*new Date().toLocaleDateString('tr-TR')*/}
                </p>
            </div>
        </div>
    );
};

export { ShuttingDown, ServerShutdown };