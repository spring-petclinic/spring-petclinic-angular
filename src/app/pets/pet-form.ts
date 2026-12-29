import {maxLength, minLength, required, schema, validate} from '@angular/forms/signals';
import moment from 'moment';
import type {Moment} from 'moment';
import {notBlank} from '../utils/form-utils';

/** Oldest age allowed for a pet, as enforced by the REST backend (@PetAgeValidation). */
export const MAX_PET_AGE_YEARS = 50;

/** Latest allowed birth date: today. */
export function maxBirthDate(): Moment {
  return moment().startOf('day');
}

/** Earliest allowed birth date: 50 years ago. */
export function minBirthDate(): Moment {
  return maxBirthDate().subtract(MAX_PET_AGE_YEARS, 'years');
}

/**
 * Fields edited by the pet add and edit forms.
 * The birth date is a string when loaded from the server and a Moment once picked in the datepicker.
 * The type is the id of the selected pet type, as the native select only handles strings.
 */
export interface PetFormModel {
  name: string;
  birthDate: string | Moment | null;
  typeId: string;
}

/** Validation rules and feedback shared by the pet add and edit forms. */
export const petSchema = schema<PetFormModel>(path => {
  const minNameLength = 1;
  const maxNameLength = 30;
  const nameRequired = 'Name is required';

  required(path.name, {message: nameRequired});
  notBlank(path.name, nameRequired);
  minLength(path.name, minNameLength, {message: `Name must be at least ${minNameLength} character long`});
  maxLength(path.name, maxNameLength, {message: `Name may be at most ${maxNameLength} characters long`});
  required(path.birthDate, {message: 'Birth date is required'});
  validate(path.birthDate, ({value}) => {
    const birthDate = value();
    if (!birthDate) {
      return undefined;
    }
    const date = moment(birthDate);
    if (!date.isValid()) {
      return undefined;
    }
    if (date.isAfter(maxBirthDate(), 'day')) {
      return {kind: 'futureBirthDate', message: 'Birth date cannot be in the future'};
    }
    if (date.isBefore(minBirthDate(), 'day')) {
      return {kind: 'tooOldBirthDate', message: `Birth date cannot be older than ${MAX_PET_AGE_YEARS} years`};
    }
    return undefined;
  });
  required(path.typeId, {message: 'Pet type is required'});
});
