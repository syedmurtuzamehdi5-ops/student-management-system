function Background() {
  return (
    <>
      <div className="orb-1"></div>
      <div className="orb-2"></div>
      <div className="orb-3"></div>
      <div className="orb-4"></div>

      <div className="particle" style={{ left: "8%", animationDuration: "8s" }}></div>

      <div
        className="particle"
        style={{
          left: "22%",
          animationDuration: "12s",
          background: "#ff00ff",
        }}
      ></div>

      <div
        className="particle"
        style={{
          left: "38%",
          animationDuration: "10s",
          background: "#00ffff",
        }}
      ></div>

      <div
        className="particle"
        style={{
          left: "56%",
          animationDuration: "9s",
          background: "#00ff99",
        }}
      ></div>

      <div
        className="particle"
        style={{
          left: "74%",
          animationDuration: "11s",
          background: "#ffff00",
        }}
      ></div>

      <div
        className="particle"
        style={{
          left: "92%",
          animationDuration: "13s",
          background: "#00ffff",
        }}
      ></div>
    </>
  );
}

export default Background;