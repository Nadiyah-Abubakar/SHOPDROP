import { useState } from "react";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

const faqs = [
  { q: "What is ShopDrop?", a: "ShopDrop is an online marketplace offering curated, high-quality products across categories like bags, clothing, accessories, footwear, and home goods." },
  { q: "Do you offer free shipping?", a: "Yes! All orders over $50 qualify for free standard delivery. Orders under $50 have a flat $4.99 shipping fee." },
  { q: "What is your return policy?", a: "We offer hassle-free 30-day returns on all unused items in original packaging. Simply contact our support team to initiate a return." },
  { q: "How can I track my order?", a: "Once your order ships, you'll receive a confirmation email with tracking information. You can also check your order status in your account." },
  { q: "Do you ship internationally?", a: "Currently we ship within the US. International shipping is coming soon!" },
];

const About = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      toast.success("Message sent! We'll get back to you soon.");
      setContactForm({ name: "", email: "", message: "" });
    } else {
      toast.error("Please fill in all fields.");
    }
  };

  return (
    <main>
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">About ShopDrop</h1>
          <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto">
            We believe great style shouldn't be complicated. Fresh finds, thoughtful curation, and a shopping experience you'll actually enjoy.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Quality First", desc: "Every product is handpicked and quality-tested before it makes it to our shelves." },
            { title: "Customer Obsessed", desc: "From easy returns to responsive support, your happiness drives every decision we make." },
            { title: "Sustainably Minded", desc: "We partner with brands that share our commitment to responsible sourcing and production." },
          ].map(v => (
            <div key={v.title} className="bg-card rounded-lg shadow-card p-6 text-center">
              <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-12 md:py-16">
        <div className="container max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-card rounded-lg shadow-card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left text-sm font-medium text-foreground hover:bg-secondary/50 transition-colors"
                  aria-expanded={openFaq === i}
                >
                  {faq.q}
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-sm text-muted-foreground animate-fade-in">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-accent" /> hello@shopdrop.com</div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-accent" /> +234 801 234 5678</div>
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-accent" /> 15 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</div>
            </div>
          </div>
          <form onSubmit={handleContact} className="space-y-4">
            <input
              placeholder="Your Name" value={contactForm.name}
              onChange={e => setContactForm(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <input
              type="email" placeholder="Your Email" value={contactForm.email}
              onChange={e => setContactForm(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <textarea
              placeholder="Your Message" rows={4} value={contactForm.message}
              onChange={e => setContactForm(prev => ({ ...prev, message: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
            />
            <button type="submit" className="px-6 py-2.5 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default About;
