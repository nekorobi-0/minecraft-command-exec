import React from 'react';

const CyberPanel = ({ children, className = "", noBorder = false }: { children: React.ReactNode, className?: string, noBorder?: boolean }) => (
  <div className={`relative bg-cyber-bg/80 backdrop-blur-sm ${!noBorder ? 'cyber-border' : ''} ${className}`}>
    {!noBorder && (
      <>
        {/* Decorative corner accents */}
        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-cyber-primary opacity-50"></div>
        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-cyber-primary opacity-50"></div>
        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-cyber-primary opacity-50"></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-cyber-primary opacity-50"></div>
      </>
    )}
    {children}
  </div>
);

export default CyberPanel;
