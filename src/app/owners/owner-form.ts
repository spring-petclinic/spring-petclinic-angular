import {maxLength, minLength, pattern, required, schema} from '@angular/forms/signals';
import {notBlank} from '../utils/form-utils';

/** Fields edited by the owner add and edit forms. */
export interface OwnerFormModel {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  telephone: string;
}

export const emptyOwnerForm = (): OwnerFormModel => ({firstName: '', lastName: '', address: '', city: '', telephone: ''});

/** Validation rules and feedback shared by the owner add and edit forms. */
export const ownerSchema = schema<OwnerFormModel>(path => {
  const minNameLength = 1;
  const maxNameLength = 30;
  const maxAddressLength = 255;
  const maxCityLength = 80;
  const phoneLength = 10;
  const addressRequired = 'Address is required';
  const cityRequired = 'City is required';
  const phoneLengthFeedback = {message: `Phone number must be exactly ${phoneLength} digits`};

  required(path.firstName, {message: 'First name is required'});
  minLength(path.firstName, minNameLength, {message: `First name must be at least ${minNameLength} character long`});
  maxLength(path.firstName, maxNameLength, {message: `First name may be at most ${maxNameLength} characters long`});
  pattern(path.firstName, /^[\p{L}]+([ '-][\p{L}]+){0,2}$/u, {
    message: 'First name may only contain letters, optionally separated by spaces, hyphens or apostrophes'
  });

  required(path.lastName, {message: 'Last name is required'});
  minLength(path.lastName, minNameLength, {message: `Last name must be at least ${minNameLength} character long`});
  maxLength(path.lastName, maxNameLength, {message: `Last name may be at most ${maxNameLength} characters long`});
  pattern(path.lastName, /^[\p{L}]+([ '-][\p{L}]+){0,2}\.?$/u, {
    message: 'Last name may only contain letters, optionally separated by spaces, hyphens or apostrophes'
  });

  required(path.address, {message: addressRequired});
  notBlank(path.address, addressRequired);
  maxLength(path.address, maxAddressLength, {message: `Address may be at most ${maxAddressLength} characters long`});

  required(path.city, {message: cityRequired});
  notBlank(path.city, cityRequired);
  maxLength(path.city, maxCityLength, {message: `City may be at most ${maxCityLength} characters long`});

  required(path.telephone, {message: 'Phone number is required'});
  pattern(path.telephone, /^[0-9]*$/, {message: 'Phone number only accepts digits'});
  minLength(path.telephone, phoneLength, phoneLengthFeedback);
  maxLength(path.telephone, phoneLength, phoneLengthFeedback);
});
