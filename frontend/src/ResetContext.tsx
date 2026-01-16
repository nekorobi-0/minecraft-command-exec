// ResetContext.js
import React from 'react';
import { createContext, useState, useContext } from 'react';

// コンテキスト作成
const ResetContext = createContext(() => { });
// これでアプリを囲む
export const ResetProvider = ({ children }: { children: React.ReactNode }) => {
    const [resetKey, setResetKey] = useState(0);

    const triggerReset = () => {
        setResetKey((prev) => prev + 1);
    };

    return (
        <ResetContext.Provider value={triggerReset}>
            {/* 
            ここで key を指定しているため、triggerReset が呼ばれて 
            key が変わると、children（アプリ全体）が破棄＆再生成されます
      */}
            <div key={resetKey} style={{ height: '100%' }}>
                {children}
            </div>
        </ResetContext.Provider>
    );
};

// 子コンポーネントで使うためのカスタムフック
export const usePageReset = () => {
    return useContext(ResetContext);
};