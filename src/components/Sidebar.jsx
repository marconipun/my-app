export default function Sidebar() {
  return (
    <aside style={{ 
      width: "25%", 
      padding: "20px", 
      backgroundColor: "#f4f4f4",
      minHeight: "500px"
    }}>
      <h3>Navigation</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ margin: "10px 0" }}><a href="#home">Home</a></li>
        <li style={{ margin: "10px 0" }}><a href="#about">About</a></li>
        <li style={{ margin: "10px 0" }}><a href="#contact">Contact</a></li>
      </ul>
    </aside>
  );
}