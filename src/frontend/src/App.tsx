import { ZoomClock } from './components/ZoomClock';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useIsPhoneSized } from './hooks/useIsPhoneSized';

function App() {
  const isPhoneSized = useIsPhoneSized();

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Title overlay - top left with safe-area support */}
      <header 
        className="absolute z-10"
        style={{
          top: 'max(1rem, env(safe-area-inset-top, 0px))',
          left: 'max(1rem, env(safe-area-inset-left, 0px))',
        }}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-lg">
          Coolweird Zoom Clock
        </h1>
      </header>

      {/* Clock fills entire viewport without centering constraints */}
      <main className="w-full h-full">
        <ErrorBoundary>
          <ZoomClock />
        </ErrorBoundary>
      </main>

      {/* Footer overlay - bottom right with safe-area support and increased offset on phone */}
      <footer 
        className="absolute z-10 text-sm text-white/70 drop-shadow-lg text-right"
        style={{
          bottom: isPhoneSized 
            ? 'calc(5rem + env(safe-area-inset-bottom, 0px))' 
            : 'max(1rem, env(safe-area-inset-bottom, 0px))',
          right: 'max(1rem, env(safe-area-inset-right, 0px))',
        }}
      >
        <p>
          © 2026 Charles L. Wallace, see{' '}
          <a
            href="https://www.coolweird.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            www.coolweird.com
          </a>
        </p>
        <p>
          For more clocks, see{' '}
          <a
            href="https://www.dayspiral.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            www.dayspiral.com
          </a>
          .
        </p>
      </footer>
    </div>
  );
}

export default App;
