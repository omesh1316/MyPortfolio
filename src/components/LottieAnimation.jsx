import React from "react";
import Lottie from "lottie-react";

const LottieAnimation = ({ animationData, width = "100%", height = "100%" }) => {
  return (
    <div style={{ width, height }}>
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
};

export default LottieAnimation;
