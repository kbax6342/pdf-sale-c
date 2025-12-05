import React from 'react';

export default function App() {
  const handlePurchase = async () => {
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (data.sessionUrl) {
        window.location.href = data.sessionUrl;
      } else {
        alert('Error creating session: ' + (data.error || 'unknown'));
      }
    } catch (err) {
      alert('Network error: ' + err.message);
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Buy the eBook (demo)</h1>
      <p>This demo creates a Stripe Checkout session and redirects you to Stripe.</p>
      <button onClick={handlePurchase} style={{ padding: '8px 16px', fontSize: 16 }}>
        Purchase
      </button>

      <hr style={{ margin: '24px 0' }} />

      <p>Success and Cancel pages (client-side):</p>
      <div>
        <a href="/success">Success page</a> | <a href="/cancel">Cancel page</a>
      </div>
    </div>
  );
}
