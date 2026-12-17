namespace $.$$ {

	/**
	 * Атрибут темы интерфейса: выбранный пресет из палитры,
	 * иначе тема подбирается по освещению экрана.
	 * Строго: пресет обязан принадлежать активной идентике.
	 */
	export class $eve_theme_auto extends $.$eve_theme_auto {

		override theme() {

			const preset = $eve_palette_theme_presets.find(
				theme => theme.name === this.preset()
			)

			if( preset ) {
				$eve_identity_theme_assert( preset.name )
				return preset.names[ 0 ]
			}

			return this.$.$mol_lights() ? this.light() : this.dark()
		}

	}

}
