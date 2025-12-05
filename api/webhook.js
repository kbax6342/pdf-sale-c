import Stripe from 'stripe';

export const config = {
  api: { bodyParser: false },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// NOTE: In serverless functions, memory is ephemeral and not shared between invocations.
// For demo/testing we use an in-memory Set; in prod use a persistent store.
let fulfilledOrders = new Set();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).send('Method Not Allowed');
    return;
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const rawBody = Buffer.concat(chunks);

  const sig = req.headers['stripe-signature'];
  try {
    const event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      fulfilledOrders.add(session.id);
      console.log('Fulfilled session:', session.id, 'email:', session.customer_details?.email);
    } else {
      console.log('Unhandled event type', event.type);
    }

    res.status(200).send('Received');
  } catch (err) {
    console.error('Webhook error:', err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
}
