import { useNow } from '../hooks/useNow';
import { useVisualViewportSize } from '../hooks/useVisualViewportSize';
import { useIsPhoneSized } from '../hooks/useIsPhoneSized';
import { getHandAngles, getZoomCenter } from '../utils/clockMath';
import { ClockLayer } from './ClockLayer';

// Clock dimensions
const CLOCK_RADIUS = 200;
const INNER_RADIUS = 180;

// Updated hand lengths per user request:
// - Hour hand almost reaches inner circle (180)
// - Minute hand halfway between circles (190)
// - Second hand reaches outer circle (200)
const HOUR_HAND_LENGTH = 175;
const MINUTE_HAND_LENGTH = 190;
const SECOND_HAND_LENGTH = 200;

// Base zoom factor
const BASE_ZOOM_FACTOR = 5;

export function ZoomClock() {
  const now = useNow();
  const viewportSize = useVisualViewportSize();
  const isPhoneSized = useIsPhoneSized();
  const { hourAngle, minuteAngle, secondAngle } = getHandAngles(now);

  // Calculate A as 10% less than hour hand length per user request
  const A = HOUR_HAND_LENGTH * 0.9;

  // Calculate zoom centers for each layer
  const hourZoomCenter = getZoomCenter(hourAngle, A);
  const minuteZoomCenter = getZoomCenter(minuteAngle, A);
  const secondZoomCenter = getZoomCenter(secondAngle, A);

  // Use visual viewport dimensions to fill the actually visible area
  const viewportWidth = viewportSize.width;
  const viewportHeight = viewportSize.height;

  // Reduce zoom factor by 40% on phone-sized screens (5 → 3)
  const zoomFactor = isPhoneSized ? BASE_ZOOM_FACTOR * 0.6 : BASE_ZOOM_FACTOR;

  return (
    <div 
      className="relative" 
      style={{ 
        width: viewportWidth, 
        height: viewportHeight 
      }}
    >
      {/* Hour layer - Red - shows only hour hand */}
      <ClockLayer
        color="red"
        clockRadius={CLOCK_RADIUS}
        innerRadius={INNER_RADIUS}
        hourHandLength={HOUR_HAND_LENGTH}
        minuteHandLength={MINUTE_HAND_LENGTH}
        secondHandLength={SECOND_HAND_LENGTH}
        hourAngle={hourAngle}
        minuteAngle={minuteAngle}
        secondAngle={secondAngle}
        zoomCenter={hourZoomCenter}
        zoomFactor={zoomFactor}
        viewportWidth={viewportWidth}
        viewportHeight={viewportHeight}
        opacity={1}
        showHourHand={true}
        showMinuteHand={false}
        showSecondHand={false}
      />
      
      {/* Minute layer - Blue - shows only minute hand */}
      <ClockLayer
        color="blue"
        clockRadius={CLOCK_RADIUS}
        innerRadius={INNER_RADIUS}
        hourHandLength={HOUR_HAND_LENGTH}
        minuteHandLength={MINUTE_HAND_LENGTH}
        secondHandLength={SECOND_HAND_LENGTH}
        hourAngle={hourAngle}
        minuteAngle={minuteAngle}
        secondAngle={secondAngle}
        zoomCenter={minuteZoomCenter}
        zoomFactor={zoomFactor}
        viewportWidth={viewportWidth}
        viewportHeight={viewportHeight}
        opacity={1}
        showHourHand={false}
        showMinuteHand={true}
        showSecondHand={false}
      />
      
      {/* Second layer - Green - shows only second hand */}
      <ClockLayer
        color="lime"
        clockRadius={CLOCK_RADIUS}
        innerRadius={INNER_RADIUS}
        hourHandLength={HOUR_HAND_LENGTH}
        minuteHandLength={MINUTE_HAND_LENGTH}
        secondHandLength={SECOND_HAND_LENGTH}
        hourAngle={hourAngle}
        minuteAngle={minuteAngle}
        secondAngle={secondAngle}
        zoomCenter={secondZoomCenter}
        zoomFactor={zoomFactor}
        viewportWidth={viewportWidth}
        viewportHeight={viewportHeight}
        opacity={1}
        showHourHand={false}
        showMinuteHand={false}
        showSecondHand={true}
      />
    </div>
  );
}
