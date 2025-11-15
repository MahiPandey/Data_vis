import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from './GlobalContext'
import file1 from "../data/Sheets/catwise_district_deep_dive.xlsx?url";
import stateWiseOverall from "../data/Sheets/State_wise_overall.xlsx?url";
import stateWiseCat from "../data/Sheets/State_wise_Cat_deep_dive.xlsx?url";
import districtWiseOverall from "../data/Sheets/District_wise_overall.xlsx?url";
import districtWiseCat from "../data/Sheets/Districtwise_cat_wise.xlsx?url";

// import blinkitCatwise from "../data/BlinkitSheets/Blinkit_catwise_sales.xlsx"
// import subcatWiseSales from "../data/BlinkitSheets/subcat_wise_sales.xlsx"
// import subcatBrandwiseSales from "../data/BlinkitSheets/Subcatwise_brand_wise_sales.xlsx"


const HCESrows = [
  {name:'State wise overall ' ,url:stateWiseOverall},
  {name:'State wise Category deep dive ' ,url:stateWiseCat},
  {name:'District wise overall ' ,url:districtWiseOverall},
  {name:'Overall category' ,url:file1},
  {name:'District wise cat wise ' ,url:districtWiseCat},
  {name:'District wise overall ' ,url:districtWiseOverall},
]

// const blinkitRows =[
//   {name:'Blinkit catwise sales' ,url:blinkitCatwise},
//   {name:'subcat wise sales' ,url:subcatWiseSales},
//   {name:'subcatwise brandwise sales' ,url:subcatBrandwiseSales},
// ]

export default function SingleColumnTable(){
  const navigate = useNavigate()
  const  {sheet,setSheet}=useGlobalContext();
  return (
    <section className="bg-white shadow-sm overflow-hidden">
      <table className="border border-black w-full border-collapse">
            <thead>
              <tr className="bg-blue-400 text-left">
                <th className="p-2 text-white">Name</th>
              </tr>
            </thead>
            <tbody>
              {HCESrows.map((item, key) => (
                <tr key={key} className="border-t border-black">
                  <td className="p-2 border-black border">
                    <a
                      className="cursor-pointer text-blue-700 hover:underline"
                       onClick={
                        () => {
                          setSheet(item.url);
                          navigate(`/details`);
                        }}
                    >
                      {item.name}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
    </section>
  )
}
