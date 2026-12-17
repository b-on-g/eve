namespace $ {

	export type $eve_testing_prop_kind = 'channel' | 'derived' | 'factory' | 'handler' | 'keyed'

	export type $eve_testing_prop = {
		name: string
		kind: $eve_testing_prop_kind
	}

	const $eve_testing_prop_dispatchers = /^(activate|click|clicks|hide|show|toggle|open|close|submit|cancel|confirm|dismiss|select)$/

	const $eve_testing_prop_dispatcher_tail = /_(press|click|request|next|done|end|outside|escape|key)$/

	/** Registry slots keyed by item id (`$mol_mem_key`): they demand a key on every call. */
	const $eve_testing_prop_keyed = /^(option|spread|item)_/

	/** Probe key for keyed registry slots: prefers a real id from Record-valued samples. */
	function $eve_testing_keyed_probe( samples: Record< string, unknown > ): string {
		for( const name in samples ) {
			const value = samples[ name ]
			if( !value || typeof value !== 'object' || Array.isArray( value ) ) continue
			const keys = Object.keys( value as object )
			if( keys.length ) return keys[ 0 ]
		}
		return 'a'
	}

	/**
	 * Property inventory of an Eve widget — every public name it adds above
	 * `$mol_*` machinery. Derived from the prototype chain, not from a hand
	 * written list, so a new channel can not appear untested by accident.
	 */
	export function $eve_testing_props( klass: typeof $mol_view ): $eve_testing_prop[] {

		const own = new Map< string, $eve_testing_prop_kind >()
		const framework = new Set< string >()

		for( let proto = klass.prototype; proto; proto = Object.getPrototypeOf( proto ) ) {

			const name: string = proto?.constructor?.name ?? ''
			const names = Object.getOwnPropertyNames( proto ).filter( item => item !== 'constructor' )

			// Everything defined by mol itself is machinery, not a widget property.
			if( name.startsWith( '$mol_' ) ) {
				for( const item of names ) framework.add( item )
				continue
			}

			for( const item of names ) {
				if( own.has( item ) ) continue
				own.set( item, $eve_testing_prop_kind_of( proto, item ) )
			}

		}

		return [ ... own ]
			.filter( ( [ name ] )=> !framework.has( name ) )
			.map( ( [ name, kind ] )=> ({ name, kind }) )
			.sort( ( a, b )=> a.name < b.name ? -1 : 1 )

	}

	function $eve_testing_prop_kind_of( proto: object, name: string ): $eve_testing_prop_kind {

		const fn = ( proto as Record< string, Function >)[ name ]
		const arity = typeof fn === 'function' ? fn.length : 0

		if( name.startsWith( 'event_' ) ) return 'handler'
		if( $eve_testing_prop_dispatchers.test( name ) ) return 'handler'
		if( $eve_testing_prop_dispatcher_tail.test( name ) ) return 'handler'
		if( $eve_testing_prop_keyed.test( name ) ) return 'keyed'
		if( /^[A-Z]/.test( name ) ) return 'factory'
		if( arity > 0 ) return 'channel'
		return 'derived'

	}

	/**
	 * One base test per property: the widget exposes it, accepts it and renders
	 * with it. Semantic round trips live in `$eve_testing_conformance` channels;
	 * this suite guarantees coverage — every property meets the renderer.
	 */
	export function $eve_testing_props_suite(
		klass: typeof $mol_view,
		opts: {

			/** Sample values used for writes; defaults to the current value. */
			samples?: Record< string, unknown >

			/** Extra names to treat as event dispatchers. */
			handlers?: string[]

			/** Untested properties, each with a reason. Structure: name → reason. */
			skip?: Record< string, string >

		} = {},
	) {

		const skip = opts.skip ?? {}
		const samples = opts.samples ?? {}
		const handlers = new Set( opts.handlers ?? [] )
		const props = $eve_testing_props( klass )
		const tested = new Set( [ 'attr', 'event', 'sub' ] )

		for( const prop of props ) {

			if( handlers.has( prop.name ) ) prop.kind = 'handler'
			tested.add( prop.name )

			if( skip[ prop.name ] !== undefined ) continue

			$mol_test( {

				[ `props: ${ klass.name }: ${ prop.name } (${ prop.kind })` ]( $ ) {

					// Виджеты могут ссылаться на state args; в node реального URL нет.
					$eve_testing_state_arg_safe( $ )

					const sample = prop.name in samples
						? samples[ prop.name ]
						: ( prop.kind === 'handler' ? $eve_testing_click_event() : undefined )
					const probe = $eve_testing_keyed_probe( samples )

					// Read-only slots are set by shadowing them, channels by writing.
					// Keyed registry slots are never shadowed: they need their real method and a key.
					const view = ( prop.kind === 'channel' || prop.kind === 'handler' || prop.kind === 'keyed' )
						? $eve_testing_make( klass, $ )
						: $eve_testing_make( klass, $, sample !== undefined ? { [ prop.name ]: sample } : {} )

					const method = ( view as unknown as Record< string, ( ...args: any[] )=> any >)[ prop.name ]
					$mol_assert_equal( typeof method, 'function' )

					let before: unknown
					if( prop.kind === 'factory' ) {
						before = method.length > 0 ? method.call( view, '' ) : method.call( view )
					} else if( prop.kind === 'keyed' ) {
						before = method.call( view, probe )
					} else if( prop.kind !== 'handler' ) {
						before = method.call( view )
					}

					// The widget renders with the property at its sample value.
					if( prop.kind === 'channel' ) {
						const channel = $eve_testing_channel( view, prop.name )
						channel( sample ?? before )
						$mol_assert_equal( channel(), sample ?? before )
					}
					if( prop.kind === 'handler' ) {
						method.call( view, sample )
					}
					// Keyed slot is dispatched with a probe key, never bare (its key is mandatory).
					if( prop.kind === 'keyed' && sample !== undefined ) {
						method.call( view, probe, sample )
					}

					const node = $eve_testing_dom( view )
					$mol_assert_equal( node.querySelector( '[mol_view_error]' ), null )

					// Reread after render: the property survives the DOM sync.
					if( prop.kind === 'channel' ) {
						$mol_assert_equal( $eve_testing_channel( view, prop.name )(), sample ?? before )
					} else if( prop.kind === 'keyed' ) {
						method.call( view, probe )
					} else if( prop.kind === 'derived' ) {
						const after = method.call( view )
						if( sample !== undefined ) $mol_assert_equal( after, sample )
					}

				},

			} )

		}

		// Silent shrinks of the contract must fail: dead skip entries or sample
		// names mean the suite no longer matches the widget.
		$mol_test( {

			[ `props: ${ klass.name }: inventory is exact` ]( $ ) {
				void $
				for( const name in skip ) {
					$mol_assert_equal( tested.has( name ), true )
				}
				const names = new Set( props.map( prop => prop.name ) )
				for( const name in samples ) {
					$mol_assert_equal( names.has( name ) || handlers.has( name ), true )
				}
				for( const name of handlers ) {
					$mol_assert_equal( names.has( name ), true )
				}
				$mol_assert_equal( props.length > 0, true )
			},

		} )

		$eve_testing_props_registry.add( klass.name )

	}

	/** Widgets whose property inventory is covered by `$eve_testing_props_suite`. */
	export const $eve_testing_props_registry = new Set< string >()

}
