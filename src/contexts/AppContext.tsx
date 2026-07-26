import React, { createContext, useContext, useState, useEffect } from 'react';
import { DataCenter, TimeRange, UserSettings, Notification } from '../types';
import { mockDataCenters, mockNotifications, mockDefaultSettings } from '../data/mockData';
import { settingsService } from '../services/apiServices';

export interface LiveTelemetry {
  timestamp: string;
  totalPowerKw: number;
  coolingPowerKw: number;
  itLoadKw: number;
  pue: number;
  averageTemperatureC: number;
  activeAnomalies: number;
  liveRacks?: { id: string; temperatureC: number }[];
}

interface AppContextType {
  dataCenters: DataCenter[];
  selectedDc: DataCenter;
  setSelectedDc: (dc: DataCenter) => void;
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: (range: TimeRange) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  userSettings: UserSettings;
  updateUserSettings: (newSettings: Partial<UserSettings>) => void;
  notifications: Notification[];
  unreadNotificationCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  lastSyncTime: string;
  refreshDataSync: () => void;
  liveTelemetry: LiveTelemetry | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dataCenters, setDataCenters] = useState<DataCenter[]>([]);
  const [selectedDc, setSelectedDc] = useState<DataCenter>({
    id: 'dc-01', name: 'Loading...', location: '', totalCapacityKw: 0, activeRacks: 0, totalRacks: 0, status: 'Operational'
  });
  const [selectedTimeRange, setSelectedTimeRange] = useState<TimeRange>('24H');
  const [userSettings, setUserSettings] = useState<UserSettings>(settingsService.getSettings());
  const [theme, setTheme] = useState<'dark' | 'light'>(userSettings.theme || 'dark');
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Just now');
  const [liveTelemetry, setLiveTelemetry] = useState<LiveTelemetry | null>(null);

  useEffect(() => {
    // WebSocket Connection for Live Telemetry
    if (!selectedDc || selectedDc.id === 'dc-01' && selectedDc.name === 'Loading...') return;
    
    const wsUrl = `ws://localhost:8000/api/v1/ws/telemetry?dc_id=${selectedDc.id}`;
    const ws = new WebSocket(wsUrl);
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setLiveTelemetry(data);
      } catch (e) {
        console.error("Failed to parse websocket data", e);
      }
    };
    
    ws.onerror = (error) => console.error("WebSocket Error:", error);
    
    return () => {
      ws.close();
    };
  }, [selectedDc.id]);

  useEffect(() => {
    // Fetch real data centers on mount
    const fetchDCs = async () => {
      try {
        const res = await fetch('/api/v1/infrastructure/datacenters');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data && json.data.length > 0) {
            setDataCenters(json.data);
            setSelectedDc(json.data[0]);
          }
        }
      } catch (e) {
        console.error("Failed to load datacenters from API", e);
      }
    };
    fetchDCs();
  }, []);

  // Sync theme with HTML class attribute
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    updateUserSettings({ theme: nextTheme });
  };

  const updateUserSettings = (newSettings: Partial<UserSettings>) => {
    const updated = { ...userSettings, ...newSettings };
    setUserSettings(updated);
    settingsService.saveSettings(updated);
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const refreshDataSync = () => {
    const now = new Date();
    setLastSyncTime(`${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`);
  };

  return (
    <AppContext.Provider
      value={{
        dataCenters,
        selectedDc,
        setSelectedDc,
        selectedTimeRange,
        setSelectedTimeRange,
        theme,
        setTheme,
        toggleTheme,
        userSettings,
        updateUserSettings,
        notifications,
        unreadNotificationCount,
        markNotificationRead,
        markAllNotificationsRead,
        lastSyncTime,
        refreshDataSync,
        liveTelemetry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
