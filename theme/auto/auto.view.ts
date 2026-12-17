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

			// Auto: тема строго из активной идентики, по освещению экрана.
			// Молчаливых замен на темы другой идентики не бывает.
			const mode: $eve_palette_mode = this.$.$mol_lights() ? 'light' : 'dark'
			const allowed = $eve_identity_theme_names()
			const found = $eve_palette_theme_presets.find(
				theme => allowed.includes( theme.name ) && theme.mode === mode
			) ?? $eve_palette_theme_presets.find(
				theme => allowed.includes( theme.name )
			)

			if( !found ) {
				throw new $eve_identity_failure(
					`В идентике «${ $eve_identity_active().name }» нет темы режима «${ mode }».`
				)
			}

			$eve_identity_theme_assert( found.name )
			return found.names[ 0 ]
		}

	}

}
