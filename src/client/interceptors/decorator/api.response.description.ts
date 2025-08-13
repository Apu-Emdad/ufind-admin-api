// decorators/api-response-description.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const API_RESPONSE_DESCRIPTION_KEY = 'apiResponseDescription';

export const ApiResponseDescription = (description: string) =>
  SetMetadata(API_RESPONSE_DESCRIPTION_KEY, description);
