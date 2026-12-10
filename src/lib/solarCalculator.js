export const profileFactors = {
  'Durante o dia': 0.72,
  'Durante a noite': 0.32,
  'Consumo equilibrado': 0.52,
  'Não sei informar': 0.48,
}

export const DEFAULT_MODULE_WP = 600

export function calculateSolarSimulation({ consumption, bill = 0, monthlyYield, profile = 'Não sei informar', moduleWp = DEFAULT_MODULE_WP }) {
  const monthlyConsumption = Number(consumption)
  const monthlyBill = Number(bill)
  if (!Number.isFinite(monthlyConsumption) || monthlyConsumption <= 0) throw new Error('O consumo mensal deve ser maior que zero.')
  if (!Array.isArray(monthlyYield) || monthlyYield.length !== 12 || monthlyYield.some(value => !Number.isFinite(Number(value)) || Number(value) <= 0)) throw new Error('São necessários 12 valores mensais de geração regional.')
  if (!Number.isFinite(moduleWp) || moduleWp <= 0) throw new Error('A potência do módulo deve ser maior que zero.')

  const annualConsumption = monthlyConsumption * 12
  const annualYieldPerKwp = monthlyYield.reduce((sum, month) => sum + Number(month), 0)
  const recommendedKwp = annualConsumption / annualYieldPerKwp
  const moduleCount = Math.ceil((recommendedKwp * 1000) / moduleWp)
  const installedKwp = (moduleCount * moduleWp) / 1000
  const monthlyGeneration = monthlyYield.map(value => Number(value) * installedKwp)
  const annualGeneration = monthlyGeneration.reduce((sum, month) => sum + month, 0)
  const directUse = profileFactors[profile] ?? profileFactors['Não sei informar']
  const hasBill = Number.isFinite(monthlyBill) && monthlyBill > 0
  const currentAnnualBill = hasBill ? monthlyBill * 12 : null
  const effectiveGeneration = Math.min(annualGeneration * directUse, annualConsumption)
  const annualSavings = hasBill ? Math.min(currentAnnualBill, effectiveGeneration * (monthlyBill / monthlyConsumption)) : null
  const projectedBill = hasBill ? Math.max(0, monthlyBill - annualSavings / 12) : null
  const reduction = hasBill ? (annualSavings / currentAnnualBill) * 100 : null

  return {
    consumption: monthlyConsumption,
    bill: hasBill ? monthlyBill : null,
    annualConsumption,
    annualYieldPerKwp,
    recommendedKwp,
    moduleCount,
    installedKwp,
    monthlyGeneration,
    annualGeneration,
    annualSavings,
    projectedBill,
    reduction,
    directUse,
  }
}
