namespace $.$$ {
	export class $eve_app_page_themer extends $.$eve_app_page_themer {

		@ $mol_mem
		theme_samples() {
			return $eve_palette_theme_presets.map( theme => this.Theme_sample( theme.name ) )
		}

		sample_name( name: string ) {
			const theme = $eve_palette_theme_presets.find( theme => theme.name === name )
			return theme ? theme.title : name
		}

		// Значение атрибута темы: под ним включается пресет
		sample_attr( name: string ) {
			const theme = $eve_palette_theme_presets.find( theme => theme.name === name )
			return theme ? theme.names[ 0 ] : ''
		}

	}
}
