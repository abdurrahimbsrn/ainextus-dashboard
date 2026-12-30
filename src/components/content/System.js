import { GitBranchIcon } from "lucide-react";
import { Container, HardDrive, Activity, AlertCircle, MemoryStick, MemoryStickIcon, TimerIcon} from 'lucide-react';



const System = ({systemStats}) => {

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Sistem Status</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Using Disk Space</p>
                            <p className="text-2xl font-bold text-gray-800">{(systemStats.diskUsage / 1024).toFixed(1)} GB</p>
                        </div>
                        <HardDrive className="w-8 h-8 text-cyan-500" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">CPU Used</p>
                            <p className="text-2xl font-bold text-gray-800">{systemStats.cpuUsage.toFixed(1)}%</p>
                        </div>
                        <Activity className="w-8 h-8 text-orange-500" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Kullanılan RAM</p>
                            <p className="text-2xl font-bold text-gray-800">{systemStats.ramUsage.toFixed(1)}%</p>
                        </div>
                        <MemoryStickIcon className="w-8 h-8 text-green-500" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Aktif Container</p>
                            <p className="text-2xl font-bold text-gray-800">{systemStats.runningModels}</p>
                        </div>
                        <Container className="w-8 h-8 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Total Requests</p>
                            <p className="text-2xl font-bold text-gray-800">{systemStats.totalRequests}</p>
                        </div>
                        <GitBranchIcon className="w-8 h-8 text-red-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">System Up Time</p>
                            <p className="text-2xl font-bold text-gray-800">{systemStats.upTime}</p>
                        </div>
                        <TimerIcon className="w-8 h-8 text-yellow-500" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default System;
