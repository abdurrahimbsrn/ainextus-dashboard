const Settings = ({

    setIsAutoCleanupEnabled,
    isAutoCleanupEnabled,
    timeoutHours,
    setTimeoutHours

}) => {

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Docker & Container Ayarları</h2>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Docker Registry URL</label>
                    <input
                        type="text"
                        placeholder="https://registry.hub.docker.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Varsayılan Memory Limit</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                        <option>256 MB</option>
                        <option>512 MB</option>
                        <option>1 GB</option>
                        <option>2 GB</option>
                        <option>4 GB</option>
                        <option>8 GB</option>
                        <option>16 GB</option>
                        <option>32 GB</option>
                    </select>
                </div>

                <div className="space-y-4">
                    {/* Toggle Buton */}
                    <div className="flex items-center justify-between">

                        <div className="group relative inline-flex items-center">
                            <label className="text-sm font-medium text-gray-700">
                                Auto-cleanup özelliği
                            </label>

                            {/* Tooltip tetikleyici */}
                            <span className="ml-1 text-gray-900 hover:text-gray-600 cursor-pointer">ⓘ</span>

                            {/* Tooltip içeriği - pointer-events-none ekleyin */}
                            <div className="absolute left-full ml-2 z-10 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-64 p-2 text-xs text-white bg-gray-800 rounded shadow-lg pointer-events-none">
                                Bu ayar, sistemin otomatik temizlik yapma sıklığını belirler
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsAutoCleanupEnabled(!isAutoCleanupEnabled)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isAutoCleanupEnabled ? 'bg-purple-600' : 'bg-gray-300'}`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${isAutoCleanupEnabled ? 'translate-x-6' : 'translate-x-1'}`}
                            />
                        </button>
                    </div>

                    {/* Koşullu Input Alanı */}
                    {isAutoCleanupEnabled && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Auto-cleanup Timeout (saat)
                            </label>
                            <input
                                type="number"
                                value={timeoutHours}
                                onChange={(e) => setTimeoutHours(Number(e.target.value))}
                                placeholder="24"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                min="1"
                            />
                        </div>
                    )}
                </div>

                <div className="flex items-center space-x-3">
                    <input type="checkbox" id="auto-update" className="w-4 h-4 text-purple-600" />
                    <label htmlFor="auto-update" className="text-sm text-gray-700">Modelleri otomatik güncelle</label>
                </div>

                <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-colors">
                    Ayarları Kaydet
                </button>
            </div>
        </div>
    );
}
export default Settings;