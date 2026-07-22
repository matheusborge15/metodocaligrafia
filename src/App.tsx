import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FunnelPageWrapper } from './components/FunnelPageWrapper';
import { Step1Hero } from './pages/Step1Hero';
import { Step2HowItWorks } from './pages/Step2HowItWorks';
import { Step3SocialProof } from './pages/Step3SocialProof';
import { Step4Offer } from './pages/Step4Offer';
import { Step5Upsell } from './pages/Step5Upsell';
import { Step6Checkout } from './pages/Step6Checkout';

export default function App() {
  const TOTAL_STEPS = 6;

  // Sync step with URL query parameter
  const [currentStep, setCurrentStep] = useState<number>(() => {
    const params = new URLSearchParams(window.location.search);
    const stepParam = parseInt(params.get('step') || '1', 10);
    return stepParam >= 1 && stepParam <= TOTAL_STEPS ? stepParam : 1;
  });

  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('step', currentStep.toString());
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const handleNextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleAcceptPremium = () => {
    setSelectedPlan('premium');
    window.location.href = 'https://pay.cakto.com.br/hitvdz5';
  };

  const handleDeclineToBasic = () => {
    setSelectedPlan('basic');
    window.location.href = 'https://pay.cakto.com.br/fuz2235_996070';
  };

  return (
    <FunnelPageWrapper
      currentStep={currentStep}
      totalSteps={TOTAL_STEPS}
      onPrevStep={handlePrevStep}
      showBackLink={currentStep > 1 && currentStep < 6}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          {currentStep === 1 && <Step1Hero onNext={handleNextStep} />}
          {currentStep === 2 && <Step2HowItWorks onNext={handleNextStep} />}
          {currentStep === 3 && <Step3SocialProof onNext={handleNextStep} />}
          {currentStep === 4 && <Step4Offer onNext={handleNextStep} />}
          {currentStep === 5 && (
            <Step5Upsell
              onAcceptPremium={handleAcceptPremium}
              onDeclineToBasic={handleDeclineToBasic}
            />
          )}
          {currentStep === 6 && (
            <Step6Checkout
              planType={selectedPlan}
              onSuccess={() => console.log('Pedido finalizado!')}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </FunnelPageWrapper>
  );
}
