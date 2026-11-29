// List of commands that require API calls

import { getWeather } from '../api';

export const weather = async (args: string[]): Promise<string> => {
  const city = args.join(' ').trim();
  if (!city) {
    return 'Usage: weather [city]. Example: weather casablanca';
  }
  return getWeather(city);
};
