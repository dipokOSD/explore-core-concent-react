import { useState } from "react";

export default function Cricket() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const hendelSingel = () => {
    const singel = runs + 1;
    setRuns(singel);
  };
  const hendelFore = () => {
    const fore = runs + 4;
    setRuns(fore);
  };
  const hendelSix = () => {
    const six = runs + 6;
    const updeteSixes = sixes + 1;
    setSixes(updeteSixes);
    setRuns(six);
  };

  return (
    <div className="crieke">
      <h3>Player : All Rounder batsman</h3>
      <p>
        <small>Six : {sixes}</small>
      </p>
      <p>Runs :{runs}</p>
      <div style={{
        display:'flex',
        gap:'10px',
        justifyContent:'center',
        margin:'10px'
      }}>
        <button onClick={hendelSingel}>Singel</button>
        <button onClick={hendelFore}>Fore</button>
        <button onClick={hendelSix}>Six</button>
      </div>
    </div>
  );
}
