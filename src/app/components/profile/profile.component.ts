import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { MaskPipe } from '../../pipes/mask.pipe';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaskPipe],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  currentUser: User | null = null;
  activeSection: string = 'overview';
  isLoading = false;
  successMessage = '';
  isEditing = false;
  interests = ['Sports', 'Music', 'Technology', 'Reading', 'Travel', 'Fashion'];

  // Mock data for Myntra-inspired sections
  orders = [
    { id: 'ORD12345', date: 'Oct 12, 2023', total: 1299, status: 'Delivered', items: ['Wireless Mouse', 'USB Hub'] },
    { id: 'ORD12346', date: 'Nov 05, 2023', total: 4500, status: 'Processing', items: ['Mechanical Keyboard'] }
  ];

  addresses = [
    { id: 1, type: 'Home', name: 'John Doe', mobile: '9876543210', address: '123, Comfy Street, Green Valley', city: 'Bangalore', pincode: '560001', isDefault: true },
    { id: 2, type: 'Work', name: 'John Doe', mobile: '9876543210', address: 'Tech Park Tower, Sector 5', city: 'Bangalore', pincode: '560066', isDefault: false }
  ];

  showAddressForm = false;
  editingAddressId: number | null = null;
  addressForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      gender: ['', Validators.required],
      interests: [[], Validators.required]
    });

    this.addressForm = this.fb.group({
      type: ['Home', Validators.required],
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      isDefault: [false]
    });
  }

  // Address Methods
  openAddressForm(addr?: any): void {
    if (addr) {
      this.editingAddressId = addr.id;
      this.addressForm.patchValue(addr);
    } else {
      this.editingAddressId = null;
      this.addressForm.reset({ type: 'Home', isDefault: false });
    }
    this.showAddressForm = true;
  }

  closeAddressForm(): void {
    this.showAddressForm = false;
    this.editingAddressId = null;
    this.addressForm.reset();
  }

  saveAddress(): void {
    if (this.addressForm.invalid) return;

    const formVal = this.addressForm.value;
    if (this.editingAddressId) {
      const idx = this.addresses.findIndex(a => a.id === this.editingAddressId);
      if (idx > -1) {
        this.addresses[idx] = { ...formVal, id: this.editingAddressId };
      }
    } else {
      const newId = this.addresses.length > 0 ? Math.max(...this.addresses.map(a => a.id)) + 1 : 1;
      this.addresses.push({ ...formVal, id: newId });
    }

    if (formVal.isDefault) {
      this.addresses.forEach(a => {
        if (a.id !== (this.editingAddressId || this.addresses[this.addresses.length - 1].id)) {
          a.isDefault = false;
        }
      });
    }

    this.closeAddressForm();
  }

  deleteAddress(id: number): void {
    this.addresses = this.addresses.filter(a => a.id !== id);
  }

  setAsDefault(id: number): void {
    this.addresses.forEach(a => a.isDefault = a.id === id);
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.profileForm.patchValue({
      name: this.currentUser.name,
      phoneNumber: this.currentUser.phoneNumber,
      gender: this.currentUser.gender,
      interests: this.currentUser.interests
    });
  }

  setActiveSection(section: string): void {
    this.activeSection = section;
    this.isEditing = false;
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      if (this.currentUser) {
        this.profileForm.patchValue({
          name: this.currentUser.name,
          phoneNumber: this.currentUser.phoneNumber,
          gender: this.currentUser.gender,
          interests: this.currentUser.interests
        });
      }
    }
  }

  onInterestChange(interest: string, event: any): void {
    const interests = this.profileForm.get('interests')?.value || [];
    if (event.target.checked) {
      interests.push(interest);
    } else {
      const index = interests.indexOf(interest);
      if (index > -1) {
        interests.splice(index, 1);
      }
    }
    this.profileForm.patchValue({ interests });
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      return;
    }

    if (!this.currentUser) {
      return;
    }

    this.isLoading = true;
    const updatedUser: User = {
      ...this.currentUser,
      ...this.profileForm.value
    };

    this.userService.updateUserProfile(updatedUser).subscribe({
      next: (user) => {
        this.currentUser = user;
        this.isLoading = false;
        this.isEditing = false;
        this.successMessage = 'Profile updated successfully!';
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getNameError(): string {
    const control = this.profileForm.get('name');
    if (control?.hasError('required')) return 'Name is required';
    if (control?.hasError('minlength')) return 'Name must be at least 2 characters';
    return '';
  }

  getPhoneError(): string {
    const control = this.profileForm.get('phoneNumber');
    if (control?.hasError('required')) return 'Phone number is required';
    if (control?.hasError('pattern')) return 'Phone number must be 10 digits';
    return '';
  }

  isInterestSelected(interest: string): boolean {
    return this.profileForm.get('interests')?.value?.includes(interest) || false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/products']);
  }
}
