import { redisClient } from "../redis/client.js";

export const getOrSetCache = async ({
  key,
  ttl,
  fetcher
}) => {

  const cachedData = await redisClient.get(key);

  if (cachedData) {
    return JSON.parse(cachedData);
  }

  let data;

  try {
    data = await fetcher();
  } catch (error) {
    console.error(error);
    return null;
  }

  await redisClient.set(
    key,
    JSON.stringify(data),
    {
      EX: ttl
    }
  );

  return data;
};