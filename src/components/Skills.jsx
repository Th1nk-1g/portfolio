    import './Skills.css'
    
    // Skills data — defined outside the component (no need to recreate on every render)
    const skillsData = [
      { id: 1, name: 'HTML',       icon: '🌐', level: 90, category: 'Frontend' },
      { id: 2, name: 'CSS',        icon: '🎨', level: 85, category: 'Frontend' },
      { id: 3, name: 'JavaScript', icon: '⚡', level: 80, category: 'Frontend' },
      { id: 4, name: 'React',      icon: '⚛️', level: 75, category: 'Frontend' },
      { id: 5, name: 'Node.js',   icon: '🟢', level: 65, category: 'Backend'  },
      { id: 6, name: 'Git',        icon: '📦', level: 15, category: 'Tools'   },
      { id: 7, name: 'Figma',      icon: '🎭', level: 20, category: 'Design'  },
      { id: 8, name: 'Python',     icon: '🐍', level: 10, category: 'Backend' },
    ]
    
    // A small reusable component for ONE skill card
    function SkillCard({ name, icon, level, category }) {
      return (
        <div className="skill-card">
          <div className="skill-card__header">
            <span className="skill-card__icon">{icon}</span>
            <div>
              <h3 className="skill-card__name">{name}</h3>
              <span className="skill-card__category">{category}</span>
            </div>
          </div>
          <div className="skill-card__bar-container">
            <div className="skill-card__bar" style={{ width: `${level}%` }}></div>
          </div>
          <p className="skill-card__level">{level}%</p>
        </div>
      )
    }
    
    // Main Skills component
    function Skills() {
      return (
        <section id="skills" className="skills">
          <div className="section-container">
            <h2 className="section-title">My Skills</h2>
            <p className="section-subtitle">Technologies I work with</p>
            <div className="skills__grid">
              {skillsData.map((skill) => (
                <SkillCard
                  key={skill.id}
                  name={skill.name}
                  icon={skill.icon}
                  level={skill.level}
                  category={skill.category}
                />
              ))}
            </div>
          </div>
        </section>
      )
    }
    
    export default Skills