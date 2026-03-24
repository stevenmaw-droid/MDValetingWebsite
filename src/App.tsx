import { Phone, MessageCircle, Sparkles, Car, Check, MapPin, Clock, Award } from 'lucide-react';

function App() {
  const phoneNumber = '01292123456';
  const whatsappNumber = '447123456789';

  const services = [
    {
      name: 'Mini Valet',
      price: '£40',
      description: 'Quick refresh for your car'
    },
    {
      name: 'Standard Valet',
      price: '£60',
      description: 'Complete clean and detail'
    },
    {
      name: 'Full Valet',
      price: '£90',
      description: 'Deep clean, like new finish'
    },
    {
      name: 'Interior Deep Clean',
      price: '£70',
      description: 'Premium interior refresh'
    }
  ];

  const whyChooseUs = [
    {
      icon: MapPin,
      title: 'We Come to You',
      description: 'No need to visit a car wash. We bring the service to your door.'
    },
    {
      icon: Clock,
      title: 'Reliable & On Time',
      description: 'Professional service you can count on, when you need it.'
    },
    {
      icon: Award,
      title: 'Quality Work Always',
      description: 'Every vehicle treated with care and attention to detail.'
    },
    {
      icon: Sparkles,
      title: 'Local Service',
      description: 'Proudly serving Ayrshire with professional mobile valeting.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Contact Bar */}
      <div className="bg-blue-900 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm sm:text-base font-semibold">Covering all of Ayrshire</p>
          <div className="flex gap-4 items-center">
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-1 text-white hover:text-blue-200 transition-colors text-sm sm:text-base"
            >
              <Phone className="w-4 h-4" />
              {phoneNumber}
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-pattern"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center mb-12">
            <img
              src="/MDLogo.PNG"
              alt="MD Mobile Valeting"
              className="h-20 sm:h-28 mx-auto mb-6 drop-shadow-2xl"
            />
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-3 leading-tight">
              MD Mobile Valeting Ayrshire
            </h1>
            <p className="text-xl sm:text-2xl text-blue-200 font-semibold mb-6">
              We come to you — spotless every time
            </p>
            <p className="text-lg text-blue-100 mb-10 leading-relaxed">
              Mobile car valeting across Ayrshire. Professional cleaning at your home or work.
            </p>
            <div className="flex flex-col gap-3 justify-center items-center">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi, I'm looking to book a valet`}
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-6 h-6" />
                Message to Book
              </a>
              <p className="text-sm text-blue-100">or call us anytime</p>
            </div>
          </div>
          <div className="mt-12">
            <img
              src="/MDSampleVanLivery.PNG"
              alt="MD Mobile Valeting Van"
              className="rounded-xl shadow-2xl mx-auto max-w-full h-auto border-4 border-blue-400"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">Our Pricing</h2>
            <p className="text-lg text-gray-600">Simple, transparent pricing for every budget</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-md hover:shadow-xl transition-all border border-blue-200 overflow-hidden"
              >
                <div className="bg-blue-600 text-white p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-4xl font-bold">{service.price}</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 font-medium mb-6">{service.description}</p>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to book a ${service.name}`}
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-center transition-colors text-sm"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">Want more details about what's included?</p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to know more about your services`}
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-all text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Ask Us
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">Why Choose Us</h2>
            <p className="text-lg text-gray-600">What sets MD Mobile Valeting apart</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChooseUs.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-md p-8 flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-blue-600 rounded-lg p-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before & After Gallery Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">See the Difference</h2>
            <p className="text-lg text-gray-600">Before and after our professional valeting service</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <div className="bg-gray-200 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <Car className="w-20 h-20 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-700 font-bold text-xl">Before</p>
                  <p className="text-gray-600">Dirty & tired</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <div className="bg-blue-100 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="w-20 h-20 mx-auto mb-4 text-blue-600" />
                  <p className="text-blue-900 font-bold text-xl">After</p>
                  <p className="text-blue-700">Spotless & stunning</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center bg-blue-50 rounded-xl p-8">
            <p className="text-gray-700 mb-6 font-medium">Hundreds of happy customers across Ayrshire trusting us with their cars</p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'd like to book a valet`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Join Them Today
            </a>
          </div>
        </div>
      </section>

      {/* Contact & CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Ready to Book Your Valet?</h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-12 leading-relaxed">
            Get in touch with us today. We're here to answer your questions and get your car looking spotless.
          </p>

          <div className="space-y-4">
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'm looking to book a valet`}
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all transform hover:scale-105 shadow-lg w-full sm:w-auto mx-auto"
            >
              <MessageCircle className="w-6 h-6" />
              Message on WhatsApp
            </a>
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-xl text-lg transition-all w-full sm:w-auto mx-auto"
            >
              <Phone className="w-6 h-6" />
              Call: {phoneNumber}
            </a>
          </div>

          <p className="text-blue-100 text-sm mt-8">We're available Monday to Sunday, ready to serve Ayrshire</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-2">MD Mobile Valeting</h3>
              <p className="text-sm">Professional mobile car valeting across Ayrshire</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-2">Contact</h3>
              <p className="text-sm">
                <a href={`tel:${phoneNumber}`} className="hover:text-white transition-colors">
                  {phoneNumber}
                </a>
              </p>
              <p className="text-sm text-gray-500">Covering all of Ayrshire</p>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-2">Service</h3>
              <p className="text-sm">Quick, reliable, professional service</p>
              <p className="text-sm text-gray-500">We come to you</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2024 MD Mobile Valeting Ayrshire. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
