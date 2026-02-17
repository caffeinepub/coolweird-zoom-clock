export function getHandAngles(date: Date) {
  const hours = date.getHours() % 12;
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const milliseconds = date.getMilliseconds();

  // Calculate angles in radians (0 is at 12 o'clock, increases clockwise)
  // Subtract 90 degrees (π/2) to start at 12 o'clock instead of 3 o'clock
  const secondAngle = ((seconds + milliseconds / 1000) * 6 - 90) * (Math.PI / 180);
  const minuteAngle = ((minutes + seconds / 60) * 6 - 90) * (Math.PI / 180);
  const hourAngle = ((hours + minutes / 60) * 30 - 90) * (Math.PI / 180);

  // Validate that all angles are finite numbers
  return {
    hourAngle: isFinite(hourAngle) ? hourAngle : 0,
    minuteAngle: isFinite(minuteAngle) ? minuteAngle : 0,
    secondAngle: isFinite(secondAngle) ? secondAngle : 0,
  };
}

export function getZoomCenter(angle: number, radius: number): { x: number; y: number } {
  // Validate inputs to prevent NaN propagation
  const safeAngle = isFinite(angle) ? angle : 0;
  const safeRadius = isFinite(radius) && radius > 0 ? radius : 0;
  
  // Calculate the point at distance 'radius' from origin (0, 0) along the given angle
  const x = safeRadius * Math.cos(safeAngle);
  const y = safeRadius * Math.sin(safeAngle);
  
  // Ensure returned values are finite
  return {
    x: isFinite(x) ? x : 0,
    y: isFinite(y) ? y : 0,
  };
}
