import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Playground from './pages/Playground';
import Documentation from './pages/Documentation';
import Learning from './pages/Learning';
import Changelog from './pages/Changelog';
import Contributions from './pages/Contributions';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="playground" element={<Playground />} />
          <Route path="docs/*" element={<Documentation />} />
          <Route path="learn" element={<Learning />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="contributions" element={<Contributions />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
