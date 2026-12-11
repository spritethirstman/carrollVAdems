export function validateZip(zip, required = false) {
  if (!zip.trim()) {
    return required ? "ZIP code is required." : null;
  }

  if (!/^\d{5}$/.test(zip)) {
    return "ZIP code must contain exactly five digits.";
  }

  return null;
}

export function validateSubmit(submission) {
  const errors = {};

  const { fname, lname, street, city, zip, phone, email, memberid, requestid, hood, requested } =
    submission;
  if (memberid) {
  }
  const ltrRegex = /^[\p{L}'’ -]+$/u;
  const zipRegex = /^\d{5}$/;
  const phoneRegex = /^\d{10}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!fname || fname.trim() === "") {
    errors.fname = true;
  }
  if (!ltrRegex.test(fname)) {
    // needs character for symbols added
    errors.fname = true;
  }
  if (!lname || lname.trim() === "") {
    errors.lname = true;
  }
  if (!ltrRegex.test(lname)) {
    // needs character for symbols added
    errors.lname = true;
  }
  if (!street || street.trim() === "") {
    errors.street = true;
  }
  if (!city || city.trim() === "") {
    errors.city = true;
  }
  if (!zip || zip.trim() === "" || !zipRegex.test(zip.trim())) {
    errors.zip = true;
  }

  if (!phoneRegex.test(phone.trim())) {
    errors.phone = true;
  }
  if (!emailRegex.test(email.trim())) {
    errors.email = true;
  }

  if (requestid) {
    errors.section = "request";
    if (!hood) {
      errors.hood = true;
    }
    if (!requested) {
      errors.requested = true;
    }
  }

  return errors;
}

// Validation rules go here.
