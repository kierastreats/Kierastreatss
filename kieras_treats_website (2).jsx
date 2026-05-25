export default function KierasTreatsWebsite() {
  const products = [
    {
      name: "Strawberry Cheesecake",
      price: "JMD $4,500",
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1200&auto=format&fit=crop",
      description:
        "Creamy strawberry cheesecake topped with fresh strawberries and whipped frosting.",
    },
    {
      name: "Luxury Cupcakes",
      price: "JMD $1,800",
      image:
        "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=80&w=1200&auto=format&fit=crop",
      description:
        "Soft gourmet cupcakes with rich buttercream frosting and custom toppings.",
    },
    {
      name: "Chocolate Drip Cake",
      price: "JMD $6,500",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
      description:
        "Moist chocolate cake layered with silky ganache and premium chocolate drizzle.",
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 text-black overflow-hidden">
      {/* Hero Header */}
      <section className="relative min-h-screen flex items-center justify-center bg-pink-200 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-56 h-56 rounded-full bg-pink-300 blur-3xl opacity-40"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-black blur-3xl opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-black text-pink-200 text-sm tracking-widest uppercase mb-6 shadow-xl">
              Luxury Pastries & Sweet Treats
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
              <span className="text-black">Kiera's</span>
              <br />
              <span className="text-pink-500 italic">Treats</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-800 max-w-xl leading-relaxed mb-8">
              Beautifully crafted pastries, cupcakes, cheesecakes, and luxury desserts made with love, sweetness, and premium flavor in every bite.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#shop"
                className="bg-black text-pink-200 px-8 py-4 rounded-2xl shadow-2xl hover:scale-105 transition font-semibold"
              >
                Shop Now
              </a>

              <a
                href="#welcome"
                className="border-2 border-black px-8 py-4 rounded-2xl hover:bg-black hover:text-pink-100 transition font-semibold"
              >
                Scroll & Explore
              </a>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute -top-6 -left-6 bg-black text-pink-200 px-5 py-3 rounded-2xl rotate-[-8deg] shadow-2xl font-bold">
              Freshly Baked ✨
            </div>

            <div className="bg-white p-4 rounded-[3rem] shadow-2xl border-4 border-pink-300 rotate-2 max-w-md">
              <img
                src="https://images.unsplash.com/photo-1559622214-f8a9850965bb?q=80&w=1200&auto=format&fit=crop"
                alt="Pastries"
                className="rounded-[2rem] object-cover h-[500px] w-full"
              />
            </div>

            <div className="absolute bottom-0 right-0 bg-pink-500 text-white px-5 py-3 rounded-2xl shadow-xl font-semibold">
              Pink • Luxury • Sweet
            </div>
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section id="welcome" className="py-24 px-6 bg-pink-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6">
            Welcome to <span className="text-pink-500">Kiera's Treats</span>
          </h2>

          <p className="text-xl leading-relaxed text-gray-700 max-w-4xl mx-auto">
            Kiera's Treats is a luxury dessert brand dedicated to creating beautifully crafted pastries and unforgettable sweet experiences. From creamy cheesecakes to gourmet cupcakes and elegant custom desserts, every treat is freshly made with premium ingredients, aesthetic presentation, and flavor that keeps customers coming back for more.
          </p>
        </div>
      </section>

      {/* Meet the Baker */}
      <section className="py-24 px-6 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_pink,_transparent_70%)]"></div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="relative flex justify-center">
            <div className="absolute -top-4 -left-4 w-full h-full border-4 border-pink-400 rounded-[3rem]"></div>
            <img
              src="/mnt/data/ecbb8bf8-3875-4bd3-b4f9-1052f7acd048.png"
              alt="Kiera"
              className="rounded-[3rem] shadow-2xl w-full max-w-md object-cover"
            />
          </div>

          <div>
            <div className="inline-block bg-pink-500 text-white px-4 py-2 rounded-full mb-6 uppercase tracking-widest text-sm">
              Meet The Baker
            </div>

            <h2 className="text-5xl font-black mb-6 text-pink-300">
              Hi, I'm Kiera ✨
            </h2>

            <p className="text-lg leading-relaxed text-gray-300 mb-5">
              Baking has always been more than just desserts for me — it’s creativity, comfort, passion, and a way to bring happiness to people through sweet treats.
            </p>

            <p className="text-lg leading-relaxed text-gray-300 mb-5">
              Every pastry from Kiera’s Treats is carefully prepared with love, attention to detail, and a luxury aesthetic inspired by modern feminine designs, soft pinks, and bold flavors.
            </p>

            <p className="text-lg leading-relaxed text-gray-300">
              Thank you for supporting my business and allowing me to be part of your sweetest moments.
            </p>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="py-24 px-6 bg-pink-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-black">
              Shop Our Treats
            </h2>
            <p className="text-xl text-gray-700">
              Select your favorite pastries and desserts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-[2rem] shadow-2xl overflow-hidden hover:scale-[1.02] transition"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-3xl font-black mb-2">{product.name}</h3>
                  <p className="text-pink-500 font-bold text-xl mb-4">
                    {product.price}
                  </p>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <div className="mb-5">
                    <label className="font-semibold block mb-2">Quantity</label>
                    <input
                      type="number"
                      min="1"
                      defaultValue="1"
                      className="w-full border-2 border-pink-200 rounded-xl px-4 py-3"
                    />
                  </div>

                  <details className="mb-6 bg-pink-50 p-4 rounded-xl">
                    <summary className="font-semibold cursor-pointer">
                      Read More / Ingredients
                    </summary>
                    <p className="mt-3 text-gray-700">
                      Contains dairy, eggs, wheat, and other ingredients depending on customization. Customers are strongly advised to review product details carefully before purchase.
                    </p>
                  </details>

                  <button className="w-full bg-black text-pink-100 py-4 rounded-2xl text-lg font-bold hover:bg-pink-500 hover:text-white transition">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Allergy Terms */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto bg-pink-100 border-4 border-pink-300 rounded-[2rem] p-10 shadow-2xl">
          <h2 className="text-4xl font-black mb-6 text-center">
            Allergy & Terms Agreement
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Customers are required to carefully review product ingredients and allergy information before placing orders. Kiera’s Treats is not liable for allergic reactions or complications resulting from failure to review ingredient details. By proceeding with checkout, customers acknowledge and accept responsibility for confirming products are safe for their personal consumption.
          </p>

          <label className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md cursor-pointer">
            <input type="checkbox" className="mt-1 w-6 h-6" />
            <span className="text-lg font-medium">
              I agree to the terms and confirm that I have reviewed all allergy and ingredient information before placing my order.
            </span>
          </label>
        </div>
      </section>

      {/* Checkout */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6 text-pink-300">
            Checkout & Payment
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-12">
            <div className="bg-white text-black p-10 rounded-[2rem] shadow-2xl">
              <h3 className="text-3xl font-black mb-4">Online Payment</h3>

              <p className="text-gray-700 mb-5">
                Customers may transfer the total amount using the banking information provided below and upload a screenshot of the payment receipt.
              </p>

              <div className="bg-pink-100 p-6 rounded-2xl text-left space-y-2">
                <p><strong>Bank:</strong> ScotiaBank</p>
                <p><strong>Account Name:</strong> Kiera's Treats</p>
                <p><strong>Account Number:</strong> 000-000-000</p>
              </div>

              <button className="mt-6 w-full bg-pink-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition">
                Upload Receipt
              </button>
            </div>

            <div className="bg-pink-500 p-10 rounded-[2rem] shadow-2xl text-left">
              <h3 className="text-3xl font-black mb-4">Cash On Delivery</h3>

              <p className="text-lg leading-relaxed text-pink-50 mb-6">
                Customers may also choose to pay with cash upon delivery. Please ensure the correct amount is available at the time your order arrives.
              </p>

              <div className="bg-white text-black p-6 rounded-2xl">
                <p className="font-semibold">Delivery Notes</p>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li>• Orders must be confirmed before dispatch.</li>
                  <li>• Delivery times may vary based on location.</li>
                  <li>• Ensure contact information is accurate.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-pink-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-5xl font-black mb-4">Customer Reviews</h2>
            <p className="text-lg text-gray-700">
              Customers may submit reviews which can be approved before being displayed publicly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl">
              <h3 className="text-2xl font-black mb-5">Leave A Review</h3>

              <div className="space-y-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-2 border-pink-200 rounded-xl px-5 py-4"
                />

                <textarea
                  rows="5"
                  placeholder="Share your experience..."
                  className="w-full border-2 border-pink-200 rounded-xl px-5 py-4"
                ></textarea>

                <button className="bg-black text-pink-100 px-8 py-4 rounded-2xl font-bold hover:bg-pink-500 transition">
                  Submit Review
                </button>
              </div>
            </div>

            <div className="bg-black text-white p-8 rounded-[2rem] shadow-xl">
              <h3 className="text-2xl font-black mb-6 text-pink-300">
                Approved Reviews
              </h3>

              <div className="space-y-6">
                <div className="bg-white/10 p-5 rounded-2xl">
                  <p className="italic text-gray-200">
                    “Absolutely delicious and beautifully packaged. The cheesecake was rich, creamy, and fresh!”
                  </p>
                  <p className="mt-3 font-semibold text-pink-300">— Customer</p>
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                  <p className="italic text-gray-200">
                    “The cupcakes tasted amazing and looked even better in person. Highly recommend!”
                  </p>
                  <p className="mt-3 font-semibold text-pink-300">— Happy Client</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-pink-200 py-10 px-6 text-center border-t border-pink-500">
        <h2 className="text-3xl font-black mb-3">Kiera's Treats ✨</h2>
        <p className="text-gray-400 mb-4">
          Luxury pastries made with sweetness, style, and love.
        </p>

        <div className="flex justify-center gap-6 text-lg font-semibold flex-wrap">
          <a href="#" className="hover:text-white transition">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition">
            TikTok
          </a>
          <a href="#" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
