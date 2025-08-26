export default function Profile() {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Profile</h1>
      <p className="text-gray-700 text-lg leading-relaxed">
        This page provides a snapshot of your account and administrative role
        within the Payment Dashboard ecosystem. As a{" "}
        <span className="font-semibold text-gray-900">superadmin</span>, you
        have elevated access to manage users, oversee billing operations, and
        monitor system-wide activity.
      </p>

      <div className="mt-6 space-y-4">
        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            👤 Account Details
          </h2>
          <p className="text-gray-600">
            Email, role, and parent hierarchy are displayed here. In future
            versions, you’ll be able to update your password, profile image, and
            contact preferences.
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            🔒 Permissions Overview
          </h2>
          <p className="text-gray-600">
            Your current access level allows full control over billing,
            payments, user management, and audit logs. You can assign granular
            permissions to other users from the Users page.
          </p>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            📊 Activity Insights
          </h2>
          <p className="text-gray-600">
            Future updates will include a personal activity feed, showing your
            recent actions across the platform — from bill creation to
            permission updates.
          </p>
        </div>
      </div>

      <p className="mt-6 text-gray-700">
        This profile is more than just a static page — it’s your command center.
        As the platform evolves, expect deeper customization, analytics, and
        integrations tailored to your role.
      </p>
    </div>
  );
}
