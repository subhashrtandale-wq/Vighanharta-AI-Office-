const projects = [
  ["Suman Residency", "3BHK", "Brickwork ongoing", 65],
  ["Vakratund Heights", "2BHK + 3BHK", "5th slab in progress", 45],
  ["Shivnandan Heights", "2BHK", "Finishing stage", 75],
  ["Gajrup Height", "1BHK + 2BHK", "Plinth level", 25],
  ["Vighnesh Height", "1BHK", "Plinth level", null],
  ["Gajmukh Height", "Planned", "Documentation", 0]
];

export default function Home() {
  return (
    <main style={{ padding: 30, background: "#0c1220", color: "white", minHeight: "100vh" }}>
      <h1>VIGHNAHARTA AI OFFICE</h1>
      <h2>Owner Dashboard</h2>
      <h3>Vighnaharta Associates</h3>
      {projects.map((p) => (
        <div key={String(p[0])} style={{ padding: 15, margin: 12, background: "#1b2940", borderRadius: 10 }}>
          <h2>{p[0]}</h2>
          <p>{p[1]} | {p[2]}</p>
          <b>{p[3] === null ? "Progress not provided" : `${p[3]}% Complete`}</b>
        </div>
      ))}
      <p>Development Preview – Demo Data</p>
    </main>
  );
}
