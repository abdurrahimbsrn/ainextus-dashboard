


import { Download, Play, Square, Trash2, Search } from 'lucide-react';




const getStatusColor = (status) => {
    switch (status) {
        case 'running': return 'text-green-600 bg-green-100';
        case 'stopped': return 'text-red-600 bg-red-100';
        case 'downloading': return 'text-blue-600 bg-blue-100';
        case 'available': return 'text-gray-600 bg-gray-100';
        case 'downloaded': return 'text-cyan-600 bg-cyan-100';
        default: return 'text-gray-600 bg-gray-100';
    }
};

const Models = ({
    models,
    downloadModel,
    handleStart,
    handleStop,
    deleteModel,

}) => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Model Management</h2>
                <div className="flex space-x-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search model..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {models.map((model) => (
                    <div
                        key={model.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">{model.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{model.description}</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(model.status)}`}>
                                    {model.status === "nor_downloaded" ? 'Downloadable' :
                                        model.status === 'running' ? 'Running' :
                                            model.status === 'stopped' ? 'Stopped' :
                                                model.status === 'downloading' ? 'Downloading' :
                                                    model.status === 'available' ? 'Available' : ''}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Size:</span>
                                    <span className="font-medium">{(model.size / 1024).toFixed(1)} GB</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Container:</span>
                                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{model.container}</span>
                                </div>
                            </div>

                            {model.status === 'downloading' && (
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Downloading...</span>
                                    </div>
                                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-cyan-400 to-blue-500 animate-slide"></div>
                                    </div>
                                </div>
                            )}
                            {model.status === 'deleting' && (
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Siliniyor...</span>
                                    </div>
                                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-red-400 to-red-500 animate-slide"></div>
                                    </div>
                                </div>
                            )}
                            {model.status === 'isBeingRun' && (
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Model is being started...</span>
                                    </div>
                                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-yellow-200 to-green-500 animate-slide"></div>
                                    </div>
                                </div>

                            )}
                            {model.status === 'isBeingStop' && (
                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>Stopping...</span>
                                    </div>
                                    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-red-200 to-red-500 animate-slide"></div>
                                    </div>

                                </div>
                            )}


                            <div className="flex space-x-2">
                                {!model.downloaded && model.status !== 'downloading' && (
                                    <button
                                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); downloadModel(model.id); }}
                                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-colors"
                                    >
                                        <Download className="w-4 h-4" />
                                        <span>Download</span>
                                    </button>
                                )}

                                {model.downloaded && model.status !== 'deleting' && model.status !== 'isBeingRun' && model.status !== 'isBeingStop' && (
                                    <>

                                        {!model.running ? (
                                            <>
                                                <button
                                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleStart(model.id); }}
                                                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                                                >
                                                    <Play className="w-4 h-4" />
                                                    <span>Run</span>
                                                </button>
                                                <button
                                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteModel(model.id); }}
                                                    className="px-3 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </>
                                        ) : (

                                            <button
                                                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleStop(model.id); }}
                                                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                                            >
                                                <Square className="w-4 h-4" />
                                                <span>Stop</span>
                                            </button>


                                        )}

                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Models;
