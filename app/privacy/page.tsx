const Privacy = () => {
    return (
      <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
          <p>Your privacy matters to us. This policy explains how we collect and use your data.</p>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">What we collect</h2>
            <p>We collect your name, email, and order information to process your purchases and improve your experience.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">How we use it</h2>
            <p>We use your data to process orders, send updates, and provide customer support. We never sell your data.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Your rights</h2>
            <p>You can request to view, update, or delete your data at any time by contacting support@shop.co</p>
          </div>
        </div>
      </main>
    );
  };
  export default Privacy;