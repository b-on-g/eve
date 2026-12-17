namespace $ {

	/**
	 * Чистая геометрия позиционирования оверлеев (Ariakit Popover / Reka Popper).
	 *
	 * На вход — синтетические прямоугольники якоря/контента/вьюпорта и настройки,
	 * на выход — фактический placement и смещения. Никакого DOM: функции проверяются
	 * в node на синтетических прямоугольниках, тонкий DOM-слой только меряет
	 * `getBoundingClientRect()` в браузере.
	 */

	/** Прямоугольник в координатах вьюпорта. */
	export type $eve_popper_rect = {
		left: number
		top: number
		width: number
		height: number
	}

	export type $eve_popper_side = 'top' | 'bottom' | 'left' | 'right'

	export type $eve_popper_align = 'start' | 'center' | 'end'

	export type $eve_popper_placement =
		| 'top' | 'top-start' | 'top-end'
		| 'bottom' | 'bottom-start' | 'bottom-end'
		| 'left' | 'left-start' | 'left-end'
		| 'right' | 'right-start' | 'right-end'

	export type $eve_popper_options = {

		/** Предпочитаемое положение (bottom). */
		placement?: $eve_popper_placement

		/** Отступ контента от якоря, px (0). */
		gutter?: number

		/** Сдвиг контента вдоль якоря, px (0). */
		shift?: number

		/** Разворот на противоположную сторону при нехватке места (true). */
		flip?: boolean

		/** Контент не уже якоря: ширина = ширина якоря, выравнивание не нужно (false). */
		same_width?: boolean

	}

	export type $eve_popper_position = {

		/** Фактическое положение — после flip. */
		placement: $eve_popper_placement

		/** Левый верхний угол контента, координаты вьюпорта. */
		x: number
		y: number

		/** Эффективные размеры контента, участвовавшие в расчёте. */
		width: number
		height: number

		/** Метрики для css-переменных `--eve_popper_*`. */
		anchor_width: number
		available_width: number
		available_height: number

	}

	export function $eve_popper_side_opposite( side: $eve_popper_side ): $eve_popper_side {
		if( side === 'top' ) return 'bottom'
		if( side === 'bottom' ) return 'top'
		if( side === 'left' ) return 'right'
		return 'left'
	}

	/** Разбор placement на сторону и выравнивание (без суффикса — центр). */
	export function $eve_popper_parse( placement: $eve_popper_placement ) {
		const [ side, align = 'center' ] = placement.split( '-' ) as [ $eve_popper_side, $eve_popper_align ]
		return { side, align }
	}

	export function $eve_popper_format( side: $eve_popper_side, align: $eve_popper_align ): $eve_popper_placement {
		if( side === 'top' ) return align === 'start' ? 'top-start' : align === 'end' ? 'top-end' : 'top'
		if( side === 'bottom' ) return align === 'start' ? 'bottom-start' : align === 'end' ? 'bottom-end' : 'bottom'
		if( side === 'left' ) return align === 'start' ? 'left-start' : align === 'end' ? 'left-end' : 'left'
		return align === 'start' ? 'right-start' : align === 'end' ? 'right-end' : 'right'
	}

	/** Свободное место от якоря до края вьюпорта на стороне (с учётом gutter). */
	export function $eve_popper_free(
		side: $eve_popper_side,
		anchor: $eve_popper_rect,
		viewport: $eve_popper_rect,
		gutter: number,
	): number {
		if( side === 'bottom' ) return viewport.top + viewport.height - ( anchor.top + anchor.height ) - gutter
		if( side === 'top' ) return anchor.top - viewport.top - gutter
		if( side === 'right' ) return viewport.left + viewport.width - ( anchor.left + anchor.width ) - gutter
		return anchor.left - viewport.left - gutter
	}

	/** Выравнивание контента `view` вдоль якоря `size` (start / center / end). */
	export function $eve_popper_align_at(
		start: number,
		size: number,
		view: number,
		align: $eve_popper_align,
	): number {
		if( align === 'start' ) return start
		if( align === 'end' ) return start + size - view
		return start + ( size - view ) / 2
	}

	/** Итоговое положение контента относительно якоря: с flip, gutter, shift, same_width. */
	export function $eve_popper_place(
		anchor: $eve_popper_rect,
		content: $eve_popper_rect,
		viewport: $eve_popper_rect,
		options: $eve_popper_options = {},
	): $eve_popper_position {

		const gutter = options.gutter ?? 0
		const shift = options.shift ?? 0
		const flip = options.flip ?? true

		const wanted = $eve_popper_parse( options.placement ?? 'bottom' )

		const width = options.same_width ? anchor.width : content.width
		const height = content.height

		let side = wanted.side

		if( flip ) {
			const need = ( side === 'top' || side === 'bottom' ) ? height : width
			const here = $eve_popper_free( side, anchor, viewport, gutter )
			const there = $eve_popper_free( $eve_popper_side_opposite( side ), anchor, viewport, gutter )
			if( here < need && there > here ) side = $eve_popper_side_opposite( side )
		}

		let x = 0
		let y = 0

		if( side === 'bottom' ) y = anchor.top + anchor.height + gutter
		if( side === 'top' ) y = anchor.top - height - gutter
		if( side === 'right' ) x = anchor.left + anchor.width + gutter
		if( side === 'left' ) x = anchor.left - width - gutter

		if( side === 'top' || side === 'bottom' ) {
			x = $eve_popper_align_at( anchor.left, anchor.width, width, wanted.align ) + shift
		} else {
			y = $eve_popper_align_at( anchor.top, anchor.height, height, wanted.align ) + shift
		}

		const available_width = ( side === 'left' || side === 'right' )
			? $eve_popper_free( side, anchor, viewport, gutter )
			: viewport.width

		const available_height = ( side === 'top' || side === 'bottom' )
			? $eve_popper_free( side, anchor, viewport, gutter )
			: viewport.height

		return {
			placement: $eve_popper_format( side, wanted.align ),
			x,
			y,
			width,
			height,
			anchor_width: anchor.width,
			available_width,
			available_height,
		}

	}

	/** Прямоугольник из чего угодно с метриками (DOMRect, view_rect). */
	export function $eve_popper_rect_of( rect: { left: number, top: number, width: number, height: number } ): $eve_popper_rect {
		return { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
	}

}
