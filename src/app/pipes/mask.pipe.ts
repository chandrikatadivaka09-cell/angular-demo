import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask',
  standalone: true
})
export class MaskPipe implements PipeTransform {
  transform(value: string, type: 'email' | 'phone' | 'password'): string {
    if (!value) return '';

    switch (type) {
      case 'email':
        return this.maskEmail(value);
      case 'phone':
        return this.maskPhone(value);
      case 'password':
        return '******';
      default:
        return value;
    }
  }

  private maskEmail(email: string): string {
    const [username, domain] = email.split('@');
    if (!username || !domain) return email;

    if (username.length <= 4) {
      // If username is too short, just mask middle part
      return `${username[0]}****${username[username.length - 1]}@${domain}`;
    }

    // Show first 2 and last 2 characters of username
    const firstTwo = username.substring(0, 2);
    const lastTwo = username.substring(username.length - 2);
    const maskedPart = '*'.repeat(Math.max(4, username.length - 4));
    
    return `${firstTwo}${maskedPart}${lastTwo}@${domain}`;
  }

  private maskPhone(phone: string): string {
    // Remove any non-digit characters
    const digits = phone.replace(/\D/g, '');
    
    if (digits.length < 4) return phone;

    // Show only last 4 digits
    const lastFour = digits.substring(digits.length - 4);
    const maskedPart = '*'.repeat(digits.length - 4);
    
    return `${maskedPart}${lastFour}`;
  }
}
