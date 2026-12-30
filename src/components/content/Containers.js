import { Play, Square, Trash2 } from 'lucide-react';


const getStatusColor = (status) => {
    switch (status) {
        case 'running': return 'text-green-600 bg-green-100';
        case 'stopped': return 'text-red-600 bg-red-100';
        default: return 'text-gray-600 bg-gray-100';
    }
};

const Containers = ({ models, handleStop, handleStart }) => {

    // Yardımcı fonksiyon: Geçen süreyi okunabilir hale getirir
    const timeAgo = (isoString) => {
        if (!isoString) return '-';
        const start = new Date(isoString);
        const now = new Date();
        const diffMs = now - start;
        if (isNaN(diffMs) || diffMs < 0) return '-';

        //const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(diffMs / 60000);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
        if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        return "Just now";
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Active Containers</h2>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-purple-300 to-blue-300">
                            <tr>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Name</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Image</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Status</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Uptime</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">API Address</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Port</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Requests</th>
                                <th className="px-6 py-4 text-left text-m font-medium text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {models.flatMap(model =>
                                (model.containers || []).map((container) => (
                                    <tr key={container.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-m font-medium text-gray-900">{container.name}</td>
                                        <td className="px-6 py-4 text-m text-gray-600 font-mono">{container.image}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(container.isRunning === false ? 'stopped' : 'running')}`}>
                                                {container.isRunning ? 'Running' : 'Stopped'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-m text-gray-600">{timeAgo(container.startTime)}</td>
                                        <td className="px-6 py-4 text-m font-medium text-gray-900 flex items-center space-x-2">
                                            <span>{container.api}</span>
                                            <button
                                                className="p-1 text-gray-500 hover:text-blue-600"
                                                title="Copy API Address"
                                                onClick={() => {
                                                    navigator.clipboard.writeText(container.api);
                                                }}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" stroke="currentColor" fill="none"/>
                                                    <rect x="3" y="3" width="13" height="13" rx="2" ry="2" strokeWidth="2" stroke="currentColor" fill="none"/>
                                                </svg>
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-m text-gray-600">{container.port}</td>
                                        <td className="px-6 py-4 text-m text-gray-600">{container.totalRequests}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex space-x-2">
                                                {container.isRunning ? (
                                                    <>
                                                        <button className="p-1 text-red-600 hover:bg-blue-50 rounded"
                                                            onClick={() => handleStop(model.id)}
                                                        >
                                                            <Square className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                                                        onClick={() => handleStart(model.id)}
                                                        >
                                                            <Play className="w-4 h-4" />
                                                        </button>
                                                        <button className="p-1 text-gray-600 hover:bg-gray-50 rounded">
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
export default Containers;