import { useState, useEffect } from 'react';
import {
    Power,
} from 'lucide-react';
import { usePageReset } from '../ResetContext';
const RebootButton = () => {
    const [isRebooting, setIsRebooting] = useState(false);
    const [remainInterval, setRemainInterval] = useState(0);
    const [intervalDuration, setIntervalDuration] = useState(0);
    const triggerReset = usePageReset();
    const progress = (remainInterval / intervalDuration) * 100;
    const handleReboot = async () => {
        if (isRebooting) return;
        setIsRebooting(true);
        const token = localStorage.getItem("access_token");
        try {
            await fetch("/api/reboot", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // ★ ここで Authorization ヘッダーを付与
                    "Authorization": `Bearer ${token}`
                }
            }).then((response) => {
                if (response.ok) {
                    triggerReset()
                }
            })
        } catch (error) {
            console.error("通信エラー", error);
        }
    };

    useEffect(() => {
        if (!isRebooting) return;
        const COOLDOWN_SYCLE = 50
        const interval = setInterval(() => {
            setRemainInterval((prev) => {
                if (prev <= 0) {
                    clearInterval(interval);
                    setIsRebooting(false);
                    return 0;
                }
                return prev - COOLDOWN_SYCLE / 1000; // Decrease progress
            });
        }, COOLDOWN_SYCLE); // 5 seconds total (100 * 50ms)

        return () => clearInterval(interval);
    }, [isRebooting]);

    useEffect(() => {
        fetch("/api/getCooldown",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                }
            }
        )
            .then(response => response.json())
            .then(data => {
                setIsRebooting(data.cooldown != 0)
                setIntervalDuration(data.cooldownduration);
                setRemainInterval(data.cooldown);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }, [])
    return (
        <button
            onClick={handleReboot}
            disabled={isRebooting}
            className={`
        relative w-full h-24 group overflow-hidden border transition-all duration-300
        ${isRebooting ? 'border-cyber-accent/50 cursor-not-allowed' : 'border-cyber-primary hover:border-cyber-primary hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] cursor-pointer'}
        `}
        >
            {/* Progress Bar Background */}
            <div
                className="absolute inset-0 bg-cyber-primarylight/80 transition-transform duration-100 ease-linear origin-left z-10"
                style={{ transform: `scaleX(${progress / 100})` }}
            ></div>

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center h-full space-y-2">
                <Power
                    size={32}
                    className={`transition-colors duration-300 ${isRebooting ? 'text-cyber-accent animate-pulse' : 'text-cyber-primary group-hover:text-white'}`}
                />
                <span className={`text-xl font-cyber tracking-[0.2em] font-bold uppercase transition-colors duration-300 ${isRebooting ? 'text-cyber-accent' : 'text-cyber-primary group-hover:text-white'}`}>
                    {isRebooting ? `COOLDOWN ${Math.ceil(remainInterval)}s` : 'REBOOT'}
                </span>
            </div>

            {/* Button Glitch/Scanline effect overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,243,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[shine_1s_infinite]"></div>
        </button>
    );
};
export default RebootButton;