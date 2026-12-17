namespace $ {

	/** DOM event with legacy keyCode field used by $mol keyboard handlers. */
	export type $eve_testing_key = Event & { keyCode: number }

	/** Creates view instance with isolated environment context. */
	/**
	 * Creates a widget instance. `overrides` shadow read-only slots
	 * (view.tree cooked constants) with concrete sample values, so tests can
	 * render the widget *with* each of its properties.
	 */
	export function $eve_testing_make< Klass extends typeof $mol_view >(
		klass: Klass,
		$$: $,
		overrides: Record< string, unknown > = {},
	): InstanceType< Klass > {

		const config: Record< string, unknown > = { $: $$ }

		for( const key in overrides ) {
			const value = overrides[ key ]
			config[ key ] = typeof value === 'function' ? value : ( () => value )
		}

		return klass.make( config as never )

	}

	/** Renders view tree and returns its root DOM node. */
	export function $eve_testing_dom( view: $mol_view ): Element {
		return view.dom_tree() as Element
	}

	/** Value of rendered DOM attribute, null when attribute is absent. */
	export function $eve_testing_attr( view: $mol_view, name: string ): string | null {
		return view.dom_node().getAttribute( name )
	}

	/** Route to view channel as plain get/set function. */
	export function $eve_testing_channel( view: $mol_view, name: string ) {
		const method = ( view as unknown as Record< string, ( next?: any )=> any > )[ name ]
		return ( next?: any )=> method.call( view, next )
	}

	/** DOM click event with defaultPrevented support. */
	export function $eve_testing_click_event() {
		return new $mol_dom_context.Event( 'click', { cancelable: true } )
	}

	/** DOM keydown event carrying legacy keyCode used by $mol views. */
	export function $eve_testing_key_event( code: $mol_keyboard_code ) {
		const event = new $mol_dom_context.Event( 'keydown', { cancelable: true } ) as $eve_testing_key
		Object.defineProperty( event, 'keyCode', { value: code } )
		return event
	}

	/**
	 * Makes state arg links resolvable outside a browser.
	 * Node bundle resolves href against process.argv which is empty under test runner.
	 * `args` seeds the arg state in node format (`foo=bar xxx`).
	 */
	export function $eve_testing_state_arg_safe( context: $, args = '' ) {

		class $mol_state_arg_safe extends $mol_state_arg {

			private static store = args

			static override href( next?: string ) {
				if( next !== undefined ) this.store = next
				return 'http://localhost/test?' + this.store
			}

			static override dict( next?: Record< string, string | null > ) {
				if( next !== undefined ) this.store = this.make_link( next )
				const params: Record< string, string > = {}
				for( const chunk of this.store.split( ' ' ) ) {
					if( !chunk ) continue
					const vals = chunk.split( '=' ).map( decodeURIComponent )
					params[ vals.shift()! ] = vals.join( '=' )
				}
				return params
			}

		}

		;( context as any ).$mol_state_arg = $mol_state_arg_safe

	}

}
