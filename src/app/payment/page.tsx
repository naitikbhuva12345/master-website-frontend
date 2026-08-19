export default function PaymentPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Stripe Payment</h1>
      <div className="border rounded-lg p-4 shadow-md">
        <h2 className="text-xl font-bold">Complete Your Purchase</h2>
        <p className="mt-2">Click the button below to proceed to the secure payment page.</p>
        <button className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Pay with Stripeeeee
          <alert>Please pay buddy!!</alert>
        </button>
      </div>
    </div>
  );
}
