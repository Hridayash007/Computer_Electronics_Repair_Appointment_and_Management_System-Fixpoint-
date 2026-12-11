
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="site-layout">
      <Navbar />

      <main>
        {children}
      </main>
    </div>
  );
}

export default Layout;
