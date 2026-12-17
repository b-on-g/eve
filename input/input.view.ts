namespace $.$$ {

	/**
	 * Text input: thin stock `$mol_string` control wrapped into the `$eve_field`
	 * contract (label/descr/error) and `$eve_surface` material. Ant Design Input
	 * parity: value round trip via `value?`, allowClear (`clearable?` + `clear?event`),
	 * maxlength (`length_max?`), placeholder (`hint?`), `disabled?` and `readonly?`.
	 */
	export class $eve_input extends $.$eve_input {

		/** Clear affordance only for non-empty, editable, clearable inputs. */
		clear_enabled() {
			return this.clearable() && !this.disabled() && !this.readonly() && this.value() !== ''
		}

		@ $mol_mem
		content() {
			return [
				... super.content(),
				...( this.clear_enabled() ? [ this.Clear() ] : [] ),
			]
		}

		/** `clear?event` is an event channel: preventDefault keeps the value. */
		clear( next?: Event ) {
			if( !next ) return null
			if( next.defaultPrevented ) return next
			this.value( '' )
			next.preventDefault()
			return next
		}

	}

}
