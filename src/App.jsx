import './App.css'

function App() {
  return (
    <>
    {/* Navigation */}
    <nav className="navbar">
      <a href="#home" className="brand">
        Bab al-Raja
        <span>باب الرجاء</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#mission">Our Mission</a>
        <a href="#departments">Departments</a>
        <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero section */}
      <section id="home" className="hero-section">
        <video className="hero-video" 
        autoPlay
        muted
        loop
        playsInline
        >
          <source src="/videos/hero-clouds.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay">
          <p className="hero-arabic">باب الرجاء</p>  
          
          <h1>Bab al-Raja</h1>

          <h2>امید، ہنر، خودمختاری</h2>

          <p className="hero-tagline">
            Hope • Skills • Independence
          </p>

          <p className="hero-description">
            Opening Doors to Hope and Opportunity
          </p>

          <a href="#about" className="hero-button">
            Discover Our Purpose
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section id="about" className="about-section">
        <video className="about-video"
         autoPlay
         muted 
         loop 
         playsInline
         >
          <source src="/videos/introduction-background.mp4" type="video/mp4" />
          </video>
          <div className="about-video-overlay"></div>

        <div className="section-heading">
          <p>WHO WE ARE</p>
          <h2>Introduction to Bab al-Raja</h2>
        </div>

        <div className="about-content">
          <div className="about-image">
           <img
           src="/images/introduction-teamwork.png"
           alt="Bab al-Raja community learning practical skills"
           />
          </div>

          <div className="about-text">
            <h3>Hope That Creates Opportunities</h3>

            <p>Bab al-Raja is inspired by the belief that we should never lose hope in the mercy of Allah.</p>

            <p>We believe every human being deserves dignity, respect and an opportunity to build a better life.</p>

            <p>Our purpose is to bring people together, combine their skills and resources, and create sustainable business and employment opportunities.</p>

            <p>We aim to turn hope into practical skills, meaningful work and financial independence.</p>
          </div>
        </div>
         </section>

        {/* Qur'anic Inspiration */}
        <section className="inspiration-section">
          <video
          className="inspiration-video"
          autoPlay
          muted
          loop
          playsInline
          >
            <source src="/videos/quranic-background.mp4" type="video/mp4" />
            </video>
            
          <div className="inspiration-video-overlay"></div>
          <p className="inspirational-label">OUR INSPIRATION</p>

          <h2>Never Lose Hope in Allah's Mercy</h2>

          <p className="arabic-verse">
            لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ
          </p> 

          <p className="urdu-verse">
            اللہ کی رحمت سے ناامید نہ ہو۔
          </p>

          <p className="verse-reference">
            Surah Az-Zumar • 39:53
          </p>
        </section>

       {/* Mission Section */}
       <section id="mission" className="mission-section">

        <video
        className="mission-video"
        autoPlay
        muted
        loop
        playsInline
        >
          <source src="/videos/mission-background.mp4" type="video/mp4" />
          </video>
          
          <div className="mission-video-overlay"></div>
        
        <div className="mission-heading">
          <p>OUR PURPOSE</p>
          <h2>Building Opportunities Together</h2>
          <span>
            Creating a future where everyone has the chance to learn, work and grow.
          </span>
        </div>
        
        
<div className="mission-cards">

  {/* Our Mission Card */}
  <div className="mission-card">
    <div className="mission-card-image mission-image-one">
       <img
       src="/images/11_Our_Mission.jpg"
       alt="Our Mission"
       className="mission-photo"
       />
      <div className="mission-icon">🌱</div>
    </div>

    <div className="mission-card-content">
      <h3>Our Mission</h3>
      <div className="card-decoration">✦</div>
      <p>
        To bring people, skills and resources together,
        create sustainable businesses, develop practical
        skills and provide meaningful employment opportunities.
      </p>
    </div>
  </div>

  {/* Our Vision Card */}
    <div className="mission-card">
      <div className="mission-card-image mission-image-two">
        <img
        src="/images/12_Our_Vision.jpg"
        alt="Our Vision"
        className="mission-photo"
        />
        <div className="mission-icon">✨</div>
        </div>
        
        <div className="mission-card-content">
          <h3>Our Vision</h3>
          <div className="card-decoration">✦</div>
          <p>
            A society where everyone has the opportunity
            to earn, grow and live with dignity, confidence
            and independence.
          </p>
          </div>
        </div>
        
        {/* Our Core Values Card */}
        <div className="mission-card">
          <div className="mission-card-image mission-image-three">
             <img
             src="/images/13_Our_Core_Values.jpg"
             alt="Our Core Values"
             className="mission-photo"
             />
            <div className="mission-icon">🤝</div>
            </div>
            
            <div className="mission-card-content">
              <h3>Our Core Values</h3>
              <div className="card-decoration">✦</div>
              <p>
                Unity, Humanity, Respect, Opportunity,
                Independence and Growth. We believe in
                supporting one another and building a better future together.
              </p>
             </div>
            </div>
         </div>
       </section>
       
       
       {/* Departments Section */}
       <section id="departments" className="departments-section">

          <video
          className="departments-video"
          autoPlay
          muted
          loop
          playsInline
          >
            <source src="/videos/departments-background.mp4" type="video/mp4" />
          </video>
          
          <div className="departments-video-overlay"></div>

        <div className="departments-heading">
          <p>OUR DEPARTMENTS</p>
          <h2>Skills That Create Opportunities</h2>
          <span>
            Discover different fields where people can learn, contribute and grow.
          </span>
        </div>
        
        <div className="departments-grid">
          <div className="department-card">
            <img src="/images/01_Cooking.jpg" alt="Cooking and Food" />
            <h3>Cooking & Food</h3>
            <p>Learning food preparation, cooking and catering skills.</p>
          </div>
          
          <div className="department-card">
            <img src="/images/02_Teaching.jpg" alt="Teaching and Education" />
            <h3>Teaching & Education</h3>
            <p>Sharing knowledge and supporting learning opportunities.</p>
            </div>
            
            <div className="department-card">
              <img src="/images/03_Arts_and_Crafts.jpg" alt="Arts and Crafts" />
              <h3>Arts & Crafts</h3>
              <p>Developing creativity through handmade products and art.</p>
              </div>
              
              <div className="department-card">
                <img src="/images/04_Stitching.jpg" alt="Stitching and Fashion" />
                <h3>Stitching & Fashion</h3>
                <p>Building skills in stitching, tailoring and clothing design.</p>
                </div>
                
                <div className="department-card">
                  <img src="/images/05_Technology.jpg" alt="Technology and Coding" />
                  <h3>Technology & Coding</h3>
                  <p>Exploring digital skills, computer learning and technology.</p>
                  </div>
                  
                  <div className="department-card">
                    <img src="/images/09_Gardening.jpg" alt="Gardening and Plants" />
                    <h3>Gardening & Plants</h3>
                    <p>Learning plant care, gardening and green practices.</p>
                    </div>
                    
                    <div className="department-card">
                      <img src="/images/06_Cleaning.jpg" alt="Cleaning Services" />
                      <h3>Cleaning Services</h3>
                      <p>Developing practical cleaning and maintenance skills.</p>
                      </div>
                      
                      <div className="department-card">
                        <img src="/images/07_Repairs.jpg" alt="Repairs and Product Making" />
                        <h3>Repairs & Product Making</h3>
                        <p>Creating useful products and learning repair skills.</p>
                        </div>
                      </div>
                </section>
                
                {/* Contact Section */}
                <section id="contact" className="contact-section">

                 <video
                 className="contact-video"
                 autoPlay
                 muted
                 loop
                 playsInline
                 ref={(video) => {
                  if (video) video.playbackRate = 0.5;
                }}
              >
                <source src="/videos/contact-background.mp4" type="video/mp4" />
              </video>
                  <div className="contact-video-overlay"></div>

                  <div className="contact-heading">
                    <p>GET IN TOUCH</p>
                    <h2>Let's Build Hope Together</h2>
                    <span>
                      Every contribution of skills, time and resources can create new opportunities.
                    </span>
                  </div>
                  
                  <div className="contact-content">
                    <h3>Be Part of the Change</h3>
                    <p>
                      Have an idea, a skill to share or a desire to contribute?
                      We would love to hear from you.
                    </p>
                    
                    <a href="mailto:bushbutt4@gmail.com" className="contact-button">
                      Contact Us
                    </a>
                  </div>
              </section>
              
              {/* Footer Section */}
              <footer className="footer-section">
                <div className="footer-content">
                  <div className="footer-brand">
                    <h2>Bab al-Raja</h2>
                    <span>باب الرجاء</span>
                    <p>Opening Doors to Hope & Opportunity.</p>
                  </div>
                  
                  <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#mission">Our Mission</a>
                    <a href="#departments">Departments</a>
                    <a href="#contact">Contact</a>
                    </div>
                    
                    <div className="footer-contact">
                      <h3>Connect With Us</h3>
                      <a href="mailto:bushbutt4@gmail.com">
                        bushbutt4@gmail.com
                      </a>
                    <p>Hope • Skills • Independence</p>
                  </div>
                </div>
                
              <div className="footer-bottom">
                <p>© 2027 Bab al-Raja. All Rights Reserved.</p>
                <p>Together We Build. Together We Grow.</p>
              </div>
          </footer>

     </>   
  )
}

export default App