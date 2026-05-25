export default function PrivacyPolicy() {
  return (
    <div className="container max-w-3xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-heading font-bold text-primary mb-6">Privacy Policy</h1>
      <div className="prose prose-sm text-text-muted">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold mt-8 mb-4">1. Information We Collect</h2>
        <p>
          We collect information you provide directly to us, such as when you create an account, complete an assessment, or request a consultation. This includes your name, contact information, and your child's developmental profile data.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">2. How We Use Your Information</h2>
        <p>
          We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect AI Age Parenting and our users.
        </p>

        <h2 className="text-xl font-bold mt-8 mb-4">3. Data Security</h2>
        <p>
          We work hard to protect AI Age Parenting and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold.
        </p>
      </div>
    </div>
  )
}
