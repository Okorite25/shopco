const Terms = () => {
    return (
      <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Terms and Conditions</h1>
        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
          <p>By using SHOP.CO you agree to these terms. Please read them carefully.</p>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Use of the Site</h2>
            <p>You must be at least 18 years old to use this site. You agree not to misuse any part of our platform.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Orders</h2>
            <p>All orders are subject to availability. We reserve the right to cancel any order at our discretion.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Returns</h2>
            <p>Items can be returned within 30 days of delivery in their original condition.</p>
          </div>
        </div>
      </main>
    );
  };
  export default Terms;