// api.js - for backend integration
export async function predictPlacement(data) {
  // Placeholder for API call to app.py backend
  return fetch('/api/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json());
}

