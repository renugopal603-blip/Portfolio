import { MotionConfig } from 'framer-motion';
import { PortfolioPage } from './pages/PortfolioPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioPage />
    </MotionConfig>
  );
}
