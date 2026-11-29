const FETCH_FAILED =
  'weather: could not fetch the forecast. Please try again later.';

export const getWeather = async (city: string): Promise<string> => {
  // wttr.in expects words separated by '+'.
  const location = city.split(/\s+/).map(encodeURIComponent).join('+');
  try {
    const response = await fetch(`https://wttr.in/${location}?ATm`);
    if (response.status === 404) {
      return `weather: unknown location '${city}'.`;
    }
    if (!response.ok) {
      return FETCH_FAILED;
    }
    return await response.text();
  } catch {
    // Output must be a string; an unhandled rejection would leave no output.
    return FETCH_FAILED;
  }
};
