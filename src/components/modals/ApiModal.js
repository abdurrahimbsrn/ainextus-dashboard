import React, { useState } from 'react';
import { X, Copy, Check, Key } from 'lucide-react';

const ApiModal = ({
    isOpen,
    onClose,
    model
}) => {
    const [copied, setCopied] = useState(false);
    const [copiedEndpoint, setCopiedEndpoint] = useState(false);

    if (!isOpen || !model) return null;
    const api = `http://localhost:8300/ainextus/${model.container}`;

    const handleCopy = async (text, setCopiedState) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedState(true);
            setTimeout(() => setCopiedState(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleCopyEndpoint = () => handleCopy(api, setCopiedEndpoint);


    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 border border-gray-700">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <Key className="w-5 h-5 text-purple-900" />
                        <h2 className="text-lg font-semibold text-purple-900">Container Has Been Successfully</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-m mb-6">
                    The model has been successfully launched. You can now
                    interact with it through the provided API endpoint.
                </p>


                {/* API Endpoint */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-600 mb-2">
                        API Address
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            value={api}
                            readOnly
                            className="w-full bg-white border border-gray-600 rounded-md px-3 py-2 text-black font-mono text-sm pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={handleCopyEndpoint}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                        >
                            {copiedEndpoint ? (
                                <Check className="w-4 h-4 text-green-400" />
                            ) : (
                                <Copy className="w-4 h-4" />
                            )}
                        </button>
                    </div>
                </div>


                {/* Model Info */}
                <div className="bg-purple-100 border-l-4 border-purple-500 text-yellow-800 p-3 rounded-md text-sm mb-6">
                    <strong>Important:</strong> Depending on the system load and model size, the initial response time may be longer than usual.
                </div>




                {/* Footer */}
                <div className="flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-purple-900 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ApiModal;