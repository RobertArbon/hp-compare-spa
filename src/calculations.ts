
export type UserConfig = {
  totalGasConsumption: number,
  nonHeatingGasConsumption: number, // kWh/year 
  totalElectricityConsumption: number, // kWh/year
  gasUnitPrice: number, // p/kWh
  electricityUnitPrice: number, // p/kWh
  gasStandingCharge: number, // p/day
  electricityStandingCharge: number, // p/day
  hasGasCooker: boolean,
  boilerEfficiency: number, // %
  heatPumpSCOP: number, 
}
export const defaultConfig: UserConfig = {
  totalGasConsumption: 12000, // kWh/year
  nonHeatingGasConsumption: 183, // kWh/year 
  totalElectricityConsumption: 3000, // kWh/year
  gasUnitPrice: 6.0, // p/kWh
  electricityUnitPrice: 24.5, // p/kWh
  gasStandingCharge: 31.7, // p/day
  electricityStandingCharge: 63.3, // p/day
  hasGasCooker: false,
  boilerEfficiency: 85, // %
  heatPumpSCOP: 3.4, // efficiency factor
};

export type UserCosts = {
  carbon_kgCO2: number,
  electricityCost_gbp: number,
  gasCost_gpb: number,
};

export type ScenarioCosts = {
  gasScenario: UserCosts, 
  heatPumpScenario: UserCosts,
}

// Carbon intensity factors (kg CO2 per kWh)
const CARBON_INTENSITY = {
  gas: 0.184,
  electricity: 0.233, // UK grid average 2024
};

function calcGasScenario(config: UserConfig) : UserCosts & { deliveredHeat : number} {
  const gasCost = (config.gasUnitPrice*config.totalGasConsumption + config.gasStandingCharge*365)/100;

  const electricityCost = (config.totalElectricityConsumption*config.electricityUnitPrice + config.electricityStandingCharge*365)/100;

  const deliveredHeat = (config.totalGasConsumption - Number(config.hasGasCooker)*config.nonHeatingGasConsumption)/config.boilerEfficiency; 

  const carbon = config.totalGasConsumption*CARBON_INTENSITY.gas;

  return { carbon_kgCO2: carbon, electricityCost_gbp: electricityCost, gasCost_gpb: gasCost, deliveredHeat}
}; 

function calcHeatPumpScenario(config: UserConfig & { deliveredHeat: number }) : UserCosts {
  const gasConsumption = (Number(config.hasGasCooker)*config.nonHeatingGasConsumption);

  const gasCost = (config.gasUnitPrice*gasConsumption + config.gasStandingCharge*365)/100;

  const electricityDemandForHeating = config.deliveredHeat/config.heatPumpSCOP;
 
  const totalElectricityDemand = (electricityDemandForHeating + config.totalElectricityConsumption); 

  const electricityCost = (totalElectricityDemand*config.electricityUnitPrice + config.electricityStandingCharge*365)/100;

  const carbon = totalElectricityDemand*CARBON_INTENSITY.electricity;

  return { carbon_kgCO2: carbon, electricityCost_gbp: electricityCost, gasCost_gpb: gasCost};

}

export default function calculateScenarioCosts(userConfig: UserConfig): ScenarioCosts {
  const {deliveredHeat, ...gasCost } = calcGasScenario(userConfig);
  const heatPumpCost = calcHeatPumpScenario({...userConfig, deliveredHeat});
  return {gasScenario: gasCost, heatPumpScenario: heatPumpCost};
};