import { ClockGeometry } from './ClockGeometry';

interface ClockLayerProps {
  color: string;
  clockRadius: number;
  innerRadius: number;
  hourHandLength: number;
  minuteHandLength: number;
  secondHandLength: number;
  hourAngle: number;
  minuteAngle: number;
  secondAngle: number;
  zoomCenter: { x: number; y: number };
  zoomFactor: number;
  viewportWidth: number;
  viewportHeight: number;
  opacity: number;
  showHourHand: boolean;
  showMinuteHand: boolean;
  showSecondHand: boolean;
}

export function ClockLayer({
  color,
  clockRadius,
  innerRadius,
  hourHandLength,
  minuteHandLength,
  secondHandLength,
  hourAngle,
  minuteAngle,
  secondAngle,
  zoomCenter,
  zoomFactor,
  viewportWidth,
  viewportHeight,
  opacity,
  showHourHand,
  showMinuteHand,
  showSecondHand,
}: ClockLayerProps) {
  // Calculate the full clock size needed to render everything
  // Extra padding for numbers outside the circles
  const fullSize = clockRadius * 2 + 200;
  const center = fullSize / 2;

  // Validate zoom center to prevent NaN/undefined in transforms
  const safeZoomCenter = {
    x: isFinite(zoomCenter.x) ? zoomCenter.x : 0,
    y: isFinite(zoomCenter.y) ? zoomCenter.y : 0,
  };

  // Convert zoom center from clock-space to SVG space
  const zoomCenterInSVGSpace = {
    x: center + safeZoomCenter.x,
    y: center + safeZoomCenter.y,
  };

  // Validate all transform values
  const safeZoomFactor = isFinite(zoomFactor) && zoomFactor > 0 ? zoomFactor : 1;
  const safeViewportWidth = isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 900;
  const safeViewportHeight = isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 675;

  return (
    <div
      className="absolute top-0 left-0"
      style={{
        width: safeViewportWidth,
        height: safeViewportHeight,
        overflow: 'hidden',
        mixBlendMode: 'screen',
      }}
    >
      <svg
        width={safeViewportWidth}
        height={safeViewportHeight}
        viewBox={`0 0 ${safeViewportWidth} ${safeViewportHeight}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <g
          transform={`
            translate(${safeViewportWidth / 2}, ${safeViewportHeight / 2})
            scale(${safeZoomFactor})
            translate(${-zoomCenterInSVGSpace.x}, ${-zoomCenterInSVGSpace.y})
          `}
        >
          <ClockGeometry
            color={color}
            clockRadius={clockRadius}
            innerRadius={innerRadius}
            hourHandLength={hourHandLength}
            minuteHandLength={minuteHandLength}
            secondHandLength={secondHandLength}
            hourAngle={hourAngle}
            minuteAngle={minuteAngle}
            secondAngle={secondAngle}
            center={center}
            opacity={opacity}
            showHourHand={showHourHand}
            showMinuteHand={showMinuteHand}
            showSecondHand={showSecondHand}
          />
        </g>
      </svg>
    </div>
  );
}
