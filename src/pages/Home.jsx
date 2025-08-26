export default function Home() {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Welcome to Payment Dashboard
      </h1>
      <p className="text-gray-700 text-lg leading-relaxed">
        This platform is designed to streamline and centralize your billing and
        payment operations. Whether you're managing invoices, tracking partial
        payments, or assigning user permissions,
        <span className="font-semibold text-gray-900"> Payment Dashboard </span>
        gives you full control with clarity and speed.
      </p>

      <div className="mt-6 space-y-4">
        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            🔐 Role-Based Access
          </h2>
          <p className="text-gray-600">
            Superadmins and users have distinct permissions, ensuring secure and
            scalable collaboration across teams.
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            📄 Bill & Payment Tracking
          </h2>
          <p className="text-gray-600">
            Create, update, and monitor bills with real-time status updates.
            Payments are linked directly to bills, with automatic status
            transitions.
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            🕵️ Audit Logging
          </h2>
          <p className="text-gray-600">
            Every action — from bill creation to payment deletion — is logged
            for transparency and accountability.
          </p>
        </div>
      </div>

      <p className="mt-6 text-gray-700">
        Built with scalability in mind, this dashboard is ready to support
        multi-tenant SaaS deployments, global expansion, and seamless team
        onboarding.
      </p>
    </div>
  );
}
