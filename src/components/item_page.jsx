import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useGlobalContext } from "./GlobalContext";
import ExcelViewer from "./ExcelViewer";

import stateWiseOverall from "../data/Sheets/State_wise_overall.xlsx?url";
import stateWiseCat from "../data/Sheets/State_wise_Cat_deep_dive.xlsx?url";
import districtWiseOverall from "../data/Sheets/District_wise_overall.xlsx?url";
import districtWiseCat from "../data/Sheets/Districtwise_cat_wise.xlsx?url";

import population1 from "../data/PopulationSheets/online penetration deep dive.xlsx?url"
import population2 from "../data/PopulationSheets/Online Population Data.xlsx?url"
import population3 from "../data/PopulationSheets/Online population landscape a region wise deepdive.xlsx?url"
import population4 from "../data/PopulationSheets/Total Online Penetration Rate by Regiion.xlsx?url"
import population5 from "../data/PopulationSheets/Total population landscape a region wise deep dive.xlsx?url"
import population6 from "../data/PopulationSheets/Total_population_by_region.xlsx?url"

// Replace these with your actual chart image imports or URLs
const CHART1 = "https://i.ibb.co/k6cVJPm1/Blinkit-aata-updated.png"; // e.g. public/images/chart1.png
const CHART2 = "https://i.ibb.co/xSFFxbm4/Blinkit-Ashirvaad-article-graph.png";
const CHART3 = "https://i.ibb.co/Cp50HJCt/blinkit-atta-cat.png";

const populationSheets = [
  { id:1,name:"online penetration deep dive",url: population1 },
  { id:2,name:"Online Population Data",url: population2 },
  { id:3,name:"Online population landscape a region wise deepdive",url: population3 },
  { id:4,name:"Total Online Penetration Rate by Regiion",url: population4 },
  { id:5,name:"Total population landscape a region wise deep dive",url: population5 },
  { id:6,name:"Total_population_by_region",url: population6 },
  
];

export default function ItemPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tab, setTab] = useState("executive");
  const { sheet, setSheet } = useGlobalContext();

  const tabs = [
    { key: "executive", label: "Executive Summary" },
    { key: "method", label: "Methodology" },
    { key: "defs", label: "Definitions" },
    { key: "data", label: "Data" },
  ];

  return (
    <div className="min-h-screen bg-white px-8 py-8">
      <header className="max-w-6xl mx-auto relative mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-5xl font-extrabold">Heading</h1>
            <p className="mt-4 text-lg">Description</p>
          </div>

          <div className="ml-6">
            <Link
              to="/"
              className="inline-block text-white "
            >
              <img src="https://i.ibb.co/HL621dGV/Colorlogo.png" alt="datumlogo" className="mx-auto max-h-10 object-contain" />
            </Link>
          </div>
        </div>

        <nav className="mt-8">
          <ul className="flex gap-12">
            {tabs.map((t) => (
              <li key={t.key}>
                <button
                  onClick={() => setTab(t.key)}
                  className={`text-lg ${tab === t.key ? "font-extrabold" : "font-medium"}`}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Chart 1 block */}
        {/* <section className="mb-12">

        </section> */}

        {/* Tab content area */}
        <section className="mb-12">
          {tab === "executive" && (
            <div>
              <div className="border  p-10  text-center text-white" style={{ minHeight: 110 }}>
                {/* Use an <img> if you have a real chart image. Using background color to match design. */}
                <img src={CHART1} alt="Chart 1" className="mx-auto max-h-100 object-contain" />
                <div className="mt-2 text-xl">Chart 1</div>
              </div>
              <ul className="list-disc pl-8 text-2xl">
                <li className="mb-8">Text</li>
              </ul>

              <div className=" p-10  text-center text-white" style={{ minHeight: 110 }}>
                <img src={CHART2} alt="Chart 2" className="mx-auto max-h-100 object-contain" />
                <div className="mt-2 text-xl">Chart 2</div>
              </div>

              <ul className="list-disc pl-8 text-2xl mt-8">
                <li>Text</li>
              </ul>
            </div>
          )}

          {tab === "method" && (
            <div className="text-xl p-10 bg-slate-300 rounded-xl">
              <p>Datum Forecast is a comprehensive, data-driven solution that offers invaluable insights into the factors shaping various industries. By providing a quantitative framework for assessing market drivers and inhibitors, it empowers clients to make well-informed investment decisions and develop strategic plans that capitalize on growth opportunities while mitigating potential risks. <br />
                To forecast upcoming market trends and opportunities, our market sizing and forecasting team makes use of statistical models, time series analysis, and other forecasting approaches. <br />
                To create precise estimates, we take into account elements like historical data, market drivers, economic indicators, consumer behaviour, and the competitive environment. <br />
                Our forecasting and trend analysis enable businesses to anticipate market shifts, adapt their strategies, and stay ahead of the competition. <br />
                Our dedicated team produces over 50 forecasts annually, enabling a comprehensive understanding of global market trends.</p>
            </div>
          )}

          {tab === "defs" && (
            <div className="text-xl">
              <p>Online population. Total number of individuals or users who have access to the internet and regularly use it for various purposes, such as communication, information gathering, entertainment, shopping, and more (at least once in a month)</p>
              <img src={CHART1} alt="Chart 2" className="mx-auto max-h-100 object-contain" />
              <img src={CHART2} alt="Chart 2" className="mx-auto max-h-100 object-contain" />
              <img src={CHART3} alt="Chart 2" className="mx-auto max-h-100 object-contain" />
            </div>
          )}

          {tab === "data" && (
            <div className="text-xl">

              {/* Table with 3 rows and 1 column */}
              <table className="w-full border border-black border-collapse mb-6">
                <tbody>
                  {populationSheets.map((item, i) => (
                    <tr
                      key={item.id}
                      index={i}
                     className="border border-black">
                    <td className="p-4">
                      <button
                        className="text-blue-700 underline"
                        onClick={() => setSheet(item.url)}
                      >
                        {item.name}
                      </button>
                    </td>
                  </tr>
                  ))}
                  {/* <tr className="border border-black">
                    <td className="p-4">
                      <button
                        className="text-blue-700 underline"
                        onClick={() => setSheet(stateWiseOverall)}
                      >
                        State Wise Overall
                      </button>
                    </td>
                  </tr>

                  <tr className="border border-black">
                    <td className="p-4">
                      <button
                        className="text-blue-700 underline"
                        onClick={() => setSheet(stateWiseCat)}
                      >
                        State Wise Category Deep Dive
                      </button>
                    </td>
                  </tr>

                  <tr className="border border-black">
                    <td className="p-4">
                      <button
                        className="text-blue-700 underline"
                        onClick={() => setSheet(districtWiseOverall)}
                      >
                        District Wise Overall
                      </button>
                    </td>
                  </tr> */}
                </tbody>
              </table>

              {/* Excel table view */}
              <div className="mt-4">
                <ExcelViewer fileProp={sheet} />
              </div>
            </div>
          )}

        </section>

        <div className="mt-8">
          <button onClick={() => navigate(-1)} className="px-4 py-2 border rounded">
            Back
          </button>
        </div>
      </main>
      <footer className="mt-10 text-center text-s text-gray-400">
          &copy; 2025 Datumintell
        </footer>
    </div>
  );
}
