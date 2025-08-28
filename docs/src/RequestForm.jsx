import { useState } from 'react';
import {
  Truck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
// Request form component
const RequestForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    produce: '',
    quantity: '',
    message: ''
  });
  const [status, setStatus] = useState(null); // null, 'success', 'error'
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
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
      setFormData({ name: '', email: '', produce: '', quantity: '', message: '' }); // Reset form
    } else {
      setStatus('error');
      setMessage(result.message);
    }
    setIsSubmitting(false);
  };

  const submitField = [
    {
      label: 'Full Name',
      name: 'name',
      type: 'text',
      required: true
    },
    {
      label: 'Email Address',
      name: 'email',
      type: 'email',
      required: true
    },
    {
      label: 'Produce Requested',
      name: 'produce',
      type: 'text',
      required: true
    },
    {
      label: 'Quantity Needed',
      name: 'quantity',
      type: 'text',
      required: true
    },
    {
      label: 'Additional Information',
      name: 'message',
      type: 'textarea',
      required: false
    }
  ];


  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-green-700 flex items-center justify-center mb-4">
          <Truck className="mr-2" /> Request Farm Produce
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Fill out the form below to request a quote or place an order for our fresh produce.
        </p>

        {status && (
          <div className={`p-4 mb-6 rounded-md flex items-center gap-2 ${status === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
            {status === 'success' ? <CheckCircle /> : <AlertCircle />}
            <span className="font-medium">{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {
            submitField.map(({ label, name, type, required }) => (
              <div key={name} className="mb-4">
                <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
                {type === 'textarea' ? (
                  <textarea
                    id={name}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    required={required}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2"
                  />
                ) : (
                  <input
                    type={type}
                    id={name}
                    name={name}
                    value={formData[name]}
                    onChange={(event) => handleChange(event)}
                    required={required}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2"
                  />
                )}
              </div>
            )
            )}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full flex justify-center py-3 px-4 rounded-md shadow-lg font-semibold text-white transition-colors ${isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              } focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RequestForm;