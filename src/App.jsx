 import './App.css'
    import Navbar    from './components/Navbar'
    import Hero      from './components/Hero'
    import About     from './components/About'
    import Skills    from './components/Skills'
    import Projects  from './components/Projects'
    import Education from './components/Education'
    import CVUpload  from './components/CVUpload'
    import Contact   from './components/Contact'
    import Footer    from './components/Footer'
    
    // ✏️  UPDATE THIS SECTION WITH YOUR OWN INFORMATION
    const portfolioData = {
      name:     'Inioluwa Akinola',                          // ← Your name
      title:    'Frontend Developer & Aspiring CyberSecurity Analyst',       // ← Your job title
      bio:      'I build beautiful, responsive web experiences that make users smile.',
      email:    'akinolainioluwa64@gmail.com',                      // ← Your email
      phone:    '+234 811 708 3861',                      // ← Your phone
      location: 'Ogun, Nigeria',                         // ← Your city
      github:   'github.com/Th1nk-1g',                       // ← Your GitHub
      linkedin: 'linkedin.com/in/Covenant Akinola',                  // ← Your LinkedIn
    }
    
    function App() {
      return (
        <div className="app">
          <Navbar ownerName={portfolioData.name} />
          <Hero
            name={portfolioData.name}
            title={portfolioData.title}
            bio={portfolioData.bio}
          />
          <About
            name={portfolioData.name}
            bio={portfolioData.bio}
            email={portfolioData.email}
            phone={portfolioData.phone}
            location={portfolioData.location}
            github={portfolioData.github}
            linkedin={portfolioData.linkedin}
          />
          <Skills />
          <Projects />
          <Education />
          <CVUpload />
          <Contact />
          <Footer ownerName={portfolioData.name} />
        </div>
      )
    }
    
    export default App