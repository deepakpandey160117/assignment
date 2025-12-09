import { useState } from "react";
import "./index.css";

export default function LayoutBox() {
  const [totalLines, setTotalLines] = useState(5);    
  const [itemsInLine, setItemsInLine] = useState(2);  

  const allBoxes = Array.from({ length: totalLines });

  const rows = [];
  let start = 0;

  while (start < allBoxes.length) {
    rows.push(allBoxes.slice(start, start + itemsInLine));
    start += itemsInLine;
  }

  return (
    <div className="container">
      <img
        src="https://constructiontechnect.com/static/media/logo.ba963d8e376c07243f71.png"
        alt="icon"
        className="logo"
      />

      <label className="label">Total Lines</label>
      <input
        type="number"
        value={totalLines}
        onChange={(e) => setTotalLines(Number(e.target.value))}
        className="input"
      />

      <label className="label">Items in Line</label>
      <input
        type="number"
        value={itemsInLine}
        onChange={(e) => setItemsInLine(Number(e.target.value))}
        className="input"
      />

      <div className="boxArea">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((_, boxIndex) => (
              <div key={boxIndex} className="box"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
