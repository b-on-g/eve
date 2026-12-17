namespace $.$$ {
	/**
	 * Main application component using mol_deck for tabbed page navigation
	 * The deck automatically creates tab switcher from item titles
	 */
	export class $eve_app extends $.$eve_app {

		/**
		 * Набор идентик бренда в бандле витрины (пребилд: приложения берут
		 * столько паков, сколько брендов обслуживают).
		 */
		@ $mol_mem
		identity_packs(): readonly $eve_identity_pack[] {
			return [ $eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries ]
		}

		/**
		 * Аргументы адреса: хеш-канон mol (`#!key=val`), а привычная query-форма
		 * (`?key=val`) — равноправный алиас (её поддерживают обе).
		 */
		@ $mol_mem_key
		protected arg_query( key: string ): string | null {
			try {
				const href = this.$.$mol_dom_context.location.href as string | undefined
				if( !href ) return null
				return new URL( href ).searchParams.get( key )
			} catch( error: any ) {
				return null
			}
		}

		// Выбранная идентика бренда живёт в адресе страницы, иначе запоминается локально.
		// Строго: выбор закрепляет идентику за сессией; дернувший резолвер лочит её,
		// и любая попытка «селектора» переключиться дальше — падение.
		@ $mol_mem
		override identity_preset( next?: string ): string {

			const arg = this.$.$mol_state_arg
			const local = this.$.$mol_state_local

			const name = ( next !== undefined ? next : null )
				?? arg.value( 'identity' )
				?? this.arg_query( 'identity' )
				?? local.value< string >( '$eve_identity' )
				?? 'mol'

			const pack = this.identity_packs().find( pack => pack.name === name )
			if( !pack ) {
				throw new $eve_identity_failure( `Неизвестная идентика «${ name }».` )
			}

			$eve_identity_ensure( pack )

			if( next === undefined ) return name

			if( arg.value( 'identity' ) === null ) {
				local.value( '$eve_identity', next === 'mol' ? null : next )
			} else {
				arg.value( 'identity', next === 'mol' ? null : next )
			}

			return next
		}

		/**
		 * Выбранная тема живёт в адресе страницы, иначе запоминается локально.
		 *
		 * Строго: явный запрос темы (адрес) чужой идентики — падение.
		 * Сохранённая тема чужой идентики — след прошлой сессии: новая сессия
		 * с новой идентикой стартует с `auto` (тему выбирает `$eve_theme_auto`
		 * строго из тем активной идентики).
		 */
		@ $mol_mem
		override theme_preset( next?: string ): string {

			const arg = this.$.$mol_state_arg
			const local = this.$.$mol_state_local

			if( next === undefined ) {

				const explicit = arg.value( 'theme' ) ?? this.arg_query( 'theme' )
				if( explicit !== null ) {
					if( explicit !== 'auto' ) $eve_identity_theme_assert( explicit )
					return explicit
				}

				const saved = local.value< string >( '$eve_theme' )
				if( saved && saved !== 'auto' ) {
					if( $eve_identity_theme_names().includes( saved ) ) return saved
					local.value( '$eve_theme', null )
				}

				return 'auto'
			}

			if( next !== 'auto' ) $eve_identity_theme_assert( next )

			if( arg.value( 'theme' ) === null ) {
				local.value( '$eve_theme', next === 'auto' ? null : next )
			} else {
				arg.value( 'theme', next === 'auto' ? null : next )
			}

			return next
		}

		// Текущая страница навигации: адрес важнее сессии,
		// а ссылка на компонент сама открывает страницу Components.
		@ $mol_mem
		deck_page( next?: string ): string {

			const arg = this.$.$mol_state_arg

			if( next !== undefined ) return arg.value( 'page', next ) ?? '0'

			return arg.value( 'page' ) ?? this.arg_query( 'page' )
				?? ( ( arg.value( 'component' ) ?? this.arg_query( 'component' ) ) ? '1' : '0' )
		}

	}
}
