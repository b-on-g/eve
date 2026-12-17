namespace $ {

	/**
	 * Чистая геометрия фокуса: цикл таб-остановки вдоль элементов.
	 *
	 * Направление и границы решаются здесь — без DOM, поэтому проверяются в node.
	 * DOM-слой только подаёт сюда список фокусируемых узлов.
	 */

	/** Следующий элемент цикла фокуса (ловушка таба). null — нет ни одного элемента. */
	export function $eve_focusable_cycle< Item >(
		items: readonly Item[],
		current: Item | null,
		backward = false,
	): Item | null {

		if( items.length === 0 ) return null

		const index = current === null ? -1 : items.indexOf( current )
		if( index < 0 ) return backward ? items[ items.length - 1 ] : items[ 0 ]

		const step = backward ? -1 : 1
		const moved = ( index + step + items.length ) % items.length

		return items[ moved ]

	}

}
