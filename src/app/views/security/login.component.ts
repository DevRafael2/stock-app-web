import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { InputFormComponent } from "../../components/form/controls/input/input-form/input-form.component";
import { BasicAuthHandler } from "../../core/application/use-cases/auth/basic-auth.use-case";
import { SignInRequest } from "../../core/domain/models/auth/sign-in-request";

/**
 * Vista de inicio de sesión
 */
@Component({
  selector: 'login-view-component',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './login.component.css',
  imports: [
    InputFormComponent,
    RouterModule,
    ReactiveFormsModule],
    providers: [BasicAuthHandler]
})
export class LoginComponent {
  /**
   * Handler para iniciar sesión
   */
  readonly basicAuthHandler = inject(BasicAuthHandler)
  /**
   * Builder de formulario reactivo
   */
  readonly formBuilder = inject(FormBuilder)
  /**
   * Formulario de inicio de sesión
   */
  readonly form = this.formBuilder.group({
    email : new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(100)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4), Validators.maxLength(15)])
  })

  /**
   * Handler de autenticación basica
   */
  handleBasicSignIn() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    var dto : SignInRequest = this.form.getRawValue()
    this.basicAuthHandler.handle(dto)
  }
}
