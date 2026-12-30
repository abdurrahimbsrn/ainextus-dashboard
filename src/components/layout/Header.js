import React from "react";
import PropTypes from "prop-types";
import { Menu, X, HardDrive, RefreshCw, Power } from "lucide-react";

const Header = ({ logo, sidebarOpen, setSidebarOpen, systemStats, turnOffSystem, handleScanSystem }) => {
  const handlePowerClick = () => {
    if (window.confirm("Sistem kapatılacaktır, onaylıyor musunuz?")) {
      turnOffSystem();
    }
  };

  return (
    <header className="bg-white shadow-lg border-b-2 border-gradient-to-r from-cyan-400 to-blue-500">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="flex items-center space-x-3">
            <img src={logo} alt="AI Nextus" className="w-16 h-16" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-800 to-blue-600 bg-clip-text text-transparent">
                AI Nextus
              </h1>
              <p className="text-sm text-gray-500">Container Model Manager</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-gray-600">{systemStats.runningModels} Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <HardDrive className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600">{(systemStats.diskUsage / 1024).toFixed(1)} Used</span>
            </div>
            <button
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Scan system"
            onClick={handleScanSystem}
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
          </div>
          <button
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Turn on/off"
            onClick={handlePowerClick}
          >
            <Power className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

Header.propTypes = {
  logo: PropTypes.string.isRequired,
  sidebarOpen: PropTypes.bool.isRequired,
  setSidebarOpen: PropTypes.func.isRequired,
  systemStats: PropTypes.shape({
    runningContainers: PropTypes.number.isRequired,
    usedStorage: PropTypes.string.isRequired
  }).isRequired
};

export default Header;
