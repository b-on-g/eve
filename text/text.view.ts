namespace $.$$ {

	/**
	 * Семантический текст (роли типографики идентики).
	 *
	 * Компоненты просят РОЛЬ (`text_role`), а не стиль конкретного бренда:
	 * активная идентика резолвит роль в свой текстовый стиль строго
	 * (нет роли у бренда — падение, без молчаливых фолбэков).
	 * `text_variant` — escape hatch для демо витрины: прямое имя стиля,
	 * но строго существующего в рамках активной идентики.
	 *
	 * Colors / interactive: `$eve_surface` (`text`).
	 * `variable_font`: same trade-off as MO `Typography` + `TypographyProvider` — `font-variation-settings: "wght"` vs `font-weight` (Safari).
	 */
	export class $eve_text extends $.$eve_text {

		static readonly TEXT_ALIGNS = [ 'start', 'center', 'end', 'justify' ] as const

		static readonly FONT_WEIGHT_OVERRIDES = [ 'regular', 'medium', 'semibold', 'bold' ] as const

		/** Non-exclusive; combine e.g. `underline` + `strikethrough`. */
		static readonly MODIFIERS = [ 'uppercase', 'strikethrough', 'underline' ] as const

		/** Роль типографики: что у текста СЕМАНТИЧЕСКИ, независимо от бренда. */
		@$mol_mem
		text_role( next?: $eve_identity_text_role ) {
			if( next && !$eve_identity_text_roles.includes( next ) ) {
				$mol_fail( new $eve_identity_failure( `Неизвестная текстовая роль «${ next }».` ) )
			}
			return next ?? 'body'
		}

		/**
		 * Имя текстового стиля активной идентики: явное (escape hatch,
		 * проверяется строго) либо резолв роли.
		 */
		@$mol_mem
		text_variant( next?: string | null ): string {
			if( next ) {
				// Строго: стиль должен существовать в рамках того же бренда
				$eve_identity_text_style_by_name( next )
				return next
			}
			return $eve_identity_text_style( this.text_role() ).name
		}

		@$mol_mem
		text_align( next?: typeof $eve_text.TEXT_ALIGNS[ number ] ) {
			return next ?? 'start'
		}

		@$mol_mem
		font_weight_override( next?: typeof $eve_text.FONT_WEIGHT_OVERRIDES[ number ] | null ) {
			return next ?? null
		}

		/**
		 * Variable font axis `wght` via `font-variation-settings` instead of `font-weight` (MO Typography / Safari).
		 */
		@$mol_mem
		variable_font( next?: boolean ) {
			return next ?? false
		}

		/** Only `MODIFIERS` tokens; order preserved for stable `eve_text_modifiers` attr. `modifiers()` comes from the view tree — do not `@$mol_mem` it or it overrides `$eve_link` etc. */
		modifiers_normalized(): readonly ( typeof $eve_text.MODIFIERS[ number ] )[] {
			const allow = new Set<string>( $eve_text.MODIFIERS )
			const out: ( typeof $eve_text.MODIFIERS[ number ] )[] = []
			const seen = new Set<string>()
			for( const m of this.modifiers() ) {
				if( !allow.has( m ) || seen.has( m ) ) continue
				seen.add( m )
				out.push( m as typeof $eve_text.MODIFIERS[ number ] )
			}
			return out
		}

		/** Контент текста: канал-курсор (пишется тестами/биндингами). */
		@$mol_mem
		content( next?: string ) {
			return next ?? ''
		}

		override attr() {
			const base = super.attr()
			const fw = this.font_weight_override()
			const mods = this.modifiers_normalized()
			return {
				...base,
				eve_text_role: this.text_role(),
				eve_text_variant: this.text_variant(),
				eve_text_align: this.text_align(),
				...( fw ? { eve_text_font_weight: fw } : {} ),
				...( this.variable_font() ? { eve_text_variable: true } : {} ),
				...( mods.length ? { eve_text_modifiers: mods.join( ' ' ) } : {} ),
			}
		}

	}

}
