require('dotenv').config();
const express = require('express');
const path = require('path');

const key = process.env.STRIPE_SECRET_KEY || '';
if (!key.startsWith('sk_test_') && !key.startsWith('sk_live_')) {
  console.warn('ATTENTION : STRIPE_SECRET_KEY est absente ou invalide (sk_test_ ou sk_live_).');
}
const stripe = require('stripe')(key);
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Prix decides par le serveur : le navigateur n'envoie que le nom de l'offre.
const PLANS = {
  starter:    { name: 'Allo Nova - Starter',    amount: 9900,  interval: 'month' },
  pro:        { name: 'Allo Nova - Pro',        amount: 34900, interval: 'month' },
  entreprise: { name: 'Allo Nova - Entreprise', amount: 149900, interval: 'month' },
};

app.post('/create-checkout-session', async (req, res) => {
  const plan = PLANS[req.body.plan];
  if (!plan) return res.status(400).json({ error: 'Offre inconnue' });
  const base = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: plan.amount,
          recurring: { interval: plan.interval },
          product_data: { name: plan.name },
        },
      }],
      locale: 'fr',
      customer_email: /\S+@\S+\.\S+/.test(req.body.email || '') ? req.body.email : undefined,
      success_url: `${base}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/cancel.html`,
    });
    res.json({ url: session.url });
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: e.message });
  }
});

app.get('/health', (req, res) => res.json({ ok: true, mode: key.startsWith('sk_live_') ? 'live' : 'test' }));

app.listen(process.env.PORT || 3000, () =>
  console.log(`Site sur http://localhost:${process.env.PORT || 3000}`));
