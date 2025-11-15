import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import ItemPage from "./components/item_page";
import ExcelViewer from "./components/ExcelViewer";
import { useGlobalContext } from "./components/GlobalContext";

const sampleData = [
  { id:1,name: "Online Population Forcast" },
  { id:2,name: "Data for dashbord jul month" },
  { id:3,name: "HCES Final analysis sheet" },
  { id:4,name: "Blinkit data for dashbord" },
];

function ContentsRow({ index, text, onClick }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <div 
      className="flex items-center gap-6 py-6 border-b-5 cursor-pointer  border-b-white hover:border-b-5 hover:border-b-indigo-500"
      onClick={onClick}
      >
      {/* Number */}
      <div className="w-20 flex-shrink-0 text-4xl font-extrabold text-teal-700 text-center">
        {number}
      </div>

      {/* Title + line */}
      <div className="flex-1 relative">
        <div
          className="w-full text-left text-xl font-medium tracking-tight focus:outline-none"
        >
          {text}
        </div>
        {/* <div className="absolute left-0 right-0 bottom-0 h-px bg-gray-300 mt-4" /> */}
      </div>
    </div>
  );
}

function Landing({ data = sampleData }) {
  const navigate = useNavigate();
  const {sheet,setSheet} = useGlobalContext();
  return (
    <div className="min-h-screen bg-white px-8 py-10">
      <header className="max-w-6xl mx-auto mb-10">
        <div className="flex items-start justify-between">
          <h1 className="text-5xl font-extrabold tracking-tight">Contents</h1>

          <nav>
            <Link
              to="/"
              className="inline-block text-white "
            >
              <img src="https://i.ibb.co/HL621dGV/Colorlogo.png" alt="datumlogo" className="mx-auto max-h-10 object-contain" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <section className="bg-white">
          <div className="px-6 py-4">
            {data.map((item, i) => (
              <ContentsRow
                key={item.id}
                index={i}
                text={item.name}
                onClick={() =>{ 
                  navigate(`/item/${encodeURIComponent(item.id)}`);
                  setSheet(item.id)
                }}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-10 text-center text-s text-gray-400">
          &copy; 2025 Datumintell
        </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/item/:id" element={<ItemPage  />} />
        {/* <Route path="/details" element={<ExcelViewer />} /> */}
      </Routes>
    </Router>
  );
}
