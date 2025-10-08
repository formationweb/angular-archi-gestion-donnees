import { AbstractControl } from "@angular/forms";

export function domainValidator(control: AbstractControl<string>): { domain: boolean } | null {
    return control.value.endsWith('gmail.com') ? { domain: true } : null
}

// export function domainValidatorAsync(control: AbstractControl<string>): Observable<{ domain: boolean } | null>