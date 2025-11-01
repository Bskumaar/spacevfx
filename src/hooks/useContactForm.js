import { useState } from 'react';
import emailjs from '@emailjs/browser';

export const useContactForm = () => {
  const [status, setStatus] = useState('idle');
  
  const submitForm = async (formData) => {
    setStatus('loading');
    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID', 
        formData,
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
    } catch (error) {
      setStatus('error');
    }
  };

  return { status, submitForm };
};