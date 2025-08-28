import { Routes, Route, BrowserRouter} from "react-router-dom";
import Home from './Home';
import RequestForm from './RequestForm';
import ContactForm from './ContactForm';
import SharedLayout from './layout/SharedLayout';

const App = () => {
  return (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SharedLayout />}>
              <Route path="/" index element={<Home />} />
              <Route path="/request" element={<RequestForm />} />
              <Route path="/contact" element={<ContactForm />} />
            </Route>
          </Routes>
        </BrowserRouter>
  );
};
export default App;


// Form submission handler (simulated backend)
const handleFormSubmit = async (formData) => {
  console.log('Simulating API call with data:', formData);
  // This is a placeholder for an actual API call.
  // In a real app, you would use fetch() or a library like axios to send data to your server.
  try {
    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('API call successful!');
    return { success: true, message: 'Your message has been sent successfully!' };
  } catch (error) {
    console.error('API call failed:', error);
    return { success: false, message: 'Something went wrong. Please try again later.' };
  }
};




