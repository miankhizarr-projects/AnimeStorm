import * as React from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const SocialButton: React.FC<{ href: string; icon: string; label: string }> = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center gap-2 bg-[#2a2d36] text-white rounded-full py-2 px-5 hover:bg-[#3c404d] transition-colors"
  >
    <i className={`${icon} text-xl`}></i>
    <span className="font-semibold">{label}</span>
  </a>
);

const ContactPage: React.FC = () => {
  const [formData, setFormData] = React.useState({
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.subject || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }
    // In a real application, you would send this data to a server.
    // For this example, we'll just show an alert and clear the form.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get in touch with you shortly.');
    setFormData({ email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#181a20] text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-sm mb-8">
          <ReactRouterDOM.Link to="/" className="hover:text-white">Home</ReactRouterDOM.Link>
          <span className="mx-2 text-gray-500">•</span>
          <span className="text-white">Contact</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-gray-400 mb-8">
          Please submit your inquiry using the form below and we will get in touch with you shortly.
        </p>

        <div className="flex flex-wrap gap-4 mb-10">
          <SocialButton href="#" icon="ri-twitter-fill" label="Twitter" />
          <SocialButton href="#" icon="ri-telegram-fill" label="Telegram" />
          <SocialButton href="#" icon="ri-discord-fill" label="Discord" />
          <SocialButton href="#" icon="ri-reddit-fill" label="Reddit" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full bg-[#2a2d36] text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff4e4e]"
              required
            />
          </div>
          <div>
            <label htmlFor="subject" className="block mb-2 text-sm font-medium text-gray-300">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
               placeholder="How can we help?"
              className="w-full bg-[#2a2d36] text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff4e4e]"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              placeholder="Your message..."
              className="w-full bg-[#2a2d36] text-white placeholder-gray-500 border border-gray-700 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#ff4e4e]"
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              className="w-full bg-[#ff4e4e] text-white font-bold py-3 px-6 rounded-lg transition duration-300 hover:bg-[#e63a3a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#181a20] focus:ring-[#ff4e4e]"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;