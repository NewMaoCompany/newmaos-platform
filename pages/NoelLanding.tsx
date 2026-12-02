import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const NoelLanding: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === 'NOEL_EXIT') {
        navigate('/dashboard', { replace: true });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#04060a] overflow-hidden">
      <iframe
        src="/noel.html"
        title="NOËL MMXXVI"
        className="w-full h-full border-0 block"
        allow="autoplay; camera; microphone; fullscreen"
      />
    </div>
  );
};
