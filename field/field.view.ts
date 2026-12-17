namespace $.$$ {

	/**
	 * Field contract (Ariakit Form/Field, Reka Field): label ↔ control link,
	 * `aria-describedby` for description + error, `aria-invalid` only for a
	 * visible error, `required?` and `disabled?` as plain channels.
	 *
	 * Contract attributes reach the control node through the `$eve_field_contract`
	 * ghost (a `$mol_ghost` mixin over `control()`), so widgets consume the
	 * contract by just binding their control: `control <= Edit $mol_string`.
	 */
	export class $eve_field extends $.$eve_field {

		/** Empty control placeholder so the contract works without a widget. */
		@ $mol_mem
		control() {
			return new this.$.$mol_view()
		}

		/** Error text shown (and announced) only when the error is visible. */
		error_shown() {
			const error = this.error()
			return this.error_visible() && error ? error : ''
		}

		/** `for` of the label points to the real DOM id of the control. */
		label_for(): string | null {
			const control = this.control() as $mol_view | null
			return control?.dom_id() ?? null
		}

		/** Ids of visible description and error nodes. */
		describedby(): string | null {
			const ids = [] as string[]
			if( this.descr() ) ids.push( this.Descr().dom_id() )
			if( this.error_shown() ) ids.push( this.Error().dom_id() )
			return ids.length ? ids.join( ' ' ) : null
		}

		aria_invalid(): string | null {
			return this.error_shown() ? 'true' : null
		}

		required_attr(): string | null {
			return this.required() ? 'true' : null
		}

		disabled_attr(): string | null {
			return this.disabled() ? 'true' : null
		}

	}

}
