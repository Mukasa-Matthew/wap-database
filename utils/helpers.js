// Format file size
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Get file type from extension
function getFileType(extension) {
  const ext = extension.toLowerCase();
  const imageTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'];
  const videoTypes = ['mp4', 'avi', 'mov', 'mkv', 'wmv', 'flv'];
  const audioTypes = ['mp3', 'wav', 'aac', 'flac', 'ogg'];
  const docTypes = ['pdf'];
  const docxTypes = ['doc', 'docx'];
  const sheetTypes = ['xls', 'xlsx'];
  const archiveTypes = ['zip', 'rar', '7z', 'tar', 'gz'];

  if (imageTypes.includes(ext)) return 'Image';
  if (videoTypes.includes(ext)) return 'Video';
  if (audioTypes.includes(ext)) return 'Audio';
  if (docTypes.includes(ext)) return 'PDF';
  if (docxTypes.includes(ext)) return 'Document';
  if (sheetTypes.includes(ext)) return 'Spreadsheet';
  if (archiveTypes.includes(ext)) return 'Archive';
  return 'Other';
}

// Generate random token
function generateToken(length = 32) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < length; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

// Validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

module.exports = {
  formatFileSize,
  getFileType,
  generateToken,
  isValidEmail
};

