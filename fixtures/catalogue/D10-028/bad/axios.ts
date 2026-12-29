// catalogue D10-028, bad form. INTENTIONAL (CWE-770): third-party response with no size or redirect cap.
import axios from 'axios';

export async function fetchFeed() {
  const res = await axios.get('http://feed.example.invalid/items');
  return res.data;
}
