import Dag from '@/app/discover/sections/Dag'

/** The panel printed on the can, set the way a Supplement Facts label is. */
export default function SupplementFacts() {
  return (
    <div className="max-w-[520px] rounded-[6px] bg-white p-4 text-navy md:p-5">
      <div className="border-2 border-navy px-4 pb-3 pt-3 text-[1rem] leading-[1.45] md:px-5">
        <p className="whitespace-nowrap border-b border-navy pb-2 text-[clamp(1.7rem,8vw,2.6rem)] font-semibold leading-none tracking-[-0.035em]">Supplement Facts</p>
        <p className="flex justify-between gap-4 border-b border-navy/20 py-2"><span>Servings per container</span><span>15</span></p>
        <p className="flex justify-between gap-4 border-b-[10px] border-navy py-2 font-semibold"><span>Serving size</span><span>1 pouch (0.6 g)</span></p>
        <p className="flex justify-between gap-4 border-b-[5px] border-navy py-2 font-semibold"><span>Amount per serving</span><span>% DV</span></p>
        <p className="flex justify-between gap-4 border-b border-navy/20 py-2"><b className="font-semibold">AireComplex Blend</b><span>185 mg&nbsp;&nbsp;*</span></p>
        <p className="border-b-[5px] border-navy py-2 pl-4"><Dag>L-Theanine, L-Tyrosine, Rhodiola Rosea (Root), Saffron (Crocus Sativus) Stigma</Dag></p>
        <p className="pt-2 text-[0.9rem]">* Daily Value (DV) not established.</p>
        <p className="pt-2 text-[0.9rem]"><b className="font-semibold">Other ingredients:</b> Microcrystalline Cellulose, Propylene Glycol, Artificial Flavor (Mint), Silica, Sucralose, Potassium Sorbate</p>
      </div>
    </div>
  )
}
