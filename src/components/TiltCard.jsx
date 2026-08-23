import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TiltCard = ({ children, className = '' }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-100, 100], [10, -10]),
    {
      stiffness: 250,
      damping: 20
    }
  );

  const rotateY = useSpring(
    useTransform(x, [-100, 100], [-10, 10]),
    {
      stiffness: 250,
      damping: 20
    }
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={`tilt-card ${className}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
    >
      <div className="tilt-card-content">
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;