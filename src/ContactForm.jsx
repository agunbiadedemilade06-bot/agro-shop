import { useState } from 'react';
import {
  MessageCircle,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

// Contact form component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    setMessage('');

    const result = await handleFormSubmit(formData);

    if (result.success) {
      setStatus('success');
      setMessage(result.message);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setStatus('error');
      setMessage(result.message);
    }
    setIsSubmitting(false);
  };

  const formField = [
    {
      label: 'Full Name',
      id: 'name',
      name: 'name',
      type: 'text',
      value: formData['name'],
      required: true
    },
    {
      label: 'Email Address',
      id: 'email',
      name: 'email',
      type: 'email',
      required: true
    },
    {
      label: 'Subject',
      id: 'subject',
      name: 'subject',
      type: 'text',
      required: true
    },
    {
      label: 'Message',
      id: 'message',
      name: 'message',
      type: 'textarea',
      required: true
    }
  ]



  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-green-700 flex items-center justify-center mb-4">
          <MessageCircle className="mr-2" /> Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-8">
          We'd love to hear from you! Send us a message and we'll get back to you as soon as possible.
        </p>

        {status && (
          <div className={`p-4 mb-6 rounded-md flex items-center gap-2 ${status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
            {status === 'success' ? <CheckCircle /> : <AlertCircle />}
            <span className="font-medium">{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {formField.map((field) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">{field.label}</label>
                <input
                  type={field.type}
                  id={field.id}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required={field.required}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2"
                />
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full flex justify-center py-3 px-4 rounded-md shadow-lg font-semibold text-white transition-colors ${isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              } focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
          >
            {isSubmitting ? 'Submitting...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;