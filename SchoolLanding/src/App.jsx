import { useState } from 'react';
import Navbar from "./components/navbar"
import "./App.css"

const coursesData = [
  { id: 1, title: "Cloud Computing", description: "Master scalable infrastructure and deployment with leading cloud platforms like AWS and Azure.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "AI & Machine Learning", description: "Dive into neural networks, deep learning, and data science to build intelligent algorithms.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Game Development", description: "Design immersive 3D worlds and engaging mechanics using Unity and Unreal Engine.", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "VFX & Animation", description: "Create stunning visual effects, motion graphics, and lifelike animations for modern media.", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "UI/UX Design", description: "Craft beautiful, user-centric interfaces and seamless digital experiences using Figma.", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Web Development", description: "Build responsive, full-stack web applications using the latest JavaScript frameworks.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" }
];

function App() {
  const [activeCourse, setActiveCourse] = useState(0);

  const nextCourse = () => setActiveCourse((prev) => (prev + 1) % coursesData.length);
  const prevCourse = () => setActiveCourse((prev) => (prev === 0 ? coursesData.length - 1 : prev - 1));
  return (
    <div id="main">
      <Navbar />
      <section id="home" className="page-section hero-section">
        <div className="hero-container">
          <div className="hero-content-left">
            <h1 className="hero-title">Shaping Tomorrow's Leaders Through Quality Education</h1>
            <p className="hero-subtitle">Providing academic excellence, holistic development, and opportunities that help every student reach their full potential.</p>
            <a href="#courses" className="primary-btn hero-btn">Explore Courses</a>
          </div>
          <div className="hero-images-right">
            <div className="hero-collage">
              <div className="collage-img main-img"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Campus lifestyle" /></div>
              <div className="collage-img float-left"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80" alt="Students collaborating" /></div>
              <div className="collage-img float-right"><img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" alt="Students studying together" /></div>
            </div>
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="hero-info-bar">
          <div className="info-card">
            <div className="info-icon">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" /></svg>
            </div>
            <div className="info-text">
              <h3>Scholarship Facility</h3>
            </div>
          </div>
          <div className="info-divider"></div>
          <div className="info-card">
            <div className="info-icon">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" /></svg>
            </div>
            <div className="info-text">
              <h3>Skilled Lecturers</h3>
            </div>
          </div>
          <div className="info-divider"></div>
          <div className="info-card">
            <div className="info-icon">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-.95zM11 18.49c-1.15-.4-3.15-.99-4.5-.99-1.35 0-3.35.59-4.5.99V7.52c1.15-.4 3.15-.99 4.5-.99 1.35 0 3.35.59 4.5.99v10.97z" /></svg>
            </div>
            <div className="info-text">
              <h3>Book Library & Store</h3>
            </div>
          </div>
        </div>
      </section>
      <section id="courses" className="page-section courses-section">
        <div className="container courses-container">
          <div className="courses-left">
            <h2 className="section-title">Our Top Programs</h2>

            <div className="course-details">
              <h3 className="course-title">{coursesData[activeCourse].title}</h3>
              <p className="course-desc">{coursesData[activeCourse].description}</p>

              <div className="course-actions">
                <button className="primary-btn">Enroll Now</button>
                <div className="carousel-controls">
                  <button className="control-btn" onClick={prevCourse}>&lt;</button>
                  <button className="control-btn" onClick={nextCourse}>&gt;</button>
                </div>
              </div>
            </div>
          </div>

          <div className="courses-right coverflow-container">
            {coursesData.map((course, index) => {
              let offset = index - activeCourse;
              const total = coursesData.length;
              if (offset < -Math.floor(total / 2)) offset += total;
              if (offset > Math.floor(total / 2)) offset -= total;

              let positionClass = 'hidden-slide';
              if (offset === 0) positionClass = 'active';
              else if (offset === -1) positionClass = 'prev';
              else if (offset === 1) positionClass = 'next';
              else if (offset < -1) positionClass = 'far-prev';
              else if (offset > 1) positionClass = 'far-next';

              return (
                <div
                  className={`coverflow-slide ${positionClass}`}
                  key={course.id}
                  onClick={() => {
                    if (offset === -1) prevCourse();
                    if (offset === 1) nextCourse();
                  }}
                >
                  <img src={course.image} alt={course.title} />
                  <div className="slide-overlay">
                    <h4>{course.title}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="admissions" className="page-section admissions-section">
        <div className="container admissions-container">
          <div className="admissions-left">
            <h2 className="section-title">Join Our Community</h2>
            <p className="admissions-desc">Our admissions process is designed to identify students who will thrive in our dynamic and rigorous environment. Take the first step towards your future.</p>

            <div className="process-timeline">
              <div className="timeline-step">
                <div className="step-number">01</div>
                <div className="step-content">
                  <h4>Submit Application</h4>
                  <p>Complete the online application form and submit all required academic transcripts and documents.</p>
                </div>
              </div>
              <div className="timeline-step">
                <div className="step-number">02</div>
                <div className="step-content">
                  <h4>Interview & Assessment</h4>
                  <p>Shortlisted candidates will be invited for a personal interview and a skill assessment test.</p>
                </div>
              </div>
              <div className="timeline-step">
                <div className="step-number">03</div>
                <div className="step-content">
                  <h4>Enrollment</h4>
                  <p>Receive your admission offer, complete the enrollment formalities, and welcome to the family!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="admissions-right">
            <div className="apply-card">
              <h3>Apply for 2026 Intake</h3>
              <p>Applications are now open for the upcoming academic year. Secure your spot today.</p>

              <form className="apply-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Program of Interest</label>
                  <select>
                    <option>Cloud Computing</option>
                    <option>AI & Machine Learning</option>
                    <option>Game Development</option>
                    <option>UI/UX Design</option>
                  </select>
                </div>
                <button type="submit" className="primary-btn submit-btn">Submit Application</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="page-section about-section">
        <div className="container about-container">
          <div className="about-left">
            <div className="about-image-wrapper">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80" alt="About Edupoint" className="about-main-img" />
              <div className="about-stats-card">
                <h2>10+</h2>
                <p>Years of Excellence</p>
              </div>
            </div>
          </div>

          <div className="about-right">
            <h2 className="section-title">About Edupoint</h2>
            <h3 className="about-subtitle">Empowering Minds, Shaping Futures</h3>
            <p className="about-desc">
              At Edupoint, we believe that education is the most powerful weapon which you can use to change the world. Our institution has been at the forefront of providing holistic and future-ready education since our inception.
            </p>

            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v4.7c0 4.67-3.13 8.89-7 10.02-3.87-1.13-7-5.35-7-10.02v-4.7l7-3.12zM11 14H9v2h2v-2zm0-5H9v4h2V9zm4 5h-2v2h2v-2zm0-5h-2v4h2V9z" /></svg>
                </div>
                <div>
                  <h4>World-Class Facilities</h4>
                  <p>State-of-the-art labs and interactive collaborative classrooms.</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg fill="currentColor" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
                </div>
                <div>
                  <h4>Expert Faculty</h4>
                  <p>Learn from industry leaders, researchers, and experienced educators.</p>
                </div>
              </div>
            </div>

            <button className="primary-btn about-btn">Learn More</button>
          </div>
        </div>
      </section>

      <footer className="footer-section">
        <div className="container footer-container">
          <div className="footer-col">
            <h3 className="footer-brand">Edupoint</h3>
            <p className="footer-desc">India's first student-first institute dedicated to providing world-class education and shaping future leaders through innovation and excellence.</p>
          </div>
          
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="footer-links">
              <li>
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                +91 98765 43210
              </li>
              <li>
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                info@edupoint.edu.in
              </li>
              <li>
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
                www.edupoint.edu.in
              </li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4>Campus Address</h4>
            <p className="footer-address">
              <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              <span>
                123 Knowledge Park, Phase 1,<br/>
                Tech Boulevard, New Delhi,<br/>
                Delhi 110016, India
              </span>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Edupoint Institute. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App