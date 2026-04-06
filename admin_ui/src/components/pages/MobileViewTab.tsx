'use client';
import { useState } from 'react';
import type { Page } from '@/lib/types/page';
import { Smartphone } from 'lucide-react';

interface MobileViewTabProps {
  page: Page;
}

const DEVICES = [
  { name: 'Iphone 12', width: 390, height: 844 },
  { name: 'samsung galaxy s7', width: 360, height: 640 },
  { name: 'galaxy s10 plus', width: 412, height: 869 },
];

export default function MobileViewTab({ page }: MobileViewTabProps) {
  const [selectedDevice, setSelectedDevice] = useState(DEVICES[0]);

  const websiteUrl = page.website?.websiteUrl || '';
  const pageUrl = page.pageUrl || '';
  const previewUrl = websiteUrl
    ? `${websiteUrl.replace(/\/$/, '')}/${pageUrl}`
    : '';

  return (
    <div className="p-6">
      <div className="flex gap-8">
        {/* Device Selector - Left Side */}
        <div className="w-40 flex-shrink-0 space-y-4">
          {DEVICES.map((device) => (
            <button
              key={device.name}
              onClick={() => setSelectedDevice(device)}
              className={`w-full rounded-lg border-2 p-3 transition-all ${
                selectedDevice.name === device.name
                  ? 'border-blue-500 shadow-md bg-white'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              {/* Device image placeholder */}
              <div className="w-full aspect-[3/4] bg-gray-100 rounded flex items-center justify-center mb-2">
                <Smartphone
                  size={40}
                  className={`${
                    selectedDevice.name === device.name
                      ? 'text-blue-500'
                      : 'text-gray-400'
                  }`}
                />
              </div>
              <p className="text-[10px] text-gray-600 text-center font-medium">
                {device.name}
              </p>
            </button>
          ))}
        </div>

        {/* Preview - Right Side */}
        <div className="flex-1 flex flex-col items-center">
          {previewUrl ? (
            <>
              {/* Phone frame */}
              <div
                className="border-[8px] border-gray-900 rounded-[2rem] overflow-hidden bg-white shadow-2xl"
                style={{ width: `${Math.min(selectedDevice.width * 0.85, 380)}px` }}
              >
                {/* Phone notch */}
                <div className="bg-gray-900 h-6 flex items-center justify-center">
                  <div className="w-16 h-3 bg-gray-800 rounded-full" />
                </div>
                <iframe
                  src={previewUrl}
                  style={{
                    width: `${selectedDevice.width}px`,
                    height: `${Math.min(selectedDevice.height * 0.65, 550)}px`,
                    transform: `scale(${Math.min(selectedDevice.width * 0.85, 380) / selectedDevice.width})`,
                    transformOrigin: 'top left',
                  }}
                  title="Mobile Preview"
                  className="border-0"
                />
              </div>
              {/* Device info */}
              <p className="text-sm text-gray-600 mt-4 font-medium">
                {selectedDevice.name} ({selectedDevice.width} x{' '}
                {selectedDevice.height})
              </p>
            </>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <Smartphone size={48} className="mx-auto mb-3 text-gray-300" />
              <p className="text-lg mb-1">No website URL configured</p>
              <p className="text-sm">
                Assign a website to this page to preview it.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
