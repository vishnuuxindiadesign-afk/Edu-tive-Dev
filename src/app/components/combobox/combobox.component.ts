import {
  Component, Input, Output, EventEmitter, OnInit,
  HostListener, ElementRef, forwardRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-combobox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './combobox.component.html',
  styleUrls: ['./combobox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ComboboxComponent),
      multi: true
    }
  ]
})
export class ComboboxComponent implements ControlValueAccessor {
  @Input() options: string[] = [];
  @Input() placeholder = 'Select';
  @Output() valueChange = new EventEmitter<string>();

  inputText = '';
  isOpen = false;
  private _value = '';

  onChange: (v: string) => void = () => {};
  onTouched: () => void = () => {};

  constructor(private elRef: ElementRef) {}

  get filtered(): string[] {
    const q = this.inputText.trim().toLowerCase();
    if (!q || q === this._value.toLowerCase()) return this.options;
    return this.options.filter(o => o.toLowerCase().includes(q));
  }

  writeValue(val: string): void {
    this._value = val ?? '';
    this.inputText = this._value;
  }

  registerOnChange(fn: (v: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }

  onInputFocus(): void {
    this.isOpen = true;
    // Clear typed text so all options show while searching
    if (this.inputText === this._value) this.inputText = '';
  }

  onInputChange(): void {
    this.isOpen = true;
    // If the user clears the field, revert to 'All'
    if (this.inputText.trim() === '') {
      this.select(this.options[0] ?? '');
    }
  }

  select(option: string): void {
    this._value = option;
    this.inputText = option;
    this.isOpen = false;
    this.onChange(option);
    this.valueChange.emit(option);
    this.onTouched();
  }

  isSelected(option: string): boolean {
    return option === this._value;
  }

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elRef.nativeElement.contains(event.target)) {
      // Restore display value and close
      this.inputText = this._value;
      this.isOpen = false;
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.inputText = this._value;
      this.isOpen = false;
    } else if (event.key === 'Enter' && this.filtered.length > 0) {
      this.select(this.filtered[0]);
    }
  }

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen && this.inputText === this._value) this.inputText = '';
    if (!this.isOpen) this.inputText = this._value;
  }
}
