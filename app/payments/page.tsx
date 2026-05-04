const Payments = () => {
    return (
      <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Payments</h1>
        <p className="text-muted-foreground text-lg mb-8">
          We accept the following payment methods:
        </p>
        <ul className="space-y-3 text-muted-foreground text-lg">
          <li>💳 Visa</li>
          <li>💳 Mastercard</li>
          <li>💳 PayPal</li>
          <li>📱 Apple Pay</li>
          <li>📱 Google Pay</li>
        </ul>
      </main>
    );
  };
  export default Payments;