import { useState, useEffect } from 'react';
import {
  Sparkles,
  BarChart3,
  Users,
  Store,
  CreditCard,
  MessageCircle,
  Search,
  Calendar,
  Clock,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  const features = [
    {
      icon: <Store className="w-8 h-8" />,
      title: "Multi-Branch Management",
      description: "Effortlessly add, edit, and delete branches. Manage multiple spa locations from one centralized dashboard."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Branch-Wise Analytics",
      description: "View comprehensive transaction reports for each branch. Make data-driven decisions with real-time insights."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Service & Staff Management",
      description: "Add, edit, and manage services and staff assignments for each branch location seamlessly."
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Transaction Overview",
      description: "Monitor all transactions across all branches in real-time with detailed reporting capabilities."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Membership Programs",
      description: "Create and manage membership packages to increase customer loyalty and recurring revenue."
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "WhatsApp Integration",
      description: "Send automated booking confirmations, reminders, and receipts directly via WhatsApp."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Easy Billing System",
      description: "Quick and intuitive billing process that saves time and reduces errors at checkout."
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO Friendly",
      description: "Built with SEO best practices to help your spa business rank higher in search results."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Owner, Serenity Spa Chain",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      text: "This software transformed how we manage our 5 spa locations. The branch-wise reporting is a game-changer!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Manager, Tranquil Touch Spa",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      text: "The WhatsApp integration alone has increased our booking confirmations by 40%. Absolutely worth it!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Director, Wellness Paradise",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      text: "Managing staff schedules and services across our branches has never been easier. Highly recommend!",
      rating: 5
    },
    {
      name: "David Martinez",
      role: "CEO, Luxury Spa Group",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      text: "The membership management feature helped us increase recurring revenue by 60% in just 3 months.",
      rating: 5
    }
  ];

  const clients = [
    "https://images.pexels.com/photos/6621491/pexels-photo-6621491.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/3997376/pexels-photo-3997376.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    // "https://images.pexels.com/photos/7155909/pexels-photo-7155909.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
    "https://images.pexels.com/photos/6621366/pexels-photo-6621366.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleWhatsAppChat = () => {
    window.open('https://wa.me/9966465050?text=Hi! I would like to know more about your spa software.', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all duration-300" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                SpaSoft
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Home</a>
              <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Features</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Testimonials</a>
              <a href="#clients" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Clients</a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors duration-300">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 bg-white shadow-lg">
            <a href="#home" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">Home</a>
            <a href="#features" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">Features</a>
            <a href="#about" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">About</a>
            <a href="#testimonials" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">Testimonials</a>
            <a href="#clients" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">Clients</a>
            <a href="#contact" className="block py-2 text-gray-700 hover:text-emerald-600 transition-colors duration-300">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" aria-labelledby="hero-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              <h1 id="hero-heading" className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                One Stop for the
                <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Best Spa Management Software
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Manage all your spa branches effortlessly with our comprehensive spa management system.
                Easy billing, WhatsApp integration, membership programs, and powerful real-time analytics all in one place.
                Perfect for multi-location salons, wellness centers, and beauty spas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button aria-label="Start free trial of spa management software" className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  Get Started Free
                </button>
                <button aria-label="Watch demo video of spa software features" className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 rounded-full font-semibold hover:bg-emerald-50 transition-all duration-300">
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                 src="./images/img1.jpg"

              //  src="https://images.pexels.com/photos/3997986/pexels-photo-3997986.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern spa management software interface for multi-branch salon operations"
                className="rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                loading="eager"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
                <div className="flex items-center space-x-3">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Calendar className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Bookings Today</p>
                    <p className="text-2xl font-bold text-gray-900">247</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="features-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 id="features-heading" className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for Your Spa Business
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage and grow your spa business efficiently
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-gradient-to-br from-white to-emerald-50 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-emerald-100"
              >
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white p-4 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-teal-50" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="https://images.pexels.com/photos/6621491/pexels-photo-6621491.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional spa management software dashboard showing multi-branch analytics and booking system"
                className="rounded-3xl shadow-2xl"
                loading="lazy"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 id="about-heading" className="text-4xl sm:text-5xl font-bold text-gray-900">
                Why Choose SpaSoft for Your Spa Business?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                SpaSoft is designed specifically for spa owners who want to streamline their operations
                across multiple locations. Our intuitive platform brings together all the tools you need
                to run a successful spa business.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-600 text-white p-1 rounded-full mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Centralized Management</h4>
                    <p className="text-gray-600">Control all branches from one dashboard</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-600 text-white p-1 rounded-full mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Real-Time Analytics</h4>
                    <p className="text-gray-600">Make informed decisions with live data</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-emerald-600 text-white p-1 rounded-full mt-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Customer Engagement</h4>
                    <p className="text-gray-600">WhatsApp integration for seamless communication</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 id="testimonials-heading" className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              What Our Spa Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Join hundreds of spa owners who trust SpaSoft
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl shadow-2xl p-8 sm:p-12">
              <div className="flex flex-col items-center text-center space-y-6">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="flex space-x-1">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xl text-gray-700 leading-relaxed italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div>
                  <p className="font-bold text-gray-900 text-lg">
                    {testimonials[currentTestimonial].name}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentTestimonial].role}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-emerald-50 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-emerald-600" />
            </button>
            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-emerald-50 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6 text-emerald-600" />
            </button>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-emerald-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>


 {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Ready to Transform Your Spa Business?
          </h2>
          <p className="text-xl text-emerald-50">
            Join thousands of spa owners who have simplified their operations with SpaSoft
          </p>
          <button className="px-10 py-4 bg-white text-emerald-600 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Start Your Free Trial
          </button>
        </div>
      </section>
      {/* Clients Section */}
      <section id="clients" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-teal-50" aria-labelledby="clients-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 id="clients-heading" className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Trusted by Leading Spas Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              Premium spa chains worldwide rely on SpaSoft
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={client}
                  alt={`Premium spa client using SpaSoft management system - location ${index + 1}`}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8" role="contentinfo" aria-label="Site footer">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-8 h-8 text-emerald-400" />
                <span className="text-2xl font-bold">SpaSoft</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                The ultimate spa management solution for modern businesses.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-emerald-400 transition-colors duration-300">Features</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Pricing</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Demo</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-emerald-400 transition-colors duration-300">About Us</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors duration-300">Partners</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center space-x-2">
                  <Phone className="w-5 h-5 text-emerald-400" />
                  <span>+91 99664 65050</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-emerald-400" />
                  <span>info@spasoftware.online</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span>Hyderabad, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SpaSoft. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {whatsappOpen && (
          <div className="mb-4 bg-white rounded-2xl shadow-2xl p-6 w-80 animate-slideUp">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Chat with us</h3>
              <button
                onClick={() => setWhatsappOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              Hi there! How can we help you today?
            </p>
            <button
              onClick={handleWhatsAppChat}
              className="w-full px-4 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Start WhatsApp Chat</span>
            </button>
          </div>
        )}

        <button
          onClick={() => setWhatsappOpen(!whatsappOpen)}
          aria-label="Open WhatsApp chat for spa software inquiries"
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

export default App;
