import {maxLength, minLength, pattern, required, schema} from '@angular/forms/signals';

/** Validation rules and feedback for vet names, with the given minimum length. */
export const vetNamesSchema = (minNameLength: number) =>
  schema<{ firstName: string; lastName: string }>(path => {
    const maxNameLength = 30;

    for (const {field, label, namePattern} of [
      {field: path.firstName, label: 'First name', namePattern: /^[\p{L}]+([ '-][\p{L}]+){0,2}$/u},
      {field: path.lastName, label: 'Last name', namePattern: /^[\p{L}]+([ '-][\p{L}]+){0,2}\.?$/u}
    ]) {
      required(field, {message: `${label} is required`});
      minLength(field, minNameLength, {
        message: `${label} must be at least ${minNameLength} character${minNameLength === 1 ? '' : 's'} long`
      });
      maxLength(field, maxNameLength, {message: `${label} may be only ${maxNameLength} characters long`});
      pattern(field, namePattern, {
        message: `${label} may only contain letters, optionally separated by spaces, hyphens or apostrophes`
      });
    }
  });
