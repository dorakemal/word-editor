import React from 'react';

const About = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px", background: "white", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)" }}>
      <h1>About Us & Comprehensive Privacy Policy</h1>
      
      <div style={{textAlign: 'right', marginBottom: '20px'}}>
        <a 
          href="/" 
          onClick={(e) => { 
            e.preventDefault(); 
            window.history.pushState({}, '', '/'); 
            window.location.reload(); 
          }}
        >
          &larr; Back to Editor
        </a>
      </div>

      <h2>Our Mission (What We Offer)</h2>
      <p>
        Welcome to **EditorFalcon**, your fast, secure, and feature-rich online text editor. Our mission is to provide a seamless, browser-based solution for all your document needs, including real-time word/character counting, advanced formatting options, and easy, high-quality document exports (TXT and PDF). We are designed for writers, students, and professionals who need a quick and reliable editor.
      </p>
      
      <h2>Privacy Policy (Security and Data Handling)</h2>
      <p>
        <strong>1. Client-Side Processing:</strong> This application is entirely client-side. This means **we do not collect, store, transmit, or process any of the text or images you input into the editor.** All editing, formatting, and file saving (TXT/PDF) happen directly within your web browser. Your data stays securely on your device.
      </p>
      <p>
        <strong>2. Third-Party Data (AdSense & CMP):</strong> We use Google AdSense for advertising. AdSense may use cookies to serve personalized ads. We comply with the Google Consent Management Platform (CMP) requirements to collect user consent from visitors in EEA and the UK. Your consent choices are managed by this platform.
      </p>
      <p>
        <strong>3. Contact Information:</strong> For support, bug reports, or policy questions, please contact us at: **dorakemal34@gmail.com**
      </p>
      
      <p style={{marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '15px', fontSize: '14px', color: '#666'}}>
        Last Updated: December 2025 (Reflects current data handling policy and AdSense requirements.)
      </p>
    </div>
  );
};

export default About;