import React from 'react';
import { Loader2 } from 'lucide-react';

const ScanModal = ({ isOpen }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-sm mx-4 border border-gray-700 shadow-lg animate-fadeIn">
                <div className="flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="w-10 h-10 text-purple-800 animate-spin" />
                    <h2 className="text-lg font-semibold text-purple-900">Ssystem is being scanned...</h2>
                    <p className="text-gray-600 text-center text-sm">
                       Please wait. Checking system resources and models.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ScanModal;
