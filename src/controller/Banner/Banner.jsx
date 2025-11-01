
import "./Banner.css";
import developer from "../../assets/developer.jpg";
import { Element } from "react-scroll"; 
import notebook from '../../assets/working.png'
const Banner = () => {


  return (
    <div className="bannerheader">
      <div className="banner">
        <div className="banner-left">
          <h1>
            Hello, I'm <span className="highlight">Web Developer</span>
          </h1>
          <p>Frontend Developer | React Enthusiast | UI/UX Lover</p>
          <p className="banner-p">
            Full-stack developer passionate about creating beautiful, functional
            web applications. I specialize in React, Next.js, and modern web
            technologies.
          </p>
        </div>
        <div className="img-right">
          <img src={notebook} alt="" />
        </div>
      </div>

      <Element name="about">
        <div className="banner-about">
          <h1 className="aboutme">About me</h1>

          <div className="magazine">
            <div className="text">
              <div className="sentence">
                I’m a young and creative web developer who believes every website should tell a story.
                I help people and businesses turn their ideas into beautiful, functional, and professional websites.
              </div>
              <div className="sentence2">
                My goal is simple — make your online presence look amazing and work perfectly.
                Let’s create something that your users will love!
              </div>
            </div>
            <div className="aboutImg">
              <img src={developer} alt="" />
            </div>
          </div>
        </div>
      </Element>
    </div>
  );
};

export default Banner;