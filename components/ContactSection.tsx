import React, { useState } from 'react';
import { Phone, Mail, Clock, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you for your inquiry. A legal associate will contact you shortly.");
    setFormState({ name: '', email: '', phone: '', practiceArea: 'General Inquiry', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-5 gap-12 bg-white shadow-2xl rounded-sm overflow-hidden border border-gray-100">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 bg-navy-900 p-10 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-6">Get in Touch</h3>
              <p className="text-gray-400 mb-8 font-light text-sm">
                Reach out to us for elite legal representation. Our team is available to discuss your matter with strict confidentiality.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-gold-500 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <span className="block text-xs uppercase text-gray-500 tracking-wider mb-1">Call Us</span>
                    {CONTACT_INFO.phones.map((phone) => (
                      <a href={`tel:${phone.replace(/\s/g, '')}`} key={phone} className="block text-lg font-medium hover:text-gold-500 transition-colors">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="h-5 w-5 text-gold-500 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <span className="block text-xs uppercase text-gray-500 tracking-wider mb-1">Email Us</span>
                    {CONTACT_INFO.emails.map((email) => (
                      <a href={`mailto:${email}`} key={email} className="block text-base hover:text-gold-500 transition-colors break-all">
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-gold-500 mt-1 mr-4 flex-shrink-0" />
                  <div>
                     <span className="block text-xs uppercase text-gray-500 tracking-wider mb-1">Working Hours</span>
                     <span className="block text-sm text-gray-300">Mon - Sat: 09:30 AM - 08:00 PM</span>
                     <span className="block text-sm text-gray-300">Sunday: By Appointment</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
               <div className="w-16 h-1 bg-gold-600 mb-6"></div>
               <p className="text-xs text-gray-500">
                 Disclaimer: Communications via this website do not establish an attorney-client relationship until a formal engagement letter is signed.
               </p>
            </div>
          </div>

          {/* Consultation Form */}
          <div className="lg:col-span-3 p-10 bg-gray-50">
            <h3 className="text-2xl font-serif font-bold text-navy-900 mb-2">Book a Consultation</h3>
            <p className="text-gray-500 mb-8 text-sm">Fill out the form below and we will get back to you within 24 hours.</p>
            
            <form
  action="https://formsubmit.co/patrasantanu1972@gmail.com"
  method="POST"
  className="space-y-6"
>

<input type="hidden" name="_cc" value="hitanshpatra04@gmail.com" />

  <input type="hidden" name="_subject" value="New Legal Consultation Request" />
<input type="hidden" name="_template" value="table" />
<input type="hidden" name="_captcha" value="false" />
<input type="hidden" name="_next" value="http://localhost:3000/thank-you" />


              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formState.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="practiceArea" className="block text-sm font-medium text-gray-700 mb-1">Area of Concern</label>
                  <select
                    name="practiceArea"
                    id="practiceArea"
                    value={formState.practiceArea}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all bg-white"
                  >
                    <option>General Inquiry</option>
                    <option>Supreme Court Litigation</option>
                    <option>Corporate Advisory</option>
                    <option>Insolvency (IBC)</option>
                    <option>Criminal Defense</option>
                    <option>Family/Civil Dispute</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Brief Description of Matter</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all bg-white"
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-sm text-white bg-gold-600 hover:bg-gold-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500"
              >
                Submit Request <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};