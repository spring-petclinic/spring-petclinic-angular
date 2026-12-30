import {maxLength, minLength, pattern, required, schema} from '@angular/forms/signals';

/** Validation rules and feedback shared by the specialty add and edit forms. */
export const specialtySchema = schema<{ name: string }>(path => {
  const minNameLength = 1;
  const maxNameLength = 80;
  const namePattern = new RegExp(String.raw`^[\p{L}][\p{L}\s\-&/]{0,${maxNameLength - 1}}$`, 'u');

  required(path.name, {message: 'Name is required'});
  minLength(path.name, minNameLength, {message: `Name must be at least ${minNameLength} character long`});
  maxLength(path.name, maxNameLength, {message: `Name may be only ${maxNameLength} characters long`});
  pattern(path.name, namePattern, {
    message: 'Name must begin with a letter and may only contain letters, spaces, hyphens, ampersands and slashes'
  });
});
