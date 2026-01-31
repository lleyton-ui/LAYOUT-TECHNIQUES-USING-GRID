import './App.css'

function App() {
  return (
    <div className="container">
      {/* HEADER: Blue Container with Name in Red Sub-container */}
      <div className="blue-section">
        <div className="box"></div>
        <div className="inner-red">
          <div className="box pink">Jeric Lleyton</div>
          <div className="box pink">Yabut</div>
        </div>
        <div className="box"></div>
      </div>

      {/* BODY: Large Pink Box on Left, Two Stacked on Right */}
      <div className="main-content">
        <div className="box pink"></div>
        <div className="right-stack">
          <div className="box pink"></div>
          <div className="box pink"></div>
        </div>
      </div>

      {/* FOOTER: Blue Container with Info in Orange/Red Sub-container */}
      <div className="blue-section">
        <div className="box purple"></div>
        <div className="inner-red" style={{ borderColor: '#ff8a65' }}>
          <div className="box">C-PEITEL3</div>
          <div className="box">IT3B</div>
        </div>
        <div className="box purple"></div>
      </div>
    </div>
  )
}

export default App