import React, { useState } from 'react';
import { Save, Info, Sliders, ToggleLeft, ToggleRight, Database, Bell } from 'lucide-react';

const Settings = () => {
  const [autoRefresh, setAutoRefresh] = useState('30s');
  const [dataSync, setDataSync] = useState(true);
  const [apiThreshold, setApiThreshold] = useState(450);
  const [alertNotify, setAlertNotify] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg('System configurations successfully saved.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="glass-card p-6 rounded-2xl border border-white/5">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
          <div className="bg-accentCyan/10 p-2 rounded-lg text-accentCyan">
            <Sliders size={16} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-display">System Controls</h3>
            <p className="text-[10px] text-gray-500 font-medium">Manage data pulling and pipeline intervals</p>
          </div>
        </div>

        {successMsg && (
          <div className="mb-6 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xxs font-semibold">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 text-xs">
          {/* Refresh Intervals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div>
              <label className="block font-semibold text-gray-200 mb-1.5">Auto-Refresh Frequency</label>
              <p className="text-[10px] text-gray-500 leading-normal mb-2">Adjust frequency rate for real-time background charts compilation</p>
            </div>
            <select
              value={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] text-gray-300 hover:text-white outline-none cursor-pointer w-full"
            >
              <option value="5s" className="bg-darkBg">Real-Time (5 seconds)</option>
              <option value="30s" className="bg-darkBg">Standard (30 seconds)</option>
              <option value="5m" className="bg-darkBg">Slow (5 minutes)</option>
              <option value="none" className="bg-darkBg">Disabled (Manual Refresh)</option>
            </select>
          </div>

          <hr className="border-white/5" />

          {/* Sync Switch */}
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <label className="block font-semibold text-gray-200 mb-0.5">Database Syncing Mode</label>
              <p className="text-[10px] text-gray-500 leading-normal">Permit real-time query aggregation with the cloud data source server</p>
            </div>
            <button
              type="button"
              onClick={() => setDataSync(!dataSync)}
              className="text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              {dataSync ? (
                <div className="flex items-center gap-1.5 text-accentCyan">
                  <span className="font-bold text-[10px]">ACTIVE</span>
                  <ToggleRight size={32} className="stroke-[1.5]" />
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-gray-500">
                  <span className="font-semibold text-[10px]">PAUSED</span>
                  <ToggleLeft size={32} className="stroke-[1.5]" />
                </div>
              )}
            </button>
          </div>

          <hr className="border-white/5" />

          {/* Threshold Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block font-semibold text-gray-200 mb-0.5">API Request Threshold Cap</label>
                <p className="text-[10px] text-gray-500 leading-normal">Alert administrators if queries per second exceeds this limit</p>
              </div>
              <span className="text-xxs px-2 py-1 rounded bg-white/5 text-accentCyan font-bold">{apiThreshold} qps</span>
            </div>
            <input
              type="range"
              min="50"
              max="1000"
              value={apiThreshold}
              onChange={(e) => setApiThreshold(Number(e.target.value))}
              className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-accentCyan"
            />
          </div>

          <hr className="border-white/5" />

          {/* Notifications Check */}
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <label className="block font-semibold text-gray-200 mb-0.5">Anomaly Alerts Notification</label>
              <p className="text-[10px] text-gray-500 leading-normal">Send automated email notifications when transaction values drop abnormally</p>
            </div>
            <button
              type="button"
              onClick={() => setAlertNotify(!alertNotify)}
              className="text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              {alertNotify ? (
                <div className="flex items-center gap-1.5 text-accentCyan">
                  <span className="font-bold text-[10px]">ENABLED</span>
                  <ToggleRight size={32} className="stroke-[1.5]" />
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-gray-500">
                  <span className="font-semibold text-[10px]">MUTED</span>
                  <ToggleLeft size={32} className="stroke-[1.5]" />
                </div>
              )}
            </button>
          </div>

          <hr className="border-white/5" />

          {/* Action Row */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
              <Info size={12} className="text-accentCyan" />
              <span>Local browser changes will persist in storage cache</span>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-neon-gradient hover:opacity-90 text-darkBg font-bold transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,242,254,0.15)]"
            >
              <Save size={14} />
              <span>Save Configurations</span>
            </button>
          </div>
        </form>
      </div>

      {/* Info card */}
      <div className="glass-card p-5 rounded-2xl flex items-start gap-4 border border-white/5">
        <div className="bg-accentBlue/10 p-2 rounded-xl text-accentBlue shrink-0">
          <Database size={16} />
        </div>
        <div className="space-y-1">
          <h4 className="text-[11px] font-bold text-gray-200 uppercase tracking-wide">Developer Sandbox Core</h4>
          <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
            This settings sheet manages mock integrations. If deployed in real SaaS architectures, these triggers hook directly to Redis key expiration and Auth0 JWT configurations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
