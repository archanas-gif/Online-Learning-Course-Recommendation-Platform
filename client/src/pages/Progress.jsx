function Progress() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Learning Progress</h1>

      <div
        style={{
          border: "1px solid gray",
          padding: "15px",
          marginTop: "20px",
        }}
      >
        <h3>React Masterclass</h3>

        <div
          style={{
            width: "100%",
            background: "#ddd",
            height: "20px",
          }}
        >
          <div
            style={{
              width: "75%",
              background: "green",
              height: "20px",
            }}
          ></div>
        </div>

        <p>75% Completed</p>
      </div>
    </div>
  );
}

export default Progress;