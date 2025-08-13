
import { InternalServerErrorException, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

export class UploadImage {

  // private static readonly uploadDirectory = './../ufind-uploads/';
  private static readonly uploadDirectory = process.env.ASSET_URL;

  static async base64ToImage(base64String: string, file_type?: string) {
    // Remove metadata if present (e.g., `data:image/jpeg;base64,`)
    const base64Data = base64String.split(';base64,').pop();

    if (!base64Data) {
      throw new InternalServerErrorException('Invalid Base64 string');
    }

    // Resolve the full file path
    const fileFormat = file_type ?? 'jpg';
    const timestamp = Date.now();
    const fullFileName = `${timestamp}.${fileFormat}`;
    const fullPath = path.resolve(this.uploadDirectory, fullFileName);

    // Ensure the directory exists
    const directory = path.dirname(fullPath);
    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }

    // Write the file
    try {
      await fs.promises.writeFile(fullPath, base64Data, { encoding: 'base64' });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException('Failed to save image');
    }

    return fullFileName;
  }

  static async getImage(fileName: string): Promise<string> {
    const sanitizedFileName = path.basename(fileName);
    const imagePath = path.resolve(this.uploadDirectory, sanitizedFileName);

    if (!fs.existsSync(imagePath)) {
      throw new NotFoundException('Image not found');
    }

    return imagePath;
  }

  static isBase64(str: string) {
    try {
      // Decode and check if it's a valid UTF-8 string
      const buffer = Buffer.from(str, "base64");
      return buffer.toString("base64") === str;
    } catch (e) {
      return false;
    }
  }

  static hasHttpOrHttps(url: string) {
    return url ? url.startsWith('http://') || url.startsWith('https://'): false;
  }
}