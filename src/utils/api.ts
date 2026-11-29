import axios from 'axios';

export const getWeather = async (city: string): Promise<string> => {
  // wttr.in expects words separated by '+'.
  const location = city.split(/\s+/).map(encodeURIComponent).join('+');
  try {
    const { data } = await axios.get<string>(
      `https://wttr.in/${location}?ATm`,
      { responseType: 'text' },
    );
    return data;
  } catch (error) {
    // Output must be a string; returning the error object would crash rendering.
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return `weather: unknown location '${city}'.`;
    }
    return 'weather: could not fetch the forecast. Please try again later.';
  }
};
