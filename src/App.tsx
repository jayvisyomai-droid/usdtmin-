import React, { useCallback, useEffect, useState } from 'react';
import { DownloadFaqSupportLegalSection } from './components/DownloadFaqSupportLegalSection';
import { Footer } from './components/Footer';
import { GamesAndSpinSection } from './components/GamesAndSpinSection';
import { HeroAndPhonePreview } from './components/HeroAndPhonePreview';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MiningFeaturesSection } from './components/MiningFeaturesSection';
import { PendulumWipeHero } from './components/PendulumWipeHero';
import { RewardsAndCheckInSection } from './components/RewardsAndCheckInSection';
import { WalletOverviewSection } from './components/WalletOverviewSection';
import { fetchPublicPlatformStatus } from './services/publicApi';
import type { PublicPlatformState } from './types/app';

export const App: React.FC = () => {
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms'>('privacy');
  const [platformState, setPlatformState] = useState<PublicPlatformState>({
    status: 'loading',
    healthOk: false,
    withdrawalConfig: null,
    errorMessage: null,
    lastCheckedAt: null,
  });

  const loadPublicStatus = useCallback(async () => {
    setPlatformState((prev) => ({
      ...prev,
      status: 'loading',
      errorMessage: null,
    }));

    const result = await fetchPublicPlatformStatus();
    const isOnline = result.healthOk || result.withdrawalConfig !== null;

    setPlatformState({
      status: isOnline ? 'online' : 'offline',
      healthOk: result.healthOk,
      withdrawalConfig: result.withdrawalConfig,
      errorMessage: result.errorMessage,
      lastCheckedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    });
  }, []);

  useEffect(() => {
    void loadPublicStatus();
  }, [loadPublicStatus]);

  return (
    <div className="min-h-screen bg-[#080D12] text-[#F5F7FA] flex flex-col">
      <main className="flex-1">
        <PendulumWipeHero />
        <HeroAndPhonePreview />
        <HowItWorksSection />
        <MiningFeaturesSection />
        <RewardsAndCheckInSection />
        <GamesAndSpinSection />
        <WalletOverviewSection
          platformState={platformState}
          onRefresh={() => void loadPublicStatus()}
        />
        <DownloadFaqSupportLegalSection
          legalTab={legalTab}
          onChangeLegalTab={setLegalTab}
        />
      </main>

      <Footer apiStatus={platformState.status} onSelectLegalTab={setLegalTab} />
    </div>
  );
};

export default App;
