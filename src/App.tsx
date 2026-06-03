import { useState, useMemo } from 'react'
import calculateScenarioCosts, { defaultConfig } from './calculations';
import type { UserConfig, ScenarioCosts } from './calculations';
import Hero from './components/Hero';
import SavingsDisplay from './components/SavingsDisplay';
import CallToActions from './components/CallToActions';
import Form from './components/Form';



function App() {

  const [showForm, setShowForm] = useState(false);
  const [userConfig, setUserConfig] = useState(defaultConfig);

  const costs: ScenarioCosts = useMemo(() => calculateScenarioCosts(userConfig), [userConfig]);

  const handleConfigUpdate = (key: keyof UserConfig, value: UserConfig[keyof UserConfig]) => {
    setUserConfig((prevConfig) => ({ ...prevConfig, [key]: value }));
  };

  const savings = {
    money: costs.gasScenario.gasCost_gpb + costs.gasScenario.electricityCost_gbp
      - (costs.heatPumpScenario.gasCost_gpb + costs.heatPumpScenario.electricityCost_gbp),
    carbon: costs.gasScenario.carbon_kgCO2 - costs.heatPumpScenario.carbon_kgCO2,
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-green-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <Hero />
        <SavingsDisplay savings={savings} />
        <CallToActions showForm={showForm} onToggle={() => setShowForm(!showForm)} />
        <Form
          showForm={showForm}
          userConfig={userConfig}
          onConfigUpdate={handleConfigUpdate}
        />
              {/* Information Footer */}
      <div className="mt-16 text-center text-sm text-muted-foreground">
        <p>
          Default values based on typical UK household consumption and 2024 energy prices.
          <br />
          Carbon intensity factors from UK Government data.
        </p>
      </div>
      </div>

    </div>
  );
}

export default App
