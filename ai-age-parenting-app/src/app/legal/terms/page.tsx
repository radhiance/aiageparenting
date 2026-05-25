export default function TermsOfService() {
  return (
    <div className="container max-w-3xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-heading font-bold text-primary mb-6">Terms of Service</h1>
      <div className="prose prose-sm text-text-muted">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold mt-8 mb-4">1. Acceptance of Terms</h2>
        <p>
          By accessing and using AI Age Parenting, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">2. Description of Service</h2>
        <p>
          AI Age Parenting provides a developmental assessment tool for informational purposes. This tool is NOT a substitute for professional medical advice, diagnosis, or clinical evaluation.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">3. Limitation of Liability</h2>
        <p>
          We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
        </p>
      </div>
    </div>
  )
}
