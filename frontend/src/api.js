import axios from 'axios';

const STORAGE_KEY = 'ciphersql-user-id';

const createId = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
};

// Keep the same ID between visits so a learner gets the same workspace back.
const getUserId = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    const id = createId();
    localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return createId();
  }
};

const api = axios.create({ headers: { 'user-id': getUserId() } });

export default api;
