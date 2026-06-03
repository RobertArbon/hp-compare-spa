import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { UserConfig } from '../calculations';

type Props = {
  showForm: boolean;
  userConfig: UserConfig;
  onConfigUpdate: (key: keyof UserConfig, value: UserConfig[keyof UserConfig]) => void;
};

const initVisibileLevels = (): Map<number, boolean> => {
  const map = new Map();
  return map.set(1, false).set(2, false).set(3, false);
};


export default function Form({ showForm, userConfig, onConfigUpdate }: Props) {
  const levelOne = useRef<HTMLInputElement>(null);
  const levelTwo = useRef<HTMLInputElement>(null);
  const levelThree = useRef<HTMLInputElement>(null);

  const levelScroller = (isVisible: boolean, ref: typeof levelOne) => {
    if (isVisible){
      ref.current?.scrollIntoView({behavior: 'smooth', block: 'center'})
    }
  };

  const [visibleLevels, setVisibleLevels] = useState(initVisibileLevels);


  const onToggleLevel = (levelNum: number) => {
    const next = new Map(visibleLevels);
    next.set(levelNum, !next.get(levelNum));
    setVisibleLevels(() => next);
  };


  return (
    <AnimatePresence>
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
          onAnimationComplete={()=> levelScroller(showForm, levelOne)}
        >
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="mb-6">Customize Your Calculation</h2>

            {/* Level 1 */}
            <div className="mb-8 pb-8 border-b border-border">
              <h3 className="mb-4 text-primary">Energy Consumption</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="totalGas" className="block mb-2">
                    Total Annual Gas Consumption (kWh/year)
                  </label>
                  <input
                    id="totalGas"
                    ref={levelOne}
                    type="number"
                    value={userConfig.totalGasConsumption}
                    onChange={(e) => onConfigUpdate('totalGasConsumption', Number(e.target.value))}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0"
                  />
                </div>
                <div>
                  <label htmlFor="totalElec" className="block mb-2">
                    Total Annual Electricity Consumption (kWh/year)
                  </label>
                  <input
                    id="totalElec"
                    type="number"
                    value={userConfig.totalElectricityConsumption}
                    onChange={(e) => onConfigUpdate('totalElectricityConsumption', Number(e.target.value))}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                    min="0"
                  />
                </div>
              </div>
            </div>

            {/* Level 2 */}
            <div className="mb-8">
              <button
                onClick={() => onToggleLevel(2)}
                className="flex items-center justify-between w-full mb-4 text-left"
              >
                <h3 className="text-primary">Energy Pricing (Optional)</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${visibleLevels.get(2) ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {visibleLevels.get(2) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid md:grid-cols-2 gap-6"
                    onAnimationComplete={()=> levelScroller(!!visibleLevels.get(2), levelTwo)}
                  >
                    <div>
                      <label htmlFor="gasPrice" className="block mb-2">
                        Gas Unit Price (p/kWh)
                      </label>
                      <input
                        id="gasPrice"
                        ref={levelTwo}
                        type="number"
                        step="0.1"
                        value={userConfig.gasUnitPrice}
                        onChange={(e) => onConfigUpdate('gasUnitPrice', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0"
                      />
                    </div>
                    <div>
                      <label htmlFor="elecPrice" className="block mb-2">
                        Electricity Unit Price (p/kWh)
                      </label>
                      <input
                        id="elecPrice"
                        type="number"
                        step="0.1"
                        value={userConfig.electricityUnitPrice}
                        onChange={(e) => onConfigUpdate('electricityUnitPrice', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0"
                      />
                    </div>
                    <div>
                      <label htmlFor="gasStanding" className="block mb-2">
                        Gas Standing Charge (p/day)
                      </label>
                      <input
                        id="gasStanding"
                        type="number"
                        step="0.1"
                        value={userConfig.gasStandingCharge}
                        onChange={(e) => onConfigUpdate('gasStandingCharge', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0"
                      />
                    </div>
                    <div>
                      <label htmlFor="elecStanding" className="block mb-2">
                        Electricity Standing Charge (p/day)
                      </label>
                      <input
                        id="elecStanding"
                        type="number"
                        step="0.1"
                        value={userConfig.electricityStandingCharge}
                        onChange={(e) => onConfigUpdate('electricityStandingCharge', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Level 3 */}
            <div>
              <button
                onClick={() => onToggleLevel(3)}
                className="flex items-center justify-between w-full mb-4 text-left"
              >
                <h3 className="text-primary">Advanced Settings (Optional)</h3>
                <ChevronDown className={`w-5 h-5 transition-transform ${visibleLevels.get(3) ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {visibleLevels.get(3) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid md:grid-cols-2 gap-6"
                    onAnimationComplete={()=> levelScroller(!!visibleLevels.get(3), levelThree)}
                  >
                    <div>
                      <label className="block mb-2">
                        Do you have a gas cooker?
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            ref={levelThree}
                            checked={userConfig.hasGasCooker}
                            onChange={() => onConfigUpdate('hasGasCooker', true)}
                            className="w-4 h-4"
                          />
                          <span>Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={!userConfig.hasGasCooker}
                            onChange={() => onConfigUpdate('hasGasCooker', false)}
                            className="w-4 h-4"
                          />
                          <span>No</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="boilerEff" className="block mb-2">
                        Boiler Efficiency (%)
                      </label>
                      <input
                        id="boilerEff"
                        type="number"
                        value={userConfig.boilerEfficiency}
                        onChange={(e) => onConfigUpdate('boilerEfficiency', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0"
                        max="100"
                      />
                    </div>
                    <div>
                      <label htmlFor="heatPumpSCOP" className="block mb-2">
                        Heat Pump Efficiency (SCOP)
                      </label>
                      <input
                        id="heatPumpSCOP"
                        type="number"
                        step="0.1"
                        value={userConfig.heatPumpSCOP}
                        onChange={(e) => onConfigUpdate('heatPumpSCOP', Number(e.target.value))}
                        className="w-full px-4 py-2 border border-border rounded-lg bg-input-background focus:outline-none focus:ring-2 focus:ring-ring"
                        min="0.1"
                        max="5"
                      />
                      <p className="text-sm text-muted-foreground mt-1">
                        Typical range: 2.5 - 4.0
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
