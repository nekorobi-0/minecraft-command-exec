

import { useState } from "react";
import { FaDiscord } from "react-icons/fa";
import { SiGrafana } from "react-icons/si";
import './index.css'
import CyberPanel from './components/CyberPanel';
import HistoryViewer from './components/HistoryViewer';

import RebootButton from "./components/RebootButton";
import UserInfo from "./components/UserInfo";


const DiscordLoginButton = () => (
  <button className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-[#5865F2] hover:bg-[#4752C4] text-white font-cyber font-bold tracking-wider transition-all duration-300 border border-[#5865F2] hover:shadow-[0_0_15px_rgba(88,101,242,0.5)] group relative overflow-hidden"
    onClick={() => window.location.href = `https://discord.com/oauth2/authorize?client_id=1459373551864774716&response_type=code&redirect_uri=${encodeURIComponent(window.location.origin)}%2Fauth%2Fcallback&scope=identify+guilds+email`}>
    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
    <FaDiscord size={48} />
    <span className="relative z-10">LOGIN WITH DISCORD</span>
  </button>
);

const DiscordLogoutButton = ({ onLogout }: { onLogout: () => void }) => (
  <button className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-[#4A5568] hover:bg-[#38404f] text-white font-cyber font-bold tracking-wider transition-all duration-300 border border-[#4A5568] hover:shadow-[0_0_15px_rgba(255,0,0,0.5)] group relative overflow-hidden"
    onClick={onLogout}>
    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
    <FaDiscord size={48} />
    <span className="relative z-10">LOGOUT</span>
  </button>
);

const GrafanaButton = () => (
  <button
    className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-cyber-secondary hover:bg-cyber-secondary/80 text-white font-cyber font-bold tracking-wider transition-all duration-300 border border-cyber-secondary hover:shadow-[0_0_15px_rgba(255,100,243,0.5)] group relative overflow-hidden"
    onClick={() => window.open("https://grafana.nullwebservice.uk/d/fm-_MB37z/minecraft-server-stats?orgId=1")}

  >
    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
    <SiGrafana size={48} />
    <span className="relative z-10">VIEW MORE STATUS IN GRAFANA</span>
  </button>
);

function App() {
  const token = localStorage.getItem("access_token");
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);


  const handleLogout = () => {
    localStorage.removeItem("access_token");
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-text font-mono relative overflow-hidden scanlines selection:bg-cyber-primary selection:text-black flex items-center justify-center p-4 md:p-8">

      {/* Background Grid */}
      <div className="absolute inset-0 bg-cyber-grid bg-[length:40px_40px] opacity-20 pointer-events-none"></div>

      {/* Main Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">

        {/* Left Section: Action Controls */}
        <div className="md:col-span-5 flex flex-col justify-center space-y-8">
          <div className="mb-4">
            <h1 className="text-4xl md:text-5xl font-cyber font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary drop-shadow-[0_0_10px_rgba(0,243,255,0.3)] mb-2">
              SERVER
              <br />
              CONTROL
              <br />
              INTERFACE
            </h1>
            {isLoggedIn && <UserInfo />}
          </div>

          <CyberPanel className="p-6">
            <div className="mb-4 text-xs text-cyber-primary/70 uppercase tracking-widest border-b border-cyber-primary/20 pb-2">
              System Operations
            </div>
            <RebootButton />
            <div className="mt-4 text-xs text-gray-500 text-center font-mono">
              WARNING: This action will restart the server instance.
            </div>
          </CyberPanel>
        </div>

        {/* Right Section: Auth & History */}
        <div className="md:col-span-7 flex flex-col gap-6">

          {/* Auth Area */}
          <CyberPanel className="p-6 grid grid-cols-2" noBorder>
            <GrafanaButton />
            {isLoggedIn ? (
              <DiscordLogoutButton onLogout={handleLogout} />
            ) : (
              <DiscordLoginButton />
            )}
          </CyberPanel>

          {/* History Viewer */}
          <div className="flex-1">
            <HistoryViewer />
          </div>

        </div>

      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-2 bg-gradient-to-r from-cyber-primary via-cyber-secondary to-cyber-primary opacity-50"></div>
      <div className="fixed bottom-4 right-6 text-xs text-cyber-primary/30 font-mono">
        V1.0.2_BETA // SECURE_CONNECTION
      </div>
    </div>
  );
}

export default App;
