const Delivery = () => {
    return (
      <main className="min-h-screen px-8 py-16 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Delivery Details</h1>
        <div className="space-y-6 text-muted-foreground text-lg">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Standard Delivery</h2>
            <p>3 to 5 business days - Free on orders over $50</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Express Delivery</h2>
            <p>1 to 2 business days - $9.99</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">International</h2>
            <p>7 to 14 business days - Rates vary by location</p>
          </div>
        </div>
      </main>
    );
  };
  export default Delivery;