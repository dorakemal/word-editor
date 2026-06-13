import React, { useState } from 'react';
import ReactQuill, { Quill } from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './App.css';
import './quill-custom.css';

// Font bug'ını çözen beyaz liste tanımı
const Font = Quill.import('formats/font');
Font.whitelist = ['sans-serif', 'serif', 'monospace', 'arial', 'times-new-roman', 'courier-new'];
Quill.register(Font, true);

function App() {
  const [text, setText] = useState('');

  // Kelime sayacı fonksiyonu
  const getWordCount = (html) => {
    const cleanText = html.replace(/<[^>]*>/g, '').trim();
    return cleanText ? cleanText.split(/\s+/).length : 0;
  };

  // Karakter sayacı fonksiyonu
  const getCharCount = (html) => {
    const cleanText = html.replace(/<[^>]*>/g, '');
    return cleanText.length;
  };

  // TXT olarak indirme fonksiyonu
  const handleSaveTxt = () => {
    const cleanText = text.replace(/<[^>]*>/g, '');
    const element = document.createElement("a");
    const file = new Blob([cleanText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "document.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // PDF olarak indirme fonksiyonu
  const handleSavePdf = () => {
    alert("PDF hazırlama özelliği tetiklendi!");
    // Mevcut PDF kodların varsa buraya ekleyebilirsin
  };

  // Üst araç çubuğu (Toolbar) ayarları
  const modules = {
    toolbar: [
      [{ 'font': Font.whitelist }], 
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Web Text Editor</h1>
        <a href="/about" className="about-link">About / Privacy</a>
      </header>

      <div className="editor-card">
        <ReactQuill 
          theme="snow" 
          value={text} 
          onChange={setText} 
          modules={modules}
          placeholder="Yazmaya başlayın..."
        />
        
        <div className="editor-footer">
          <div className="stats">
            <span>Words: <strong>{getWordCount(text)}</strong></span>
            <span>Characters: <strong>{getCharCount(text)}</strong></span>
          </div>
          <div className="action-buttons">
            <button className="btn btn-txt" onClick={handleSaveTxt}>Save as TXT</button>
            <button className="btn btn-pdf" onClick={handleSavePdf}>Save as PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;