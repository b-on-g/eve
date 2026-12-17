namespace $.$$ {
	export class $eve_app_page_components_surface extends $.$eve_app_page_components_surface {

		// Группы витрины: по лечению, как в референсе гипотезы.
		// plain — вариант text, «только контент»; levels — уровни поверхностей.
		showcase_group_defs() {
			return [
				{ title: 'solid', variant: 'solid', colors: $eve_surface.COLORS_BRAND },
				{ title: 'soft', variant: 'soft', colors: $eve_surface.COLORS_BRAND },
				{ title: 'outline', variant: 'outline', colors: $eve_surface.COLORS_BRAND },
				{ title: 'ghost', variant: 'ghost', colors: $eve_surface.COLORS_BRAND },
				{ title: 'plain', variant: 'text', colors: $eve_surface.COLORS_BRAND },
				{ title: 'levels', variant: 'solid', colors: $eve_surface.COLORS_SURFACE_LEVELS },
			] as const
		}

		showcase_group_def( group: number ) {
			return this.showcase_group_defs()[ group ]
		}

		@$mol_mem
		showcase_groups() {
			return this.showcase_group_defs().map( ( _, group ) => this.Showcase_group( group ) )
		}

		@$mol_mem_key
		group_title( group: number ) {
			return this.showcase_group_def( group ).title
		}

		// Сетка группы: пустая ячейка + заголовки состояний,
		// затем строки «цвет + все состояния этого вида»
		@$mol_mem_key
		group_cells( group: number ) {

			const def = this.showcase_group_def( group )
			const states = $eve_surface.STATE_MODIFIERS
			const cells: any[] = [ this.Grid_empty( group ) ]

			for( const state of states ) {
				cells.push( this.Grid_column_header( `${ group }:${ state }` ) )
			}

			for( const color of def.colors ) {
				cells.push( this.Grid_row_header( `${ group }:${ color }` ) )
				for( const state of states ) {
					cells.push( this.Grid_cell( `${ group }:${ color }:${ state }` ) )
				}
			}

			return cells
		}

		// Текст заголовка состояния
		@$mol_mem_key
		grid_header_text( id: string ) {
			return id.split( ':' )[ 1 ]
		}

		// Текст названия вида: «primary solid» и т.п.
		@$mol_mem_key
		grid_row_text( id: string ) {
			const [ group, color ] = id.split( ':' )
			const def = this.showcase_group_def( Number( group ) )
			return def.title === 'levels' ? color : `${ color } ${ def.title }`
		}

		@$mol_mem_key
		grid_cell_color( id: string ) {
			return id.split( ':' )[ 1 ] as $eve_surface_color
		}

		@$mol_mem_key
		grid_cell_variant( id: string ) {
			const group = Number( id.split( ':' )[ 0 ] )
			return this.showcase_group_def( group ).variant as $eve_surface_variant
		}

		// Выбор показывается атрибутом, остальные состояния форсятся каналом
		@$mol_mem_key
		grid_cell_state( id: string ) {
			const state = id.split( ':' )[ 2 ]
			return ( state === 'selected' ? 'enabled' : state ) as $eve_surface_state_modifiers
		}

		@$mol_mem_key
		grid_cell_selected( id: string ) {
			return id.split( ':' )[ 2 ] === 'selected'
		}

		@$mol_mem_key
		grid_cell_caption( id: string ) {
			const state = id.split( ':' )[ 2 ]
			return state === 'selected' ? 'sel' : state.slice( 0, 3 )
		}
	}
}
