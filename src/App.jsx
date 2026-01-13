import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Yachts from './pages/Yachts';
import YachtDetail from './pages/YachtDetail';
import BookNow from './pages/BookNow';
import BookViewing from './pages/BookViewing';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/yachts" element={<Yachts />} />
          <Route path="/yachts/:slug" element={<YachtDetail />} />
          <Route path="/book" element={<BookNow />} />
          <Route path="/viewing" element={<BookViewing />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

