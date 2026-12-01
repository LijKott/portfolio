import { useEffect, useState } from "react";

const ONE_HOUR = 60 * 60 * 1000;

// Reads what we saved last time, or null if there's nothing (or storage is blocked)
function readCache(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

// Shows the saved copy right away, and only goes out to the internet
// again once the saved copy is older than maxAge
function useCachedData(key, loader, maxAge = ONE_HOUR) {
  const [data, setData] = useState(() => readCache(key)?.data ?? null);

  useEffect(() => {
    const saved = readCache(key);
    if (saved && Date.now() - saved.time < maxAge) return;

    loader()
      .then((fresh) => {
        setData(fresh);
        try {
          localStorage.setItem(key, JSON.stringify({ time: Date.now(), data: fresh }));
        } catch {
          // storage is full or blocked, the page still works without it
        }
      })
      .catch(() => {
        // keep showing the old copy if the request fails
      });
  }, [key, loader, maxAge]);

  return data;
}

export default useCachedData
