namespace $.$$ {

	/**
	 * Выпадающий список пресетов тем интерфейса — строго в рамках активной
	 * идентики: темы другой идентики в список не попадают, а выбор чужой
	 * темы (программно, через канал значения) — падение: смешение брендов
	 * в одной сессии запрещено.
	 */
	export class $eve_theme_select extends $.$eve_theme_select {

		@ $mol_mem
		override options() {
			return [ 'auto', ... $eve_identity_theme_names() ]
		}

		override option_label( id: string ) {
			if( !id || id === 'auto' ) return 'Auto'
			$eve_identity_theme_assert( id )
			const theme = $eve_palette_theme_presets.find( theme => theme.name === id )
			return theme ? theme.title : id
		}

		override value( next?: string ): string {
			if( next && next !== 'auto' ) $eve_identity_theme_assert( next )
			return super.value( next )
		}

	}

}
