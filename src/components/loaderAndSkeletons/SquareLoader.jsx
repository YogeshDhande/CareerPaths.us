import React from "react";

const SquareLoader = () => {
//     // ⚙️ Helper for per-dot inline styles
// function dotStyle(index) {
//   const base = {
//     height: "100%",
//     width: "30%",
//   };

//   const commonAfter = {
//     content: "''",
//     position: "absolute",
//     height: "100%",
//     width: "100%",
//     backgroundColor: "var(--uib-color)",
//     borderRadius: "50%",
//   };

//   const positions = {
//     1: {
//       bottom: "5%",
//       left: 0,
//       transform: "rotate(60deg)",
//       transformOrigin: "50% 85%",
//       "::after": {
//         ...commonAfter,
//         bottom: 0,
//         left: 0,
//         animation: "wobble1 var(--uib-speed) infinite ease-in-out",
//         animationDelay: "calc(var(--uib-speed) * -0.3)",
//       },
//     },
//     2: {
//       bottom: "5%",
//       right: 0,
//       transform: "rotate(-60deg)",
//       transformOrigin: "50% 85%",
//       "::after": {
//         ...commonAfter,
//         bottom: 0,
//         left: 0,
//         animation:
//           "wobble1 var(--uib-speed) infinite calc(var(--uib-speed) * -0.15) ease-in-out",
//       },
//     },
//     3: {
//       bottom: "-5%",
//       left: 0,
//       transform: "translateX(116.666%)",
//       "::after": {
//         ...commonAfter,
//         top: 0,
//         left: 0,
//         animation: "wobble2 var(--uib-speed) infinite ease-in-out",
//       },
//     },
//   };

//   return {
//     ...base,
//     ...positions[index],
//     // Since we can’t directly use ::after from inline styles,
//     // we’ll add the dot child element below:
//     children: (
//       <div
//         className="position-absolute"
//         style={positions[index]["::after"]}
//       ></div>
//     ),
//   };
// }
  return (
     <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-50" style={{ zIndex: 2000 }}>
      <div className="position-relative d-inline-block" style={{
        width: "35px",
        height: "35px",
        animation: "spin78236 2s infinite linear"
      }}>
        <span className="position-absolute start-0 bottom-0 bg-white rounded-circle" style={{
          width: "10px",
          height: "10px",
          animation: "wobble 0.8s infinite ease-in-out"
        }}></span>
        <span className="position-absolute end-0 bottom-0 bg-white rounded-circle" style={{
          width: "10px",
          height: "10px",
          animation: "wobble 0.8s infinite 0.15s ease-in-out"
        }}></span>
        <span className="position-absolute start-50 top-0 bg-white rounded-circle translate-middle-x" style={{
          width: "10px",
          height: "10px",
          animation: "wobble2 0.8s infinite ease-in-out"
        }}></span>
        <style>{`
          @keyframes spin78236 {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes wobble {
            0%,100% { transform: translateY(0%); opacity: 1; }
            50% { transform: translateY(-60%); opacity: 0.6; }
          }
          @keyframes wobble2 {
            0%,100% { transform: translateY(0%); opacity: 1; }
            50% { transform: translateY(60%); opacity: 0.6; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default SquareLoader;
