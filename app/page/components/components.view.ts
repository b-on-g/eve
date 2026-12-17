namespace $.$$ {
	export class $eve_app_page_components extends $.$eve_app_page_components {

	@$mol_mem_key
	spread_title( id: string ) {
		const titles: Record<string, string> = {
			surfaces: 'Surfaces',
			text: 'Text',
			flex: 'Flex',
			button: 'Button',
			link: 'Link',
			card: 'Card',
			radio: 'Radio',
			input: 'Input',
			checkbox: 'Checkbox',
			switch: 'Switch',
			tab: 'Tabs',
			segmented: 'Segmented Control',
			slider: 'Slider',
			menu: 'Menu',
			pagination: 'Pagination',
			avatar: 'Avatar',
			badge: 'Badge',
			chip: 'Chip',
			empty: 'Empty',
			alert: 'Alert',
		}
		return titles[ id ] || id
	}

	// Группы навигации витрины: перед первым пунктом каждой группы боковое меню
	// рисует мелкий неакцентный заголовок (см. app/page/sb/catalog).
	@$mol_mem_key
	spread_group( id: string ) {
		const groups: Record<string, string> = {
			surfaces: 'General',
			text: 'General',
			flex: 'General',
			button: 'Buttons',
			link: 'Buttons',
			checkbox: 'Inputs: Logical',
			radio: 'Inputs: Logical',
			switch: 'Inputs: Logical',
			tab: 'Inputs: Logical',
			segmented: 'Inputs: Logical',
			input: 'Inputs: Field',
			slider: 'Inputs: Field',
			card: 'Data Display',
			avatar: 'Data Display',
			badge: 'Data Display',
			chip: 'Data Display',
			empty: 'Data Display',
			menu: 'Navigation',
			pagination: 'Navigation',
			alert: 'Feedback',
		}
		return groups[ id ] || ''
	}

	}
}
