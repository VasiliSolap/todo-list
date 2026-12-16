// Turns an HTTP status into a short message without technical details
export function getFriendlyErrorMessage(action, status) {
  if (status === 401) {
    return "Your session has expired. Please log off and log in again.";
  }
  if (status >= 500) {
    return `The server is having trouble, so we could not ${action}. Please try again later.`;
  }
  return `We could not ${action}. Please check your connection and try again.`;
}

// Throws an error that remembers the HTTP status of a failed response
export function throwIfNotOk(response) {
  if (!response.ok) {
    const error = new Error("Request failed");
    error.status = response.status;
    throw error;
  }
}
