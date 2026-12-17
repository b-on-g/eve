namespace $.$$ {

	/**
	 * Composite core (Ariakit Composite / Reka RovingFocus + useTypeahead).
	 *
	 * One tab stop per widget: `active_id?` marks the roving item
	 * (`option_tab_index*` gives `0` to it and `-1` to everyone else), arrows /
	 * Home / End / PageUp / PageDown / typeahead move it, `disabled` items are
	 * skipped while `aria-disabled` ones keep focus (decisions/ariakit §5).
	 * `virtual_focus?` keeps DOM focus on the container and drives
	 * `aria-activedescendant` instead. `focus_select?` makes the choice follow
	 * the focus through the `option_select*?event` channel.
	 */
	export class $eve_composite extends $.$eve_composite {

		// ---- active item ----

		@ $mol_mem
		active_id( next?: string ): string {
			if( next !== undefined ) return next
			return this.option_ids().find( id => this.option_navigable( id ) ) ?? ''
		}

		@ $mol_mem_key
		option_tab_index( id: string ): number {
			if( this.virtual_focus() ) return -1
			return this.active_id() === id ? 0 : -1
		}

		@ $mol_mem_key
		option_active( id: string ): boolean {
			return this.active_id() === id
		}

		activedescendant(): string | null {
			if( !this.virtual_focus() ) return null
			const id = this.active_id()
			return id ? this.option_dom_id( id ) : null
		}

		tab_index() {
			return this.virtual_focus() ? 0 : -1
		}

		aria_orientation(): string | null {
			const orientation = this.orientation()
			return orientation === 'both' ? null : orientation
		}

		// ---- direction helpers ----

		protected horizontal() {
			const orientation = this.orientation()
			return orientation === 'horizontal' || orientation === 'both'
		}

		protected vertical() {
			const orientation = this.orientation()
			return orientation === 'vertical' || orientation === 'both'
		}

		/** 2D mode: rows defined and orthogonal moves enabled. */
		protected grid() {
			if( this.orientation() !== 'both' ) return false
			return this.option_ids().some( id => this.option_row( id ) !== '' )
		}

		// ---- movement as pure id → id functions ----

		/** Next / previous navigable id in DOM order, cycling when `cycle?` is on. */
		scan_id( from: string, step: number, pool = this.option_ids() ): string {
			const total = pool.length
			if( total < 1 ) return ''
			let index = pool.indexOf( from )
			if( index < 0 ) index = step > 0 ? -1 : total
			for( let i = 0; i < total; ++i ) {
				index += step
				if( index < 0 || index >= total ) {
					if( !this.cycle() ) return ''
					index = ( index + total ) % total
				}
				const id = pool[ index ]
				if( this.option_navigable( id ) ) return id
			}
			return ''
		}

		first_id() {
			for( const id of this.option_ids() ) if( this.option_navigable( id ) ) return id
			return ''
		}

		last_id() {
			const ids = this.option_ids()
			for( let i = ids.length - 1; i >= 0; --i ) {
				if( this.option_navigable( ids[ i ] ) ) return ids[ i ]
			}
			return ''
		}

		/** PageUp / PageDown: `page_size?` navigable items at once. */
		page_id( step: number ): string {
			let id = this.active_id()
			for( let i = 0; i < this.page_size(); ++i ) {
				const next = this.scan_id( id, step )
				if( !next ) break
				id = next
			}
			return id
		}

		left_id() {
			if( !this.horizontal() ) return ''
			const row = this.option_row( this.active_id() )
			return this.grid()
				? this.scan_id( this.active_id(), -1, this.row_pool( row ) )
				: this.scan_id( this.active_id(), -1 )
		}

		right_id() {
			if( !this.horizontal() ) return ''
			const row = this.option_row( this.active_id() )
			return this.grid()
				? this.scan_id( this.active_id(), 1, this.row_pool( row ) )
				: this.scan_id( this.active_id(), 1 )
		}

		up_id() {
			if( !this.vertical() ) return ''
			return this.grid() ? this.row_step_id( -1 ) : this.scan_id( this.active_id(), -1 )
		}

		down_id() {
			if( !this.vertical() ) return ''
			return this.grid() ? this.row_step_id( 1 ) : this.scan_id( this.active_id(), 1 )
		}

		row_pool( row: string ) {
			return this.option_ids().filter( id => this.option_row( id ) === row )
		}

		/** 2D move between rows keeping the column position (Ariakit `rowId`). */
		row_step_id( step: number ): string {
			const rows = this.row_ids()
			if( rows.length < 1 ) return ''
			const active = this.active_id()
			const column = this.row_pool( this.option_row( active ) ).indexOf( active )
			let index = rows.indexOf( this.option_row( active ) )
			if( index < 0 ) index = step > 0 ? -1 : rows.length
			for( let i = 0; i < rows.length; ++i ) {
				index += step
				if( index < 0 || index >= rows.length ) {
					if( !this.cycle() ) return ''
					index = ( index + rows.length ) % rows.length
				}
				const id = this.nearest_id( this.row_pool( rows[ index ] ), column )
				if( id ) return id
			}
			return ''
		}

		row_ids() {
			const rows = [] as string[]
			for( const id of this.option_ids() ) {
				const row = this.option_row( id )
				if( row === '' ) continue
				if( !rows.includes( row ) ) rows.push( row )
			}
			return rows
		}

		/** Nearest navigable item of the row to the requested column. */
		nearest_id( pool: string[], column: number ): string {
			if( pool.length < 1 ) return ''
			const start = Math.min( Math.max( column, 0 ), pool.length - 1 )
			for( let i = start; i < pool.length; ++i ) if( this.option_navigable( pool[ i ] ) ) return pool[ i ]
			for( let i = start - 1; i >= 0; --i ) if( this.option_navigable( pool[ i ] ) ) return pool[ i ]
			return ''
		}

		// ---- typeahead ----

		protected typeahead_chars = ''
		protected typeahead_time = 0

		typeahead_reset() {
			this.typeahead_chars = ''
		}

		/** Buffered query: repeated same letter cycles instead of growing the buffer. */
		typeahead_push( char: string ): string {
			const now = Date.now()
			if( this.typeahead_chars && now - this.typeahead_time > this.typeahead_delay() ) {
				this.typeahead_chars = ''
			}
			this.typeahead_time = now
			const chars = this.typeahead_chars
			this.typeahead_chars = chars && chars[ chars.length - 1 ] === char ? char : chars + char
			return this.typeahead_chars
		}

		typeahead_id( query: string ): string {
			if( !query ) return ''
			const ids = this.option_ids()
			if( ids.length < 1 ) return ''
			const index = ids.indexOf( this.active_id() )
			const prefix = query.toLowerCase()
			for( let i = 1; i <= ids.length; ++i ) {
				const id = ids[ ( index + i + ids.length ) % ids.length ]
				if( !this.option_navigable( id ) ) continue
				if( this.option_typeahead( id ).toLowerCase().startsWith( prefix ) ) return id
			}
			return ''
		}

		// ---- keyboard ----

		event_key( event?: Event ) {
			if( !event ) return
			if( event.defaultPrevented ) return

			const key = event as KeyboardEvent

			switch( key.keyCode ) {
				case $mol_keyboard_code.down: return this.move_via( this.down_id(), event )
				case $mol_keyboard_code.up: return this.move_via( this.up_id(), event )
				case $mol_keyboard_code.left: return this.move_via( this.left_id(), event )
				case $mol_keyboard_code.right: return this.move_via( this.right_id(), event )
				case $mol_keyboard_code.home: return this.move_via( this.first_id(), event )
				case $mol_keyboard_code.end: return this.move_via( this.last_id(), event )
				case $mol_keyboard_code.pageUp: return this.move_via( this.page_id( -1 ), event )
				case $mol_keyboard_code.pageDown: return this.move_via( this.page_id( 1 ), event )
			}

			const char = this.char_of( key )
			if( !char ) return
			const id = this.typeahead_id( this.typeahead_push( char ) )
			this.move_via( id, event )
		}

		protected char_of( key: KeyboardEvent ): string {
			if( key.ctrlKey || key.altKey || key.metaKey ) return ''
			const name = String( key.key ?? '' )
			if( name.length === 1 && name !== ' ' ) return name.toLowerCase()
			const code = key.keyCode
			if( code === $mol_keyboard_code.space ) return ''
			if( code >= 48 && code <= 57 ) return String.fromCharCode( code )
			if( code >= $mol_keyboard_code.A && code <= $mol_keyboard_code.Z ) {
				return String.fromCharCode( code ).toLowerCase()
			}
			return ''
		}

		protected move_via( id: string, event: Event ) {
			if( !id ) return
			this.move( id, event )
			event.preventDefault()
		}

		/**
		 * Focus transfer: `active_id?` + roving tabindex, optional choice follow
		 * and real focus (skipped in `virtual_focus?` mode).
		 */
		move( id: string, event?: Event ) {
			if( !id ) return ''
			const prev = this.active_id()
			this.active_id( id )
			if( this.focus_select() && id !== prev && this.option_activatable( id ) ) {
				this.option_select( id, event ?? null )
			}
			if( !this.virtual_focus() ) this.focus_option( id )
			return id
		}

		/** Widgets may redirect the real DOM focus to their item nodes. */
		focus_option( id: string ) {
			const doc = this.$.$mol_dom_context.document
			doc?.getElementById( this.option_dom_id( id ) )?.focus?.()
		}

	}

}
