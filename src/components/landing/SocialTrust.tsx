export function SocialTrustSection() {
  return (
    <section className="py-20 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6 text-center max-w-5xl">
        <h3 className="text-sm font-bold uppercase tracking-wider text-text-muted mb-10">
          Built on Modern Parenting Intelligence
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-primary font-heading font-medium text-lg">
          <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-2xl">
            <span className="text-3xl font-bold text-cta mb-2">Expert</span>
            <span className="text-text-muted text-sm uppercase tracking-wide">Methodology</span>
          </div>
          <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-2xl">
            <span className="text-3xl font-bold text-cta mb-2">Behavioral</span>
            <span className="text-text-muted text-sm uppercase tracking-wide">Framework</span>
          </div>
          <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-2xl">
            <span className="text-3xl font-bold text-cta mb-2">Holistic</span>
            <span className="text-text-muted text-sm uppercase tracking-wide">Approach</span>
          </div>
        </div>
      </div>
    </section>
  )
}
