/**
 * Compresses an image file to a maximum size (default 512KB)
 * @param file - The image file to compress
 * @param maxSizeKB - Maximum size in KB (default 512)
 * @param quality - Image quality (0-1, default 0.8)
 * @returns Compressed File or original file if already small enough
 */
export async function compressImage(
  file: File,
  maxSizeKB: number = 512,
  quality: number = 0.8
): Promise<File> {
  return new Promise((resolve, reject) => {
    // Check if file is already small enough
    if (file.size <= maxSizeKB * 1024) {
      resolve(file);
      return;
    }

    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      reject(new Error('File is not an image'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions to fit within max size
        const maxDimension = 1920; // Max width/height
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = (height * maxDimension) / width;
            width = maxDimension;
          } else {
            width = (width * maxDimension) / height;
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Try different quality levels until we're under the max size
        const tryCompress = (currentQuality: number): void => {
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Failed to compress image'));
                return;
              }

              const sizeKB = blob.size / 1024;

              if (sizeKB <= maxSizeKB || currentQuality <= 0.1) {
                const compressedFile = new File(
                  [blob],
                  file.name,
                  { type: file.type, lastModified: Date.now() }
                );
                resolve(compressedFile);
              } else {
                // Reduce quality and try again
                tryCompress(currentQuality - 0.1);
              }
            },
            file.type,
            currentQuality
          );
        };

        tryCompress(quality);
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsDataURL(file);
  });
}

