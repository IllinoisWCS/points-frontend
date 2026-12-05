import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Wrapped from './pages/Wrapped';

const App = (): React.ReactElement => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Wrapped />} />
        <Route path="/wrapped" element={<Wrapped />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
