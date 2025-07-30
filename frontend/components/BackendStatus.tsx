'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

interface BackendStatusProps {
  onStatusChange?: (isOnline: boolean) => void;
}

const BackendStatus: React.FC<BackendStatusProps> = ({ onStatusChange }) => {
  const [isOnline, setIsOnline] = useState<boolean>(false);
  const [isChecking, setIsChecking] = useState<boolean>(true);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  const checkBackendStatus = async () => {
    try {
      setIsChecking(true);
      const response = await axios.get('http://localhost:8000/health', {
        timeout: 5000,
      });
      
      if (response.status === 200) {
        setIsOnline(true);
        onStatusChange?.(true);
      } else {
        setIsOnline(false);
        onStatusChange?.(false);
      }
    } catch (error) {
      setIsOnline(false);
      onStatusChange?.(false);
    } finally {
      setIsChecking(false);
      setLastCheck(new Date());
    }
  };

  useEffect(() => {
    checkBackendStatus();
    
    // Check status every 30 seconds
    const interval = setInterval(checkBackendStatus, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (isChecking && lastCheck === null) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
        <span className="text-sm text-gray-600">Checking backend status...</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-3 border rounded-lg mb-4">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <div>
          <div className="font-medium">
            Backend Status: 
            <Badge variant={isOnline ? "default" : "destructive"} className="ml-2">
              {isOnline ? 'Online' : 'Offline'}
            </Badge>
          </div>
          {lastCheck && (
            <div className="text-sm text-gray-500">
              Last checked: {lastCheck.toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>
      
      <button
        onClick={checkBackendStatus}
        disabled={isChecking}
        className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {isChecking ? 'Checking...' : 'Refresh'}
      </button>

      {!isOnline && (
        <Alert className="mt-3">
          <AlertTitle>Backend Not Available</AlertTitle>
          <div className="mt-2">
            <p className="text-sm">The NaviMed backend server is not running. To start it:</p>
            <ol className="list-decimal list-inside text-sm mt-2 space-y-1">
              <li>Open Command Prompt as Administrator</li>
              <li>Navigate to: <code className="bg-gray-100 px-1 rounded">C:\Users\naman\Desktop\Capstone</code></li>
              <li>Run: <code className="bg-gray-100 px-1 rounded">start_backend.bat</code></li>
              <li>Wait for "Application startup complete" message</li>
              <li>Refresh this page</li>
            </ol>
            <p className="text-sm mt-2">
              Alternative: Run <code className="bg-gray-100 px-1 rounded">cd backend && python -m uvicorn main:app --reload</code>
            </p>
          </div>
        </Alert>
      )}
    </div>
  );
};

export default BackendStatus;
