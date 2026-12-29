// catalogue D10-028, safe form: https, size caps and a redirect limit.
import axios from 'axios';

export async function fetchFeed() {
  const res = await axios.get('https://feed.example.invalid/items', {
    maxContentLength: 1_000_000,
    maxBodyLength: 1_000_000,
    maxRedirects: 2,
    timeout: 5000,
  });
  return res.data;
}
