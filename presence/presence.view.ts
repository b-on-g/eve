namespace $.$$ {

	/** Фаза присутствия содержимого (Reka Presence) для атрибутов `data-open`/`data-enter`/`data-leave`. */
	export type $eve_presence_state = 'closed' | 'enter' | 'open' | 'leave'

	/**
	 * Присутствие содержимого с учётом анимаций (Ariakit `animating/mounted`, Reka Presence).
	 *
	 * Машина: `showed(next)` открывает `open → animating → mounted`; уходящее содержимое
	 * остаётся смонтированным (`mounted()`) пока анимация не кончится (`presence_end()`).
	 * Фаза (`presence()`) выкладывается атрибутами `data-open`/`data-enter`/`data-leave`
	 * для css-переходов (raw `*.view.css` — `@keyframes`).
	 */
	export class $eve_presence extends $.$eve_presence {

		override showed( next?: boolean ): boolean {
			if( next !== undefined && next !== super.showed() ) {
				this.animating( this.animated() )
			}
			return super.showed( next )
		}

		@ $mol_mem
		override presence(): $eve_presence_state {
			if( this.showed() ) return this.animating() ? 'enter' : 'open'
			return this.animating() ? 'leave' : 'closed'
		}

		mounted() {
			return this.showed() || this.animating()
		}

		/** Конец анимации перехода: зовётся по `transitionend`/`animationend`/таймауту. */
		presence_end() {
			this.animating( false )
		}

		data_open() {
			const presence = this.presence()
			return presence === 'enter' || presence === 'open'
		}

		data_enter() {
			return this.presence() === 'enter'
		}

		data_leave() {
			return this.presence() === 'leave'
		}

	}

}
