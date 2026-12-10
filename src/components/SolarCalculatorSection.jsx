import React, { useState } from 'react'
import { ArrowRight, Check, CircleHelp, LoaderCircle, MapPin, SunMedium, Upload, X } from 'lucide-react'
import { calculateSolarSimulation } from '../lib/solarCalculator'

const initialValues = {
  inputMode: 'kwh',
  consumption: '',
  bill: '',
  location: '',
  propertyType: 'Residencial',
  connection: 'Não sei informar',
  profile: 'Não sei informar',
  hasSolar: 'Não',
  invoiceConsumption: '',
  invoiceBill: '',
  distributor: '',
  invoiceCity: '',
}

const formatMoney = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
const formatNumber = value => Number(value).toLocaleString('pt-BR', { maximumFractionDigits: 0 })

async function getRegionalSolarData(location) {
  const geoResponse = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=br&q=${encodeURIComponent(location)}`)
  if (!geoResponse.ok) throw new Error('Não foi possível identificar a localização.')
  const places = await geoResponse.json()
  if (!places.length) throw new Error('Localização não encontrada. Informe uma cidade ou CEP válido.')

  const place = places[0]
  const pvgisUrl = `/api/pvgis/api/v5_3/PVcalc?outputformat=json&browser=0&lat=${place.lat}&lon=${place.lon}&peakpower=1&loss=14&angle=10&aspect=0`
  const solarResponse = await fetch(pvgisUrl)
  if (!solarResponse.ok) throw new Error('A fonte regional de irradiação não respondeu. Tente novamente.')
  const solarData = await solarResponse.json()
  const monthly = solarData?.outputs?.monthly?.fixed
  if (!Array.isArray(monthly) || monthly.length < 12) throw new Error('Não foram encontrados dados solares suficientes para essa localização.')

  return {
    city: place.display_name?.split(',')[0] || location,
    state: place.address?.state || '',
    latitude: Number(place.lat),
    longitude: Number(place.lon),
    distributor: '',
    source: 'PVGIS',
    monthlyYield: monthly.map(item => Number(item.E_m || 0)),
  }
}

export function SolarCalculatorSection() {
  const [values, setValues] = useState(initialValues)
  const [invoice, setInvoice] = useState(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const update = event => {
    const { name, value } = event.target
    setValues(current => ({ ...current, [name]: value }))
    if (result) setResult(null)
  }

  const chooseMode = mode => {
    setValues(current => ({ ...current, inputMode: mode }))
    setResult(null)
    setStatus('')
  }

  const handleInvoice = event => {
    const file = event.target.files?.[0]
    if (!file) return
    setInvoice(file)
    setValues(current => ({ ...current, inputMode: 'invoice' }))
    setResult(null)
    setStatus('Arquivo selecionado. Revise ou preencha os dados identificados antes de calcular.')
  }

  const removeInvoice = () => {
    setInvoice(null)
    setValues(current => ({ ...current, inputMode: 'kwh' }))
    setStatus('')
  }

  const calculate = async event => {
    event.preventDefault()
    setLoading(true)
    setResult(null)
    setStatus('Identificando sua localização e consultando os dados solares regionais...')

    try {
      const consumption = Number(values.inputMode === 'invoice' || values.inputMode === 'bill' ? values.invoiceConsumption : values.consumption)
      const bill = Number(values.inputMode === 'invoice' ? values.invoiceBill : values.bill)
      if (values.inputMode === 'bill' && (!consumption || consumption <= 0)) {
        setResult({ insufficient: true, bill })
        setStatus('Projeção preliminar: o valor da conta foi recebido, mas o consumo em kWh da fatura é necessário para dimensionar o sistema sem presumir uma tarifa.')
        return
      }
      if (!consumption || consumption <= 0) throw new Error('Informe um consumo mensal válido em kWh.')
      if (!values.location.trim()) throw new Error('Informe o CEP ou a cidade do imóvel.')

      const solar = await getRegionalSolarData(values.location)
      const simulation = calculateSolarSimulation({ consumption, bill, monthlyYield: solar.monthlyYield, profile: values.profile })

      setResult({
        city: solar.city,
        state: solar.state,
        source: solar.source,
        ...simulation,
      })
      setStatus('Simulação concluída com dados regionais do PVGIS. A projeção financeira é preliminar.')
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  return <section className="calculator-section" id="simulador-resumo">
    <div className="shell calculator-layout">
      <div className="calculator-copy">
        <span className="eyebrow">Estimativa inicial</span>
        <h2>Estime o sistema para o seu consumo.</h2>
        <p className="calculator-lead">Informe o consumo e a cidade do imóvel para visualizar uma estimativa inicial do sistema.</p>
        <div className="calculator-instructions">
          <div className="instruction"><span>01</span><div><strong>Seu consumo</strong><p>Informe o valor da conta, o consumo em kWh ou envie sua fatura.</p></div></div>
          <div className="instruction"><span>02</span><div><strong>Sua localização</strong><p>Identificamos o potencial de geração solar da sua região.</p></div></div>
          <div className="instruction"><span>03</span><div><strong>Sua estimativa</strong><p>Calculamos a potência necessária, a geração e uma projeção inicial.</p></div></div>
        </div>
        <div className="calculator-disclaimer"><CircleHelp size={17}/><span>O resultado é uma estimativa. O projeto final depende das características do telhado, orientação, sombreamento, equipamentos e análise técnica.</span></div>
      </div>

      <div className="calculator-card">
        <div className="calculator-card-header"><div><span className="eyebrow">Estimativa solar</span><h3>Comece pelo consumo do seu imóvel</h3><p className="calculator-card-subtitle">Use o consumo e a cidade para iniciar a estimativa.</p></div><div className="calculator-card-icon"><SunMedium size={20}/></div></div>
        <form className="calculator-form new-calculator-form" onSubmit={calculate}>
          <fieldset className="calculator-mode-field"><legend>Como deseja informar seu consumo?</legend><div className="segmented-control" role="group" aria-label="Forma de informar o consumo">{[['kwh', 'Consumo em kWh'], ['bill', 'Valor da conta'], ['invoice', 'Enviar conta de luz']].map(([mode, label]) => <button type="button" key={mode} className={values.inputMode === mode ? 'is-active' : ''} aria-pressed={values.inputMode === mode} onClick={() => chooseMode(mode)}>{label}</button>)}</div></fieldset>

          {values.inputMode === 'kwh' && <label>Consumo médio mensal (kWh)<input name="consumption" type="number" min="1" step="1" placeholder="Ex.: 450" value={values.consumption} onChange={update} required/><small>Informe o consumo médio mensal apresentado na sua conta de energia.</small></label>}
          {values.inputMode === 'bill' && <label>Quanto você paga por mês?<input name="bill" type="number" min="1" step="0.01" placeholder="R$ 450,00" value={values.bill} onChange={update} required/><small>O valor da conta não determina sozinho o consumo. Para dimensionar, informe o kWh da fatura abaixo.</small></label>}
          {values.inputMode === 'invoice' && <div className="invoice-upload"><label className="upload-drop"><Upload size={19}/><strong>{invoice ? invoice.name : 'Envie sua conta de energia'}</strong><small>{invoice ? 'Revise os dados abaixo antes de calcular.' : 'PDF, JPG, JPEG, PNG ou WebP'}</small><input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/*" onChange={handleInvoice}/></label>{invoice && <button type="button" className="remove-file" onClick={removeInvoice}><X size={14}/> Remover arquivo</button>}</div>}

          {(values.inputMode === 'bill' || values.inputMode === 'invoice') && <div className="manual-invoice-fields"><label>Consumo encontrado na fatura (kWh){values.inputMode === 'invoice' && <span className="required-mark"> necessário para confirmar</span>}<input name="invoiceConsumption" type="number" min="1" step="1" placeholder="Ex.: 450" value={values.invoiceConsumption} onChange={update} required={values.inputMode === 'invoice'}/><small>{values.inputMode === 'bill' ? 'Opcional. Sem este dado, mostraremos apenas uma projeção preliminar.' : 'Revise este dado antes da simulação.'}</small></label>{values.inputMode === 'invoice' && <label>Valor total da fatura<input name="invoiceBill" type="number" min="0" step="0.01" placeholder="R$ 450,00" value={values.invoiceBill} onChange={update}/></label>}</div>}

          <label className="location-field">Onde está localizado seu imóvel?<input name="location" type="text" placeholder="Digite seu CEP ou cidade" value={values.location} onChange={update} required/><small><MapPin size={12}/> Usaremos dados regionais de irradiação solar.</small></label>
          <div className="choice-field property-type-field"><span id="property-type-label">Tipo de imóvel</span><div className="choice-grid" role="group" aria-labelledby="property-type-label">{['Residencial', 'Comercial', 'Industrial', 'Rural'].map(item => <button type="button" key={item} className={values.propertyType === item ? 'is-active' : ''} aria-pressed={values.propertyType === item} onClick={() => setValues(current => ({ ...current, propertyType: item }))}>{item}</button>)}</div></div>
          <div className="choice-field compact-choice-field"><label htmlFor="has-solar">Você já tem um sistema solar?</label><select id="has-solar" name="hasSolar" value={values.hasSolar} onChange={update}><option>Não</option><option>Sim</option></select></div>
          <div className="choice-field compact-choice-field"><label htmlFor="connection-type">Tipo de ligação</label><select id="connection-type" name="connection" value={values.connection} onChange={update}><option>Monofásica</option><option>Bifásica</option><option>Trifásica</option><option>Não sei informar</option></select></div>
          <div className="choice-field profile-choice-field"><label htmlFor="consumption-profile">Quando seu imóvel mais consome energia? <small>(opcional)</small></label><select id="consumption-profile" name="profile" value={values.profile} onChange={update}><option>Durante o dia</option><option>Durante a noite</option><option>Consumo equilibrado</option><option>Não sei informar</option></select></div>
          <button className="button calculator-submit" type="submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17}/> Analisando seu consumo...</> : <>Ver estimativa <ArrowRight size={17}/></>}</button>
        </form>

        {status && <div className={`calculator-status ${result && !result.insufficient ? 'is-success' : ''}`} role="status">{result && !result.insufficient ? <Check size={15}/> : <CircleHelp size={15}/>}<span>{status}</span></div>}
        {result?.insufficient ? <div className="calculator-output" aria-live="polite"><div className="output-heading"><span>Dados insuficientes para dimensionar</span><CircleHelp size={17}/></div><div className="output-main"><small>Valor informado da conta</small><strong>{result.bill ? formatMoney(result.bill) : 'Não informado'}</strong></div><p className="result-premise">Não convertemos reais em kWh usando uma tarifa genérica. Consulte o consumo em kWh na fatura e preencha o campo para continuar com o dimensionamento regional.</p><button type="button" className="button button-secondary" onClick={() => setResult(null)}>Editar dados</button></div> : result ? <div className="calculator-output" aria-live="polite"><div className="output-heading"><span>Resultado estimado</span><Check size={17}/></div>{result.annualSavings ? <div className="output-main"><small>Economia mensal estimada</small><strong>{formatMoney(result.annualSavings / 12)}</strong></div> : <div className="output-main"><small>Economia financeira</small><strong className="output-muted">A confirmar</strong></div>}<div className="comparison-box"><div><small>Antes da energia solar</small><b>{result.bill ? formatMoney(result.bill) + '/mês' : 'Valor não informado'}</b></div><ArrowRight size={17}/><div><small>Depois da energia solar</small><b>{result.projectedBill !== null ? formatMoney(result.projectedBill) + '/mês' : 'A calcular com a fatura'}</b></div></div><div className="output-grid"><div><small>Geração anual</small><b>{formatNumber(result.annualGeneration)} kWh</b></div><div><small>Potência instalada</small><b>{result.installedKwp.toFixed(2).replace('.', ',')} kWp</b></div><div><small>Quantidade de módulos</small><b>{result.moduleCount} de 600 Wp</b></div>{result.annualSavings && <div><small>Economia anual</small><b>{formatMoney(result.annualSavings)}</b></div>}{result.reduction && <div><small>Redução estimada</small><b>{result.reduction.toFixed(0)}%</b></div>}</div><p className="result-premise">Fonte solar: {result.source}. Local: {result.city}. A economia usa uma premissa de autoconsumo de {(result.directUse * 100).toFixed(0)}% e não substitui a análise tarifária da fatura.</p><div className="result-actions"><button type="button" className="button button-secondary" onClick={() => setResult(null)}>Editar dados</button><a className="button" href="/contato" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Receber orçamento real <ArrowRight size={17}/></a></div></div> : <div className="calculator-empty"><span>Resultado da simulação</span><p>Preencha os dados e veja a estimativa inicial.</p></div>}
      </div>
    </div>
  </section>
}
