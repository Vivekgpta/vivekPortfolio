import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {/* <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/project"}>Projects</Link>
        <Link to={"/achivement"}>Achivements</Link>
        <Link to={"/contact"}>Contacts</Link> */}
        <Link to={"/text"}>Test</Link>
      </div>
    </>
  );
}
