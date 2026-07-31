import React, { useState } from 'react';
import { Mail, MapPin, Phone, HelpCircle, CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Linkedin, Twitter, Instagram, Github } from '../../components/ui/BrandIcons';
import PageWrapper from '../../components/layout/PageWrapper';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'Web Development',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const formId = import.meta.env.VITE_FORMSPARK_FORM_ID || "YOUR_FORMSPARK_FORM_ID_HERE";
      
      const response = await fetch(`https://submit-form.com/${formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          _email: {
            subject: `New Lead from ISOTOPE Intake Form: ${formData.name}`,
            from: "ISOTOPE Intake Brief"
          }
        })
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          service: 'Web Development',
          message: ''
        });
      } else {
        let errorMessage = "Form submission failed.";
        try {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const result = await response.json();
            errorMessage = result.message || errorMessage;
          } else {
            const text = await response.text();
            errorMessage = text || errorMessage;
          }
        } catch (e) {
          // Fallback to default message
        }
        throw new Error(errorMessage);
      }
    } catch (err) {
      setSubmitError(err.message || "Failed to submit lead. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  const contactFaqs = [
    {
      question: "Are there any upfront charges before scoping a project?",
      answer: "No. Project discovery conversations, architecture scoping meetings, and Figma custom styling quotes are completely free and non-binding."
    },
    {
      question: "How do you handle client communications and milestones?",
      answer: "We share private GitHub repos, schedule weekly Slack/Meet syncs, and use staging URLs where you can monitor build changes in real-time."
    },
    {
      question: "Do you sign Non-Disclosure Agreements (NDAs)?",
      answer: "Yes, we sign NDAs prior to analyzing any proprietary datasets, company workflow databases, or strategic plans."
    }
  ];

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Get in touch
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          Let's Start Your Project
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          Fill out the design intake form below. Our product team will review your scope and get back to you within 24 hours.
        </p>
      </section>

      {/* Main Grid: Form & Info */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form Column */}
        <div className="glass-card-premium p-8 md:p-12 rounded-24">
          <h2 className="font-heading font-bold text-xl text-slateText mb-8">Intake Brief</h2>
          
          {submitSuccess ? (
            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center flex flex-col items-center gap-4 animate-scaleUp">
              <CheckCircle className="text-emerald-500" size={48} />
              <h3 className="font-heading font-bold text-lg text-emerald-800">Brief Received!</h3>
              <p className="text-emerald-700 text-sm font-light leading-relaxed max-w-xs mx-auto">
                Your message has been sent to Sayan and Sougata. We will email you with open scheduling slots shortly.
              </p>
              <button 
                onClick={() => setSubmitSuccess(null)}
                className="text-xs font-semibold text-emerald-600 hover:underline mt-2 font-medium"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {submitError && (
                <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-2.5 text-rose-800 text-xs">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}
              
              {/* Name & Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-semibold text-slateText">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="input-premium text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-semibold text-slateText">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                    className="input-premium text-sm"
                  />
                </div>
              </div>

              {/* Company & Phone row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-semibold text-slateText">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    className="input-premium text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-semibold text-slateText">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className="input-premium text-sm"
                  />
                </div>
              </div>

              {/* Service Required row */}
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-xs font-semibold text-slateText">Service Required</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="input-premium text-sm bg-white"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="AI Solutions">AI Solutions</option>
                  <option value="E-Commerce">E-Commerce</option>
                  <option value="Maintenance">Maintenance & Support</option>
                </select>
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-slateText">Project Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="Outline key features, target deadline, and specific challenges."
                  className="input-premium text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 mt-4 bg-primary text-white rounded-xl font-sans font-semibold text-sm hover:bg-primary-dark disabled:bg-primary/70 transition-colors duration-300 shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Submit Project Brief <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Company Info Column */}
        <div className="flex flex-col gap-8">
          {/* Info Card List */}
          <div className="glass-card-premium p-8 rounded-24 flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slateSecondary">General Inquiry</span>
            <a href="mailto:help.isotope@gmail.com" className="text-sm font-semibold text-primary hover:underline">
              help.isotope@gmail.com
            </a>
          </div>

          {/* Social Links card */}
          <div className="glass-card-premium p-6 rounded-24 flex items-center justify-between">
            <span className="text-xs font-semibold text-slateText uppercase tracking-wider">Follow Us</span>
            <div className="flex items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors text-slateSecondary">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors text-slateSecondary">
                <Twitter size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors text-slateSecondary">
                <Instagram size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-50 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors text-slateSecondary">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Mini FAQ */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="text-primary" size={18} />
              <span className="font-heading font-bold text-xs text-slateText uppercase tracking-wider">Quick Questions</span>
            </div>
            
            {contactFaqs.map((faq, idx) => {
              const isFaqActive = activeFaq === idx;
              return (
                <div key={idx} className="glass-card-premium rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleFaq(idx)}
                    type="button"
                    className="w-full flex items-center justify-between p-5 text-left font-heading font-semibold text-xs text-slateText hover:text-primary transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="text-slate-400 font-bold text-sm">{isFaqActive ? '-' : '+'}</span>
                  </button>
                  <div className={`transition-all duration-300 ${isFaqActive ? 'p-5 border-t border-slate-50 max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <p className="text-slateSecondary text-xs font-light leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </PageWrapper>
  );
};

export default Contact;
