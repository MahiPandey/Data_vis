import React, { createContext, useContext, useState,useEffect } from 'react';
const GlobalContext = createContext();
// import fileDefault from "../data/Sheets/catwise_district_deep_dive.xlsx?url"

export const GlobalProvider = ({ children }) => {
    const [sheet,setSheet]=useState("");

    return (
    <GlobalContext.Provider value={{sheet,setSheet}}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobalContext = () => useContext(GlobalContext);