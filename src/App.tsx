import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import SeatingEditor from "./pages/SeatingEditor";
import ImportStudents from "./pages/ImportStudents";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SeatingEditor />} />
        <Route path="/seating-editor" element={<SeatingEditor />} />
        <Route path="/import-students" element={<ImportStudents />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
