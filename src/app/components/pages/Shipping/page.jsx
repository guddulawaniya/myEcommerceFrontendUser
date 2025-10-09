// pages/shipping.js
import React from 'react';

const Shipping = () => {
  return (
    <div className="pt-30 max-w-5xl mx-auto p-6 bg-white text-gray-900 min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Shipping Policy</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">What are the delivery charges?</h2>
        <p className="mb-4">
          Delivery charges vary with each Seller. Sellers incur relatively higher shipping costs on low value items. In such cases, charging a nominal delivery charge helps offset their logistics costs.
          Please check your order summary for delivery charges for individual products.
        </p>
        <p>
          For Mrigks products, a ₹40 delivery charge per item may be applied if the order value is less than ₹500. Orders ₹500 or above have free delivery.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Why does the delivery date not match the stated delivery timeline?</h2>
        <p>
          Delivery dates might be extended if there are holidays between order placement and delivery or if the courier or seller does not operate on Sundays. This is factored into the estimated date.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">What is the estimated delivery time?</h2>
        <p className="mb-4">
          Sellers generally procure and ship items within the time specified on the product page. Business days exclude public holidays and Sundays.
        </p>
        <p>
          Estimated delivery depends on product availability, seller location, destination, and courier partner performance.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Are there any hidden costs on items sold by Sellers?</h2>
        <p>
          There are NO hidden charges when making a purchase on Mrigks. The prices displayed are final and all-inclusive.
          Delivery charges, if any, depend on the Seller's shipping policy and are not hidden costs.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Why does estimated delivery time vary for each seller?</h2>
        <p>
          Delivery times vary based on availability, geographic location of the seller, shipping destination, and courier times.
        </p>
        <p>
          Enter your default pincode on the product page for more accurate delivery estimates.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Seller does not/cannot ship to my area. Why?</h2>
        <p>
          Enter your pincode on the product page to check delivery availability. If not entered, your shipping address pincode will be used.
        </p>
        <p>
          Some sellers may choose not to ship to certain locations at their discretion.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Why is Cash on Delivery (CoD) not offered in my location?</h2>
        <p>
          CoD availability depends on courier partner capability and destination. Limits on cash payments by courier partners may restrict CoD for your order.
        </p>
        <p>
          Enter your pincode on the product page to check CoD availability.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">How do I arrange for pick-up if I need to return an item?</h2>
        <p>
          Returns are easy. Contact Us to initiate a return. A call will explain the process.
        </p>
        <p>
          Ekart Logistics will facilitate pick-up where possible. Otherwise, you may return via a third-party courier. Return fees are borne by the seller.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">I did not receive my order but got a delivery confirmation SMS/Email. What to do?</h2>
        <p>
          Report the issue within 7 days of delivery confirmation for investigation.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What do different availability tags mean?</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>In Stock:</strong> Seller will deliver usually in 2-3 or 4-6 business days depending on your location.
          </li>
          <li>
            <strong>Available:</strong> Item not in stock but can be procured when ordered. Delivery time combines procurement and shipping time.
          </li>
          <li>
            <strong>Preorder/Forthcoming:</strong> Items to be released soon. Shipped on release day, delivery in 2 to 6 business days.
          </li>
          <li>
            <strong>Out of Stock:</strong> Currently not available. Use 'Notify Me' to get updates.
          </li>
          <li>
            <strong>Imported:</strong> Sourced from outside India. Delivery takes 10 days or more.
          </li>
          <li>
            <strong>Back In Stock Soon:</strong> Sold out temporarily but can be booked for future shipping.
          </li>
          <li>
            <strong>Temporarily Unavailable:</strong> Out of stock currently, could be back soon. Use 'Notify Me'.
          </li>
          <li>
            <strong>Permanently Discontinued:</strong> Item production stopped and no longer available.
          </li>
          <li>
            <strong>Out of Print:</strong> No longer published and discontinued.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <p>
          Currently, Mrigks doesn’t deliver internationally. You can purchase from anywhere with valid payment cards but ensure the delivery address is in India.
        </p>
      </section>
    </div>
  );
};

export default Shipping;
