import "./App.css"
import logo from './assets/aiNextusLogoYatay1.png';
import Header from './components/layout/Header';
import Sidebar from "./components/layout/Sidebar";
import MainContent from "./components/layout/MainContent";
import ApiModal from "./components/modals/ApiModal";
import ScanModal from "./components/modals/ScanModal";

import { ShuttingDown, ServerShutdown } from "./components/shutdown/ShutdownComponents"; // Güncellenmiş import

import { downloadContainer, fetchSystemStats, fetchModels, startContainer, stopContainer, deleteContainer, turnOffSystem, scanSystem } from './services/Api';
import React, { useState, useEffect } from 'react';
import { Cpu, Container, Activity, Settings } from 'lucide-react';

const AiNextusDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('models');
  const [models, setModels] = useState([]);
  const [isAutoCleanupEnabled, setIsAutoCleanupEnabled] = useState(false);
  const [timeoutHours, setTimeoutHours] = useState(24);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedModel, setSelectedModel] = useState();
  const [systemStats, setSystemStats] = useState({
    runningModels: 0,
    diskUsage: 0
  });



  const [shutdownState, setShutdownState] = useState({
    isShuttingDown: false,
    isComplete: false,
    currentStep: 0,
    progress: 0,
    uptime: '2 saat 34 dakika'
  });

  const handleGetSystemStatus = async () => {
    const result = await fetchSystemStats();
    if (result && Object.keys(result).length > 0) {
      setSystemStats(result);
      console.info("Sistem durumu güncellendi:", result);
    } else {
      console.error("Sistem durumu alınamadı veya boş veri geldi.");
    }
  }

  useEffect(() => {
    handleGetSystemStatus();

    // Her 5 saniyede bir çağır
    const interval = setInterval(() => {
      handleGetSystemStatus();
    }, 5000);


  const checkShutdownStatus = () => {
    const savedState = JSON.parse(sessionStorage.getItem('shutdownState') || '{}');
    if (savedState.isShuttingDown || savedState.isComplete) {
      setShutdownState(savedState);
    }
  };

  checkShutdownStatus();
  fetchModels().then(setModels);
}, []);

// Shutdown state değiştiğinde sessionStorage'a kaydet
//useEffect(() => {
//  if (shutdownState.isShuttingDown || shutdownState.isComplete) {
//    sessionStorage.setItem('shutdownState', JSON.stringify(shutdownState));
//  }
//}, [shutdownState]);


const performModelAction = async ({
  modelId,
  actionFn,
  intermediateStatus,
  finalStatus
}) => {
  setModels(prevModels =>
    prevModels.map(model =>
      model.id === modelId
        ? { ...model, status: intermediateStatus }
        : model
    )
  );

  const result = await actionFn(modelId);

  if (result?.success) {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, status: finalStatus }
          : model
      )
    );
    return result;
  } else {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, status: 'error' }
          : model
      )
    );
    console.error(`Model action failed: ${result?.message || 'Unknown error'}`);
    return false;
  }
};

const handleStart = async (modelId) => {
  const result = await performModelAction({
    modelId,
    actionFn: startContainer,
    intermediateStatus: 'isBeingRun',
    finalStatus: 'running'
  });

  if (result?.success) {
    const startedModel = models.find(model => model.id === modelId);
    setSelectedModel(startedModel);
    setIsModalOpen(true);
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, running: true }
          : model
      )
    );
    systemStats.runningContainers++;
    //fetchModels().then(setModels);
  }
};

const handleStop = async (modelId) => {
  const result = await performModelAction({
    modelId,
    actionFn: stopContainer,
    intermediateStatus: 'isBeingStop',
    finalStatus: 'stopped'
  });
  if (result?.success) {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, running: false }
          : model
      )
    );
    //fetchModels().then(setModels);
  }
};

const downloadModel = async (modelId) => {
  const result = await performModelAction({
    modelId,
    actionFn: downloadContainer,
    intermediateStatus: 'downloading',
    finalStatus: 'downloaded'
  });
  if (result?.success) {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, status: 'downloaded', downloaded: true }
          : model
      )
    );
    //fetchModels().then(setModels);
  }
};

const deleteModel = async (modelId) => {
  const result = await performModelAction({
    modelId,
    actionFn: deleteContainer,
    intermediateStatus: 'deleting',
    finalStatus: 'not_downloaded'
  });

  if (result?.success) {
    setModels(prevModels =>
      prevModels.map(model =>
        model.id === modelId
          ? { ...model, status: 'not_downloaded', downloaded: false }
          : model
      )
    );
    //fetchModels().then(setModels);
  }
};

const handleScanSystem = async () => {
  setIsScanning(true); // modal açılır
  try {
    const result = await scanSystem();
    if (result?.success) {
      console.info("Sistem taraması başarılı");
      const fetched = await fetchModels();
      setModels(fetched);
    } else {
      console.error("Sistem taraması başarısız:", result?.message || "Bilinmeyen hata");
      // opsiyonel: kullanıcıya toast mesajı gösterebilirsin
    }
  } catch (e) {
    console.error("Sistem tarama hatası:", e);
  } finally {
    setIsScanning(false); // modal kapanır
  }
};

const handleShutDownSystem = async () => {
  console.info("Sistem kapatılıyor...");

  // Önce shutdown durumunu aktif hale getir
  setShutdownState(prev => ({
    ...prev,
    isShuttingDown: true,
    currentStep: 0,
    progress: 0
  }));

  try {
    // API isteğini gönder
    const result = await turnOffSystem();

    if (result?.success) {
      const steps = 7;
      let currentStepIndex = 0;

      // Sunucu durumunu kontrol eden fonksiyon
      const checkServerStatus = async () => {
        try {
          await fetchModels();
          return true; // Sunucu hala çalışıyor
        } catch (error) {
          console.info("Sunucu artık erişilebilir değil - kapanma tamamlandı");
          return false; // Sunucu kapandı
        }
      };

      // Adımları kontrol eden interval
      const stepInterval = setInterval(async () => {
        // Önce sunucu durumunu kontrol et
        const modelsData = await fetchModels();
        const isServerRunning = Array.isArray(modelsData) && modelsData.length > 0;

        if (!isServerRunning) {
          // Sunucu kapandıysa hızlıca son adımlara geç
          clearInterval(stepInterval);

          // Kalan adımları hızlıca tamamla
          for (let i = currentStepIndex; i < steps; i++) {
            setTimeout(() => {
              setShutdownState(prev => ({
                ...prev,
                currentStep: i,
                progress: ((i + 1) / steps) * 100
              }));

              // Son adımda complete durumuna geç
              if (i === steps - 1) {
                setTimeout(() => {
                  setShutdownState(prev => ({
                    ...prev,
                    isComplete: true,
                    isShuttingDown: false
                  }));
                }, 500);
              }
            }, i * 200); // Hızlı geçiş için 200ms
          }
          return;
        }

        // Sunucu hala çalışıyorsa normal adım ilerlemesi
        if (currentStepIndex < steps - 1) {
          setShutdownState(prev => ({
            ...prev,
            currentStep: currentStepIndex,
            progress: ((currentStepIndex + 1) / steps) * 100
          }));
          currentStepIndex++;
        } else {
          // Son adımda takılı kaldıysa, sunucu kontrolü devam ediyor
          console.info("Son adımda bekleniyor, sunucu hala erişilebilir...");
          setShutdownState(prev => ({
            ...prev,
            currentStep: steps - 1,
            progress: 100
          }));
        }
      }, 3000); // Her 3 saniyede bir kontrol

      // Güvenlik önlemi: Maximum 60 saniye sonra zorla bitir
      setTimeout(() => {
        clearInterval(stepInterval);
        console.warn("Timeout: Shutdown süreci zorla sonlandırıldı");
        setShutdownState(prev => ({
          ...prev,
          isComplete: true,
          isShuttingDown: false
        }));
      }, 60000);

    } else {
      console.error("Sistem kapatma başarısız:", result?.message || "Bilinmeyen hata");
      setShutdownState(prev => ({
        ...prev,
        isShuttingDown: false
      }));
    }
  } catch (error) {
    console.error("Sistem kapatma hatası:", error);
    setShutdownState(prev => ({
      ...prev,
      isShuttingDown: false
    }));
  }
}



const menuItems = [
  { id: 'models', icon: Cpu, label: 'Model Management' },
  { id: 'containers', icon: Container, label: 'Containers' },
  { id: 'system', icon: Activity, label: 'System Status' }
  
];

// Shutdown durumunda özel render
if (shutdownState.isShuttingDown) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <ShuttingDown
        currentStep={shutdownState.currentStep}
        progress={shutdownState.progress}
        logo={logo}

      />
    </div>
  );
}

if (shutdownState.isComplete) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <ServerShutdown
        logo={logo}
        uptime={shutdownState.uptime}
        onClosePage={() => window.close()}
      />
    </div>
  );
}

// Normal durum - header ve sidebar ile
return (
  <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
    <Header
      logo={logo}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      systemStats={systemStats}
      turnOffSystem={handleShutDownSystem} // Burada handleShutDownSystem'i geç
      handleScanSystem={handleScanSystem}
    />

    <div className="flex">
      <Sidebar
        sidebarOpen={sidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        menuItems={menuItems}
      />

      <MainContent
        activeTab={activeTab}
        models={models}
        handleStart={handleStart}
        handleStop={handleStop}
        downloadModel={downloadModel}
        deleteModel={deleteModel}
        systemStats={systemStats}
        isAutoCleanupEnabled={isAutoCleanupEnabled}
        setTimeoutHours={setTimeoutHours}
        setIsAutoCleanupEnabled={setIsAutoCleanupEnabled}
        timeoutHours={timeoutHours}
      />

      <ApiModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        model={selectedModel}
      />

      <ScanModal isOpen={isScanning} />

    </div>
  </div>
);
};

export default AiNextusDashboard;