import React from 'react';
import Models from '../content/Models';
import Containers from '../content/Containers';
import System from '../content/System';
import Settings from '../content/Settings';




const MainContent = ({
    activeTab,
    models,
    containers,
    handleStart,
    handleStop,
    downloadModel,
    deleteModel,
    stopContainer,
    systemStats,

    //Settings
    setIsAutoCleanupEnabled,
    isAutoCleanupEnabled,
    timeoutHours,
    setTimeoutHours

}) => {
    return (
        <main className="flex-1 p-6">
            {activeTab === 'models' && (
                <Models
                    models={models}
                    downloadModel={downloadModel}
                    handleStart={handleStart}
                    handleStop={handleStop}
                    deleteModel={deleteModel}
 
                />
            )}

            {activeTab === 'containers' && (
                <Containers
                    models={models}
                    handleStop={handleStop}
                    handleStart={handleStart}
                //getStatusColor={getStatusColor}
                />
            )}

            {activeTab === 'system' && (
                <System
                    systemStats={systemStats} />
            )}
            {activeTab === 'settings' && (
                <Settings
                setIsAutoCleanupEnabled={setIsAutoCleanupEnabled}
                isAutoCleanupEnabled={isAutoCleanupEnabled}
                timeoutHours={timeoutHours}
                setTimeoutHours={setTimeoutHours}
                />
            )}

        </main>
    );
};

export default MainContent;
