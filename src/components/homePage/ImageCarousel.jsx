import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import TeacherImg from "../../assets/images/student-5.png";
import TeacherImg2 from "../../assets/images/student-6.png";
import TeacherImg3 from "../../assets/images/student-7.png";
import TeacherImg4 from "../../assets/images/student-8.png";

const ImageCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    fade: true,              // 👈 fade transition instead of slide
    speed: 1000,             // transition speed
    cssEase: "linear",       // smooth fade
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
  };

  const tempImages = [TeacherImg, TeacherImg2, TeacherImg3, TeacherImg4];

  return (
    <div
      className="position-relative mx-auto"
      style={{
        width: "90%",
        maxWidth: "450px",
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <Slider {...settings}>
          {tempImages.map((src, index) => (
            <div key={index}>
              <img
                src={src}
                alt={`slide-${index}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "opacity 1s ease-in-out",
                }}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Background yellow shape */}
      <figure className="position-absolute bottom-0 start-50 translate-middle-x mt-4 mb-0">
        <svg
          className="pt-5 pt-sm-0"
          width="450px"
          height="538px"
          viewBox="0 0 554 544"
          style={{ enableBackground: "new 0 0 554 544" }}
          xmlSpace="preserve"
        >
          <path
            fill="#0B5ED7"
            d="M423.3,77.2c49.5,32.5,100.4,67.2,118.4,114.5s3.5,107.1-15.4,165.7c-18.7,58.6-41.8,116.1-84,148.6
           c-42.5,32.8-104.2,40.2-163.8,37.3c-59.5-3.2-116.8-17.1-164.7-47.9c-48.3-30.6-87.2-78.2-102-131.6C-3,310.5,6.6,251,25.3,194.7
           C43.6,138,70.7,84.3,114.1,49.5C157.2,14.8,216.7-1,270.8,6.4C324.8,14.2,373.4,44.7,423.3,77.2z"
          />
        </svg>
      </figure>
    </div>
  );
};

export default ImageCarousel;