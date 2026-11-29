function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-500 sm:text-[11px] sm:tracking-[0.22em]">{eyebrow}</p>
      <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-slate-950">{title}</h2>
      {description && <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{description}</p>}
    </div>
  )
}

export default SectionTitle
