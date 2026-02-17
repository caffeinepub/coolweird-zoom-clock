import { ReactElement } from 'react';

interface ClockGeometryProps {
  color: string;
  clockRadius: number;
  innerRadius: number;
  hourHandLength: number;
  minuteHandLength: number;
  secondHandLength: number;
  hourAngle: number;
  minuteAngle: number;
  secondAngle: number;
  center: number;
  opacity: number;
  showHourHand: boolean;
  showMinuteHand: boolean;
  showSecondHand: boolean;
}

export function ClockGeometry({
  color,
  clockRadius,
  innerRadius,
  hourHandLength,
  minuteHandLength,
  secondHandLength,
  hourAngle,
  minuteAngle,
  secondAngle,
  center,
  opacity,
  showHourHand,
  showMinuteHand,
  showSecondHand,
}: ClockGeometryProps) {
  // Generate tick marks
  const hourTicks: ReactElement[] = [];
  const minuteTicks: ReactElement[] = [];
  
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const x1 = center + innerRadius * Math.cos(angle);
    const y1 = center + innerRadius * Math.sin(angle);
    const x2 = center + clockRadius * Math.cos(angle);
    const y2 = center + clockRadius * Math.sin(angle);
    
    hourTicks.push(
      <line
        key={`hour-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="3"
        opacity={opacity}
      />
    );
  }
  
  for (let i = 0; i < 60; i++) {
    if (i % 5 !== 0) {
      const angle = (i * 6 - 90) * (Math.PI / 180);
      const x1 = center + (innerRadius + (clockRadius - innerRadius) * 0.7) * Math.cos(angle);
      const y1 = center + (innerRadius + (clockRadius - innerRadius) * 0.7) * Math.sin(angle);
      const x2 = center + clockRadius * Math.cos(angle);
      const y2 = center + clockRadius * Math.sin(angle);
      
      minuteTicks.push(
        <line
          key={`minute-${i}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth="1"
          opacity={opacity}
        />
      );
    }
  }

  // Generate numbers - positioned closer to outer circle per user request
  const numbers: ReactElement[] = [];
  const numberRadius = clockRadius + 12.5; // Half the previous distance for better visibility
  
  for (let i = 1; i <= 12; i++) {
    const angle = (i * 30 - 90) * (Math.PI / 180);
    const x = center + numberRadius * Math.cos(angle);
    const y = center + numberRadius * Math.sin(angle);
    
    numbers.push(
      <text
        key={`number-${i}`}
        x={x}
        y={y}
        fill={color}
        fontSize="20"
        fontWeight="bold"
        textAnchor="middle"
        dominantBaseline="middle"
        opacity={opacity}
      >
        {i}
      </text>
    );
  }

  // Calculate hand positions with validation
  const safeHourAngle = isFinite(hourAngle) ? hourAngle : 0;
  const safeMinuteAngle = isFinite(minuteAngle) ? minuteAngle : 0;
  const safeSecondAngle = isFinite(secondAngle) ? secondAngle : 0;

  const hourX = center + hourHandLength * Math.cos(safeHourAngle);
  const hourY = center + hourHandLength * Math.sin(safeHourAngle);
  
  const minuteX = center + minuteHandLength * Math.cos(safeMinuteAngle);
  const minuteY = center + minuteHandLength * Math.sin(safeMinuteAngle);
  
  const secondX = center + secondHandLength * Math.cos(safeSecondAngle);
  const secondY = center + secondHandLength * Math.sin(safeSecondAngle);

  return (
    <g>
      {/* Outer circle */}
      <circle
        cx={center}
        cy={center}
        r={clockRadius}
        fill="none"
        stroke={color}
        strokeWidth="2"
        opacity={opacity}
      />
      
      {/* Inner circle */}
      <circle
        cx={center}
        cy={center}
        r={innerRadius}
        fill="none"
        stroke={color}
        strokeWidth="2"
        opacity={opacity}
      />
      
      {/* Tick marks */}
      {hourTicks}
      {minuteTicks}
      
      {/* Numbers */}
      {numbers}
      
      {/* Hour hand - only render if showHourHand is true */}
      {showHourHand && (
        <line
          x1={center}
          y1={center}
          x2={hourX}
          y2={hourY}
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          opacity={opacity}
        />
      )}
      
      {/* Minute hand - only render if showMinuteHand is true */}
      {showMinuteHand && (
        <line
          x1={center}
          y1={center}
          x2={minuteX}
          y2={minuteY}
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          opacity={opacity}
        />
      )}
      
      {/* Second hand - only render if showSecondHand is true */}
      {showSecondHand && (
        <line
          x1={center}
          y1={center}
          x2={secondX}
          y2={secondY}
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          opacity={opacity}
        />
      )}
      
      {/* Center dot */}
      <circle
        cx={center}
        cy={center}
        r="5"
        fill={color}
        opacity={opacity}
      />
    </g>
  );
}
