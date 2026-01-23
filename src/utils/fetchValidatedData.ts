import type { TSchema, Static } from 'typebox';
import { Value } from 'typebox/value';

export async function fetchValidatedData<T extends TSchema>(
  url: string,
  schema: T
): Promise<Static<T>> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  if (Value.Check(schema, data)) {
    return data;
  }

  const errors = [...Value.Errors(schema, data)];
  console.error('TypeBox validation errors:', errors);
  throw new Error('API response validation failed!');
}
