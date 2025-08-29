export default function Home() {
  return (
    <>
    <h1 style={{color:"teal"}}>This is Home...</h1>
      {/* Container  */}
      <div>
        {/* Left-SideBar */}
        <div>
          <h1>
            Hey, I'm <span style={{ color: "teal" }}>VIVEK KUMAR</span>
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Necessitatibus labore quisquam rerum praesentium consequatur qui
            incidunt ut, fugiat veniam quidem voluptatum eius, quasi odit
            aliquid doloremque vel, iste sint earum?
          </p>
          <h3>Full-Stack Software Developer</h3>
        </div>
        {/* Right-SideBar */}
        <div>
          <div
            style={{ backgroundColor: "teal", width: "50px", height: "50px" }}
          >
            Img
          </div>
        </div>
      </div>
    </>
  );
}
