import {maxLength, minLength, required, schema} from '@angular/forms/signals';
import type {Moment} from 'moment';
import {notBlank} from '../utils/form-utils';

/**
 * Fields edited by the visit add and edit forms.
 * The date is a string when loaded from the server and a Moment once picked in the datepicker.
 */
export interface VisitFormModel {
  date: string | Moment | null;
  description: string;
}

/** Validation rules and feedback shared by the visit add and edit forms. */
export const visitSchema = schema<VisitFormModel>(path => {
  const descriptionRequired = 'Description is required';
  const minDescriptionLength = 1;
  const maxDescriptionLength = 255;

  required(path.date, {message: 'Date is required'});
  required(path.description, {message: descriptionRequired});
  notBlank(path.description, descriptionRequired);
  minLength(path.description, minDescriptionLength, {
    message: `Description must be at least ${minDescriptionLength} character long`
  });
  maxLength(path.description, maxDescriptionLength, {
    message: `Description may be at most ${maxDescriptionLength} characters long`
  });
});
