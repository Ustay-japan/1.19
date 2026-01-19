
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Car, MapPin, Phone, Users, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function JapanCharterSite() {
  const [formData, setFormData] = useState({ name:'', email:'', message:'' });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(formData)
    }).then(()=>alert('Message sent!'));
  };

  return (
    <div className='min-h-screen'>
      <h1>U-Stay · Japan Private Charter</h1>
      <p>Premium private transport services across Japan.</p>
    </div>
  );
}
