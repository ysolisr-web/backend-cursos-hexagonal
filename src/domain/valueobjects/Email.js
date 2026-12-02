const DomainException = require('../exceptions/DomainException');

class Email {
  constructor(value) {
    if (!value || typeof value !== 'string') {
      throw new DomainException('El correo electronico es obligatorio.');
    }
    const emailTrimmed = value.trim().toLowerCase();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(emailTrimmed)) {
      throw new DomainException('El formato del correo electronico no es valido.');
    }
    this.value = emailTrimmed;
  }
}

module.exports = Email;