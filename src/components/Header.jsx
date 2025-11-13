export default function Header({ img = { src: "/vite.svg", alt: "Header image" } }) {
  return (
    <header
      style={{
        textAlign: "center",
        margin: "auto",
        width: "100%",
      }}
    >
      <img
        src={img.src}
        alt={img.alt}
        style={{
          height: "200px",
          width: "100%",
          objectFit: "contain",
          objectPosition: "center",
        }}
      />
    </header>
  );
}