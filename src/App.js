import './App.css';



function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h1>MY Portfolio</h1>
        <div className="n1">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className='main'>


        {/* Name Section */}
        <div className="pname">
          <div className="pn1" >
            <h1>Hi, I'm Frontend Dev 👋</h1>
            <p>A Frontend Developer who loves building with React</p><br />

            <div className="pnamebut">
              <a href="#projects" className="btn1">View Projects</a>
              <a href="#contact" className="btn2">Contact Me</a>
            </div>
          </div>
        </div>




        <div className='detail'>

          {/* About Section */}
          <section id="about" className="sec">
            <h3>About Me</h3>
            <p>I'm a passionate frontend developer skilled in HTML, CSS, JavaScript,Tailwind css and React. I enjoy making clean and responsive web interfaces.</p>
            <h4>Skills:</h4>
            <ul className="skills">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Tailwind css</li>
              <li>React</li>
              <li>Material UI</li>
            </ul>
          </section>

          {/* Projects Section */}
          <section id="projects" className="sec">

            <h3>Projects</h3>

            <div className="project">
              <div className="pd1">
                <h4>Website using with MUI </h4>
                <p>Developed a fully functional e-commerce website using with redux.</p>
                <a href="https://wanda11vision.github.io/Sayafter">Live Demo</a> 
              </div>

              <div className="pd1">
                <h4>(1) E-Commerce Website </h4>
                <p>Developed a fully functional e-commerce website using with redux.</p>
                <a href="https://wanda11vision.github.io/shopify">Live Demo</a> | <a href="https://github.com/wanda11vision/shopify">GitHub</a>
              </div>

              <div className="pd1">
                <h4>(2) E-Commerce Website </h4>
                <p>Developed a fully functional e-commerce website using with Tailwind.</p>
                <a href="https://wanda11vision.github.io/foodzy">Live Demo</a> | <a href="https://github.com/wanda11vision/foodzy">GitHub</a>
              </div>
              
              <div className="pd1">
                <h4>(3) E-Commerce Website</h4>
                <p>Developed a fully functional e-commerce website .</p>
                <a href="https://wanda11vision.github.io/gwens">Live Demo</a> | <a href="https://github.com/wanda11vision/gwens">GitHub</a>
              </div>

              <div className="pd1">
                <h4>A Service website</h4>
                <p>Created a website to showcase my skills and projects.</p>
                <a href="  https://wanda11vision.github.io/spring-project">Live Demo</a> | <a href="https://github.com/wanda11vision/spring-project">GitHub</a>
              </div>

              <div className="pd1">
                <h4>A Showcase website</h4>
                <p>Created a website to showcase my skills and projects.</p>
                <a href="  https://wanda11vision.github.io/stylox">Live Demo</a> | <a href="https://github.com/wanda11vision/stylox">GitHub</a>
              </div>

            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="sec">
            <h3>Contact</h3>
            <p>Email: wanda11vision@gmail.com</p>
            {/* <p>Mobile: +91 1234567890</p> */}
            <p>GitHub:  https://github.com/wanda11vision</p>
          </section>

        </div>


        {/* Footer */}
        <div className="footer">
          <p>© 2025 MY Portfolio | Built with React</p>
        </div>
      </div>

    </div>

  );
}

export default App;
