/**
 * Triggers a clean download of the resume PDF while preserving mobile compatibility.
 */
export function downloadResumeFile(path, fileName) {
  const link = document.createElement('a');
  link.href = path;
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Builds a mailto: URL from validated contact form data.
 */
export function buildMailtoUrl({ toEmail, fullName, email, subject, message }) {
  const formattedBody = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const params = new URLSearchParams({
    subject: subject.trim(),
    body: formattedBody,
  });

  return `mailto:${toEmail}?${params.toString()}`;
}

/**
 * Opens the user's default email client for the constructed mailto URL.
 */
export function openEmailClient(mailtoUrl) {
  window.location.assign(mailtoUrl);
}
