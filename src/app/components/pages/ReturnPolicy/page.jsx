// pages/return-policy.js
import React from 'react';

const ReturnPolicy = () => {
  return (
    <div className="pt-30 max-w-6xl mx-auto p-6 bg-white text-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Return and Exchange Policy</h1>

      <section className="text-justify leading-relaxed text-gray-700 mb-8">
        <p className="mb-2">
          The customer can choose to cancel an order any time before it's dispatched. The order cannot be canceled once it’s out for delivery. However, the customer may choose to reject it at the doorstep.
        </p>
        <p className="mb-2">
          The time window for cancellation varies based on different categories and the order cannot be canceled once the specified time has passed. In some cases, a cancellation fee may be charged post the specified time.
        </p>
        <p className="mb-2">
          In case of cancellation from the seller due to unforeseen circumstances, a full refund will be initiated for prepaid orders.
        </p>
        <p>
          Mrigks reserves the right to accept or waive cancellation fees and modify conditions from time to time.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Returns Overview</h2>
        <p className="mb-2">
          Returns is a scheme provided by respective sellers under which options for exchange, replacement, or refund are offered. Return policies vary by category and product.
        </p>
        <p className="mb-2 font-semibold">
          The product page return/replacement policy will prevail over this general policy.
        </p>
      </section>

      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Part 1 – Category, Return Window and Actions Possible</h3>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">Category</th>
                <th className="border border-gray-300 px-4 py-2">Returns Window, Actions Possible and Conditions (if any)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Furniture Home: Pet Supplies & Rest of Home (Except Home décor, Furnishing, Home Improvement Tools, Household Items)</td>
                <td className="border border-gray-300 px-4 py-2">10 days Refund or Replacement</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Lifestyle: Watch, T-Shirt, Footwear, Sari, Short, Dress, Kid’s Clothes, Men’s and Women’s Ethnic Wear, Bags, Raincoat, Sunglasses, and Accessories</td>
                <td className="border border-gray-300 px-4 py-2">10 days Refund, Replacement or Exchange</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Medicine (Allopathy & Homeopathy)</td>
                <td className="border border-gray-300 px-4 py-2">2 days Refund</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Home Improvement Tools, Household Items, Home décor, Furnishing</td>
                <td className="border border-gray-300 px-4 py-2">7 days Refund or Replacement</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Books, Sports Equipment, Exercise & Fitness Equipment, Auto Accessories</td>
                <td className="border border-gray-300 px-4 py-2">7 days Replacement only (Free replacement if defective or different from ordered)</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Toys, Stationary, Musical Instruments (Except Wind Instruments)</td>
                <td className="border border-gray-300 px-4 py-2">7 days Replacement only (Free replacement if defective/different). Wind Instruments non-returnable.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">All Mobiles (Except certain brands), Electronics (Except certain brands), Small Home Appliances (Except few), Furniture (Hammock Swing & Stool)</td>
                <td className="border border-gray-300 px-4 py-2">7 days Replacement only with troubleshooting support. One replacement only.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Certain Mobile and Electronics Brands</td>
                <td className="border border-gray-300 px-4 py-2">7 days Service Center Replacement/Repair only with brand warranty guidelines.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Furniture, Large appliances (specific brands excluded), Small Home Appliances (specific types)</td>
                <td className="border border-gray-300 px-4 py-2">10 days Replacement only with troubleshooting and installation conditions.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">No Questions Asked Returns</td>
                <td className="border border-gray-300 px-4 py-2">10 days Refund or Replacement with product validation at pickup.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Non-returnable categories as listed on the product page</td>
                <td className="border border-gray-300 px-4 py-2">Policy on product page prevails.</td>
              </tr>
              <tr className="odd:bg-white even:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">Refurbished products</td>
                <td className="border border-gray-300 px-4 py-2">7 days Replacement only with troubleshooting support.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Part 2 - Returns Pick-Up and Processing</h3>
        <p className="mb-2">
          For returns pick-up from a different address, address change is allowed only if pick-up service is available there.
        </p>
        <p className="mb-2 font-semibold">
          Conditions before accepting return at pick-up:
        </p>
        <ul className="text-justify leading-relaxed text-gray-700 list-disc list-inside mb-4 space-y-1">
          <li>Correct Product: IMEI/name/image/brand/serial number/article number/bar code should match. MRP tag must be undetached and visible.</li>
          <li>Complete Product: All accessories, freebies, combos should be present.</li>
          <li>Unused Product: Should be unused, unwashed, unsoiled, and non-tampered with quality seals (if applicable). Disable screen locks and format device if applicable.</li>
          <li>Undamaged Product: No scratches, dents, tears, or holes.</li>
          <li>Undamaged Packaging: Original packaging/box should be undamaged.</li>
        </ul>
        <p>
          Return will be refused if any condition is not met. Refund will be processed once seller receives the returned product.
        </p>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-4">Part 3 - General Rules for a Successful Return</h3>
        <p className="text-justify leading-relaxed text-gray-700 mb-2">
          Mrigks reserves the right to limit returns per order unit after evaluation.
        </p>
        <p className='text-justify leading-relaxed text-gray-700'>
          Return policies differ by category and product on the product page will override the general policy.
        </p>
      </section>
    </div>
  );
};

export default ReturnPolicy;
