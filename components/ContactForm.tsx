import React, { useState } from 'react';
import { ContactFormState } from '../types';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setStatus('SUCCESS');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif font-bold text-sage-800 mb-4">聯絡我</h2>
        <p className="text-stone-600">
          如果您對正念練習有任何疑問，或希望預約一對一的指導，歡迎填寫表單與我聯繫。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-stone-100">
        {status === 'SUCCESS' ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">訊息已發送</h3>
            <p className="text-stone-600 mb-6">謝謝您的來信，我會盡快回覆您。</p>
            <button 
              onClick={() => setStatus('IDLE')}
              className="text-sage-600 hover:text-sage-800 font-medium"
            >
              發送另一則訊息
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">
                稱呼
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-sage-500 focus:border-transparent outline-none transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">
                電子郵件
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-sage-500 focus:border-transparent outline-none transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">
                訊息內容
              </label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-stone-300 focus:ring-2 focus:ring-sage-500 focus:border-transparent outline-none transition-colors"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'SUBMITTING'}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                status === 'SUBMITTING'
                  ? 'bg-stone-400 cursor-not-allowed'
                  : 'bg-sage-600 hover:bg-sage-700 shadow-md hover:shadow-lg'
              }`}
            >
              {status === 'SUBMITTING' ? '傳送中...' : '送出訊息'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
