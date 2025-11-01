import React, { useState } from 'react';
import './Contact.css';
import contact from "../../assets/contact.png"

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);

  const TELEGRAM_BOT_TOKEN = '8379551559:AAF215yRXn7gBZ-jhiQ4UbyPxM7j9C4_DFk';
  const TELEGRAM_CHAT_ID = '6186472108';

  const sendToTelegram = async (text) => {
    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text
        })
      });
    } catch (error) {
      console.error('Telegram xatosi:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
 
      const telegramText = `
🆕 YANGI XABAR PORTFOLIODAN
👤 Ism: ${formData.name}
📧 Email: ${formData.email}  
💬 Xabar: ${formData.message}
⏰ Vaqt: ${new Date().toLocaleString()}
      `;

      await sendToTelegram(telegramText);
      
     
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
     
      setTimeout(() => setSuccess(false), 3000);

    } catch (error) {
      console.error("Xatolik:", error);
      alert("Xatolik yuz berdi!");
    }
  };

  return (
    <div className="contact" id="contact">  
      <h1 className="contact-title">Get In Touch</h1>
      <div className="underline"></div>
      <p className="contact-text">
        I'm always open to discussing new opportunities, interesting projects, and creative collaborations.
      </p>

<div className="contact-display">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>name</h2>
        <input  
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
        />
        <h2>email</h2>
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          value={formData.email}
          onChange={handleChange}
        />
        <h2>message</h2>
        <textarea
          name="message"
          placeholder="Your Message"
          required
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">Send Message</button>
      </form>
             <div className="img-button">
         <img src={contact} alt="" />
       </div>
</div>


    </div>
  );
}

export default Contact;