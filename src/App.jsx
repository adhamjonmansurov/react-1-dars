import { useState } from "react";
import Header from "./components/header";
import Usluga from "./components/usluga";
import Premishustva from "./components/premishustva";
import Zayavka from "./components/zayavka";
import Nashiraboti from "./components/nashiraboti";
import Contakt from "./components/contakt";
import Footer from "./components/footer";


function App() {
  return (
    <>
      <div className="bghome">
        <Header />
        <Usluga />
      </div>
      <div className="bg">
        <Zayavka />
        <Premishustva/>
        <Nashiraboti/>
        <Contakt/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
