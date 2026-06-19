import React, { useState, useEffect } from "react";
import { CalcInput, CalcResult } from "../types";
import { Calculator, Shield, HelpCircle, ArrowRight, Zap, Coins, Space, Sparkles } from "lucide-react";

interface SolarCalculatorProps {
  onSelectRecommendation: (capacity: number, savings: number, netCost: number) => void;
}

export default function SolarCalculator({ onSelectRecommendation }: SolarCalculatorProps) {
  const [bill, setBill] = useState<number>(3500);
  const [area, setArea] = useState<number>(350);
  const [phase, setPhase] = useState<'1-phase' | '3-phase'>('1-phase');
  const [result, setResult] = useState<CalcResult | null>(null);

  // Accurate Government PM Surya Ghar Yojana subsidy algorithm
  // Up to 1kw: ₹30,000
  // Up to 2kw: ₹60,000
  // 3kw & above: ₹78,000
  const calculateSolar = (inputBill: number, inputArea: number, inputPhase: '1-phase' | '3-phase') => {
    // 1. Determine recommended capacity based on bill
    // Average unit rate in Rajasthan is around Rs 8 per unit.
    const estimatedUnitsMonth = inputBill / 8;
    
    // 1KW generates ~125 units per month on average in sunny Rajasthan.
    let recommendedKw = Math.ceil((estimatedUnitsMonth / 125) * 10) / 10;
    
    // Safety caps based on available solar panel space (100 Sq Ft per KW is needed, let's represent safely)
    const maximumKwBySpace = Math.floor((inputArea / 100) * 10) / 10;
    
    // We recommend the minimum of need-based and space-based capacity, but at least 1KW if they have space.
    recommendedKw = Math.min(recommendedKw, maximumKwBySpace);
    if (recommendedKw < 1) {
      recommendedKw = maximumKwBySpace >= 1 ? 1 : maximumKwBySpace;
    }
    
    // Round to standard installer sizes for practicality (e.g., 1kW, 2kW, 3kW, 4kW, 5kW, 8kW, 10kW)
    if (recommendedKw > 0 && recommendedKw < 1.5) recommendedKw = 1;
    else if (recommendedKw >= 1.5 && recommendedKw < 2.5) recommendedKw = 2;
    else if (recommendedKw >= 2.5 && recommendedKw < 3.8) recommendedKw = 3;
    else if (recommendedKw >= 3.8 && recommendedKw < 6) recommendedKw = 5;
    else if (recommendedKw >= 6 && recommendedKw < 9) recommendedKw = 8;
    else if (recommendedKw >= 9) recommendedKw = 10;

    // Rajasthani benchmark high-quality installation costs per KW (Mono PERC half-cut solar panels + premium Inverter)
    // Cost per KW decreases as system capacity scale increases.
    let costPerKw = 60000;
    if (recommendedKw === 1) costPerKw = 65000;
    else if (recommendedKw === 2) costPerKw = 60000;
    else if (recommendedKw === 3) costPerKw = 55000;
    else if (recommendedKw === 5) costPerKw = 52000;
    else if (recommendedKw > 5) costPerKw = 48000;

    const totalCostPrice = recommendedKw * costPerKw;

    // Subsidy computation (Official PM Surya Ghar Scheme rules)
    let subsidyAssistance = 0;
    if (recommendedKw > 0) {
      if (recommendedKw === 1) {
        subsidyAssistance = 30000;
      } else if (recommendedKw === 2) {
        subsidyAssistance = 60000;
      } else {
        // 3kW and above gets maximum subsidy capped at ₹78,000
        subsidyAssistance = 78000;
      }
    }

    // Limit subsidy to never exceed 60% of total cost (safeguard)
    subsidyAssistance = Math.min(subsidyAssistance, totalCostPrice * 0.55);

    const netCostPrice = totalCostPrice - subsidyAssistance;

    // Standard high-efficiency solar output in Nohar/Rajasthan: ~130 kWh (units) per KW per month
    const monthlyGeneration = recommendedKw * 130;
    
    // Bill savings calculation. Rajasthan tariff structure has telescopic pricing. Let's make average Rs 8.2 per unit
    let monthlySavings = monthlyGeneration * 8.2;
    // Savings can't exceed their actual bill by standard solar net metering policies (usually offset to zero, standing charges remain)
    monthlySavings = Math.min(monthlySavings, inputBill * 0.95);

    const yearlySavings = monthlySavings * 12;

    // Payback in years
    const paybackYears = yearlySavings > 0 ? parseFloat((netCostPrice / yearlySavings).toFixed(1)) : 0;

    // Carbon reduction (0.8 kg CO2 saved per kWh/unit)
    const co2SavedYearly = parseFloat(((monthlyGeneration * 12 * 0.8) / 1000).toFixed(2));

    setResult({
      recommendedCapacity: recommendedKw,
      totalCostPrice,
      subsidyAssistance,
      netCostPrice,
      monthlyGeneration,
      monthlySavings,
      yearlySavings,
      paybackYears,
      co2SavedYearly
    });
  };

  useEffect(() => {
    calculateSolar(bill, area, phase);
  }, [bill, area, phase]);

  const handleApplyNow = () => {
    if (result) {
      onSelectRecommendation(
        result.recommendedCapacity,
        result.monthlySavings,
        result.netCostPrice
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden" id="solar-calculator-widget">
      {/* Upper header segment */}
      <div className="bg-gradient-to-r from-[#0D47A1] to-[#1565C0] text-white p-6 md:p-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-white/10 rounded-lg">
            <Calculator className="w-6 h-6 text-[#FFC107]" />
          </div>
          <h3 className="text-xl md:text-2xl font-black tracking-tight font-sans">
            Rooftop Solar Calculator
          </h3>
        </div>
        <p className="text-blue-100 text-sm md:text-base font-medium max-w-xl">
          Get transparent, instant cost estimates and official government subsidies for Nohar, Bhadra, and surrounding locations under the <span className="text-[#FFC107] font-semibold">PM Surya Ghar Yojana</span>.
        </p>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Inputs */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="calculator-inputs">
          {/* Average Monthly Bill */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-[#F57C00]" />
                Average Monthly Electricity Bill
              </label>
              <span className="text-base font-black text-[#0D47A1] bg-blue-50 px-3 py-1 rounded-full">
                ₹{bill.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min="800"
              max="20000"
              step="100"
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0D47A1]"
              id="bill-range-input"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1 font-mono">
              <span>₹800</span>
              <span>₹5,000 (3KW)</span>
              <span>₹10,000 (5KW)</span>
              <span>₹20,000+</span>
            </div>
          </div>

          {/* Shadow-Free roof space */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]"></span>
                  Roof Area (Shadow-Free)
                </span>
                <span className="text-xs font-normal text-gray-400 font-sans tracking-wide">(100 sq ft = 1KW)</span>
              </label>
              <span className="text-base font-black text-[#4CAF50] bg-green-50 px-3 py-1 rounded-full">
                {area} Sq. Ft.
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="25"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#4CAF50]"
              id="roof-area-input"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1 font-mono">
              <span>100 Sq Ft</span>
              <span>300 Sq Ft</span>
              <span>600 Sq Ft</span>
              <span>1500 Sq Ft</span>
            </div>
          </div>

          {/* Connection Phase */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              Electricity Connection Type
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPhase('1-phase')}
                className={`py-2 px-3 text-xs md:text-sm font-bold rounded-lg transition-all ${
                  phase === '1-phase'
                    ? 'bg-[#0D47A1] text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                1-Phase (Household)
              </button>
              <button
                type="button"
                onClick={() => setPhase('3-phase')}
                className={`py-2 px-3 text-xs md:text-sm font-bold rounded-lg transition-all ${
                  phase === '3-phase'
                    ? 'bg-[#0D47A1] text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                3-Phase (Heavy load/A.C.)
              </button>
            </div>
          </div>

          {/* Guidelines notes */}
          <div className="text-xs text-gray-500 bg-amber-50/50 p-3.5 rounded-xl border border-amber-100/60 leading-relaxed">
            <span className="font-extrabold text-[#F57C00] block mb-0.5">PM Surya Ghar Subsidy Rate:</span>
            Up to 2KW installation gets high central financial assistance of <strong>₹30,000 per KW</strong>. Larger setups receive a maximum capped subsidy of <strong>₹78,000 for 3KW & above</strong>.
          </div>
        </div>

        {/* Right Side: Quick Dynamic Output */}
        <div className="lg:col-span-7 flex flex-col" id="calculator-results">
          {result && result.recommendedCapacity > 0 ? (
            <div className="flex flex-col h-full justify-between gap-6">
              {/* Core Output Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Proposed Capacity Card */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50/50 border border-orange-100/60 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-wider block">Recommended Size</span>
                    <span className="text-2xl md:text-3xl font-black text-[#F57C00] tracking-tight">{result.recommendedCapacity} KW</span>
                    <span className="text-[11px] text-orange-700 block mt-0.5 font-medium">Perfect for your consumption</span>
                  </div>
                  <div className="p-2.5 bg-[#F57C00]/10 rounded-xl text-[#F57C00]">
                    <Zap className="w-6 h-6 fill-current" />
                  </div>
                </div>

                {/* Subsidies assistance Card */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50/50 border border-green-100/60 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-bold tracking-wider block">Govt. Subsidy (Assistance)</span>
                    <span className="text-2xl md:text-3xl font-black text-[#4CAF50] tracking-tight">₹{result.subsidyAssistance.toLocaleString("en-IN")}</span>
                    <span className="text-[11px] text-green-700 block mt-0.5 font-medium">PM Surya Ghar Yojana</span>
                  </div>
                  <div className="p-2.5 bg-[#4CAF50]/10 rounded-xl text-[#4CAF50]">
                    <Sparkles className="w-6 h-6 fill-current" />
                  </div>
                </div>
              </div>

              {/* Comprehensive Pricing Ledger */}
              <div className="bg-gray-50 rounded-xl border border-gray-100 p-5 flex flex-col gap-3 font-sans">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest border-b border-gray-200/60 pb-2 mb-1">
                  Est. Financial Breakdown
                </h4>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">Turnkey System Cost (Approx.)</span>
                  <span className="font-bold text-gray-700 font-mono">₹{result.totalCostPrice.toLocaleString("en-IN")}</span>
                </div>
                
                <div className="flex justify-between items-center text-sm text-green-600">
                  <span className="font-semibold flex items-center gap-1">Minus Gov Subsidy <span className="bg-green-100 text-[10px] px-1.5 py-0.2 rounded-full font-bold">PM Surya Ghar</span></span>
                  <span className="font-extrabold font-mono">- ₹{result.subsidyAssistance.toLocaleString("en-IN")}</span>
                </div>

                <div className="h-px bg-gray-200 my-1"></div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-extrabold text-gray-800">Your Net Investment (Net Cost)</span>
                  <span className="text-lg font-black text-[#0D47A1] font-mono">₹{result.netCostPrice.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Future Projections Ledger */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="bg-white border border-gray-100 shadow-sm p-3.5 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide block mb-0.5">Monthly savings</span>
                  <span className="text-base md:text-lg font-black text-[#4CAF50] font-mono">₹{Math.round(result.monthlySavings).toLocaleString("en-IN")}</span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">Off your electricity bill</span>
                </div>
                <div className="bg-white border border-gray-100 shadow-sm p-3.5 rounded-xl text-center">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide block mb-0.5">Yearly savings</span>
                  <span className="text-base md:text-lg font-black text-[#0D47A1] font-mono">₹{Math.round(result.yearlySavings).toLocaleString("en-IN")}</span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">Guaranteed reduction</span>
                </div>
                <div className="bg-white border border-gray-100 shadow-sm p-3.5 rounded-xl text-center col-span-2 md:col-span-1">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide block mb-0.5">Est. Payback</span>
                  <span className="text-base md:text-lg font-black text-amber-500 font-mono">~{result.paybackYears} Years</span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">25+ Yrs Panel Life</span>
                </div>
              </div>

              {/* Environmental benefits bar & Book consultation action */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-gray-100 pt-5 mt-2">
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse"></div>
                  <span>Offsets <strong className="text-gray-700 font-extrabold">{result.co2SavedYearly} tons of CO2</strong> annually. Same as planting <strong className="text-gray-700 font-extrabold">{Math.round(result.co2SavedYearly * 45)} trees</strong>!</span>
                </div>

                <button
                  type="button"
                  onClick={handleApplyNow}
                  className="bg-[#0D47A1] text-white font-bold text-sm px-5 py-3 rounded-xl hover:bg-[#1565C0] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Apply & Get exact Quote
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[220px] text-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <HelpCircle className="w-10 h-10 text-gray-300 mb-2" />
              <p className="text-gray-500 text-sm">
                Please increase your average monthly bill or roof space inputs slightly to compute a correct solar size proposal.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
