namespace $.$$ {

	/**
	 * Позиционирование оверлея к якорю (Ariakit Popover поверх Dismissable).
	 *
	 * Расчёт — чистые функции `$eve_popper_place` и др. (popper.ts): в node тестируются
	 * flip/shift/gutter/same_width на синтетических прямоугольниках. Этот слой только
	 * меряет прямоугольники (`getBoundingClientRect` — браузер) и выкладывает метрики
	 * css-переменными `--eve_popper_*`.
	 */
	export class $eve_popper extends $.$eve_popper {

		@ $mol_mem
		override placement( next?: $eve_popper_placement ): $eve_popper_placement {
			return next ?? 'bottom'
		}

		/** Прямоугольник якоря: точка расширения (контекстное меню — rect клика). */
		anchor_rect(): $eve_popper_rect {
			return { left: 0, top: 0, width: 0, height: 0 }
		}

		content_rect(): $eve_popper_rect {
			return $eve_popper_rect_of( this.dom_node().getBoundingClientRect() )
		}

		viewport_rect(): $eve_popper_rect {
			const size = this.$.$mol_window.size()
			return { left: 0, top: 0, width: size.width, height: size.height }
		}

		/** Фактическое положение контента (placement + смещения + метрики). */
		@ $mol_mem
		position(): $eve_popper_position {
			return $eve_popper_place(
				this.anchor_rect(),
				this.content_rect(),
				this.viewport_rect(),
				{
					placement: this.placement(),
					gutter: this.gutter(),
					shift: this.shift(),
					flip: this.flip(),
					same_width: this.same_width(),
				},
			)
		}

		/** Метрики наружу — css-переменными, динамика не инлайнится в api. */
		override style() {
			const position = this.position()
			return {
				... super.style(),
				'--eve_popper_anchor_width': `${ position.anchor_width }px`,
				'--eve_popper_available_width': `${ position.available_width }px`,
				'--eve_popper_available_height': `${ position.available_height }px`,
				... this.same_width() ? { width: 'var(--eve_popper_anchor_width)' } : {},
			}
		}

	}

}
