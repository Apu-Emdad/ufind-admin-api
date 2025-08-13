import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { SLASH_SEPARATED_DATE } from '../constant/date-format';

// Extend dayjs with the customParseFormat plugin
dayjs.extend(customParseFormat);
dayjs.extend(utc);
dayjs.extend(timezone);

export class DateTimeConvert {
  static setFormat(date?: any) {
    try {
      if (date && date !== undefined) {
        const parsedDate = dayjs(date, 'DD/MM/YYYY', true);
        // Check if the parsed date is valid
        if (!parsedDate.isValid()) {
          throw new Error('Invalid date format');
        }
        // Return the native JavaScript Date object
        return parsedDate.toDate(); // Converts dayjs object to a Date object
      }
      return null;
    } catch (error) {
      console.log('error', error);
      return null;
    }
  }

  static getFormat(date?: any) {
    try {
      if (date && date !== undefined) {
        return dayjs(date).format(SLASH_SEPARATED_DATE);// Converts dayjs object to a Date object
      }
      return null;
    } catch (error) {
      console.log('error', error);
      return null;
    }
  }
}